import React, { useEffect, useRef, useState } from "react";

interface AboutBadgeProps {
  /** Whether the parent About band is actively hovered/focused. */
  active?: boolean;
  /** Compact sizing for 390w mobile layout. */
  compact?: boolean;
}

const ABOUT_LABELS = [
  "B.Tech CS",
  "UI / UX",
  "Google UX",
  "IBM UX",
  "Freelance",
];

/**
 * Minimal, tactile starburst stamp for Band 03 ABOUT:
 * subtly lifts, tilts, and swaps its credential label with a crisp
 * vertical cross-fade on each hover or tap — zero extra chip clutter.
 */
const AboutBadge: React.FC<AboutBadgeProps> = ({ active = false, compact = false }) => {
  const [selfActive, setSelfActive] = useState(false);
  const [labelIdx, setLabelIdx] = useState(0);
  const prevEngagedRef = useRef(false);
  const tapTimerRef = useRef<number | null>(null);

  const engaged = active || selfActive;

  useEffect(() => {
    if (engaged && !prevEngagedRef.current) {
      setLabelIdx((i) => (i + 1) % ABOUT_LABELS.length);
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

  const handleTouch = () => {
    setSelfActive(true);
    setLabelIdx((i) => (i + 1) % ABOUT_LABELS.length);
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = window.setTimeout(() => {
      setSelfActive(false);
    }, 1600);
  };

  const label = engaged ? ABOUT_LABELS[labelIdx] : ABOUT_LABELS[0];

  return (
    <span
      onPointerEnter={() => setSelfActive(true)}
      onPointerLeave={() => setSelfActive(false)}
      onTouchStart={handleTouch}
      className="relative inline-flex select-none items-center justify-center transition-all duration-500"
      style={{
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transform: engaged
          ? "rotate(6deg) scale(1.06) translateY(-2px)"
          : "rotate(-3deg) scale(1) translateY(0)",
        filter: engaged
          ? "drop-shadow(3px 4px 0 rgba(0,0,0,0.82))"
          : "drop-shadow(0 0 0 rgba(0,0,0,0))",
      }}
    >
      <svg
        viewBox="0 0 110 64"
        className={compact ? "h-[42px] w-[82px]" : "h-[46px] w-[88px] xl:h-[58px] xl:w-[108px]"}
        aria-hidden="true"
      >
        <polygon
          points="55,2 66,14 84,8 84,22 104,26 92,38 100,52 78,50 68,62 55,52 42,62 32,50 10,52 18,38 6,26 26,22 26,8 44,14"
          fill="#C4FF72"
          stroke="#000"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
      </svg>

      {/* Masked vertical text swap on interaction */}
      <span className="pointer-events-none absolute flex h-4 items-center overflow-hidden">
        <span
          key={label}
          className={`animate-about-label-in whitespace-nowrap font-mono font-bold uppercase tracking-[0.04em] text-black ${
            compact ? "text-[6.6px]" : "text-[7.5px] xl:text-[8.5px]"
          }`}
        >
          {label}
        </span>
      </span>
    </span>
  );
};

export default AboutBadge;
