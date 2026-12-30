import React, { useEffect, useRef, useState } from "react";

interface FolderWalkerProps {
  /** Exact SVG top contour path matching the desktop folder tab bump (1440×84 viewBox) */
  desktopPath: string;
  /** Exact SVG top contour path matching the mobile folder tab bump (400×44 viewBox) */
  mobilePath: string;
  /** Normalized stopping point before the mascot (0..1 along the path) */
  maxProgress?: number;
  /** Normalized starting point (0..1 along the path) */
  minProgress?: number;
}

interface LegPose {
  kneeX: number;
  kneeY: number;
  ankleX: number;
  ankleY: number;
  bootAngleDeg: number;
  thighDeg: number;
  shinDeg: number;
  footY: number;
}

/** Builds a chunky flat-ended folk-art trouser segment path along a joint vector. */
function chunkyLimbPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  w1: number,
  w2: number,
  roundStart = false,
  roundEnd = false,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const h1 = w1 * 0.5;
  const h2 = w2 * 0.5;

  const ax = x1 + nx * h1;
  const ay = y1 + ny * h1;
  const bx = x2 + nx * h2;
  const by = y2 + ny * h2;
  const cx = x2 - nx * h2;
  const cy = y2 - ny * h2;
  const dxp = x1 - nx * h1;
  const dyp = y1 - ny * h1;

  const endCap = roundEnd
    ? `A ${h2.toFixed(2)} ${(h2 * 0.55).toFixed(2)} ${((Math.atan2(dy, dx) * 180) / Math.PI - 90).toFixed(1)} 0 1 ${cx.toFixed(2)} ${cy.toFixed(2)}`
    : `L ${cx.toFixed(2)} ${cy.toFixed(2)}`;
  const startCap = roundStart
    ? `A ${h1.toFixed(2)} ${(h1 * 0.55).toFixed(2)} ${((Math.atan2(dy, dx) * 180) / Math.PI + 90).toFixed(1)} 0 1 ${ax.toFixed(2)} ${ay.toFixed(2)}`
    : `Z`;

  return `M ${ax.toFixed(2)} ${ay.toFixed(2)} L ${bx.toFixed(2)} ${by.toFixed(2)} ${endCap} L ${dxp.toFixed(2)} ${dyp.toFixed(2)} ${startCap}`;
}

/**
 * Computes realistic slow 2-bone human leg kinematics (thigh -> backward-bending knee -> ankle -> boot)
 * tuned for wide chunky folk-art trousers with a clean gap at the hip, knee crease, and ankle.
 */
function solveLeg(
  hipX: number,
  hipY: number,
  phase: number,
  strideScale: number,
): LegPose {
  const thighLen = 11.4;
  const shinLen = 10.6;

  // Smooth thigh swing forward (+) and back (-)
  const thighAng = Math.sin(phase) * 0.42 * strideScale;

  // Natural human knee ONLY bends backward during swing/recovery
  const liftWave = Math.max(0, Math.cos(phase + 0.12));
  const kneeBend = (0.06 + liftWave * 0.48) * strideScale;

  const kneeX = hipX + Math.sin(thighAng) * thighLen;
  const kneeY = hipY + Math.cos(thighAng) * thighLen;

  const shinAng = thighAng - kneeBend;
  const ankleX = kneeX + Math.sin(shinAng) * shinLen;
  const ankleY = kneeY + Math.cos(shinAng) * shinLen;

  const bootAngleDeg = (-Math.sin(phase) * 11) * strideScale;
  const thighDeg = (-thighAng * 180) / Math.PI;
  const shinDeg = (-shinAng * 180) / Math.PI;

  return {
    kneeX,
    kneeY,
    ankleX,
    ankleY,
    bootAngleDeg,
    thighDeg,
    shinDeg,
    footY: ankleY + 3.2,
  };
}

/**
 * Chunky folk-art stencil hiker with a cap, spiral sleeping-mat backpack,
 * curved short-sleeve torso, wide-legged trousers, rounded boots, and thick walking stick.
 * Every limb and joint updates directly in a single slow-motion requestAnimationFrame loop
 * matched to the exact 01 WORK curve contour.
 */
