import React, { useEffect, useRef, useState } from "react";
import { playTick } from "@/lib/zineSound";

interface PurpleMascotProps {
  /** Subtle mouse parallax offsets (-7..7 X, -5..5 Y) from the home desk */
  parallax?: { x: number; y: number };
}

const BUDDY_LINES = [
  "Hi! I'm Fran's buddy",
  "Drag the grid above ✦",
  "Watch the hiker climb!",
  "Tap 01 Work below ↓",
];

// Exact eye socket ovals measured from /mascot-purple-blank.png (560×518)
const SOCKETS = [
  { left: "34.1%", top: "36.7%", width: "16.4%", height: "21.6%" },
  { left: "50.9%", top: "36.9%", width: "15.9%", height: "21.4%" },
];

// Exact bottom cloud lobe centers measured from /mascot-purple-blank.png (560×518)
const LOBE_SHADOWS = [
  { left: "24.8%", width: "20%", opacity: 0.34 },
  { left: "51.2%", width: "22%", opacity: 0.42 },
  { left: "73.7%", width: "17%", opacity: 0.32 },
];

/**
 * Interactive 3D purple cloud mascot perched on the 01 WORK shelf.
 * Features live smooth cursor-tracking glossy 3D pupils, natural blinking eyelids,
 * gentle breathing squash-and-stretch, cursor parallax tilt, and click-to-hop speech bubbles.
 */
