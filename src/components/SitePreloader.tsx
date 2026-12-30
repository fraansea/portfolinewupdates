import React, { useEffect, useRef, useState } from "react";

const PRELOAD_ASSETS = [
  "/mascot-purple-blank.png",
  "/camera-hand-sticker.png",
  "/camera-hand-star-mask.png",
  "/projects/function-world/mockup-cover.png",
  "/projects/miles-cash/mockup-cover.png",
  "/gallery/work-01.jpg",
  "/gallery/work-05.jpg",
];

const CURTAIN_LAYERS = [
  { color: "#FF7E4D", label: "01 WORK", align: "left-[8%]", delay: "0ms" },
  { color: "#FFF5B5", label: "02 PHOTOGRAPHS", align: "left-[40%]", delay: "70ms" },
  { color: "#CAE5F0", label: "03 ABOUT", align: "left-[14%]", delay: "140ms" },
  { color: "#F9DCED", label: "04 CONTACT", align: "left-[48%]", delay: "210ms" },
];

const STATUS_LABELS = [
  { max: 24, text: "Opening drafting desk" },
  { max: 52, text: "Placing case studies" },
  { max: 78, text: "Developing film roll" },
  { max: 97, text: "Waking the buddy" },
  { max: 100, text: "Ready to explore" },
];

const GRID_BG: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(0,0,0,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.055) 1px, transparent 1px), linear-gradient(to right, rgba(0,0,0,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.032) 1px, transparent 1px)",
  backgroundSize: "48px 48px, 48px 48px, 192px 192px, 192px 192px",
};

const STAR_MASK_STYLE: React.CSSProperties = {
  WebkitMaskImage: "url('/camera-hand-star-mask.png')",
  maskImage: "url('/camera-hand-star-mask.png')",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
};

