import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { playTick } from "@/lib/zineSound";
import { GridShootingStars } from "@/components/GridShootingStars";
import { FolderWalker } from "@/components/FolderWalker";
import { PurpleMascot } from "@/components/PurpleMascot";
import CameraSticker from "@/components/CameraSticker";
import ContactSticker from "@/components/ContactSticker";
import AboutBadge from "@/components/AboutBadge";

const HOME_STAR_PALETTE = [
  "24, 24, 28", // Charcoal Ink
  "82, 82, 90", // Graphite
  "128, 128, 136", // Soft Pencil Grey
];

const HOME_GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(0,0,0,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.055) 1px, transparent 1px), linear-gradient(to right, rgba(0,0,0,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.032) 1px, transparent 1px)",
  backgroundSize: "48px 48px, 48px 48px, 192px 192px, 192px 192px",
};

const WORK_PRINTS = [
  "/projects/function-world/mockup-cover.png",
  "/projects/miles-cash/mockup-cover.png",
  "/projects/plank/mockup-cover.png",
  "/projects/the-side-dish/mockup-cover.png",
];

type PopKind =
  | { kind: "image"; src: string; label: string; to: string; shape?: "wide" | "tall" }
  | {
      kind: "shape";
      variant: "starburst" | "lime-spark" | "pink-flower" | "blue-globe" | "coral-diamond" | "yellow-pill";
      label?: string;
    };

const POP_DECK: PopKind[] = [
  { kind: "image", src: "/projects/function-world/mockup-cover.png", label: "FunctionWorld", to: "/projects/function-world", shape: "wide" },
  { kind: "shape", variant: "starburst" },
  { kind: "image", src: "/projects/servease/scene-phones.png", label: "ServEase", to: "/projects/project_1771084172113_obj8ikw", shape: "wide" },
  { kind: "shape", variant: "lime-spark" },
  { kind: "image", src: "/projects/studio-aoi/home-full.png", label: "Studio Aoi", to: "/projects/studioaoi", shape: "wide" },
  { kind: "shape", variant: "pink-flower" },
  { kind: "image", src: "/gallery/work-01.jpg", label: "Photo · 01", to: "/gallery", shape: "tall" },
  { kind: "shape", variant: "yellow-pill", label: "UI / UX" },
  { kind: "image", src: "/projects/miles-cash/mockup-cover.png", label: "Miles / Cash", to: "/projects/miles-cash", shape: "wide" },
  { kind: "shape", variant: "blue-globe" },
  { kind: "image", src: "/projects/the-side-dish/mockup-cover.png", label: "The Side Dish", to: "/projects/the-side-dish", shape: "wide" },
  { kind: "shape", variant: "coral-diamond" },
  { kind: "image", src: "/projects/plank/mockup-cover.png", label: "Plank", to: "/projects/plank", shape: "wide" },
  { kind: "image", src: "/gallery/work-02.jpg", label: "Photo · 02", to: "/gallery", shape: "tall" },
];

const GRID_SLOTS = [
  { x: 16, y: 54, rot: -9 },
  { x: 30, y: 46, rot: 6 },
  { x: 46, y: 54, rot: -5 },
  { x: 74, y: 48, rot: 8 },
  { x: 87, y: 56, rot: -7 },
  { x: 24, y: 58, rot: 10 },
  { x: 38, y: 44, rot: -8 },
  { x: 66, y: 54, rot: 7 },
  { x: 81, y: 44, rot: -6 },
  { x: 11, y: 48, rot: 5 },
  { x: 90, y: 48, rot: 11 },
  { x: 54, y: 44, rot: -11 },
];

interface GridPopItem {
  id: number;
  entry: PopKind;
  x: number;
  y: number;
  rot: number;
  isStatic?: boolean;
}

const AVATAR_URL =
  "https://cdn.builder.io/api/v1/image/assets/75b8460b6ce84d6296a26b9d9db8bac5/b284fec22e4056f40d299282ece95dba8a6e297f?placeholderIfAbsent=true";

