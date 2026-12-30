import React, { useCallback, useEffect, useRef, useState } from "react";

type Direction = "right" | "left" | "down" | "up";

interface ShootingStar {
  slot: number;
  uid: number;
  direction: Direction;
  /** Exact grid-line pixel coordinate (top for horizontal, left for vertical) */
  linePos: number;
  /** Start and end translate3d coordinates along travel axis */
  fromPx: number;
  toPx: number;
  /** Length of the fading comet streak in pixels */
  tailLength: number;
  /** Travel duration in milliseconds */
  durationMs: number;
  /** Initial delay in milliseconds (can be negative to start mid-flight) */
  delayMs: number;
  /** RGB triplet string, e.g. "242, 99, 46" */
  rgb: string;
}

interface GridNodePulse {
  slot: number;
  uid: number;
  x: number;
  y: number;
  durationMs: number;
  delayMs: number;
  rgb: string;
}

interface GridTick {
  slot: number;
  uid: number;
  axis: "x" | "y";
  linePos: number;
  fromPx: number;
  toPx: number;
  lengthPx: number;
  durationMs: number;
  delayMs: number;
  rgb: string;
}

export interface GridShootingStarsProps {
  /** Matches the parent CSS background grid size in pixels (e.g. 48 or 140) */
  gridSize: number;
  /** Optional CSS drafting-grid background rendered inside the drifting layer so lines + stars stay razor-locked */
  gridStyle?: React.CSSProperties;
  /** Enables the subtle ±7px drafting-sheet drift animation */
  drift?: boolean;
  /** RGB color triplets used for shooting star streaks, ticks, and glints */
  palette?: string[];
  /** Number of concurrent star slots cycling across the grid */
  count?: number;
  /** Number of subtle crosshair pulses at exact grid intersections */
  nodeCount?: number;
  /** Number of short ambient ticks crawling 1–2 cells along grid lines */
  tickCount?: number;
  /** Optional probability [0..1] that a spawned star travels horizontally */
  horizontalBias?: number;
  /** Optional element ref restricting horizontal rows to its vertical span (plus a small bleed) */
  focusRef?: React.RefObject<HTMLElement | null>;
  /** Extra vertical pixels allowed below focusRef so streaks pass behind curved borders/tabs */
  focusBottomBleed?: number;
  /** Optional extra classes (defaults to z-0) */
  className?: string;
}

const DEFAULT_PALETTE = [
  "24, 24, 28", // Charcoal Ink
  "82, 82, 90", // Graphite
  "128, 128, 136", // Soft Pencil Grey
];

function randBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export const GridShootingStars: React.FC<GridShootingStarsProps> = ({
  gridSize,
  gridStyle,
  drift = true,
  palette = DEFAULT_PALETTE,
  count = 6,
  nodeCount = 7,
  tickCount = 4,
  horizontalBias = 0.55,
  focusRef,
  focusBottomBleed = 0,
  className = "z-0",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const uidRef = useRef(1);
  const paletteRef = useRef(palette);
  paletteRef.current = palette;
  const timersRef = useRef<Map<string, number>>(new Map());
  const activeLinesRef = useRef<Map<number, { axis: "x" | "y"; linePos: number }>>(new Map());
  const [reducedMotion, setReducedMotion] = useState(false);
  const [stars, setStars] = useState<Array<ShootingStar | null>>(() =>
    Array.from({ length: count }, () => null),
  );
  const [nodes, setNodes] = useState<Array<GridNodePulse | null>>(() =>
    Array.from({ length: nodeCount }, () => null),
  );
  const [ticks, setTicks] = useState<Array<GridTick | null>>(() =>
    Array.from({ length: tickCount }, () => null),
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const getBounds = useCallback(() => {
    const container = containerRef.current;
    if (!container) return null;

    const rect = container.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    if (width < gridSize || height < gridSize) return null;

    const visibleTop = Math.max(0, -rect.top);
    const visibleBottom = Math.min(height, window.innerHeight - rect.top);
    if (visibleBottom - visibleTop < gridSize * 0.5) return null;

    let rowMinY = Math.max(gridSize, visibleTop + gridSize * 0.25);
    let rowMaxY = Math.min(height - gridSize, visibleBottom - gridSize * 0.25);
    let verticalBottomLimit = visibleBottom;

    const focusEl = focusRef?.current;
    if (focusEl) {
      const focusRect = focusEl.getBoundingClientRect();
      const focusTop = focusRect.top - rect.top;
      const focusBottom = focusRect.bottom - rect.top + focusBottomBleed;
      rowMinY = Math.max(gridSize, focusTop + gridSize * 0.25);
      rowMaxY = Math.min(height - gridSize, focusBottom);
      verticalBottomLimit = Math.min(height, focusBottom + 48);
    }

    const minRow = Math.ceil(rowMinY / gridSize);
    const maxRow = Math.floor(rowMaxY / gridSize);
    const minCol = 1;
    const maxCol = Math.floor((width - gridSize * 0.5) / gridSize);

    return {
      width,
      height,
      visibleTop,
      visibleBottom,
      verticalBottomLimit,
      minRow,
      maxRow,
      minCol,
      maxCol,
      hasFocus: Boolean(focusEl),
    };
  }, [focusBottomBleed, focusRef, gridSize]);

  const buildStar = useCallback(
    (slot: number, delayMs: number): ShootingStar | null => {
      const b = getBounds();
      if (!b) return null;

      const canHorizontal = b.maxRow >= b.minRow;
      const canVertical = b.maxCol >= b.minCol;
      if (!canHorizontal && !canVertical) return null;

      const isHorizontal =
        canHorizontal && (!canVertical || Math.random() < horizontalBias);
      const axis: "x" | "y" = isHorizontal ? "x" : "y";

      const taken = new Set<number>();
      activeLinesRef.current.forEach((info, otherSlot) => {
        if (otherSlot !== slot && info.axis === axis) taken.add(info.linePos);
      });

      const candidates: number[] = [];
      if (isHorizontal) {
        for (let r = b.minRow; r <= b.maxRow; r++) {
          const y = r * gridSize;
          if (!taken.has(y)) candidates.push(y);
        }
        if (candidates.length === 0) {
          for (let r = b.minRow; r <= b.maxRow; r++) candidates.push(r * gridSize);
        }
      } else {
        for (let c = b.minCol; c <= b.maxCol; c++) {
          const x = c * gridSize;
          if (!taken.has(x)) candidates.push(x);
        }
        if (candidates.length === 0) {
          for (let c = b.minCol; c <= b.maxCol; c++) candidates.push(c * gridSize);
        }
      }

      const linePos = pickRandom(candidates);
      const tailLength = Math.round(
        isHorizontal ? randBetween(135, 250) : randBetween(115, 210),
      );

      let direction: Direction;
      let fromPx: number;
      let toPx: number;

      if (isHorizontal) {
        direction = Math.random() < 0.5 ? "right" : "left";
        if (direction === "right") {
          fromPx = -tailLength;
          toPx = b.width + 28;
        } else {
          fromPx = b.width;
          toPx = -tailLength - 28;
        }
      } else {
        direction = Math.random() < 0.72 ? "down" : "up";
        const spanTop = b.hasFocus ? 0 : b.visibleTop;
        const spanBottom = b.hasFocus ? b.verticalBottomLimit : b.visibleBottom;
        if (direction === "down") {
          fromPx = spanTop - tailLength;
          toPx = spanBottom + 28;
        } else {
          fromPx = spanBottom;
          toPx = spanTop - tailLength - 28;
        }
      }

      const travelDistance = Math.abs(toPx - fromPx);
      const speedPxPerSec = randBetween(140, 230);
      const durationMs = Math.round(
        Math.min(9500, Math.max(4200, (travelDistance / speedPxPerSec) * 1000)),
      );

      activeLinesRef.current.set(slot, { axis, linePos });

      return {
        slot,
        uid: uidRef.current++,
        direction,
        linePos,
        fromPx,
        toPx,
        tailLength,
        durationMs,
        delayMs,
        rgb: pickRandom(paletteRef.current),
      };
    },
    [getBounds, gridSize, horizontalBias],
  );

  const buildNode = useCallback(
    (slot: number, delayMs: number): GridNodePulse | null => {
      const b = getBounds();
      if (!b || b.maxRow < b.minRow || b.maxCol < b.minCol) return null;

      const row = Math.floor(randBetween(b.minRow, b.maxRow + 1));
      const col = Math.floor(randBetween(b.minCol, b.maxCol + 1));

      return {
        slot,
        uid: uidRef.current++,
        x: col * gridSize,
        y: row * gridSize,
        durationMs: Math.round(randBetween(5800, 8800)),
        delayMs,
        rgb: pickRandom(paletteRef.current),
      };
    },
    [getBounds, gridSize],
  );

  const buildTick = useCallback(
    (slot: number, delayMs: number): GridTick | null => {
      const b = getBounds();
      if (!b || b.maxRow < b.minRow || b.maxCol < b.minCol) return null;

      const axis: "x" | "y" = Math.random() < horizontalBias ? "x" : "y";
      const lengthPx = Math.round(randBetween(26, 48));
      const travelCells = Math.random() < 0.6 ? 1 : 2;
      const forward = Math.random() < 0.5;

      if (axis === "x") {
        const row = Math.floor(randBetween(b.minRow, b.maxRow + 1));
        const startCol = Math.floor(randBetween(b.minCol, Math.max(b.minCol + 1, b.maxCol - 1)));
        const startPx = startCol * gridSize;
        const delta = gridSize * travelCells;
        return {
          slot,
          uid: uidRef.current++,
          axis,
          linePos: row * gridSize,
          fromPx: forward ? startPx : startPx + delta,
          toPx: forward ? startPx + delta : startPx,
          lengthPx,
          durationMs: Math.round(randBetween(4800, 7600)),
          delayMs,
          rgb: pickRandom(paletteRef.current),
        };
      }

      const col = Math.floor(randBetween(b.minCol, b.maxCol + 1));
      const startRow = Math.floor(randBetween(b.minRow, Math.max(b.minRow + 1, b.maxRow)));
      const startPx = startRow * gridSize;
      const delta = gridSize * (b.maxRow > b.minRow ? 1 : 0.75);
      return {
        slot,
        uid: uidRef.current++,
        axis,
        linePos: col * gridSize,
        fromPx: forward ? startPx : startPx + delta,
        toPx: forward ? startPx + delta : startPx,
        lengthPx,
        durationMs: Math.round(randBetween(4800, 7600)),
        delayMs,
        rgb: pickRandom(paletteRef.current),
      };
    },
    [getBounds, gridSize, horizontalBias],
  );

  const scheduleStar = useCallback(
    (slot: number, waitMs: number, initialDelayMs = 0) => {
      const key = `star-${slot}`;
      const prevTimer = timersRef.current.get(key);
      if (prevTimer !== undefined) window.clearTimeout(prevTimer);

      const timer = window.setTimeout(() => {
        const next = buildStar(slot, initialDelayMs);
        if (!next) {
          scheduleStar(slot, 700, 0);
          return;
        }
        setStars((prev) => {
          const copy = prev.slice();
          copy[slot] = next;
          return copy;
        });
      }, waitMs);

      timersRef.current.set(key, timer);
    },
    [buildStar],
  );

  const scheduleNode = useCallback(
    (slot: number, waitMs: number, initialDelayMs = 0) => {
      const key = `node-${slot}`;
      const prevTimer = timersRef.current.get(key);
      if (prevTimer !== undefined) window.clearTimeout(prevTimer);

      const timer = window.setTimeout(() => {
        const next = buildNode(slot, initialDelayMs);
        if (!next) {
          scheduleNode(slot, 800, 0);
          return;
        }
        setNodes((prev) => {
          const copy = prev.slice();
          copy[slot] = next;
          return copy;
        });
      }, waitMs);

      timersRef.current.set(key, timer);
    },
    [buildNode],
  );

  const scheduleTick = useCallback(
    (slot: number, waitMs: number, initialDelayMs = 0) => {
      const key = `tick-${slot}`;
      const prevTimer = timersRef.current.get(key);
      if (prevTimer !== undefined) window.clearTimeout(prevTimer);

      const timer = window.setTimeout(() => {
        const next = buildTick(slot, initialDelayMs);
        if (!next) {
          scheduleTick(slot, 900, 0);
          return;
        }
        setTicks((prev) => {
          const copy = prev.slice();
          copy[slot] = next;
          return copy;
        });
      }, waitMs);

      timersRef.current.set(key, timer);
    },
    [buildTick],
  );

  useEffect(() => {
    if (reducedMotion) return;

    const timers = timersRef.current;
    const activeLines = activeLinesRef.current;

    const rafId = window.requestAnimationFrame(() => {
      setStars(
        Array.from({ length: count }, (_, slot) => {
          if (slot === 0) return buildStar(slot, -2200);
          if (slot === 1) return buildStar(slot, -900);
          return null;
        }),
      );
      for (let slot = 2; slot < count; slot++) {
        scheduleStar(slot, 1100 + (slot - 2) * 1400 + Math.round(randBetween(0, 600)));
      }

      setNodes(
        Array.from({ length: nodeCount }, (_, slot) => {
          if (slot < 3) return buildNode(slot, -slot * 1400);
          return null;
        }),
      );
      for (let slot = 3; slot < nodeCount; slot++) {
        scheduleNode(slot, 1200 + (slot - 3) * 1100 + Math.round(randBetween(0, 700)));
      }

      setTicks(
        Array.from({ length: tickCount }, (_, slot) => {
          if (slot < 2) return buildTick(slot, -slot * 1100);
          return null;
        }),
      );
      for (let slot = 2; slot < tickCount; slot++) {
        scheduleTick(slot, 1400 + (slot - 2) * 1500 + Math.round(randBetween(0, 800)));
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
      activeLines.clear();
    };
  }, [buildNode, buildStar, buildTick, count, nodeCount, reducedMotion, scheduleNode, scheduleStar, scheduleTick, tickCount]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Unified drifting sheet: grid lines + intersection crosshairs + ticks + shooting stars stay razor-locked */}
      <div
        ref={containerRef}
        className={`absolute -inset-6 ${drift && !reducedMotion ? "zine-grid-breathe" : ""}`}
        style={gridStyle}
      >
        {/* Subtle crosshair pulses at exact grid intersections */}
        {!reducedMotion &&
          nodes.map((node) => {
            if (!node) return null;
            return (
              <svg
                key={node.uid}
                viewBox="0 0 14 14"
                onAnimationEnd={() => {
                  setNodes((prev) => {
                    if (prev[node.slot]?.uid !== node.uid) return prev;
                    const copy = prev.slice();
                    copy[node.slot] = null;
                    return copy;
                  });
                  scheduleNode(node.slot, Math.round(randBetween(900, 2600)));
                }}
                style={{
                  left: `${node.x}px`,
                  top: `${node.y}px`,
                  animationDuration: `${node.durationMs}ms`,
                  animationDelay: `${node.delayMs}ms`,
                }}
                className="grid-node-pulse absolute h-[13px] w-[13px]"
              >
                <line x1="7" y1="1.5" x2="7" y2="12.5" stroke={`rgb(${node.rgb})`} strokeWidth="1.2" strokeLinecap="round" />
                <line x1="1.5" y1="7" x2="12.5" y2="7" stroke={`rgb(${node.rgb})`} strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="7" cy="7" r="1.4" fill={`rgb(${node.rgb})`} />
              </svg>
            );
          })}

        {/* Quiet short ticks crawling 1–2 cells along exact grid lines */}
        {!reducedMotion &&
          ticks.map((tick) => {
            if (!tick) return null;
            const isX = tick.axis === "x";
            return (
              <div
                key={tick.uid}
                onAnimationEnd={() => {
                  setTicks((prev) => {
                    if (prev[tick.slot]?.uid !== tick.uid) return prev;
                    const copy = prev.slice();
                    copy[tick.slot] = null;
                    return copy;
                  });
                  scheduleTick(tick.slot, Math.round(randBetween(1200, 2800)));
                }}
                style={{
                  ...(isX
                    ? {
                        top: `${tick.linePos}px`,
                        left: 0,
                        width: `${tick.lengthPx}px`,
                        height: "1.5px",
                      }
                    : {
                        left: `${tick.linePos}px`,
                        top: 0,
                        width: "1.5px",
                        height: `${tick.lengthPx}px`,
                      }),
                  background: `linear-gradient(${isX ? "to right" : "to bottom"}, rgba(${tick.rgb}, 0), rgba(${tick.rgb}, 0.72), rgba(${tick.rgb}, 0))`,
                  ["--tick-from" as string]: `${tick.fromPx}px`,
                  ["--tick-to" as string]: `${tick.toPx}px`,
                  animationDuration: `${tick.durationMs}ms`,
                  animationDelay: `${tick.delayMs}ms`,
                }}
                className={`absolute ${isX ? "grid-tick-x" : "grid-tick-y"}`}
              />
            );
          })}

        {/* Luminous shooting-star streaks riding strictly on the exact grid lines */}
        {!reducedMotion &&
          stars.map((star) => {
            if (!star) return null;

            const isHorizontal =
              star.direction === "right" || star.direction === "left";
            const gradientDir =
              star.direction === "right"
                ? "to right"
                : star.direction === "left"
                  ? "to left"
                  : star.direction === "down"
                    ? "to bottom"
                    : "to top";

            const streakGradient = `linear-gradient(${gradientDir}, rgba(${star.rgb}, 0) 0%, rgba(${star.rgb}, 0.05) 38%, rgba(${star.rgb}, 0.28) 76%, rgba(${star.rgb}, 0.58) 100%)`;

            const containerStyle: React.CSSProperties = {
              ...(isHorizontal
                ? {
                    top: `${star.linePos}px`,
                    left: 0,
                    width: `${star.tailLength}px`,
                    height: "1px",
                  }
                : {
                    left: `${star.linePos}px`,
                    top: 0,
                    width: "1px",
                    height: `${star.tailLength}px`,
                  }),
              ["--star-from" as string]: `${star.fromPx}px`,
              ["--star-to" as string]: `${star.toPx}px`,
              animationDuration: `${star.durationMs}ms`,
              animationDelay: `${star.delayMs}ms`,
            };

            const headStyle: React.CSSProperties =
              star.direction === "right"
                ? { right: 0, top: "50%", transform: "translate(50%, -50%)" }
                : star.direction === "left"
                  ? { left: 0, top: "50%", transform: "translate(-50%, -50%)" }
                  : star.direction === "down"
                    ? { bottom: 0, left: "50%", transform: "translate(-50%, 50%)" }
                    : { top: 0, left: "50%", transform: "translate(-50%, -50%)" };

            return (
              <div
                key={star.uid}
                style={containerStyle}
                onAnimationEnd={() => {
                  activeLinesRef.current.delete(star.slot);
                  setStars((prev) => {
                    if (prev[star.slot]?.uid !== star.uid) return prev;
                    const copy = prev.slice();
                    copy[star.slot] = null;
                    return copy;
                  });
                  scheduleStar(star.slot, Math.round(randBetween(1400, 3200)));
                }}
                className={`absolute ${
                  isHorizontal ? "grid-shooting-star-x" : "grid-shooting-star-y"
                }`}
              >
                <div
                  className="absolute"
                  style={{
                    background: streakGradient,
                    filter: "blur(1.6px)",
                    opacity: 0.65,
                    ...(isHorizontal
                      ? { inset: "-1px 0" }
                      : { inset: "0 -1px" }),
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: streakGradient }}
                />
                <div
                  className="absolute flex h-[14px] w-[14px] items-center justify-center"
                  style={headStyle}
                >
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle, rgba(${star.rgb}, 0.28) 0%, rgba(${star.rgb}, 0.08) 45%, rgba(${star.rgb}, 0) 75%)`,
                    }}
                  />
                  <svg
                    viewBox="0 0 12 12"
                    className="relative h-[9px] w-[9px]"
                    style={{
                      filter: `drop-shadow(0 0 2px rgba(${star.rgb}, 0.35))`,
                    }}
                  >
                    <path
                      d="M6 0 L7.05 4.95 L12 6 L7.05 7.05 L6 12 L4.95 7.05 L0 6 L4.95 4.95 Z"
                      fill={`rgb(${star.rgb})`}
                    />
                    <circle cx="6" cy="6" r="1.35" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};