/** Mini articulated folk-art hiker walking smoothly across the bottom progress ruler. */
const MiniHiker: React.FC<{ progress: number }> = ({ progress }) => {
  const stepPhase = (progress / 100) * Math.PI * 16;
  const swing = Math.sin(stepPhase) * 16;
  const bob = -Math.abs(Math.sin(stepPhase)) * 2.2;

  return (
    <svg
      viewBox="0 0 58 66"
      aria-hidden="true"
      className="h-[38px] w-[33px] overflow-visible md:h-[44px] md:w-[39px]"
      style={{ transform: `translateY(${bob.toFixed(1)}px)` }}
      fill="none"
    >
      <g style={{ transform: `rotate(${(-swing).toFixed(1)}deg)`, transformOrigin: "26px 37px" }}>
        <path
          d="M21.8 37.5 L21.4 55.2 L29.0 55.2 L29.6 37.5 Z"
          fill="#1F1F26"
          stroke="#1F1F26"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M19.8 57.6 C19.2 57.6 19.0 60.8 20.5 61.3 L28.4 61.3 C29.8 61.3 29.9 59.1 28.4 58.6 L25.6 57.6 Z"
          fill="#1F1F26"
        />
      </g>
      <g style={{ transform: `rotate(${swing.toFixed(1)}deg)`, transformOrigin: "28.8px 36.8px" }}>
        <path
          d="M24.2 37.0 L24.6 55.2 L32.6 55.2 L33.0 37.0 Z"
          fill="#151518"
          stroke="#F5F5F5"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M23.0 57.6 C22.4 57.6 22.2 60.9 23.7 61.4 L31.8 61.4 C33.3 61.4 33.4 59.1 31.7 58.6 L28.9 57.6 Z"
          fill="#151518"
        />
      </g>
      <path
        d="M14.2 19.6 L21.8 22.8 C23.2 23.4 23.6 25.0 22.8 26.8 L19.0 34.4 C18.1 36.1 16.4 36.5 14.5 35.8 L9.8 34.0 C8.2 33.4 7.7 31.8 8.4 30.1 L12.0 21.0 C12.5 19.7 13.3 19.3 14.2 19.6 Z"
        fill="#151518"
        stroke="#F5F5F5"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="17.8" cy="19.8" r="4.5" fill="#151518" stroke="#F5F5F5" strokeWidth="1.4" />
      <path
        d="M17.8 19.8 C17.8 18.8 19.1 18.7 19.2 19.8 C19.3 21.2 17.5 21.7 16.4 20.8 C15.2 19.8 15.6 17.7 17.2 17.2 C19.0 16.6 20.8 17.8 20.8 19.6"
        fill="none"
        stroke="#F5F5F5"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M25.6 19.2 C29.8 18.8 34.2 21.6 34.4 26.6 L33.8 34.6 C33.7 35.8 32.6 36.6 31.2 36.8 L24.6 37.6 C23.2 37.7 22.0 36.7 21.9 35.2 L21.4 26.2 C21.2 22.2 22.8 19.5 25.6 19.2 Z"
        fill="#151518"
        stroke="#F5F5F5"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="26.5" y="15.4" width="4.8" height="4.6" rx="1.8" fill="#151518" stroke="#F5F5F5" strokeWidth="1.3" />
      <path
        d="M27.4 8.2 C30.8 7.0 35.6 7.4 37.2 10.6 L39.2 12.6 C39.7 13.1 39.4 13.9 38.6 14.0 L37.3 14.1 C36.9 16.7 35.0 18.6 32.2 18.7 C29.6 18.8 27.6 17.2 27.0 14.8 L26.1 14.9 C24.6 15.0 24.4 12.2 25.9 11.7 L26.8 11.4 C26.6 10.2 26.7 8.8 27.4 8.2 Z"
        fill="#151518"
        stroke="#F5F5F5"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="34.9" cy="11.6" r="1.0" fill="#F5F5F5" />
      <path
        d="M26.6 8.4 C27.2 3.8 33.4 2.4 36.2 5.4 L37.1 6.7 L40.6 7.1 C41.6 7.2 41.5 8.7 40.3 8.8 L35.2 8.7 C33.0 7.6 29.0 7.6 26.8 9.0 Z"
        fill="#151518"
        stroke="#F5F5F5"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <line x1="40.6" y1="20.4" x2="47.2" y2="61.6" stroke="#151518" strokeWidth="3.8" strokeLinecap="round" />
      <path
        d="M28.4 20.6 C26.0 21.4 25.2 25.0 26.6 28.0 C27.2 29.3 28.6 30.0 30.4 30.0 L38.6 29.9 C39.3 30.6 40.7 30.7 41.7 29.9 C42.8 29.0 42.9 27.1 41.8 26.0 C40.9 25.1 39.4 25.1 38.5 25.9 L31.2 25.9 C30.6 24.4 30.8 22.8 30.5 21.6 C30.2 20.6 29.4 20.2 28.4 20.6 Z"
        fill="#151518"
        stroke="#F5F5F5"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M25.4 24.6 C27.4 25.2 29.4 25.0 30.9 24.1" fill="none" stroke="#F5F5F5" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
};

/** Small masked letter reveal for kinetic headline entrance. */
const KineticWord: React.FC<{ word: string; baseDelayMs: number }> = ({ word, baseDelayMs }) => (
  <span className="inline-flex overflow-hidden py-1">
    {word.split("").map((ch, idx) => (
      <span
        key={`${ch}-${idx}`}
        className="animate-preloader-letter-up inline-block"
        style={{ animationDelay: `${baseDelayMs + idx * 42}ms` }}
      >
        {ch === " " ? "\u00A0" : ch}
      </span>
    ))}
  </span>
);

type Stage = "loading" | "curtain" | "done";

/**
 * Kinetic zine collage-desk preloader:
 * - Masked letter-by-letter wordmark + spinning stamp + progress-filled giant numeral
 * - Real stickers & Polaroids (purple mascot, case study, flashing camera, photo) slap in on milestones
 * - Folk-art hiker walks across the coral ruler rail
 * - Closes with a crisp 4-color staggered filing-folder curtain sweep
 */
export const SitePreloader: React.FC = () => {
  const skipForAdmin =
    typeof window !== "undefined" && window.location.pathname.startsWith("/admin");

  const [stage, setStage] = useState<Stage>(skipForAdmin ? "done" : "loading");
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);
  const exitTimersRef = useRef<number[]>([]);

  const beginExit = (immediate = false) => {
    if (doneRef.current) return;
    doneRef.current = true;
    setProgress(100);
    if (immediate) {
      setStage("done");
      return;
    }
    const t1 = window.setTimeout(() => setStage("curtain"), 280);
    const t2 = window.setTimeout(() => setStage("done"), 1500);
    exitTimersRef.current.push(t1, t2);
  };

  useEffect(() => {
    if (skipForAdmin) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [skipForAdmin, stage]);

  useEffect(() => {
    if (stage === "done") {
      document.body.style.overflow = "";
    }
  }, [stage]);

  useEffect(() => {
    if (skipForAdmin) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      const quick = window.setTimeout(() => beginExit(true), 240);
      return () => window.clearTimeout(quick);
    }

    let loadedAssets = 0;
    const totalTasks = PRELOAD_ASSETS.length + 1;
    let realRatio = 0;
    let display = 0;
    let rafId = 0;
    let lastTs = 0;
    const startTs = performance.now();
    const minDurationMs = 2150;
    const hardCapMs = 3900;

    const markTask = () => {
      loadedAssets += 1;
      realRatio = Math.min(1, loadedAssets / totalTasks);
    };

    PRELOAD_ASSETS.forEach((src) => {
      const img = new Image();
      img.onload = markTask;
      img.onerror = markTask;
      img.src = src;
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(markTask, markTask);
    } else {
      markTask();
    }

    const tick = (ts: number) => {
      if (doneRef.current) return;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
      lastTs = ts;

      const elapsed = ts - startTs;
      const timeProgress = Math.min(1, elapsed / minDurationMs);
      const gatedTarget =
        elapsed >= hardCapMs
          ? 1
          : Math.min(timeProgress, Math.max(timeProgress * 0.65, realRatio));
      const easedTarget = gatedTarget * 100;

      display += (easedTarget - display) * Math.min(1, dt * 7.6);
      if (easedTarget >= 99.8 && elapsed >= minDurationMs) {
        display = 100;
      }

      setProgress(Math.min(100, display));

      if (display >= 99.6 && (realRatio >= 1 || elapsed >= hardCapMs) && elapsed >= minDurationMs) {
        beginExit(false);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      exitTimersRef.current.forEach((id) => window.clearTimeout(id));
      exitTimersRef.current = [];
    };
  }, [skipForAdmin]);

  if (stage === "done") return null;

  const pct = Math.round(progress);
  const status = STATUS_LABELS.find((s) => pct <= s.max)?.text ?? "Ready to explore";
  const isCurtain = stage === "curtain";

  // Eye gaze sweeps smoothly along with the walking hiker on the bottom ruler
  const eyeX = ((progress / 100) * 2 - 1) * 28;
  const eyeY = 22;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${pct} percent`}
      className="pointer-events-auto fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      {/* Drafting desk base */}
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-[#F5F5F5] px-5 py-5 text-black md:px-10 md:py-7 ${
          isCurtain ? "animate-preloader-paper-exit" : ""
        }`}
        style={{
          ...GRID_BG,
          animationDelay: isCurtain ? "480ms" : "0ms",
        }}
      >
        <div aria-hidden="true" className="zine-grain pointer-events-none absolute inset-0 opacity-75" />

        {/* Subtle corner drafting registration crosshairs */}
        <span aria-hidden="true" className="animate-preloader-spark-pulse pointer-events-none absolute left-[10%] top-[22%] font-mono text-[13px] text-black/35">
          +
        </span>
        <span
          aria-hidden="true"
          className="animate-preloader-spark-pulse pointer-events-none absolute right-[12%] top-[26%] font-mono text-[13px] text-black/35"
          style={{ animationDelay: "0.7s" }}
        >
          +
        </span>

        {/* Giant watermark counter filling bottom-to-top with ink as progress rises */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[84px] right-4 z-0 leading-none md:bottom-[78px] md:right-9"
        >
          <div className="relative font-mono text-[clamp(108px,23vw,248px)] font-bold tracking-[-0.07em] tabular-nums">
            <span
              className="block text-transparent"
              style={{ WebkitTextStroke: "1.5px rgba(0,0,0,0.12)" }}
            >
              {String(pct).padStart(2, "0")}
            </span>
            <span
              className="absolute inset-0 block overflow-hidden text-[#151518]/[0.08]"
              style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
            >
              {String(pct).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Top chrome bar */}
        <div className="relative z-20 flex items-center justify-between border-b border-black/15 pb-3.5">
          <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.05em] md:text-[12px]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#15C97B]" />
            <span className="font-semibold">Portfolio Index</span>
            <span className="hidden text-black/45 sm:inline">2026 . VER . 02</span>
          </div>

          <button
            type="button"
            onClick={() => beginExit(false)}
            className="rounded-full border border-black/25 bg-white/85 px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-black/80 transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            Skip →
          </button>
        </div>

        {/* Center kinetic zine collage stage */}
        <div
          className={`relative z-10 mx-auto flex w-full max-w-[920px] flex-1 items-center justify-center ${
            isCurtain ? "animate-preloader-exit-tuck" : ""
          }`}
        >
          {/* 1. Purple cloud mascot buddy pops in & tracks the hiker's progress! */}
          {pct >= 6 && (
            <div
              className="animate-preloader-sticker-slap absolute left-[4%] top-[8%] z-10 w-[64px] sm:left-[8%] sm:top-[10%] sm:w-[82px] md:left-[6%] md:top-[14%] md:w-[104px]"
              style={
                {
                  "--slap-from": "translate(-28px, 32px) scale(0.3) rotate(-24deg)",
                  "--slap-over": "translate(2px, -6px) scale(1.1) rotate(5deg)",
                  "--slap-to": "translate(0, 0) scale(1) rotate(-4deg)",
                } as React.CSSProperties
              }
            >
              <div className="animate-preloader-sticker-float relative">
                <img
                  src="/mascot-purple-blank.png"
                  alt=""
                  draggable={false}
                  className="block w-full select-none drop-shadow-[0_12px_16px_rgba(68,26,120,0.22)]"
                />
                {/* Live eyes watching the hiker progress across the bottom */}
                <span
                  aria-hidden="true"
                  className="animate-preloader-blink pointer-events-none absolute overflow-hidden rounded-full"
                  style={{ left: "34.1%", top: "36.7%", width: "16.4%", height: "21.6%" }}
                >
                  <span
                    className="absolute left-1/2 top-1/2 h-[54%] w-[56%] rounded-full bg-[#121216] transition-transform duration-150"
                    style={{ transform: `translate(calc(-50% + ${eyeX}%), calc(-50% + ${eyeY}%))` }}
                  >
                    <span className="absolute left-[22%] top-[18%] h-[28%] w-[28%] rounded-full bg-white" />
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="animate-preloader-blink pointer-events-none absolute overflow-hidden rounded-full"
                  style={{ left: "50.9%", top: "36.9%", width: "15.9%", height: "21.4%" }}
                >
                  <span
                    className="absolute left-1/2 top-1/2 h-[54%] w-[56%] rounded-full bg-[#121216] transition-transform duration-150"
                    style={{ transform: `translate(calc(-50% + ${eyeX}%), calc(-50% + ${eyeY}%))` }}
                  >
                    <span className="absolute left-[22%] top-[18%] h-[28%] w-[28%] rounded-full bg-white" />
                  </span>
                </span>
              </div>
            </div>
          )}

          {/* 2. Vintage camera sticker pops in at top-right with live color-cycling star flash */}
          {pct >= 24 && (
            <div
              className="animate-preloader-sticker-slap absolute right-[4%] top-[6%] z-10 w-[56px] sm:right-[7%] sm:top-[8%] sm:w-[76px] md:right-[8%] md:top-[10%] md:w-[96px]"
              style={
                {
                  "--slap-from": "translate(28px, -24px) scale(0.32) rotate(22deg)",
                  "--slap-over": "translate(-3px, 5px) scale(1.1) rotate(-8deg)",
                  "--slap-to": "translate(0, 0) scale(1) rotate(8deg)",
                } as React.CSSProperties
              }
            >
              <div
                className="relative drop-shadow-[0_10px_14px_rgba(0,0,0,0.2)]"
                style={{ isolation: "isolate", aspectRatio: "409 / 480" }}
              >
                <img
                  src="/camera-hand-sticker.png"
                  alt=""
                  draggable={false}
                  className="block h-full w-full object-contain"
                />
                <span
                  aria-hidden="true"
                  className="animate-cam-star-cycle pointer-events-none absolute inset-0 opacity-95"
                  style={{ ...STAR_MASK_STYLE, mixBlendMode: "color" }}
                />
              </div>
            </div>
          )}

          {/* 3. Real Case Study Polaroid slaps onto bottom-left */}
          {pct >= 44 && (
            <div
              className="animate-preloader-sticker-slap absolute bottom-[8%] left-[3%] z-10 w-[96px] sm:bottom-[10%] sm:left-[6%] sm:w-[126px] md:bottom-[12%] md:left-[7%] md:w-[156px]"
              style={
                {
                  "--slap-from": "translate(-44px, 38px) scale(0.4) rotate(-26deg)",
                  "--slap-over": "translate(4px, -6px) scale(1.06) rotate(-5deg)",
                  "--slap-to": "translate(0, 0) scale(1) rotate(-8deg)",
                } as React.CSSProperties
              }
            >
              <div className="relative rounded-[2px] border border-black/20 bg-[#FFFDF8] p-1.5 pb-4 shadow-[0_16px_30px_rgba(0,0,0,0.18)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-9 -translate-x-1/2 rotate-[4deg] bg-[#FFF5B5]/90 shadow-sm"
                />
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[1px] bg-neutral-100">
                  <img
                    src="/projects/function-world/mockup-cover.png"
                    alt=""
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-1 flex items-center justify-between gap-1 whitespace-nowrap font-mono text-[5.5px] font-bold uppercase tracking-[0.04em] text-black/65 sm:text-[6px] md:text-[7px]">
                  <span>01 · Work</span>
                  <span>Case 01</span>
                </div>
              </div>
            </div>
          )}

          {/* 4. Real Photography Polaroid slaps onto bottom-right */}
          {pct >= 62 && (
            <div
              className="animate-preloader-sticker-slap absolute bottom-[8%] right-[3%] z-10 w-[90px] sm:bottom-[11%] sm:right-[6%] sm:w-[118px] md:bottom-[14%] md:right-[7%] md:w-[144px]"
              style={
                {
                  "--slap-from": "translate(44px, 42px) scale(0.4) rotate(24deg)",
                  "--slap-over": "translate(-4px, -6px) scale(1.06) rotate(4deg)",
                  "--slap-to": "translate(0, 0) scale(1) rotate(7deg)",
                } as React.CSSProperties
              }
            >
              <div className="relative rounded-[2px] border border-black/20 bg-[#FFFDF8] p-1.5 pb-4 shadow-[0_16px_30px_rgba(0,0,0,0.18)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-9 -translate-x-1/2 -rotate-[5deg] bg-[#CAE5F0]/90 shadow-sm"
                />
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[1px] bg-neutral-100">
                  <img
                    src="/gallery/work-05.jpg"
                    alt=""
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-1 flex items-center justify-between gap-1 whitespace-nowrap font-mono text-[5.5px] font-bold uppercase tracking-[0.04em] text-black/65 sm:text-[6px] md:text-[7px]">
                  <span>02 · Photos</span>
                  <span>05/96</span>
                </div>
              </div>
            </div>
          )}

          {/* 5. Acid-lime starburst badge popping in on high milestone */}
          {pct >= 74 && (
            <div
              className="animate-preloader-sticker-slap pointer-events-none absolute right-[16%] top-[36%] z-0 hidden md:block"
              style={
                {
                  "--slap-from": "scale(0.1) rotate(-40deg)",
                  "--slap-over": "scale(1.16) rotate(12deg)",
                  "--slap-to": "scale(1) rotate(6deg)",
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
                <polygon
                  points="32,2 39,20 58,12 46,28 62,38 43,40 46,59 32,45 18,59 21,40 2,38 18,28 6,12 25,20"
                  fill="#C4FF72"
                  stroke="#000"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}

          {/* 6. Soft lavender sparkle star */}
          {pct >= 36 && (
            <div
              className="animate-preloader-sticker-slap pointer-events-none absolute left-[18%] top-[39%] z-0 hidden md:block"
              style={
                {
                  "--slap-from": "scale(0.1) rotate(40deg)",
                  "--slap-over": "scale(1.15) rotate(-10deg)",
                  "--slap-to": "scale(1) rotate(-6deg)",
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
                <path
                  d="M24 2 L29 19 L46 24 L29 29 L24 46 L19 29 L2 24 L19 19 Z"
                  fill="#B7A6F6"
                  stroke="#000"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}

          {/* Center headline stack + rotating circular stamp */}
          <div className="relative z-20 flex flex-col items-center text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/85 px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-black/65 shadow-sm backdrop-blur-[2px] md:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7E4D]" />
              Product · UI/UX · Branding
            </div>

            <div className="relative flex flex-col items-center">
              <h1 className="font-mono text-[clamp(36px,7.8vw,74px)] font-bold uppercase leading-[0.95] tracking-[-0.055em] text-black">
                <span className="block">
                  <KineticWord word="FRANCIS" baseDelayMs={60} />
                </span>
                <span className="block">
                  <KineticWord word="GIGI" baseDelayMs={260} />
                </span>
              </h1>

              {/* Spinning circular zine stamp clear of the top-right corner of FRANCIS */}
              <svg
                viewBox="0 0 92 92"
                aria-hidden="true"
                className="animate-preloader-stamp-spin pointer-events-none absolute -right-14 -top-7 hidden h-14 w-14 opacity-90 sm:block md:-right-[88px] md:-top-8 md:h-[74px] md:w-[74px]"
              >
                <defs>
                  <path
                    id="preloader-stamp-circle"
                    d="M46,46 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0"
                  />
                </defs>
                <circle cx="46" cy="46" r="42" fill="#FFF5B5" fillOpacity="0.88" stroke="#000" strokeWidth="1.6" />
                <text fontSize="8.3" fontWeight="700" fontFamily="Martian Mono, monospace" letterSpacing="1.6" fill="#000">
                  <textPath href="#preloader-stamp-circle">
                    ★ THRISSUR · IN · 2026 ·
                  </textPath>
                </text>
                <circle cx="46" cy="46" r="4" fill="#FF7E4D" stroke="#000" strokeWidth="1.2" />
              </svg>

              {/* Coral marker underline sweeping smoothly with loading progress */}
              <svg
                viewBox="0 0 260 18"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="mt-2 h-[11px] w-[82%] md:h-[14px]"
              >
                <path
                  d="M4 12 C 42 4, 90 16, 140 9 C 184 3, 224 14, 256 7"
                  fill="none"
                  stroke="#FF7E4D"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={Math.max(0, 100 - progress)}
                />
                <path
                  d="M4 12 C 42 4, 90 16, 140 9 C 184 3, 224 14, 256 7"
                  fill="none"
                  stroke="#000"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={Math.max(0, 100 - progress)}
                />
              </svg>

              {/* Crisp READY stamp pops right at 100% */}
              {pct >= 99 && (
                <span
                  aria-hidden="true"
                  className="animate-preloader-ready-stamp mt-3 inline-flex items-center gap-1.5 rounded-[4px] border-[1.8px] border-black bg-[#C4FF72] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-black shadow-[3px_3px_0_#000]"
                >
                  Ready · Entering →
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bottom hiker track + status row */}
        <div className="relative z-20 mx-auto w-full max-w-[920px] pt-8">
          <div className="relative w-full">
            {/* Folk-art hiker striding cleanly on top of the coral progress rail */}
            <div
              className="pointer-events-none absolute bottom-[3px] -translate-x-1/2 will-change-transform"
              style={{ left: `${Math.max(3, Math.min(97, progress))}%` }}
            >
              <MiniHiker progress={progress} />
            </div>

            {/* Progress track */}
            <div className="relative h-[6px] w-full overflow-hidden rounded-full border-[1.5px] border-black bg-white">
              <div
                className="h-full bg-[#FF7E4D] transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Footer metadata + live phase label */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.08em] text-black/60 md:text-[10.5px]">
            <span className="font-medium text-black/80">{status}…</span>
            <div className="flex items-center gap-2">
              {[
                { color: "#FF7E4D", threshold: 18 },
                { color: "#FFF5B5", threshold: 42 },
                { color: "#CAE5F0", threshold: 66 },
                { color: "#F9DCED", threshold: 88 },
              ].map((sw) => (
                <span
                  key={sw.color}
                  className="h-2 w-5 rounded-full border border-black/30 transition-all duration-300 md:w-7"
                  style={{
                    backgroundColor: pct >= sw.threshold ? sw.color : "rgba(0,0,0,0.06)",
                    transform: pct >= sw.threshold ? "scaleY(1.25)" : "scaleY(1)",
                  }}
                />
              ))}
              <span className="ml-1 font-semibold tabular-nums text-black">
                {String(pct).padStart(2, "0")}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4-color staggered filing-folder curtain sweep on exit */}
      {isCurtain && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {CURTAIN_LAYERS.map((layer, idx) => (
            <div
              key={layer.label}
              className="animate-preloader-curtain-up absolute inset-0 flex flex-col justify-start"
              style={{
                zIndex: 10 + idx,
                animationDelay: layer.delay,
                filter: "drop-shadow(0 -8px 18px rgba(0,0,0,0.14))",
              }}
            >
              <div className={`relative ${layer.align} h-[30px] w-[150px] md:h-[38px] md:w-[214px]`}>
                <svg viewBox="0 0 214 38" preserveAspectRatio="none" className="block h-full w-full">
                  <path
                    d="M0 38 C16 38 18 4 36 4 L178 4 C196 4 198 38 214 38 Z"
                    fill={layer.color}
                  />
                </svg>
                <span className="absolute inset-x-0 bottom-1.5 text-center font-mono text-[9px] font-medium uppercase tracking-[0.06em] text-black/85 md:text-[11px]">
                  {layer.label}
                </span>
              </div>
              <div className="-mt-[1px] flex-1" style={{ backgroundColor: layer.color }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