const ZinePopShape: React.FC<{ variant: Extract<PopKind, { kind: "shape" }>["variant"]; label?: string }> = ({
  variant,
  label,
}) => {
  if (variant === "starburst") {
    return (
      <svg viewBox="0 0 80 80" className="h-12 w-12 drop-shadow-[3px_4px_0_rgba(0,0,0,0.85)] sm:h-14 sm:w-14" aria-hidden="true">
        <path
          d="M40 3l7 24 22-13-11 21 20 8-22 6 10 21-22-12-4 20-7-21-21 12 10-21-21-6 20-8-11-21 22 13L40 3z"
          fill="#AFAEEF"
          stroke="#000"
          strokeWidth="2"
        />
      </svg>
    );
  }
  if (variant === "lime-spark") {
    return (
      <svg viewBox="0 0 72 72" className="h-11 w-11 drop-shadow-[3px_3px_0_rgba(0,0,0,0.85)] sm:h-12 sm:w-12" aria-hidden="true">
        <path
          d="M36 4 L43 29 L68 36 L43 43 L36 68 L29 43 L4 36 L29 29 Z"
          fill="#C4FF72"
          stroke="#000"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (variant === "pink-flower") {
    return (
      <svg viewBox="0 0 72 72" className="h-11 w-11 drop-shadow-[3px_3px_0_rgba(0,0,0,0.85)] sm:h-12 sm:w-12" aria-hidden="true">
        <path
          d="M36 8 C 44 8, 46 20, 42 26 C 48 22, 60 24, 60 32 C 60 40, 48 42, 42 38 C 46 44, 48 56, 40 60 C 32 64, 28 52, 32 44 C 26 48, 14 48, 12 40 C 10 32, 22 30, 28 32 C 24 26, 22 14, 30 10 C 32 9, 34 8, 36 8 Z"
          fill="#FFD6EC"
          stroke="#000"
          strokeWidth="2"
        />
        <circle cx="36" cy="35" r="7" fill="#FFF5B5" stroke="#000" strokeWidth="2" />
      </svg>
    );
  }
  if (variant === "blue-globe") {
    return (
      <svg viewBox="0 0 68 48" className="h-9 w-12 drop-shadow-[3px_3px_0_rgba(0,0,0,0.85)] sm:h-10 sm:w-14" aria-hidden="true">
        <ellipse cx="34" cy="24" rx="30" ry="20" fill="#CAE5F0" stroke="#000" strokeWidth="2.2" />
        <ellipse cx="34" cy="24" rx="13" ry="20" fill="none" stroke="#000" strokeWidth="1.8" />
        <line x1="4" y1="24" x2="64" y2="24" stroke="#000" strokeWidth="1.8" />
      </svg>
    );
  }
  if (variant === "coral-diamond") {
    return (
      <div className="flex h-10 w-10 rotate-45 items-center justify-center rounded-[8px] border-2 border-black bg-[#FF7E4D] shadow-[3px_3px_0_#000]">
        <span className="-rotate-45 font-mono text-[9px] font-bold uppercase text-black">✦</span>
      </div>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border-2 border-black bg-[#FFF5B5] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-black shadow-[3px_3px_0_#000]">
      {label || "Craft"}
    </span>
  );
};

/** Hand-drawn wavy underline that wipes in on hover */
const SquiggleUnderline: React.FC<{ color?: string }> = ({ color = "#000" }) => (
  <svg
    viewBox="0 0 220 18"
    preserveAspectRatio="none"
    aria-hidden="true"
    className="zine-underline pointer-events-none absolute -bottom-1.5 left-[-5%] h-[10px] w-[110%] md:-bottom-2 md:h-[12px]"
  >
    <path
      d="M2 12 C 32 4, 58 16, 92 9 C 126 3, 156 15, 190 8 C 202 6, 212 9, 218 7"
      fill="none"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

const WORK_TOP_DESKTOP =
  "M0 80 L122 80 C 176 80, 184 4, 240 4 L668 4 C 724 4, 732 80, 786 80 L1440 80";
const WORK_TOP_MOBILE =
  "M0 40 L20 40 C 34 40, 36 4, 52 4 L158 4 C 174 4, 176 40, 190 40 L400 40";

/** Reusable curved filing-folder tab SVG matching exact Figma 390w & 1440w geometry */
const FolderTabBump: React.FC<{
  color: string;
  align: "left" | "right";
  wide?: boolean;
  mobileStep: 0 | 1 | 2 | 3;
  overlay?: React.ReactNode;
}> = ({ color, align, wide = false, mobileStep, overlay }) => {
  // Exact diagonal cascade from Figma 390w default (node 1:1220)
  const mobilePaths: Record<0 | 1 | 2 | 3, string> = {
    0: "M0 44 L0 40 L20 40 C 34 40, 36 4, 52 4 L158 4 C 174 4, 176 40, 190 40 L400 40 L400 44 Z",
    1: "M0 44 L0 40 L60 40 C 74 40, 76 4, 92 4 L250 4 C 266 4, 268 40, 282 40 L400 40 L400 44 Z",
    2: "M0 44 L0 40 L142 40 C 156 40, 158 4, 174 4 L288 4 C 304 4, 306 40, 320 40 L400 40 L400 44 Z",
    3: "M0 44 L0 40 L200 40 C 214 40, 216 4, 232 4 L356 4 C 370 4, 372 40, 386 40 L400 40 L400 44 Z",
  };

  return (
    <div className="relative h-[40px] w-full md:h-[58px] xl:h-[82px]">
      <div className="h-full w-full overflow-hidden">
        {/* Exact Figma 1440w curve proportions */}
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden h-full w-full md:block"
          style={{ transform: align === "right" ? "scaleX(-1)" : undefined }}
        >
          <path
            d={
              wide
                ? "M0 84 L0 80 L118 80 C 172 80, 180 4, 236 4 L728 4 C 784 4, 792 80, 846 80 L1440 80 L1440 84 Z"
                : "M0 84 L0 80 L122 80 C 176 80, 184 4, 240 4 L668 4 C 724 4, 732 80, 786 80 L1440 80 L1440 84 Z"
            }
            fill={color}
          />
        </svg>
        {/* Mobile 4-step diagonal cascade */}
        <svg
          viewBox="0 0 400 44"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-full w-full md:hidden"
        >
          <path d={mobilePaths[mobileStep]} fill={color} />
        </svg>
      </div>
      {overlay}
    </div>
  );
};

/** Hand-drawn oval loop around location text matching Figma (1:307 & 1:1220) */
const LocationLoop: React.FC = () => (
  <span className="relative inline-flex items-center px-7 py-2 md:px-8 md:py-2.5">
    <svg
      viewBox="0 0 220 42"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path
        d="M18 22 C 20 6, 184 4, 208 18 C 220 27, 204 37, 118 38 C 48 39, 4 33, 6 22 C 8 11, 56 8, 144 10"
        fill="none"
        stroke="#000"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
    <span className="whitespace-nowrap font-mono text-[9.5px] font-normal uppercase tracking-[0.1em] text-black md:text-[11px]">
      Thrissur — India
    </span>
  </span>
);

/** Double airmail postage stamp matching Figma 04 Contact */
const DualStamp: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div
    className={`relative flex rotate-[6deg] items-stretch border-2 border-dashed border-black/30 bg-white shadow-[0_6px_14px_rgba(0,0,0,0.09)] transition-transform duration-300 group-hover:rotate-[2deg] ${
      compact ? "text-[5.5px]" : "text-[6.5px]"
    }`}
  >
    {/* Left perforated stamp: circular pixel seal */}
    <div className={`flex flex-col items-center justify-center border-r border-dashed border-black/25 ${compact ? "px-2 py-1.5" : "px-3 py-2.5"}`}>
      <div className={`flex items-center justify-center rounded-full border-2 border-dashed border-black/80 ${compact ? "h-7 w-7" : "h-10 w-10"}`}>
        <span className="text-center font-mono font-bold uppercase leading-none text-black">
          FG
          <br />
          <span className="text-[4.5px] font-normal">2026</span>
        </span>
      </div>
    </div>
    {/* Right perforated stamp: Say Hello / India */}
    <div className={`flex flex-col justify-between ${compact ? "px-2 py-1.5" : "px-3 py-2.5"}`}>
      <div className="font-mono font-bold uppercase leading-[1.2] tracking-[0.04em] text-black">
        Say Hello
        <br />
        <span className="font-normal text-black/60">Kerala · IN</span>
      </div>
      <div className="mt-1.5 flex h-1.5 w-full overflow-hidden">
        <span className="w-1/3 bg-[#FF7E4D]" />
        <span className="w-1/3 bg-black" />
        <span className="w-1/3 bg-[#AFAEEF]" />
      </div>
    </div>
  </div>
);

function getBandShift(idx: number, hovered: number | null): string {
  if (hovered === null) return "translate3d(0, 0px, 0)";
  if (idx === hovered) return "translate3d(0, -18px, 0)";
  if (idx < hovered) return "translate3d(0, 0px, 0)";
  return "translate3d(0, 12px, 0)";
}

const SHOW_FOLDER_WALKER = false;

export const Index: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [scrollCount, setScrollCount] = useState(0);
  const [popItems, setPopItems] = useState<GridPopItem[]>([]);
  const [popsExiting, setPopsExiting] = useState(false);
  const popSeqRef = useRef(0);
  const popIdRef = useRef(10);
  const lastSpawnRef = useRef(0);
  const lastDragPointRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);
  const deskRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const popsExitingRef = useRef(false);
  const [time, setTime] = useState(() =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date()),
  );

  const cancelExit = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (popsExitingRef.current) {
      popsExitingRef.current = false;
      setPopsExiting(false);
    }
  }, []);

  const startExit = useCallback(() => {
    if (popsExitingRef.current) return;
    popsExitingRef.current = true;
    setPopsExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      popsExitingRef.current = false;
      setPopsExiting(false);
      setPopItems([]);
    }, 540);
  }, []);

  const clearPopsNow = useCallback(() => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    startExit();
  }, [startExit]);

  const scheduleIdleClear = useCallback(
    (delayMs = 350) => {
      cancelExit();
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = window.setTimeout(() => {
        idleTimerRef.current = null;
        startExit();
      }, delayMs);
    },
    [cancelExit, startExit],
  );

  const spawnPop = useCallback(
    (count = 1, customCoords?: { x: number; y: number }, clearAfterMs = 350) => {
      const newItems: GridPopItem[] = [];
      for (let i = 0; i < count; i++) {
        const idx = popSeqRef.current;
        const slot = GRID_SLOTS[idx % GRID_SLOTS.length];
        const entry = POP_DECK[idx % POP_DECK.length];
        popSeqRef.current += 1;
        const id = popIdRef.current++;
        const jitterX = ((idx * 7) % 7) - 3;
        const jitterY = ((idx * 5) % 7) - 3;
        newItems.push({
          id,
          entry,
          x: customCoords ? customCoords.x : slot.x + jitterX,
          y: customCoords ? customCoords.y : slot.y + jitterY,
          rot: slot.rot + ((idx % 3) - 1) * 3,
        });
      }

      scheduleIdleClear(clearAfterMs);
      setScrollCount((c) => c + count);
      setPopItems((prev) => [...prev, ...newItems].slice(-10));
      playTick(430 + ((popSeqRef.current % 6) * 45));
    },
    [scheduleIdleClear],
  );

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2 && Math.abs(e.deltaX) < 2) return;
      scheduleIdleClear(350);
      const now = Date.now();
      if (now - lastSpawnRef.current < 130) return;
      lastSpawnRef.current = now;
      spawnPop(Math.abs(e.deltaY) > 36 ? 2 : 1, undefined, 350);
    };

    const handleScroll = () => {
      scheduleIdleClear(350);
    };

    const handleBlur = () => {
      clearPopsNow();
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("blur", handleBlur);
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
    };
  }, [clearPopsNow, scheduleIdleClear, spawnPop]);

  useEffect(() => {
    const slideId = window.setInterval(() => {
      setSlideIdx((i) => (i + 1) % WORK_PRINTS.length);
      setFlashKey((k) => k + 1);
    }, 2600);
    const clockId = window.setInterval(() => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    }, 15000);
    return () => {
      window.clearInterval(slideId);
      window.clearInterval(clockId);
    };
  }, []);

  const handleDeskMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const px = e.clientX / window.innerWidth - 0.5;
    const py = e.clientY / window.innerHeight - 0.5;
    setParallax({ x: px * 12, y: py * 8 });
  };

  return (
    <div
      onMouseMove={handleDeskMove}
      onMouseLeave={() => {
        setHovered(null);
        setParallax({ x: 0, y: 0 });
      }}
      className="relative flex min-h-[calc(100svh-64px)] w-full flex-col justify-end overflow-x-clip bg-[#F5F5F5] md:h-[calc(100svh-76px)] md:overflow-hidden"
    >
      {/* Paper grain overlay kept separate so the drifting drafting grid stays crisp */}
      <div
        aria-hidden="true"
        className="zine-grain pointer-events-none absolute inset-0 z-0 opacity-75"
      />

      {/* Subtle drifting 48px/192px drafting grid + locked streaks, nodes & ticks */}
      <GridShootingStars
        gridSize={48}
        gridStyle={HOME_GRID_STYLE}
        palette={HOME_STAR_PALETTE}
        count={6}
        nodeCount={8}
        tickCount={5}
        horizontalBias={0.62}
        focusRef={deskRef}
        focusBottomBleed={52}
        className="z-[1]"
      />

      {/* Upper gridded desk zone (~204px mobile / ~184–220px desktop) */}
      <div
        ref={deskRef}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("a")) return;
          didDragRef.current = false;
          lastDragPointRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "touch") return;
          const isPressDrag = e.buttons === 1;
          if (!isPressDrag && (e.target as HTMLElement).closest("a")) return;

          const last = lastDragPointRef.current;
          if (!last) {
            lastDragPointRef.current = { x: e.clientX, y: e.clientY };
            return;
          }

          const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y);
          if (dist > 3) {
            scheduleIdleClear(350);
          }
          const minDist = isPressDrag ? 68 : 145;
          const minDelay = isPressDrag ? 110 : 240;
          const now = Date.now();
          if (dist < minDist || now - lastSpawnRef.current < minDelay) return;

          if (isPressDrag) didDragRef.current = true;
          lastDragPointRef.current = { x: e.clientX, y: e.clientY };
          lastSpawnRef.current = now;

          const rect = e.currentTarget.getBoundingClientRect();
          const x = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
          const y = Math.min(72, Math.max(24, ((e.clientY - rect.top) / rect.height) * 100));
          spawnPop(1, { x, y }, 350);
        }}
        onPointerUp={() => {
          scheduleIdleClear(260);
        }}
        onPointerLeave={() => {
          lastDragPointRef.current = null;
          clearPopsNow();
        }}
        onClick={(e) => {
          if (didDragRef.current) {
            didDragRef.current = false;
            return;
          }
          const rect = e.currentTarget.getBoundingClientRect();
          const x = Math.min(90, Math.max(10, ((e.clientX - rect.left) / rect.width) * 100));
          const y = Math.min(72, Math.max(24, ((e.clientY - rect.top) / rect.height) * 100));
          spawnPop(1, { x, y }, 550);
        }}
        onTouchMove={() => {
          scheduleIdleClear(350);
          const now = Date.now();
          if (now - lastSpawnRef.current < 160) return;
          lastSpawnRef.current = now;
          spawnPop(1, undefined, 350);
        }}
        onTouchEnd={() => {
          scheduleIdleClear(260);
        }}
        className="relative z-[5] flex min-h-[138px] w-full flex-1 cursor-crosshair select-none flex-col justify-between px-4 pb-2 pt-2.5 active:cursor-grabbing md:min-h-0 md:px-10 md:pb-2 md:pt-3 lg:px-[6.3%]"
      >
        {/* Top desk metadata strip */}
        <div className="pointer-events-none relative z-20 flex w-full flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black bg-[#FFFEFA] px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.07em] text-black shadow-[2px_2px_0_#000] md:px-3 md:text-[9.5px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for projects
            </span>
            <span className="hidden rounded-full border border-black/25 bg-white/85 px-2.5 py-1 font-mono text-[9px] tabular-nums text-black/70 sm:inline-flex">
              IST {time}
            </span>
            <span className="inline-flex items-center rounded-full border border-black/20 bg-white/80 px-2.5 py-1 font-mono text-[8.5px] font-medium uppercase tracking-[0.06em] text-black/65">
              {scrollCount > 0 ? `Popped ${scrollCount}` : "Scroll / drag grid ↕"}
            </span>
          </div>

          <div
            className="hidden items-center gap-2 lg:flex"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: "transform 0.35s ease-out",
            }}
          >
            <p className="animate-zine-float max-w-[235px] text-right font-hand text-[19px] leading-[1.08] text-black/55">
              “Scroll or drag on the grid to pop works &amp; shapes.”
            </p>
            <svg viewBox="0 0 36 44" className="h-7 w-5 text-black/40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M22 4 C 14 14, 12 24, 16 38" />
              <path d="M10 31 L 16 39 L 23 31" />
            </svg>
          </div>
        </div>

        {/* Dedicated pop-up zone strictly below status pills */}
        <div className="pointer-events-none relative min-h-[96px] w-full flex-1 overflow-visible md:min-h-[82px]">
          {popItems.map((pop, idx) => {
            const style: React.CSSProperties = {
              left: `${pop.x}%`,
              top: `${pop.y}%`,
              ["--pop-rot" as string]: `${pop.rot}deg`,
              animationDelay: popsExiting ? `${Math.min(idx * 22, 110)}ms` : undefined,
              transform: pop.isStatic
                ? `translate(-50%, -50%) rotate(${pop.rot}deg)`
                : undefined,
            };

            if (pop.entry.kind === "shape") {
              return (
                <div
                  key={pop.id}
                  style={style}
                  className={`pointer-events-none absolute z-10 select-none ${
                    pop.isStatic
                      ? "opacity-95"
                      : popsExiting
                        ? "zine-grid-pop-exit"
                        : "zine-grid-pop"
                  }`}
                >
                  <div className={pop.isStatic ? "animate-zine-float" : undefined}>
                    <ZinePopShape variant={pop.entry.variant} label={pop.entry.label} />
                  </div>
                </div>
              );
            }

            const widthClass =
              pop.entry.shape === "tall"
                ? "w-[74px] sm:w-[86px]"
                : "w-[114px] sm:w-[130px]";
            const ratioClass =
              pop.entry.shape === "tall" ? "aspect-[3/4]" : "aspect-[16/10]";

            return (
              <Link
                key={pop.id}
                to={pop.entry.to}
                draggable={false}
                onClick={(e) => {
                  e.stopPropagation();
                  playTick(600);
                }}
                style={style}
                className={`absolute z-10 block overflow-hidden rounded-[6px] border-[1.5px] border-black bg-[#FFFEFA] p-1 shadow-[4px_5px_0_rgba(0,0,0,0.85)] transition-shadow hover:z-30 hover:shadow-[6px_7px_0_#000] ${widthClass} ${
                  popsExiting ? "pointer-events-none" : "pointer-events-auto"
                } ${
                  pop.isStatic
                    ? "opacity-95"
                    : popsExiting
                      ? "zine-grid-pop-exit"
                      : "zine-grid-pop"
                }`}
              >
                <div className={`${ratioClass} w-full overflow-hidden rounded-[3px] bg-neutral-100`}>
                  <img
                    src={pop.entry.src}
                    alt={pop.entry.label}
                    draggable={false}
                    className="h-full w-full select-none object-cover"
                  />
                </div>
                <span className="mt-1 block truncate px-0.5 font-mono text-[7.5px] font-bold uppercase tracking-[0.04em] text-black">
                  {pop.entry.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Stacked Interactive Pastel Folder Tabs — exact Figma 390w / 1024w / 1440w geometry */}
      <div
        onMouseLeave={() => setHovered(null)}
        className="relative z-10 flex w-full flex-col justify-end"
      >
        {/* ═══ BAND 01 — WORK (Coral Orange) ═══ */}
        <Link
          to="/projects"
          data-active={hovered === 0}
          onMouseEnter={() => {
            setHovered(0);
            playTick(440);
          }}
          onClick={() => playTick(580)}
          className="zine-band zine-tab-enter group relative z-10 -mb-[40px] block w-full text-black no-underline md:-mb-[58px] xl:-mb-[82px]"
          style={{
            animationDelay: "40ms",
            transform: getBandShift(0, hovered),
            filter:
              hovered === 0
                ? "drop-shadow(0 -12px 24px rgba(0,0,0,0.12))"
                : "drop-shadow(0 -2px 6px rgba(0,0,0,0.04))",
          }}
        >
          <FolderTabBump
            color="#FF7E4D"
            align="left"
            mobileStep={0}
            overlay={
              <>
                {SHOW_FOLDER_WALKER && (
                  <FolderWalker
                    desktopPath={WORK_TOP_DESKTOP}
                    mobilePath={WORK_TOP_MOBILE}
                    minProgress={0.03}
                    maxProgress={0.74}
                  />
                )}
                <PurpleMascot parallax={parallax} />
              </>
            }
          />
          <div className="relative -mt-[1px] bg-[#FF7E4D] px-4 pb-[38px] md:px-0 md:pb-[74px] xl:pb-[102px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[99%] h-[160px] bg-[#FF7E4D]" />

            {/* Mobile 390w exact Figma layout */}
            <div className="relative md:hidden">
              <span className="-mt-[32px] ml-[10.5%] inline-flex items-baseline gap-1.5 font-mono text-[17px] font-normal uppercase tracking-[-0.04em]">
                <span>01</span>
                <span className="relative inline-block">
                  Work
                  <SquiggleUnderline />
                </span>
              </span>

              <div className="mt-2.5 flex items-center justify-between px-2">
                <div className="relative w-[68px] rotate-[-3deg] rounded-[3px] border border-black/20 bg-[#FFFEFA] p-1 shadow-[0_6px_14px_rgba(0,0,0,0.18)]">
                  <svg viewBox="0 0 28 52" aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-3 -translate-x-1/2">
                    <path d="M9 44V12a6 6 0 0112 0v28a9 9 0 01-18 0V16" fill="none" stroke="#666" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-neutral-100">
                    <img src={WORK_PRINTS[slideIdx]} alt="Project preview" className="h-full w-full object-cover" />
                  </div>
                  <div className="mt-0.5 flex justify-between text-[5px] font-bold uppercase text-black/65">
                    <span>0{slideIdx + 1}/04</span>
                    <span>→</span>
                  </div>
                </div>

                <div className="mr-4 flex items-center">
                  <svg viewBox="0 0 80 80" className="animate-zine-wobble h-11 w-11" aria-hidden="true">
                    <path d="M40 3l7 24 22-13-11 21 20 8-22 6 10 21-22-12-4 20-7-21-21 12 10-21-21-6 20-8-11-21 22 13L40 3z" fill="#AFAEEF" stroke="#000" strokeWidth="1.9" />
                  </svg>
                  <svg viewBox="0 0 56 36" className="-ml-2 mt-3 h-5 w-8" aria-hidden="true">
                    <ellipse cx="28" cy="18" rx="25" ry="15" fill="#FFD6EC" stroke="#000" strokeWidth="1.9" />
                    <ellipse cx="28" cy="18" rx="11" ry="15" fill="none" stroke="#000" strokeWidth="1.5" />
                    <line x1="3" y1="18" x2="53" y2="18" stroke="#000" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Desktop 1024w / 1440w exact Figma alignment */}
            <div className="relative mx-auto hidden h-[34px] max-w-[1440px] md:block">
              {/* Left starburst + pink globe tucked left under 01 */}
              <div className="absolute left-[8.5%] top-[-16px] z-20 flex items-center">
                <svg viewBox="0 0 80 80" className="animate-zine-wobble h-[72px] w-[72px] lg:h-[88px] lg:w-[88px]" aria-hidden="true">
                  <path d="M40 3l7 24 22-13-11 21 20 8-22 6 10 21-22-12-4 20-7-21-21 12 10-21-21-6 20-8-11-21 22 13L40 3z" fill="#AFAEEF" stroke="#000" strokeWidth="1.8" />
                </svg>
                <svg viewBox="0 0 56 36" className="-ml-3 mt-7 h-[28px] w-[42px] lg:h-[34px] lg:w-[50px]" aria-hidden="true">
                  <ellipse cx="28" cy="18" rx="25" ry="15" fill="#FFD6EC" stroke="#000" strokeWidth="1.8" />
                  <ellipse cx="28" cy="18" rx="11" ry="15" fill="none" stroke="#000" strokeWidth="1.5" />
                  <line x1="3" y1="18" x2="53" y2="18" stroke="#000" strokeWidth="1.5" />
                </svg>
              </div>

              {/* 01 WORK heading right inside the left curve */}
              <span className="absolute left-[16%] top-[-44px] z-10 flex items-baseline gap-4 font-mono text-[clamp(32px,3.9vw,56px)] font-normal uppercase leading-none tracking-[-0.05em] xl:top-[-62px]">
                <span>01</span>
                <span className="relative inline-block">
                  Work
                  <SquiggleUnderline />
                </span>
              </span>

              {/* Paper-clipped stacked project slideshow — aligned vertically with 03 Polaroid at 38%! */}
              <div className="absolute left-[38%] top-[-50px] z-20 w-[108px] xl:top-[-98px] xl:w-[144px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -rotate-[6deg] translate-x-[-8px] translate-y-[4px] rounded-[4px] border border-black/15 bg-[#FFF5B5] shadow-md transition-transform duration-500 group-hover:-rotate-[11deg] group-hover:-translate-x-[15px]"
                />
                <div className="relative rotate-[2deg] rounded-[4px] border border-black/20 bg-[#FFFEFA] p-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.2)] transition-transform duration-500 group-hover:-rotate-[2deg] group-hover:scale-105">
                  <svg viewBox="0 0 28 52" aria-hidden="true" className="absolute -top-5 left-1/2 h-10 w-5 -translate-x-1/2">
                    <path d="M9 44V12a6 6 0 0112 0v28a9 9 0 01-18 0V16" fill="none" stroke="#666" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-neutral-100">
                    <img src={WORK_PRINTS[slideIdx]} alt="Selected project preview" className="h-full w-full object-cover" />
                    <div key={flashKey} aria-hidden="true" className="zine-flash pointer-events-none absolute inset-0 bg-[#FFFDF2]" />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[7px] font-bold uppercase tracking-[0.06em] text-black/70">
                    <span>CASE 0{slideIdx + 1}/04</span>
                    <span>OPEN →</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* ═══ BAND 02 — PHOTOGRAPHS (Butter Yellow) ═══ */}
        <Link
          to="/gallery"
          data-active={hovered === 1}
          onMouseEnter={() => {
            setHovered(1);
            playTick(500);
          }}
          onClick={() => playTick(620)}
          className="zine-band zine-tab-enter group relative z-20 -mb-[40px] block w-full text-black no-underline md:-mb-[58px] xl:-mb-[82px]"
          style={{
            animationDelay: "120ms",
            transform: getBandShift(1, hovered),
            filter:
              hovered === 1
                ? "drop-shadow(0 -12px 24px rgba(0,0,0,0.12))"
                : "drop-shadow(0 -3px 8px rgba(0,0,0,0.05))",
          }}
        >
          <FolderTabBump color="#FFF5B5" align="right" wide mobileStep={1} />
          <div className="relative -mt-[1px] bg-[#FFF5B5] px-4 pb-[36px] md:px-0 md:pb-[92px] xl:pb-[126px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[99%] h-[160px] bg-[#FFF5B5]" />

            {/* Mobile 390w exact Figma layout */}
            <div className="relative md:hidden">
              <span className="-mt-[32px] ml-[21%] inline-flex items-baseline gap-1 font-mono text-[14px] font-normal uppercase tracking-[-0.04em]">
                <span>02</span>
                <span className="relative inline-block">
                  Photographs
                  <SquiggleUnderline />
                </span>
              </span>

              <div className="mt-3 flex items-center justify-between px-4">
                <div className="-rotate-[7deg] border border-black/15 bg-white px-2.5 py-1.5 text-[6px] font-semibold uppercase leading-[1.3] tracking-[0.04em] text-black shadow-[0_6px_14px_rgba(0,0,0,0.1)]">
                  <div>96 FRAMES · RAW</div>
                  <div>PHOTO GALLERY</div>
                  <div className="mt-0.5 text-black/55">THRISSUR / IN</div>
                </div>

                <CameraSticker
                  active={hovered === 1}
                  popDirection="up-left"
                  className="-mt-4 mb-0.5 mr-1 w-[78px] rotate-[6deg]"
                />
              </div>
            </div>

            {/* Desktop 1024w / 1440w exact Figma alignment */}
            <div className="relative mx-auto hidden h-[34px] max-w-[1440px] md:block">
              <div className="absolute left-[54%] top-[-44px] z-10 flex flex-col items-start xl:top-[-60px]">
                <span className="flex items-baseline gap-4 font-mono text-[clamp(26px,3.4vw,49px)] font-normal uppercase leading-none tracking-[-0.05em]">
                  <span>02</span>
                  <span className="relative inline-block">
                    Photographs
                    <SquiggleUnderline />
                  </span>
                </span>

                {/* Hand-holding-camera die-cut sticker + tilted white tag tucked cleanly below 02 */}
                <div className="-ml-2 mt-1.5 flex items-start gap-2.5 lg:-ml-3 lg:mt-2 xl:-ml-4 xl:mt-2.5">
                  <CameraSticker
                    active={hovered === 1}
                    popDirection="right"
                    className="w-[78px] -rotate-[6deg] transition-transform duration-300 group-hover:-rotate-[10deg] group-hover:scale-105 lg:w-[92px] xl:w-[106px]"
                  />
                  <div className="mt-5 rotate-[10deg] border border-black/15 bg-white px-3 py-1.5 text-[7px] font-semibold uppercase leading-[1.3] tracking-[0.04em] text-black shadow-[0_6px_14px_rgba(0,0,0,0.1)] transition-transform duration-300 group-hover:rotate-[14deg] lg:mt-6 xl:mt-7">
                    <div>96 FRAMES · RAW</div>
                    <div>PHOTO GALLERY</div>
                    <div className="mt-0.5 text-black/55">THRISSUR / IN</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* ═══ BAND 03 — ABOUT (Powder Blue) ═══ */}
        <Link
          to="/about"
          data-active={hovered === 2}
          onMouseEnter={() => {
            setHovered(2);
            playTick(390);
          }}
          onClick={() => playTick(540)}
          className="zine-band zine-tab-enter group relative z-30 -mb-[40px] block w-full text-black no-underline md:-mb-[58px] xl:-mb-[82px]"
          style={{
            animationDelay: "200ms",
            transform: getBandShift(2, hovered),
            filter:
              hovered === 2
                ? "drop-shadow(0 -12px 24px rgba(0,0,0,0.12))"
                : "drop-shadow(0 -3px 8px rgba(0,0,0,0.05))",
          }}
        >
          <FolderTabBump color="#CAE5F0" align="left" mobileStep={2} />
          <div className="relative -mt-[1px] bg-[#CAE5F0] px-4 pb-[34px] md:px-0 md:pb-[74px] xl:pb-[102px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[99%] h-[160px] bg-[#CAE5F0]" />

            {/* Mobile 390w exact Figma layout */}
            <div className="relative md:hidden">
              <span className="-mt-[32px] ml-[42%] inline-flex items-baseline gap-1.5 font-mono text-[15.5px] font-normal uppercase tracking-[-0.04em]">
                <span>03</span>
                <span className="relative inline-block">
                  About
                  <SquiggleUnderline />
                </span>
              </span>

              <div className="mt-2.5 flex items-center justify-between px-4">
                <AboutBadge active={hovered === 2} compact />

                {/* Mini taped Polaroid portrait right side */}
                <div className="relative mr-3 w-[64px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-2.5 top-2 z-20 h-8 w-3.5 rotate-[6deg] bg-[#E8E4DA]/90 shadow-sm"
                  />
                  <div className="relative flex h-[60px] w-full items-center gap-1 rounded-[2px] border border-black/15 bg-[#F3EEDB] p-1 shadow-[0_8px_16px_rgba(0,0,0,0.16)] transition-transform duration-300 group-hover:-rotate-[4deg] group-hover:scale-105">
                    <div className="h-full w-[78%] overflow-hidden border border-black/15 bg-black">
                      <img
                        src={AVATAR_URL}
                        alt="Francis Gigi portrait"
                        className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
                      />
                    </div>
                    <span className="font-hand text-[6.5px] leading-none text-black/60" style={{ writingMode: "vertical-rl" }}>
                      Thrissur
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop 1024w / 1440w exact Figma alignment */}
            <div className="relative mx-auto hidden h-[34px] max-w-[1440px] md:block">
              <span className="absolute left-[16%] top-[-44px] z-10 flex items-baseline gap-4 font-mono text-[clamp(32px,3.9vw,56px)] font-normal uppercase leading-none tracking-[-0.05em] xl:top-[-62px]">
                <span>03</span>
                <span className="relative inline-block">
                  About
                  <SquiggleUnderline />
                </span>
              </span>

              {/* Interactive acid-lime B.Tech CS starburst sprouting bio chips */}
              <div className="absolute left-[14.5%] top-[2px] z-20 flex items-center gap-3 xl:top-[8px]">
                <AboutBadge active={hovered === 2} />
              </div>

              {/* Taped Polaroid Portrait with Corner Peel & subtle tilt/color reveal */}
              <div className="zine-peel-card absolute left-[38%] top-[-62px] z-20 w-[124px] transition-transform duration-500 ease-out group-hover:-rotate-[2deg] group-hover:scale-[1.03] xl:top-[-88px] xl:w-[160px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-3.5 top-2.5 z-30 h-12 w-5 rotate-[6deg] bg-[#E8E4DA]/90 shadow-sm xl:-left-4 xl:top-3 xl:h-16 xl:w-6"
                />
                <div className="relative h-[124px] w-full overflow-hidden rounded-[3px] border border-black/15 bg-[#F3EEDB] shadow-[0_14px_28px_rgba(0,0,0,0.18)] xl:h-[160px]">
                  <div className="absolute inset-0 flex flex-col items-end justify-end bg-[#101010] p-2 text-right font-mono text-[6.5px] font-bold uppercase leading-[1.25] text-[#FF7E4D]">
                    <span>Stop</span>
                    <span>peeling.</span>
                    <span className="text-white">Hire me.</span>
                  </div>

                  <div className="zine-peel-img relative flex h-full w-full items-center gap-1.5 bg-[#F3EEDB] p-3">
                    <div className="h-full w-[76%] overflow-hidden border border-black/15 bg-black">
                      <img
                        src={AVATAR_URL}
                        alt="Francis Gigi portrait"
                        className="h-full w-full object-cover object-top grayscale transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                      />
                    </div>
                    <span className="font-hand text-[11px] leading-none text-black/65" style={{ writingMode: "vertical-rl" }}>
                      Thrissur · Kerala
                    </span>
                  </div>

                  <div className="zine-peel-flap pointer-events-none absolute inset-0" />
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* ═══ BAND 04 — CONTACT (Pastel Pink) ═══ */}
        <Link
          to="/contact"
          data-active={hovered === 3}
          onMouseEnter={() => {
            setHovered(3);
            playTick(560);
          }}
          onClick={() => playTick(680)}
          className="zine-band zine-tab-enter group relative z-40 block w-full text-black no-underline"
          style={{
            animationDelay: "280ms",
            transform: getBandShift(3, hovered),
            filter:
              hovered === 3
                ? "drop-shadow(0 -12px 24px rgba(0,0,0,0.12))"
                : "drop-shadow(0 -3px 8px rgba(0,0,0,0.05))",
          }}
        >
          <FolderTabBump color="#FFD6EC" align="right" mobileStep={3} />
          <div className="relative -mt-[1px] bg-[#FFD6EC] px-4 pb-5 md:px-0 md:pb-[70px] xl:pb-[118px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[99%] hidden h-[140px] bg-[#FFD6EC] md:block" />

            {/* Mobile 390w exact Figma layout */}
            <div className="relative md:hidden">
              <span className="-mt-[32px] ml-[55%] inline-flex items-baseline gap-1 font-mono text-[15.5px] font-normal uppercase tracking-[-0.04em]">
                <span>04</span>
                <span className="relative inline-block">
                  Contact
                  <SquiggleUnderline />
                </span>
              </span>

              <div className="mt-4 flex items-center justify-between px-4">
                <ContactSticker
                  active={hovered === 3}
                  popDirection="up-right"
                  className="h-12 w-12"
                />

                <DualStamp compact />
              </div>

              <div className="mt-6 px-1">
                <LocationLoop />
              </div>
            </div>

            {/* Desktop 1024w / 1440w exact Figma alignment */}
            <div className="relative mx-auto hidden h-[85px] max-w-[1440px] md:block">
              {/* Hand-circled Thrissur — India bottom-left */}
              <div className="absolute bottom-[0px] left-[5%]">
                <LocationLoop />
              </div>

              {/* 04 CONTACT right bump */}
              <span className="absolute left-[54%] top-[-40px] z-10 flex items-baseline gap-4 font-mono text-[clamp(32px,3.9vw,56px)] font-normal uppercase leading-none tracking-[-0.05em] xl:top-[-56px]">
                <span>04</span>
                <span className="relative inline-block">
                  Contact
                  <SquiggleUnderline />
                </span>
              </span>

              {/* Interactive blue mail badge directly under 04 left — opens & pops airmail cards on hover/tap */}
              <div className="absolute left-[54%] top-[18px]">
                <ContactSticker
                  active={hovered === 3}
                  popDirection="left"
                  className="h-[68px] w-[68px]"
                />
              </div>

              {/* Dual airmail stamp bottom-right under Contact */}
              <div className="absolute left-[72%] top-[24px]">
                <DualStamp />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Index;
