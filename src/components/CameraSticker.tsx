import React, { useEffect, useRef, useState } from "react";

interface CameraStickerProps {
  /** Whether the parent Photographs band is actively hovered/focused. */
  active?: boolean;
  /** Direction Polaroids eject from the lens so they clear adjacent copy on mobile vs desktop. */
  popDirection?: "right" | "up-left";
  /** Layout & transform classes applied to the sticker wrapper. */
  className?: string;
}

// Center of the blue paper-collage star inside camera-hand-sticker.png (409x480)
const STAR_CX = "73.1%";
const STAR_CY = "26.7%";

const STAR_MASK_STYLE: React.CSSProperties = {
  WebkitMaskImage: "url('/camera-hand-star-mask.png')",
  maskImage: "url('/camera-hand-star-mask.png')",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
};

const CAMERA_POP_PHOTOS = [
  { src: "/gallery/work-01.jpg", caption: "01 / 96" },
  { src: "/gallery/work-05.jpg", caption: "05 / 96" },
  { src: "/gallery/work-10.jpg", caption: "10 / 96" },
  { src: "/gallery/work-02.jpg", caption: "02 / 96" },
  { src: "/gallery/work-08.jpg", caption: "08 / 96" },
];

/**
 * Die-cut hand-holding-camera sticker whose lens star flash cover recolors,
 * fires a crisp shutter burst, and ejects a mini Polaroid fan on interaction.
 */
const CameraSticker: React.FC<CameraStickerProps> = ({
  active = false,
  popDirection = "right",
  className = "",
}) => {
  const [selfActive, setSelfActive] = useState(false);
  const [burstSeq, setBurstSeq] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const prevEngagedRef = useRef(false);
  const tapTimerRef = useRef<number | null>(null);

  const engaged = active || selfActive;

  // Preload the tiny Polaroid pop-out stack so the first hover pops immediately
  useEffect(() => {
    CAMERA_POP_PHOTOS.forEach(({ src }) => {
      const preload = new Image();
      preload.src = src;
    });
  }, []);

  useEffect(() => {
    if (engaged && !prevEngagedRef.current) {
      setBurstSeq((s) => s + 1);
      setPhotoIdx((i) => (i + 1) % CAMERA_POP_PHOTOS.length);
    }
    prevEngagedRef.current = engaged;
  }, [engaged]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const triggerPulse = () => {
    setSelfActive(true);
    setBurstSeq((s) => s + 1);
    setPhotoIdx((i) => (i + 1) % CAMERA_POP_PHOTOS.length);
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = window.setTimeout(() => {
      setSelfActive(false);
    }, 1800);
  };

  const frontPhoto = CAMERA_POP_PHOTOS[photoIdx];
  const backPhoto = CAMERA_POP_PHOTOS[(photoIdx + 1) % CAMERA_POP_PHOTOS.length];
  const frontAnim =
    popDirection === "up-left" ? "animate-cam-photo-eject-up" : "animate-cam-photo-eject-right";
  const backAnim =
    popDirection === "up-left"
      ? "animate-cam-photo-eject-up-back"
      : "animate-cam-photo-eject-right-back";
  const polaroidSize =
    popDirection === "up-left"
      ? "w-[68px]"
      : "w-[84px] lg:w-[98px] xl:w-[114px]";

  return (
    <span
      onPointerEnter={() => setSelfActive(true)}
      onPointerLeave={() => setSelfActive(false)}
      onTouchStart={triggerPulse}
      className={`relative z-20 inline-block shrink-0 select-none ${className}`}
      style={{
        aspectRatio: "409 / 480",
      }}
    >
      {/* Polaroid photos popping straight out of the lens on hover / tap */}
      {engaged && (
        <span
          key={burstSeq}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
        >
          {/* Trailing secondary print */}
          <span
            className={`${backAnim} ${polaroidSize} absolute rounded-[2px] border border-black/20 bg-[#FFFDF8] p-1 pb-2.5 shadow-[0_12px_24px_rgba(0,0,0,0.22)]`}
            style={{ left: STAR_CX, top: STAR_CY }}
          >
            <span className="block aspect-[4/3] w-full overflow-hidden rounded-[1px] bg-neutral-200">
              <img
                src={backPhoto.src}
                alt=""
                draggable={false}
                className="h-full w-full object-cover object-center"
              />
            </span>
          </span>

          {/* Hero ejected Polaroid */}
          <span
            className={`${frontAnim} ${polaroidSize} absolute rounded-[2px] border border-black/25 bg-[#FFFDF8] p-1 pb-3 shadow-[0_16px_30px_rgba(0,0,0,0.26)]`}
            style={{ left: STAR_CX, top: STAR_CY }}
          >
            <span className="block aspect-[4/3] w-full overflow-hidden rounded-[1px] bg-neutral-200">
              <img
                src={frontPhoto.src}
                alt=""
                draggable={false}
                className="h-full w-full object-cover object-center"
              />
            </span>
            <span className="mt-1 block text-right font-mono text-[6px] font-bold uppercase tracking-[0.06em] text-black/60 xl:text-[7px]">
              {frontPhoto.caption}
            </span>
          </span>
        </span>
      )}

      {/* Isolated sticker stack so mix-blend-mode never tints the yellow band */}
      <span
        className={`relative block h-full w-full drop-shadow-[0_8px_13px_rgba(0,0,0,0.19)] ${
          engaged ? "animate-cam-star-pop" : ""
        }`}
        style={{ isolation: "isolate" }}
      >
        {/* Base die-cut halftone hand & vintage camera sticker */}
        <img
          src="/camera-hand-sticker.png"
          alt="Hand holding vintage camera sticker"
          draggable={false}
          className="block h-full w-full object-contain"
        />

        {/* Masked color-cycling tint strictly over the star flash cover (white newsprint stripes stay crisp) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
            engaged ? "opacity-95 animate-cam-star-cycle" : "opacity-0"
          }`}
          style={{
            ...STAR_MASK_STYLE,
            mixBlendMode: "color",
            animationDelay: `${-photoIdx * 0.68}s`,
          }}
        />

        {/* One-shot radial strobe flash burst expanding from the lens star on hover/tap */}
        {burstSeq > 0 && (
          <span
            key={burstSeq}
            aria-hidden="true"
            className="animate-cam-flash-burst pointer-events-none absolute z-10 h-[56%] w-[66%]"
            style={{
              left: STAR_CX,
              top: STAR_CY,
              background:
                "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,250,210,0.88) 28%, rgba(255,255,255,0.22) 58%, rgba(255,255,255,0) 76%)",
            }}
          />
        )}

        {/* Subtle twinkling lens sparkle while actively hovered */}
        {engaged && (
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="animate-cam-glint-twinkle pointer-events-none absolute z-10 h-[22%] w-[26%]"
            style={{
              left: STAR_CX,
              top: STAR_CY,
              filter: "drop-shadow(0 0 3px rgba(255,255,255,0.85))",
            }}
          >
            <path
              d="M18 1 L20.4 15.6 L35 18 L20.4 20.4 L18 35 L15.6 20.4 L1 18 L15.6 15.6 Z"
              fill="#FFFFFF"
            />
          </svg>
        )}
      </span>
    </span>
  );
};

export default CameraSticker;