export const PurpleMascot: React.FC<PurpleMascotProps> = ({
  parallax = { x: 0, y: 0 },
}) => {
  const mascotRef = useRef<HTMLButtonElement>(null);
  const leftPupilRef = useRef<HTMLSpanElement>(null);
  const rightPupilRef = useRef<HTMLSpanElement>(null);
  const [hopping, setHopping] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const bubbleTimerRef = useRef<number | null>(null);

  // Smooth spring-lerped live eye tracking against cursor coordinates
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let targetX = -0.35; // gentle default glance up-left toward the hiker & grid
    let targetY = -0.32;
    let curX = targetX;
    let curY = targetY;
    let lastMouseTime = 0;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      const btn = mascotRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.47;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      // Responsive falloff so nearby cursor movement feels super alive & expressive
      const strength = Math.min(1, dist / 210);
      const angle = Math.atan2(dy, dx);
      targetX = Math.cos(angle) * strength;
      targetY = Math.sin(angle) * strength;
      lastMouseTime = performance.now();
    };

    const handleLeave = () => {
      targetX = -0.2;
      targetY = -0.15;
    };

    const tick = (ts: number) => {
      // Subtle curious idle gaze drift after 3.2s with no mouse movement (great on mobile too!)
      if (!mq.matches && ts - lastMouseTime > 3200) {
        targetX = Math.sin(ts * 0.00055) * 0.58;
        targetY = Math.cos(ts * 0.00038) * 0.34 - 0.12;
      }

      const ease = mq.matches ? 1 : 0.14;
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;

      // Clamp neatly inside the sclera socket oval (horizontal ±22%, vertical ±20%)
      const tx = curX * 22;
      const ty = curY * 20;
      const transform = `translate(calc(-50% + ${tx.toFixed(2)}%), calc(-50% + ${ty.toFixed(2)}%))`;

      if (leftPupilRef.current) leftPupilRef.current.style.transform = transform;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = transform;

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  // Periodic natural eyelid blinks (with occasional double-blink)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let timer: number | null = null;
    let openTimer: number | null = null;

    const scheduleBlink = (delayMs: number, double = false) => {
      timer = window.setTimeout(() => {
        setBlinking(true);
        openTimer = window.setTimeout(() => {
          setBlinking(false);
          if (double) {
            scheduleBlink(170, false);
          } else {
            scheduleBlink(2800 + Math.random() * 2600, Math.random() < 0.22);
          }
        }, 135);
      }, delayMs);
    };

    scheduleBlink(2400);
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      if (openTimer !== null) window.clearTimeout(openTimer);
      if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const handleTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    playTick(680);
    setHopping(false);
    window.requestAnimationFrame(() => setHopping(true));
    setLineIdx((i) => (i + 1) % BUDDY_LINES.length);
    setShowBubble(true);
    if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setShowBubble(false), 2800);
  };

  const bubbleVisible = hovered || showBubble;
  const tiltDeg = parallax.x * 0.45;
  const shiftX = parallax.x * 0.35;
  const shiftY = parallax.y * 0.2;

  return (
    <div className="pointer-events-none absolute bottom-[2px] right-[4%] z-30 flex flex-col items-center md:bottom-[3px] md:right-[6.5%] xl:bottom-[4px] xl:right-[8%]">
      {/* Cute floating speech bubble on hover or click (stays above head even mid-hop) */}
      <div
        aria-live="polite"
        className={`pointer-events-none relative z-20 mb-2 whitespace-nowrap rounded-full border-[1.5px] border-black bg-[#FFFEFA] px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-[0.04em] text-black shadow-[2px_3px_0_#000] transition-all duration-300 md:mb-3 md:px-3 md:text-[9px] ${
          bubbleVisible
            ? `${hopping ? "-translate-y-6" : "translate-y-0"} scale-100 opacity-100`
            : "translate-y-2 scale-90 opacity-0"
        }`}
      >
        {BUDDY_LINES[lineIdx]}
      </div>

      {/* Character + grounded multi-layer studio shadow wrapper */}
      <div className="relative flex flex-col items-center">
        {/* Realistic 3-layer ground shadow resting strictly on the coral shelf */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-4px] left-1/2 z-0 h-[13px] w-[108%] -translate-x-1/2 md:bottom-[-5px] md:h-[15px]"
          style={{
            transform: `translate3d(calc(-50% + ${(shiftX * 0.85).toFixed(2)}px), 0, 0)`,
            transition: "transform 0.35s ease-out",
          }}
        >
          <div
            className={`relative h-full w-full ${
              hopping ? "animate-mascot-shadow-hop" : "animate-mascot-shadow-breathe"
            }`}
          >
            {/* Layer 1: Wide soft directional ambient shadow cast gently rightwards */}
            <span
              className="absolute inset-x-[-2%] bottom-[1px] top-[2px] block rounded-full blur-[4px]"
              style={{
                background:
                  "radial-gradient(ellipse at 52% 55%, rgba(45, 22, 62, 0.28) 0%, rgba(74, 34, 62, 0.14) 55%, rgba(0, 0, 0, 0) 78%)",
              }}
            />

            {/* Layer 2: Soft core ellipse connecting the three bottom lobes */}
            <span
              className="absolute bottom-[3px] left-[16%] right-[14%] block h-[6px] rounded-full blur-[2px]"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 50%, rgba(36, 16, 48, 0.26) 0%, rgba(36, 16, 48, 0) 75%)",
              }}
            />

            {/* Layer 3: Crisp tight ambient-occlusion contact shadows directly under each of the 3 cloud lobes */}
            {LOBE_SHADOWS.map((lobe, idx) => (
              <span
                key={idx}
                className="absolute bottom-[4px] block h-[3.5px] -translate-x-1/2 rounded-full blur-[0.9px] md:bottom-[5px] md:h-[4px]"
                style={{
                  left: lobe.left,
                  width: lobe.width,
                  background: `radial-gradient(ellipse at 50% 50%, rgba(28, 12, 38, ${lobe.opacity}) 0%, rgba(28, 12, 38, 0) 82%)`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Interactive mascot character button */}
        <button
          ref={mascotRef}
          type="button"
          onClick={handleTap}
          onMouseEnter={() => {
            setHovered(true);
            playTick(590);
          }}
          onMouseLeave={() => setHovered(false)}
          aria-label="Say hi to Francis's purple mascot buddy"
          className="pointer-events-auto relative z-10 cursor-pointer select-none bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          style={{
            transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${tiltDeg}deg)`,
            transition: "transform 0.35s ease-out",
          }}
        >
          <div
            onAnimationEnd={() => setHopping(false)}
            className={`relative ${hopping ? "animate-mascot-hop" : "animate-mascot-breathe"}`}
            style={{ transformOrigin: "center bottom" }}
          >
            {/* Base 3D sculpted purple cloud with photorealistic blank sclera sockets */}
            <img
              src="/mascot-purple-blank.png"
              alt="Cute purple cloud character mascot"
              draggable={false}
              className="block h-auto w-[64px] select-none transition-transform duration-300 hover:scale-[1.03] md:w-[90px] xl:w-[116px]"
              style={{
                filter: "drop-shadow(0 1px 2px rgba(48, 22, 74, 0.14))",
              }}
            />

            {/* Live cursor-tracking glossy 3D pupils + natural blinking eyelids */}
            {SOCKETS.map((sock, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                className="pointer-events-none absolute overflow-hidden rounded-[50%]"
                style={{
                  left: sock.left,
                  top: sock.top,
                  width: sock.width,
                  height: sock.height,
                }}
              >
                {/* Moving glossy pupil */}
                <span
                  ref={idx === 0 ? leftPupilRef : rightPupilRef}
                  className="absolute left-1/2 top-1/2 block h-[58%] w-[52%] rounded-[50%] will-change-transform"
                  style={{
                    transform: "translate(-50%, -50%)",
                    background:
                      "radial-gradient(circle at 38% 35%, #2B2B31 0%, #09090B 60%, #000000 100%)",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.35)",
                  }}
                >
                  {/* Main crisp glossy 3D catchlight */}
                  <span className="absolute left-[18%] top-[14%] block h-[24%] w-[28%] rounded-full bg-white/95" />
                  {/* Subtle secondary bounce dot */}
                  <span className="absolute bottom-[18%] right-[20%] block h-[10%] w-[12%] rounded-full bg-white/45" />
                </span>

                {/* Smooth natural lavender upper eyelid blink */}
                <span
                  className="absolute inset-x-[-2px] top-[-2px] block rounded-b-[45%] transition-transform duration-100 ease-in-out"
                  style={{
                    height: "108%",
                    background:
                      "linear-gradient(180deg, #AA7AE8 0%, #9964E2 70%, #864FD4 100%)",
                    transform: blinking ? "translateY(0%)" : "translateY(-104%)",
                  }}
                />
              </span>
            ))}
          </div>
        </button>
      </div>
    </div>
  );
};