export const FolderWalker: React.FC<FolderWalkerProps> = ({
  desktopPath,
  mobilePath,
  minProgress = 0.03,
  maxProgress = 0.74,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const [facing, setFacing] = useState<1 | -1>(1);

  // Articulated SVG joint refs (updated at 60fps with zero React re-renders)
  const bodyGroupRef = useRef<SVGGElement>(null);
  const packGroupRef = useRef<SVGGElement>(null);
  const backLegPathRef = useRef<SVGPathElement>(null);
  const backBootRef = useRef<SVGGElement>(null);
  const frontLegGapRef = useRef<SVGPathElement>(null);
  const frontLegPathRef = useRef<SVGPathElement>(null);
  const frontBootRef = useRef<SVGGElement>(null);
  const kneeCutRef = useRef<SVGPathElement>(null);
  const hipSeamRef = useRef<SVGPathElement>(null);
  const armGroupRef = useRef<SVGGElement>(null);
  const stickRef = useRef<SVGLineElement>(null);
  const shadowFarRef = useRef<SVGEllipseElement>(null);
  const shadowNearRef = useRef<SVGEllipseElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;
    const onMq = () => {
      reduced = mq.matches;
    };
    mq.addEventListener("change", onMq);

    let progress = 0.14;
    let dir: 1 | -1 = 1;
    let pauseTimer = 0;
    let phase = 0.55; // Start in an iconic mid-stride silhouette like the reference
    let strideScale = 1;
    let breathTime = 0;
    let lastTs = 0;
    let rafId = 0;
    let lastFacing: 1 | -1 = 1;

    const applyPose = (
      p: number,
      sScale: number,
      t: number,
      leanDeg: number,
    ) => {
      // Slow gentle double-frequency hip bounce grounded to stride contact
      const bob = -Math.abs(Math.sin(p)) * 1.9 * sScale + Math.sin(t * 1.9) * 0.25;
      const hipX = 27.6;
      const hipY = 36.2 + bob;

      // Trailing/far leg & leading/near leg in crisp chunky trouser silhouettes
      const far = solveLeg(hipX - 2.6, hipY + 0.6, p + Math.PI, sScale);
      const near = solveLeg(hipX + 1.2, hipY + 0.4, p, sScale);

      // Anchor upper body cleanly above the waist seam with calm terrain lean
      if (bodyGroupRef.current) {
        bodyGroupRef.current.setAttribute(
          "transform",
          `translate(0, ${bob.toFixed(2)}) rotate(${leanDeg.toFixed(1)} ${hipX} 35.5)`,
        );
      }

      // Soft inertial lag on the backpack + spiral bedroll
      if (packGroupRef.current) {
        const packLagY = Math.sin(p * 2 - 0.7) * 0.7 * sScale;
        const packLagRot = -3 + Math.cos(p) * 1.6 * sScale;
        packGroupRef.current.setAttribute(
          "transform",
          `translate(0, ${packLagY.toFixed(2)}) rotate(${packLagRot.toFixed(1)} 19 25)`,
        );
      }

      // Trailing wide-legged trouser (single smooth slightly tapered column)
      if (backLegPathRef.current) {
        const fdx = far.ankleX - (hipX - 2.6);
        const fdy = far.ankleY - (hipY + 0.6);
        const fLen = Math.hypot(fdx, fdy) || 1;
        const ux = fdx / fLen;
        const uy = fdy / fLen;
        const startX = hipX - 2.6 + ux * 1.2;
        const startY = hipY + 0.6 + uy * 1.2;
        const endX = far.ankleX - ux * 1.4;
        const endY = far.ankleY - uy * 1.4;
        backLegPathRef.current.setAttribute(
          "d",
          chunkyLimbPath(startX, startY, endX, endY, 7.6, 8.6, false, false),
        );
      }
      if (backBootRef.current) {
        backBootRef.current.setAttribute(
          "transform",
          `translate(${far.ankleX.toFixed(1)}, ${(far.ankleY + 1.0).toFixed(1)}) rotate(${far.bootAngleDeg.toFixed(1)})`,
        );
      }

      // Leading wide-legged trouser (crisp stencil outline gap behind + flat-cuffed chunky pant leg)
      if (frontLegPathRef.current) {
        const tdx = near.kneeX - (hipX + 1.2);
        const tdy = near.kneeY - (hipY + 0.4);
        const tLen = Math.hypot(tdx, tdy) || 1;
        const sdx = near.ankleX - near.kneeX;
        const sdy = near.ankleY - near.kneeY;
        const sLen = Math.hypot(sdx, sdy) || 1;

        const tx0 = hipX + 1.2 + (tdx / tLen) * 0.8;
        const ty0 = hipY + 0.4 + (tdy / tLen) * 0.8;
        const kx = near.kneeX;
        const ky = near.kneeY;
        const sx1 = near.ankleX - (sdx / sLen) * 1.4;
        const sy1 = near.ankleY - (sdy / sLen) * 1.4;
        const legD = `M ${tx0.toFixed(1)} ${ty0.toFixed(1)} L ${kx.toFixed(1)} ${ky.toFixed(1)} L ${sx1.toFixed(1)} ${sy1.toFixed(1)}`;

        frontLegPathRef.current.setAttribute("d", legD);
        if (frontLegGapRef.current) {
          frontLegGapRef.current.setAttribute("d", legD);
        }
      }

      // Subtle crisp stencil knee notch & hip-crease gap separating the two legs
      if (hipSeamRef.current) {
        const tdx = near.kneeX - (hipX + 1.2);
        const tdy = near.kneeY - (hipY + 0.4);
        const tLen = Math.hypot(tdx, tdy) || 1;
        const nx = -tdy / tLen;
        const ny = tdx / tLen;
        const px = hipX + 1.2 + (tdx / tLen) * 0.5;
        const py = hipY + 0.4 + (tdy / tLen) * 0.5;
        hipSeamRef.current.setAttribute(
          "d",
          `M ${(px - nx * 4.4).toFixed(1)} ${(py - ny * 4.4).toFixed(1)} L ${(px + nx * 4.4).toFixed(1)} ${(py + ny * 4.4).toFixed(1)}`,
        );
      }
      if (kneeCutRef.current) {
        const ndx = near.kneeX - (hipX + 1.2);
        const ndy = near.kneeY - (hipY + 0.4);
        const nLen = Math.hypot(ndx, ndy) || 1;
        const nx = -ndy / nLen;
        const ny = ndx / nLen;
        kneeCutRef.current.setAttribute(
          "d",
          `M ${(near.kneeX - nx * 1.1).toFixed(1)} ${(near.kneeY - ny * 0.6).toFixed(1)} L ${(near.kneeX - nx * 4.4).toFixed(1)} ${(near.kneeY - ny * 3.8).toFixed(1)}`,
        );
      }

      if (frontBootRef.current) {
        frontBootRef.current.setAttribute(
          "transform",
          `translate(${near.ankleX.toFixed(1)}, ${(near.ankleY + 1.0).toFixed(1)}) rotate(${near.bootAngleDeg.toFixed(1)})`,
        );
      }

      // Ground contact shadows tracking each chunky boot
      if (shadowFarRef.current) {
        shadowFarRef.current.setAttribute("cx", (far.ankleX + 1.4).toFixed(1));
        const lift = Math.max(0, 61.5 - far.footY);
        shadowFarRef.current.setAttribute(
          "opacity",
          Math.max(0.08, 0.22 - lift * 0.024).toFixed(2),
        );
      }
      if (shadowNearRef.current) {
        shadowNearRef.current.setAttribute("cx", (near.ankleX + 1.6).toFixed(1));
        const lift = Math.max(0, 61.5 - near.footY);
        shadowNearRef.current.setAttribute(
          "opacity",
          Math.max(0.1, 0.24 - lift * 0.024).toFixed(2),
        );
      }

      // Bent forearm swinging gently with the thick walking stick
      const armSwing = -Math.sin(p) * 3.0 * sScale;
      const handX = 41.8 + armSwing * 0.46;
      const handY = 27.0 + bob + Math.cos(p) * 0.65 * sScale;
      if (armGroupRef.current) {
        armGroupRef.current.setAttribute(
          "transform",
          `translate(${(armSwing * 0.24).toFixed(1)}, ${(bob * 0.95).toFixed(1)}) rotate(${(-Math.sin(p) * 3.2 * sScale).toFixed(1)} 29.5 21.5)`,
        );
      }

      // Thick iconic walking stick planted slightly forward of the fist (clear of chin/nose)
      const stickTipX = 47.4 - Math.sin(p) * 2.2 * sScale;
      const stickTipY = 61.8 - Math.max(0, -Math.sin(p) * 0.8 * sScale);
      const stickTopX = handX - (stickTipX - handX) * 0.22;
      const stickTopY = handY - (stickTipY - handY) * 0.22;
      if (stickRef.current) {
        stickRef.current.setAttribute("x1", stickTopX.toFixed(1));
        stickRef.current.setAttribute("y1", stickTopY.toFixed(1));
        stickRef.current.setAttribute("x2", stickTipX.toFixed(1));
        stickRef.current.setAttribute("y2", stickTipY.toFixed(1));
      }
    };

    const tick = (ts: number) => {
      const host = hostRef.current;
      const walker = walkerRef.current;
      if (!host || !walker) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      breathTime += dt;

      const isDesktop = window.innerWidth >= 768;
      const pathEl = isDesktop ? desktopPathRef.current : mobilePathRef.current;
      const vbW = isDesktop ? 1440 : 400;
      const vbH = isDesktop ? 84 : 44;

      if (pathEl) {
        const len = pathEl.getTotalLength();
        let walking = true;

        if (reduced) {
          progress = isDesktop ? 0.24 : 0.27;
          walking = false;
        } else if (pauseTimer > 0) {
          pauseTimer -= dt;
          walking = false;
        } else {
          // Slow, calm unhurried stroll (~48s across desktop, ~32s mobile)
          const speed = isDesktop ? 0.0155 : 0.022;
          progress += dir * speed * dt;
          if (progress >= maxProgress) {
            progress = maxProgress;
            dir = -1;
            pauseTimer = 2.4;
          } else if (progress <= minProgress) {
            progress = minProgress;
            dir = 1;
            pauseTimer = 2.1;
          }
        }

        const targetStride = walking ? 1 : 0.06;
        strideScale += (targetStride - strideScale) * Math.min(1, dt * 4.5);

        if (walking) {
          phase += dt * (isDesktop ? 3.8 : 4.1);
        }

        const p = pathEl.getPointAtLength(progress * len);
        const eps = 2.5;
        const pPrev = pathEl.getPointAtLength(Math.max(0, progress * len - eps));
        const pNext = pathEl.getPointAtLength(Math.min(len, progress * len + eps));
        const rect = host.getBoundingClientRect();
        const scaleX = rect.width / vbW;
        const scaleY = rect.height / vbH;

        const px = p.x * scaleX;
        const py = p.y * scaleY;
        const slopeRad = Math.atan2(
          (pNext.y - pPrev.y) * scaleY,
          (pNext.x - pPrev.x) * scaleX,
        );
        const slopeDeg = Math.max(-24, Math.min(24, (slopeRad * 180) / Math.PI));

        const leanDeg = 2.5 + (dir === 1 ? -slopeDeg * 0.14 : slopeDeg * 0.14);

        walker.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -93%) rotate(${(slopeDeg * 0.42).toFixed(1)}deg)`;
        if (dir !== lastFacing) {
          lastFacing = dir;
          setFacing(dir);
        }

        applyPose(phase, strideScale, breathTime, leanDeg);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener("change", onMq);
    };
  }, [maxProgress, minProgress]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-visible"
    >
      {/* Hidden measurement SVGs for exact curve geometry */}
      <svg viewBox="0 0 1440 84" className="sr-only">
        <path ref={desktopPathRef} d={desktopPath} />
      </svg>
      <svg viewBox="0 0 400 44" className="sr-only">
        <path ref={mobilePathRef} d={mobilePath} />
      </svg>

      {/* Articulated folk-art hiker container */}
      <div
        ref={walkerRef}
        className="absolute left-0 top-0 origin-bottom will-change-transform"
        style={{ transform: "translate3d(200px, 4px, 0) translate(-50%, -93%)" }}
      >
        <div
          className="transition-transform duration-500 ease-out"
          style={{ transform: `scaleX(${facing})` }}
        >
          <svg
            viewBox="0 0 58 66"
            className="h-[42px] w-[37px] overflow-visible drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] md:h-[48px] md:w-[42px] xl:h-[62px] xl:w-[55px]"
            fill="none"
          >
            {/* Dynamic per-foot ground contact shadows */}
            <ellipse ref={shadowFarRef} cx="19" cy="62.2" rx="6.0" ry="1.5" fill="rgba(0,0,0,0.16)" />
            <ellipse ref={shadowNearRef} cx="34" cy="62.2" rx="6.4" ry="1.6" fill="rgba(0,0,0,0.2)" />

            {/* Trailing chunky wide-legged trouser */}
            <path
              ref={backLegPathRef}
              d="M20.8 38 L14 55.8 L22.2 57.6 L29 39.8 Z"
              fill="#1E1E24"
              stroke="#1E1E24"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Trailing rounded hiking boot (separated by crisp ankle gap) */}
            <g ref={backBootRef} transform="translate(18, 58)">
              <path
                d="M-4.6 -0.8 C-5.2 -0.8 -5.4 2.4 -4.0 2.9 L3.8 2.9 C5.2 2.9 5.3 0.7 3.8 0.2 L1.0 -0.8 Z"
                fill="#1E1E24"
              />
            </g>

            {/* Crisp stencil gap separating leading leg from trailing leg mid-stride */}
            <path
              ref={frontLegGapRef}
              d="M28.8 36.6 L33.2 46.8 L34.8 56.6"
              stroke="#F5F5F5"
              strokeWidth="11.4"
              strokeLinecap="butt"
              strokeLinejoin="round"
            />
            {/* Leading chunky trouser leg (flat-cuffed with stencil hip seam & knee notch) */}
            <path
              ref={frontLegPathRef}
              d="M28.8 36.6 L33.2 46.8 L34.8 56.6"
              stroke="#151518"
              strokeWidth="8.6"
              strokeLinecap="butt"
              strokeLinejoin="round"
            />
            {/* Clean paper-colored stencil seam at hip & notch at back of knee */}
            <path
              ref={hipSeamRef}
              d="M23.6 38.4 L33.8 35.8"
              stroke="#F5F5F5"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              ref={kneeCutRef}
              d="M31.6 46.8 L28.4 48.0"
              stroke="#F5F5F5"
              strokeWidth="1.45"
              strokeLinecap="round"
            />
            {/* Leading rounded hiking boot */}
            <g ref={frontBootRef} transform="translate(34.8, 58)">
              <path
                d="M-4.8 -0.8 C-5.4 -0.8 -5.6 2.5 -4.1 3.0 L4.1 3.0 C5.6 3.0 5.7 0.7 4.0 0.2 L1.2 -0.8 Z"
                fill="#151518"
              />
            </g>

            {/* Upper body: backpack + spiral sleeping mat, barrel torso, head & cap */}
            <g ref={bodyGroupRef}>
              {/* Backpack with soft inertial lag + signature spiral bedroll coil on top */}
              <g ref={packGroupRef}>
                {/* Rounded tilted pack body */}
                <path
                  d="M14.2 19.6 L21.8 22.8 C23.2 23.4 23.6 25.0 22.8 26.8 L19.0 34.4 C18.1 36.1 16.4 36.5 14.5 35.8 L9.8 34.0 C8.2 33.4 7.7 31.8 8.4 30.1 L12.0 21.0 C12.5 19.7 13.3 19.3 14.2 19.6 Z"
                  fill="#151518"
                  stroke="#F5F5F5"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                {/* Small rolled sleeping-mat bump with crisp white spiral coil */}
                <circle
                  cx="17.8"
                  cy="19.8"
                  r="4.5"
                  fill="#151518"
                  stroke="#F5F5F5"
                  strokeWidth="1.4"
                />
                <path
                  d="M17.8 19.8 C17.8 18.8 19.1 18.7 19.2 19.8 C19.3 21.2 17.5 21.7 16.4 20.8 C15.2 19.8 15.6 17.7 17.2 17.2 C19.0 16.6 20.8 17.8 20.8 19.6"
                  fill="none"
                  stroke="#F5F5F5"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
              </g>

              {/* Barrel shirt / torso */}
              <path
                d="M25.6 19.2 C29.8 18.8 34.2 21.6 34.4 26.6 L33.8 34.6 C33.7 35.8 32.6 36.6 31.2 36.8 L24.6 37.6 C23.2 37.7 22.0 36.7 21.9 35.2 L21.4 26.2 C21.2 22.2 22.8 19.5 25.6 19.2 Z"
                fill="#151518"
                stroke="#F5F5F5"
                strokeWidth="1.55"
                strokeLinejoin="round"
              />

              {/* Short neck stub */}
              <rect
                x="26.5"
                y="15.4"
                width="4.8"
                height="4.6"
                rx="1.8"
                fill="#151518"
                stroke="#F5F5F5"
                strokeWidth="1.3"
              />

              {/* Profile head with back ear, rounded chin & prominent nose */}
              <path
                d="M27.4 8.2 C30.8 7.0 35.6 7.4 37.2 10.6 L39.2 12.6 C39.7 13.1 39.4 13.9 38.6 14.0 L37.3 14.1 C36.9 16.7 35.0 18.6 32.2 18.7 C29.6 18.8 27.6 17.2 27.0 14.8 L26.1 14.9 C24.6 15.0 24.4 12.2 25.9 11.7 L26.8 11.4 C26.6 10.2 26.7 8.8 27.4 8.2 Z"
                fill="#151518"
                stroke="#F5F5F5"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              {/* Crisp single dot eye */}
              <circle cx="34.9" cy="11.6" r="1.0" fill="#F5F5F5" />

              {/* Iconic baseball / trail cap with clean cutout gap above head */}
              <path
                d="M26.6 8.4 C27.2 3.8 33.4 2.4 36.2 5.4 L37.1 6.7 L40.6 7.1 C41.6 7.2 41.5 8.7 40.3 8.8 L35.2 8.7 C33.0 7.6 29.0 7.6 26.8 9.0 Z"
                fill="#151518"
                stroke="#F5F5F5"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </g>

            {/* Chunky thick walking stick (behind front gripping hand) */}
            <line
              ref={stickRef}
              x1="39.4"
              y1="20.6"
              x2="45.6"
              y2="61.8"
              stroke="#151518"
              strokeWidth="3.8"
              strokeLinecap="round"
            />

            {/* Bent forearm with crisp sleeve cutout & rounded fist gripping the stick */}
            <g ref={armGroupRef}>
              <path
                d="M28.4 20.6 C26.0 21.4 25.2 25.0 26.6 28.0 C27.2 29.3 28.6 30.0 30.4 30.0 L38.6 29.9 C39.3 30.6 40.7 30.7 41.7 29.9 C42.8 29.0 42.9 27.1 41.8 26.0 C40.9 25.1 39.4 25.1 38.5 25.9 L31.2 25.9 C30.6 24.4 30.8 22.8 30.5 21.6 C30.2 20.6 29.4 20.2 28.4 20.6 Z"
                fill="#151518"
                stroke="#F5F5F5"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Crisp curved short-sleeve cuff arc */}
              <path
                d="M25.4 24.6 C27.4 25.2 29.4 25.0 30.9 24.1"
                fill="none"
                stroke="#F5F5F5"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};
