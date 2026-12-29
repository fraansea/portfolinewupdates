import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { getProjects } from "@/lib/projectData";
import { StoredImage } from "./StoredImage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const RESUME_PATH = "/Francis Gigi Resume.pdf";
const RESUME_FILENAME = "Francis-Gigi-Resume.pdf";
const EMAIL = "francis19gigi21@gmail.com";
const WHATSAPP_URL = "https://wa.me/+919495703736";
const AVATAR_URL =
  "https://cdn.builder.io/api/v1/image/assets/75b8460b6ce84d6296a26b9d9db8bac5/b284fec22e4056f40d299282ece95dba8a6e297f?placeholderIfAbsent=true";

interface SpreadProject {
  id: string;
  num: string;
  pageLeft: string;
  pageRight: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  role: string;
  coverSrc: string;
}

const BOOK_PROJECT_ORDER: Array<{
  id: string;
  category: string;
  year: string;
  role: string;
}> = [
  {
    id: "function-world",
    category: "Mobile App",
    year: "2026",
    role: "Lead UI/UX Designer",
  },
  {
    id: "project_1771084172113_obj8ikw",
    category: "Product",
    year: "2025",
    role: "Product Designer",
  },
  {
    id: "studioaoi",
    category: "Website",
    year: "2025",
    role: "Web & Brand Designer",
  },
  {
    id: "miles-cash",
    category: "Product",
    year: "2026",
    role: "UI/UX Designer",
  },
  {
    id: "the-side-dish",
    category: "Editorial",
    year: "2026",
    role: "Web Designer",
  },
  {
    id: "plank",
    category: "Web3",
    year: "2026",
    role: "UI/UX Designer",
  },
];

const PAPER_GRAIN =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'220\' height=\'220\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix values=\'0 0 0 0 .1 0 0 0 0 .09 0 0 0 0 .08 0 0 0 .055 0\'/%3E%3C/filter%3E%3Crect width=\'220\' height=\'220\' filter=\'url(%23n)\'/%3E%3C/svg%3E")';

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function easeInOutQuart(t: number) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export const ScrollBook: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const spreadRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<Array<HTMLDivElement | null>>([]);
  const shadeFrontRefs = useRef<Array<HTMLDivElement | null>>([]);
  const shadeBackRefs = useRef<Array<HTMLDivElement | null>>([]);
  const castRef = useRef<HTMLDivElement>(null);
  const leftBoardRef = useRef<HTMLDivElement>(null);
  const rightBoardRef = useRef<HTMLDivElement>(null);
  const floorShadowRef = useRef<HTMLDivElement>(null);
  const turnCursorRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);

  const smoothProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const tiltRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, visible: false });
  const [activeSpread, setActiveSpread] = useState(0);
  const [turnLabel, setTurnLabel] = useState("Turn");
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );

  const projects = useMemo<SpreadProject[]>(() => {
    const all = getProjects();
    return BOOK_PROJECT_ORDER.map((meta, idx) => {
      const found = all.find((p) => p.id === meta.id);
      const pLeft = 4 + idx * 2;
      const pRight = pLeft + 1;
      return {
        id: meta.id,
        num: String(idx + 1).padStart(2, "0"),
        pageLeft: String(pLeft).padStart(2, "0"),
        pageRight: String(pRight).padStart(2, "0"),
        title: found?.title ?? meta.id,
        category: meta.category,
        year: meta.year,
        summary:
          found?.description ??
          "Product design, prototyping, and visual craft.",
        role: meta.role,
        coverSrc: found?.titleImageUrl ?? "/one.png",
      };
    });
  }, []);

  /**
   * Exact Folia leaf mapping (totalLeaves = projects.length + 3 = 9):
   * - Stop 0: Closed Cover (Leaf 0 front)
   * - Stop 1: Left = Preface (Leaf 0 back, p.02) | Right = Selected work Contents (Leaf 1 front, p.03)
   * - Stop 2..7: Project spreads (p.04–05 .. p.14–15)
   * - Stop 8: Left = Photography spread left (Leaf 7 back, p.16) | Right = Photography spread right (Leaf 8 front, p.17)
   * - Stop 9: Left = About end page (Leaf 8 back, p.18) | Right = Contact end page (Static right, p.19) — stays open!
   */
  const totalLeaves = projects.length + 3; // 9 leaves -> 10 stops (0..9)

  const railLabels = useMemo(
    () => ["Cover", "Contents", ...projects.map((p) => p.num), "Lens", "End"],
    [projects],
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const FRAME_INTERVAL = 1000 / 25; // 25 fps

    const readScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      targetProgressRef.current = clamp(-rect.top / scrollable, 0, 1);
    };

    const tick = (now: number) => {
      const elapsed = now - lastTime;
      if (elapsed < FRAME_INTERVAL) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      // Lock animation updates to 25 fps while keeping motion speed consistent
      const dt = Math.min(0.1, Math.max(0.001, elapsed / 1000));
      lastTime = now - (elapsed % FRAME_INTERVAL);

      smoothProgressRef.current = damp(
        smoothProgressRef.current,
        targetProgressRef.current,
        7.5,
        dt,
      );
      if (Math.abs(targetProgressRef.current - smoothProgressRef.current) < 0.0001) {
        smoothProgressRef.current = targetProgressRef.current;
      }

      const p = smoothProgressRef.current;

      // Subtle damped hover tilt
      tiltRef.current.x = damp(tiltRef.current.x, tiltRef.current.tx, 6.5, dt);
      tiltRef.current.y = damp(tiltRef.current.y, tiltRef.current.ty, 6.5, dt);

      // Smooth floating Turn cursor tracking
      pointerRef.current.x = damp(pointerRef.current.x, pointerRef.current.tx, 14, dt);
      pointerRef.current.y = damp(pointerRef.current.y, pointerRef.current.ty, 14, dt);
      if (turnCursorRef.current) {
        turnCursorRef.current.style.transform = `translate3d(${pointerRef.current.x - 36}px, ${pointerRef.current.y - 36}px, 0) scale(${pointerRef.current.visible ? 1 : 0.6})`;
        turnCursorRef.current.style.opacity = pointerRef.current.visible ? "1" : "0";
      }

      // Map scroll [0..0.93] across 9 leaves; [0.93..1] smoothly releases into Index
      const flipPhase = clamp(p / 0.93, 0, 1) * totalLeaves;
      const exitPhase = clamp((p - 0.93) / 0.07, 0, 1);
      const nearest = Math.round(clamp(flipPhase, 0, totalLeaves));
      setActiveSpread((prev) => (prev === nearest ? prev : nearest));

      // Book opens from closed cover (-25%) -> centered open spread (0%) and STAYS OPEN (never folds back)
      const openFactor = clamp(flipPhase, 0, 1);
      const openEased = easeInOutSine(openFactor);
      const shiftX = -25 * (1 - openEased);

      if (bookRef.current) {
        const yLift = easeInOutSine(exitPhase) * -48;
        const scale = 1 - easeInOutSine(exitPhase) * 0.05;
        bookRef.current.style.transform = `translate3d(${shiftX}%, ${yLift}px, 0) scale(${scale})`;
        bookRef.current.style.opacity = `${1 - easeInOutSine(exitPhase) * 0.42}`;
      }

      if (spreadRef.current) {
        const rx = 8.5 + tiltRef.current.x * (1 - exitPhase);
        const ry = tiltRef.current.y * (1 - exitPhase);
        spreadRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = `${clamp(1 - p * 12, 0, 1)}`;
        cueRef.current.style.transform = `translateY(${clamp(p * 12, 0, 1) * 14}px)`;
      }

      // Only show left back cover board after front cover swings past ~90deg
      // so the opening cover floats cleanly over warm cream paper first
      if (leftBoardRef.current) {
        leftBoardRef.current.style.opacity = `${clamp((openEased - 0.52) * 3.5, 0, 1)}`;
      }
      if (rightBoardRef.current) {
        rightBoardRef.current.style.opacity = "1";
      }
      if (ribbonRef.current) {
        ribbonRef.current.style.opacity = "1";
      }

      // Grounded long floor shadow matching the open/closed footprint (and sweeping left as cover opens!)
      if (floorShadowRef.current) {
        const coverReach = Math.sin(openEased * Math.PI) * 18;
        const leftPct = 50 * (1 - openEased) - coverReach;
        floorShadowRef.current.style.left = `${leftPct + 1}%`;
        floorShadowRef.current.style.right = "1%";
      }

      // Dynamic cast shadow underneath turning leaf
      let maxCast = 0;
      let castSide = 1;

      for (let i = 0; i < totalLeaves; i++) {
        const leaf = leafRefs.current[i];
        if (!leaf) continue;

        const rawT = clamp(flipPhase - i, 0, 1);
        // Blend sine + quartic for ultra-natural weighted paper arc
        const eased = easeInOutSine(rawT) * 0.72 + easeInOutQuart(rawT) * 0.28;
        const angle = -180 * eased;
        const z = eased < 0.5 ? totalLeaves - i + 10 : i + 10;
        const sinVal = Math.sin(eased * Math.PI);
        // Gentle physical lift right as the sheet passes vertical spine
        const zLift = sinVal * 2.5;

        leaf.style.transform = `translateZ(${zLift.toFixed(2)}px) rotateY(${angle.toFixed(3)}deg)`;
        leaf.style.zIndex = String(z);

        if (sinVal > maxCast) {
          maxCast = sinVal;
          castSide = eased < 0.5 ? 1 : -1;
        }

        const sf = shadeFrontRefs.current[i];
        const sb = shadeBackRefs.current[i];
        if (sf) sf.style.opacity = `${(sinVal * 0.22).toFixed(3)}`;
        if (sb) sb.style.opacity = `${(sinVal * 0.18).toFixed(3)}`;
      }

      if (castRef.current) {
        castRef.current.style.opacity = `${(maxCast * 0.28).toFixed(3)}`;
        castRef.current.style.transform = `scaleX(${castSide})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    readScroll();
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", readScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", readScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [totalLeaves]);

  const scrollToSpread = (spreadIndex: number) => {
    const el = containerRef.current;
    if (!el) return;
    const clampedIdx = clamp(spreadIndex, 0, totalLeaves);
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetProgress = (clampedIdx / totalLeaves) * 0.93;
    window.scrollTo({
      top: el.offsetTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    const px = lx / rect.width - 0.5;
    const py = ly / rect.height - 0.5;
    tiltRef.current.tx = clamp(py, -0.5, 0.5) * -4;
    tiltRef.current.ty = clamp(px, -0.5, 0.5) * 6;
    pointerRef.current.tx = lx;
    pointerRef.current.ty = ly;
    pointerRef.current.visible = true;
    setTurnLabel(
      activeSpread >= totalLeaves
        ? "Index ↓"
        : px < -0.05 && activeSpread > 0
          ? "Back"
          : "Turn",
    );
  };

  const handleStageLeave = () => {
    tiltRef.current.tx = 0;
    tiltRef.current.ty = 0;
    pointerRef.current.visible = false;
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Don't hijack clicks on links/buttons inside pages
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const isLeftHalf = e.clientX - rect.left < rect.width * 0.44;
    if (isLeftHalf && activeSpread > 0) {
      scrollToSpread(activeSpread - 1);
    } else if (activeSpread < totalLeaves) {
      scrollToSpread(activeSpread + 1);
    } else {
      document.getElementById("index")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const renderProjectImagePage = (project: SpreadProject) => (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FBFAF7] p-[7%]"
      style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "220px" }}
    >
      <div className="flex items-center justify-between text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#9A99A0]">
        <span>Case Study</span>
        <span className="tabular-nums">{project.year}</span>
      </div>

      <div className="my-auto flex flex-1 flex-col justify-center py-[5%]">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[rgba(22,22,26,0.1)] bg-[#F6F4EF] shadow-[0_14px_34px_-16px_rgba(22,22,26,0.28)]">
          <StoredImage
            src={project.coverSrc}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-[6%] flex items-center justify-between">
          <span className="inline-flex items-center rounded-full bg-[#9B1C31] px-2.5 py-0.5 font-sans text-[10px] font-medium text-[#FBFAF7]">
            {project.category}
          </span>
          <span className="font-serif text-[13px] italic text-[#9A99A0]">
            Plate {project.num}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[rgba(22,22,26,0.1)] pt-[3.5%] text-[10px] text-[#9A99A0]">
        <span>{project.role}</span>
        <span className="font-serif text-[13px] italic">{project.pageRight}</span>
      </div>
    </div>
  );

  const renderProjectTextPage = (project: SpreadProject) => (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FBFAF7] p-[8%]"
      style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "220px" }}
    >
      <div className="flex items-center justify-between text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#9A99A0]">
        <span>Chapter {project.num}</span>
        <span>{project.category}</span>
      </div>

      <div className="my-auto py-[4%]">
        <span className="font-serif text-[clamp(24px,2.8vw,34px)] italic text-[#9B1C31]/80">
          {project.num}
        </span>
        <h2 className="mt-2 font-serif text-[clamp(28px,3.2vw,42px)] font-light leading-[1.04] tracking-[-0.03em] text-[#16161A]">
          {project.title}
        </h2>
        <div className="my-[6%] h-px w-10 bg-[#9B1C31]/40" />
        <p className="max-w-[30ch] font-sans text-[clamp(12px,1.05vw,14.5px)] leading-[1.6] text-[#5C5B63]">
          {project.summary}
        </p>
        <div className="mt-[8%]">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#16161A] px-4 py-2 font-sans text-[12px] font-medium text-[#EFECE6] no-underline transition-colors hover:bg-[#9B1C31]"
          >
            <span>Open case study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[rgba(22,22,26,0.1)] pt-[3.5%] text-[10px] text-[#9A99A0]">
        <span>{project.year}</span>
        <span className="font-serif text-[13px] italic">{project.pageLeft}</span>
      </div>
    </div>
  );

  // Page 03 — Exact Folia "Selected work" Contents page (revealed right under the opening cover!)
  const renderContentsPage = () => (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FBFAF7] px-[9%] py-[8%]"
      style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "220px" }}
    >
      <div className="flex items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#9A99A0]">
        <span>Contents</span>
        <span className="tabular-nums">2024 — 2026</span>
      </div>

      <div className="my-auto py-[4%]">
        <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] font-light leading-[1.04] tracking-[-0.03em] text-[#16161A]">
          Selected <em className="italic">work</em>
        </h2>

        <div className="mt-[7%] divide-y divide-[rgba(22,22,26,0.12)] border-y border-[rgba(22,22,26,0.12)]">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => scrollToSpread(idx + 2)}
              className="group flex w-full items-center justify-between py-[3.2%] text-left transition-colors hover:text-[#9B1C31]"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-serif text-[12px] italic text-[#9A99A0] group-hover:text-[#9B1C31]">
                  {proj.num}
                </span>
                <span className="font-sans text-[clamp(12px,1.08vw,14.5px)] font-medium tracking-[-0.01em] text-[#16161A] group-hover:text-[#9B1C31]">
                  {proj.title}
                </span>
              </span>
              <span className="font-sans text-[clamp(11px,0.95vw,12.5px)] tabular-nums text-[#9A99A0]">
                p. {proj.pageLeft}
              </span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollToSpread(projects.length + 2)}
            className="group flex w-full items-center justify-between py-[2.8%] text-left transition-colors hover:text-[#9B1C31]"
          >
            <span className="flex items-baseline gap-3">
              <span className="font-serif text-[12px] italic text-[#9A99A0] group-hover:text-[#9B1C31]">
                07
              </span>
              <span className="font-sans text-[clamp(12px,1.08vw,14.5px)] font-medium tracking-[-0.01em] text-[#16161A] group-hover:text-[#9B1C31]">
                Photography
              </span>
            </span>
            <span className="font-sans text-[clamp(11px,0.95vw,12.5px)] tabular-nums text-[#9A99A0]">
              p. 16
            </span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-end text-[#9A99A0]">
        <span className="font-serif text-[15px] italic tabular-nums">03</span>
      </div>
    </div>
  );

  // Page 16 — Photography spread left page
  const renderPhotoLeftPage = () => (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FBFAF7] px-[8.5%] py-[8%]"
      style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "220px" }}
    >
      <div className="flex items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#9A99A0]">
        <span>Photography</span>
        <span>From the lens</span>
      </div>

      <div className="my-auto flex flex-col justify-center py-[4%]">
        <h2 className="font-serif text-[clamp(26px,2.8vw,38px)] font-light leading-[1.06] tracking-[-0.025em] text-[#16161A]">
          Through the <em className="italic text-[#9B1C31]">lens.</em>
        </h2>
        <div className="mt-[5%] grid grid-cols-2 gap-[4%]">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[5px] border border-[rgba(22,22,26,0.08)] bg-[#F6F4EF]">
            <img
              src="/gallery/work-10.jpg"
              alt="Warm vaulted hall photography"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-[18%] aspect-[4/5] w-full overflow-hidden rounded-[5px] border border-[rgba(22,22,26,0.08)] bg-[#F6F4EF]">
            <img
              src="/gallery/work-54.jpg"
              alt="Minimal white architecture photography"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <p className="mt-[5%] max-w-[34ch] font-sans text-[clamp(11.5px,0.98vw,13px)] leading-[1.55] text-[#5C5B63]">
          Quiet geometry, morning light, and stories caught between travels.
        </p>
        <div className="mt-[4%]">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 font-sans text-[12px] font-medium text-[#16161A] underline underline-offset-4 transition-colors hover:text-[#9B1C31]"
          >
            <span>Explore all 96 frames</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-between text-[#9A99A0]">
        <span className="font-serif text-[14px] italic tabular-nums">16</span>
        <span className="text-[10px] uppercase tracking-[0.16em]">Archive</span>
      </div>
    </div>
  );

  // Page 17 — Photography spread right page
  const renderPhotoRightPage = () => (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FBFAF7] px-[8.5%] py-[8%]"
      style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "220px" }}
    >
      <div className="flex items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#9A99A0]">
        <span>Plates</span>
        <span>Selected Frames</span>
      </div>

      <div className="my-auto flex flex-col justify-center gap-[4%] py-[4%]">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[rgba(22,22,26,0.08)] bg-[#F6F4EF] shadow-[0_14px_30px_-18px_rgba(22,20,16,0.3)]">
          <img
            src="/gallery/work-69.jpg"
            alt="Reflections after dusk"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-[4%]">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-[5px] border border-[rgba(22,22,26,0.08)] bg-[#F6F4EF]">
            <img
              src="/gallery/work-03.jpg"
              alt="Heritage architecture detail"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] w-full overflow-hidden rounded-[5px] border border-[rgba(22,22,26,0.08)] bg-[#F6F4EF]">
            <img
              src="/gallery/work-27.jpg"
              alt="Misty tea hills landscape"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="flex items-center justify-between text-[10.5px] text-[#9A99A0]">
          <span>Plate I — Reflections</span>
          <span>Plate II &amp; III — Heritage &amp; Hills</span>
        </div>
      </div>

      <div className="flex items-center justify-end text-[#9A99A0]">
        <span className="font-serif text-[14px] italic tabular-nums">17</span>
      </div>
    </div>
  );

  // Page 18 — Final open spread left page (ABOUT | EST. 2024)
  const renderAboutEndPage = () => (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FBFAF7] px-[9%] py-[8%]"
      style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "220px" }}
    >
      <div className="flex items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#9A99A0]">
        <span>About</span>
        <span className="tabular-nums">Est. 2024</span>
      </div>

      <div className="my-auto flex flex-col justify-center py-[4%]">
        <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[6px] border border-[rgba(22,22,26,0.08)] bg-[#EFECE6] p-[5%]">
          <div className="aspect-square h-full overflow-hidden rounded-full border border-[rgba(22,22,26,0.12)] bg-[#16161A] shadow-[0_18px_40px_-20px_rgba(22,20,16,0.3)]">
            <img
              src={AVATAR_URL}
              alt="Francis Gigi portrait"
              className="h-full w-full scale-[1.06] object-cover object-top"
            />
          </div>
        </div>
        <p className="mt-[7%] max-w-[30ch] font-serif text-[clamp(18px,1.9vw,25px)] font-light leading-[1.3] tracking-[-0.015em] text-[#16161A]">
          Two years, eight projects and a soft spot for the details everybody
          feels.
        </p>
      </div>

      <div className="flex items-center justify-start text-[#9A99A0]">
        <span className="font-serif text-[14px] italic tabular-nums">18</span>
      </div>
    </div>
  );

  // Page 19 — Final open spread right page (CONTACT | THE END — FOR NOW)
  const renderContactEndPage = () => (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FBFAF7] px-[9%] py-[8%]"
      style={{ backgroundImage: PAPER_GRAIN, backgroundSize: "220px" }}
    >
      <div className="flex items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#9A99A0]">
        <span>Contact</span>
        <span>The end — for now</span>
      </div>

      <div className="my-auto py-[4%]">
        <h2 className="font-serif text-[clamp(34px,4vw,54px)] font-light leading-[1.02] tracking-[-0.03em] text-[#16161A]">
          Let’s write
          <br />
          the <em className="italic text-[#9B1C31]">next</em>
          <br />
          <em className="italic text-[#9B1C31]">chapter.</em>
        </h2>

        <a
          href={`mailto:${EMAIL}`}
          className="mt-[7%] inline-block max-w-full break-all border-b border-[rgba(22,22,26,0.16)] pb-1 font-sans text-[clamp(13px,1.25vw,16.5px)] font-medium text-[#16161A] no-underline transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
        >
          {EMAIL}
        </a>

        <div className="mt-[7%] flex flex-wrap items-center gap-2.5">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#16161A] px-4 font-sans text-[12px] font-medium text-[#EFECE6] no-underline transition-colors hover:bg-[#9B1C31]"
          >
            <span>Book a call</span>
            <span aria-hidden="true">→</span>
          </a>
          <a
            href={RESUME_PATH}
            download={RESUME_FILENAME}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[rgba(22,22,26,0.18)] bg-transparent px-4 font-sans text-[12px] font-medium text-[#16161A] no-underline transition-colors hover:border-[#16161A]"
          >
            <span>Résumé</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="flex items-center justify-end text-[#9A99A0]">
        <span className="font-serif text-[14px] italic tabular-nums">19</span>
      </div>
    </div>
  );

  // Mobile fallback
  const mobileSpreadProject =
    activeSpread >= 2 && activeSpread <= projects.length + 1
      ? projects[activeSpread - 2]
      : null;

  return (
    <section
      ref={containerRef}
      aria-label="Interactive Portfolio Monograph"
      className="relative w-full bg-[#EFECE6]"
      style={{ height: isMobile ? "340vh" : "620vh" }}
    >
      {/* Top 0 full-height sticky so lifting 3D cover passes cleanly behind floating transparent header */}
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-between px-5 pb-6 pt-[78px] sm:px-8">
        {/* Desktop 3D flipping book stage */}
        {!isMobile ? (
          <div
            ref={stageRef}
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            onClick={handleStageClick}
            className="relative flex w-full flex-1 cursor-none items-center justify-center"
            style={{
              perspective: "2100px",
              perspectiveOrigin: "50% 54%",
            }}
          >
            {/* Floating crimson circular "Turn" cursor */}
            <div
              ref={turnCursorRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-50 grid h-[72px] w-[72px] place-items-center rounded-full bg-[#9B1C31] font-sans text-[12px] font-medium tracking-[0.02em] text-[#FBFAF7] shadow-[0_14px_30px_-8px_rgba(155,28,49,0.55)] transition-opacity duration-200"
              style={{
                opacity: 0,
              }}
            >
              {turnLabel}
            </div>

            <div
              ref={bookRef}
              className="relative will-change-transform"
              style={
                {
                  "--ph": "min(74vh, calc(43vw / 0.78), 670px)",
                  "--pw": "calc(var(--ph) * 0.78)",
                  width: "calc(var(--pw) * 2)",
                  height: "var(--ph)",
                  transformStyle: "preserve-3d",
                  transform: "translate3d(-25%, 0, 0)",
                } as React.CSSProperties
              }
            >
              {/* Soft grounded floor shadow (stretches gracefully underneath lifting cover!) */}
              <div
                ref={floorShadowRef}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-7 left-[51%] right-[1%] h-10 rounded-full bg-[rgba(22,20,16,0.2)] blur-xl"
              />

              {/* Crimson ribbon bookmark anchored right beneath the spine */}
              <div
                ref={ribbonRef}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-9 left-1/2 z-0 ml-[14px] h-12 w-[16px] -translate-x-1/2 bg-[#8E1A2E] shadow-md transition-opacity duration-300"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
                }}
              />

              {/* 3D spread container */}
              <div
                ref={spreadRef}
                className="relative h-full w-full"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "rotateX(8.5deg)",
                }}
              >
                {/* Static left back cover board (hidden while cover is closed) */}
                <div
                  ref={leftBoardRef}
                  aria-hidden="true"
                  className="folia-cloth absolute left-0 top-0 h-full w-1/2 rounded-l-[10px] rounded-r-[2px] opacity-0"
                  style={{
                    boxShadow:
                      "-1px 1px 0 #ECE7DE, -2px 2px 0 #DED8CD, -3px 3px 0 #ECE7DE, -4px 4px 0 #DAD4C8, -8px 10px 26px rgba(22,20,16,0.22)",
                  }}
                />

                {/* Static right thick stacked paper block — holds final Page 17 (CONTACT) so book stays OPEN! */}
                <div
                  ref={rightBoardRef}
                  className="absolute right-0 top-0 h-full w-1/2 overflow-hidden rounded-l-[2px] rounded-r-[10px] bg-[#FBFAF7]"
                  style={{
                    boxShadow:
                      "2px 1px 0 #EFEBE2, 4px 2px 0 #DED8CC, 6px 3px 0 #EFEBE2, 8px 4px 0 #D8D1C4, 10px 5px 0 #EFEBE2, 12px 6px 0 #CFC8BA",
                  }}
                >
                  {renderContactEndPage()}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 top-0 w-10"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(22,20,16,0.14), rgba(22,20,16,0.04) 42%, transparent)",
                    }}
                  />
                </div>

                {/* Turning double-sided leaves */}
                {Array.from({ length: totalLeaves }).map((_, i) => {
                  const isCover = i === 0;
                  const isContents = i === 1;
                  const isPhotoSpreadRight = i === totalLeaves - 1;
                  const isPhotoSpreadLeft = i === totalLeaves - 2;

                  // Front face (visible when leaf sits on the right)
                  let frontContent: React.ReactNode;
                  if (isCover) {
                    frontContent = (
                      <div className="folia-cloth relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[3px] rounded-r-[12px] p-[8.5%] shadow-[0_24px_60px_-20px_rgba(22,20,16,0.45),inset_0_1px_0_rgba(255,255,255,0.14)]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 left-0 top-0 w-[26px]"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.06) 55%, rgba(255,255,255,0.12) 72%, rgba(0,0,0,0.16) 86%, transparent 100%)",
                          }}
                        />
                        <div className="relative flex h-full w-full flex-col justify-between border border-[#F0D3A6]/32 p-[7.5%]">
                          <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-[#F0D3A6]/85">
                            <span>Portfolio</span>
                            <span>2026</span>
                          </div>
                          <div className="folia-cover-in my-auto text-center">
                            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#F0D3A6]/75">
                              Selected Works
                            </p>
                            <h1 className="folia-foil mt-4 font-serif text-[clamp(44px,5vw,70px)] font-light leading-[0.98] tracking-[-0.03em]">
                              Francis
                              <br />
                              <em className="italic">Gigi</em>
                            </h1>
                            <div className="mx-auto my-5 h-px w-10 bg-[#F0D3A6]/45" />
                            <p className="font-sans text-[12px] tracking-[0.06em] text-[#F0D3A6]/80">
                              Product &amp; Brand Designer · 2024–2026
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#F0D3A6]/75">
                            <span>Thrissur</span>
                            <span>Vol. 07</span>
                          </div>
                        </div>
                      </div>
                    );
                  } else if (isContents) {
                    frontContent = renderContentsPage();
                  } else if (isPhotoSpreadRight) {
                    frontContent = renderPhotoRightPage();
                  } else {
                    const project = projects[i - 2];
                    frontContent = renderProjectImagePage(project);
                  }

                  // Back face (visible when leaf has flipped to the left)
                  let backContent: React.ReactNode;
                  if (isCover) {
                    backContent = (
                      <div
                        className="relative flex h-full w-full flex-col justify-between bg-[#FBFAF7] p-[9%]"
                        style={{
                          backgroundImage: PAPER_GRAIN,
                          backgroundSize: "220px",
                        }}
                      >
                        <div className="flex items-center justify-between text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#9A99A0]">
                          <span>Preface</span>
                          <span>Vol. 07</span>
                        </div>
                        <div className="my-auto py-[4%]">
                          <h2 className="font-serif text-[clamp(26px,2.8vw,36px)] font-light leading-[1.15] tracking-[-0.02em] text-[#16161A]">
                            Calm products &amp;{" "}
                            <em className="italic text-[#9B1C31]">
                              honest interfaces.
                            </em>
                          </h2>
                          <p className="mt-5 max-w-[30ch] font-sans text-[clamp(12px,1.02vw,14px)] leading-[1.65] text-[#5C5B63]">
                            A curated monograph of mobile apps, web products,
                            and visual systems designed by Francis Gigi in
                            Thrissur, Kerala.
                          </p>
                        </div>
                        <div className="flex items-center justify-between border-t border-[rgba(22,22,26,0.1)] pt-[3.5%] text-[10.5px] text-[#9A99A0]">
                          <span>Francis Gigi</span>
                          <span className="font-serif text-[14px] italic">02</span>
                        </div>
                      </div>
                    );
                  } else if (isPhotoSpreadLeft) {
                    backContent = renderPhotoLeftPage();
                  } else if (isPhotoSpreadRight) {
                    // Final left page (18 — ABOUT) pairing openly with Page 19 (CONTACT) — book stays open!
                    backContent = renderAboutEndPage();
                  } else {
                    const project = projects[i - 1];
                    backContent = renderProjectTextPage(project);
                  }

                  return (
                    <div
                      key={i}
                      ref={(el) => {
                        leafRefs.current[i] = el;
                      }}
                      className="absolute left-1/2 top-0 h-full w-1/2 origin-left will-change-transform"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: "rotateY(0deg)",
                        zIndex: totalLeaves - i + 10,
                      }}
                    >
                      {/* Front face (right page) */}
                      <div
                        className="absolute inset-0 overflow-hidden rounded-l-[2px] rounded-r-[10px]"
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          boxShadow: "1px 0 0 rgba(22,22,26,0.08)",
                        }}
                      >
                        {frontContent}
                        {!isCover && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 left-0 top-0 w-10"
                            style={{
                              background:
                                "linear-gradient(90deg, rgba(22,20,16,0.16), rgba(22,20,16,0.05) 42%, transparent)",
                            }}
                          />
                        )}
                        <div
                          ref={(el) => {
                            shadeFrontRefs.current[i] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[#161410] opacity-0"
                        />
                      </div>

                      {/* Back face (left page after rotating -180deg) */}
                      <div
                        className="absolute inset-0 overflow-hidden rounded-l-[10px] rounded-r-[2px]"
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                          boxShadow: "-1px 0 0 rgba(22,22,26,0.08)",
                        }}
                      >
                        {backContent}
                        {!isPhotoSpreadRight && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 right-0 top-0 w-10"
                            style={{
                              background:
                                "linear-gradient(270deg, rgba(22,20,16,0.16), rgba(22,20,16,0.05) 42%, transparent)",
                            }}
                          />
                        )}
                        <div
                          ref={(el) => {
                            shadeBackRefs.current[i] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[#161410] opacity-0"
                        />
                      </div>
                    </div>
                  );
                })}

                {/* Swept cast shadow on opposite page while turning */}
                <div
                  ref={castRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-[5] w-1/2 origin-left opacity-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(22,20,16,0.34), transparent 68%)",
                  }}
                />
              </div>
            </div>

            {/* Right-edge chapter rail */}
            <nav
              aria-label="Book chapters"
              className="absolute right-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
            >
              {railLabels.map((label, idx) => {
                const isActive = activeSpread === idx;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToSpread(idx);
                    }}
                    aria-label={`Jump to ${label}`}
                    className="group flex cursor-pointer items-center gap-2 bg-transparent p-0.5 text-[10px] font-medium uppercase tracking-[0.14em]"
                  >
                    <span
                      className={`transition-all duration-200 ${
                        isActive
                          ? "translate-x-0 text-[#9B1C31] opacity-100"
                          : "translate-x-1 text-[#9A99A0] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    >
                      {label}
                    </span>
                    <span
                      className={`block rounded-full transition-all duration-200 ${
                        isActive
                          ? "h-2 w-2 bg-[#9B1C31]"
                          : "h-1.5 w-1.5 bg-[rgba(22,22,26,0.22)] group-hover:bg-[#16161A]"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>
        ) : (
          /* Mobile single-page showcase */
          <div className="my-4 flex w-full max-w-[340px] flex-1 flex-col items-center justify-center">
            {activeSpread === 0 ? (
              <div
                onClick={() => scrollToSpread(1)}
                className="folia-cloth relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-l-[6px] rounded-r-[12px] p-6 shadow-[0_24px_50px_-18px_rgba(22,20,16,0.45)]"
              >
                <div className="flex h-full flex-col justify-between border border-[#F0D3A6]/30 p-5 text-center">
                  <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-[#F0D3A6]/80">
                    <span>Portfolio</span>
                    <span>Vol. 07</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#F0D3A6]/75">
                      Selected Works
                    </p>
                    <h1 className="folia-foil mt-3 font-serif text-[48px] font-light leading-[0.98] tracking-[-0.03em]">
                      Francis
                      <br />
                      <em className="italic">Gigi</em>
                    </h1>
                    <p className="mt-4 text-[12px] text-[#F0D3A6]/80">
                      Product &amp; Brand Designer
                    </p>
                  </div>
                  <div className="flex justify-between text-[10px] uppercase tracking-[0.18em] text-[#F0D3A6]/70">
                    <span>Thrissur</span>
                    <span>Scroll ↓</span>
                  </div>
                </div>
              </div>
            ) : activeSpread === 1 ? (
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-[rgba(22,22,26,0.12)] shadow-[0_24px_50px_-20px_rgba(22,20,16,0.3)]">
                {renderContentsPage()}
              </div>
            ) : mobileSpreadProject ? (
              <Link
                to={`/projects/${mobileSpreadProject.id}`}
                className="flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-[10px] border border-[rgba(22,22,26,0.12)] bg-[#FBFAF7] p-5 text-[#16161A] no-underline shadow-[0_24px_50px_-20px_rgba(22,20,16,0.3)]"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#9A99A0]">
                  <span>Chapter {mobileSpreadProject.num}</span>
                  <span>{mobileSpreadProject.year}</span>
                </div>
                <div className="my-4 aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#F6F4EF]">
                  <StoredImage
                    src={mobileSpreadProject.coverSrc}
                    alt={mobileSpreadProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-flex rounded-full bg-[#9B1C31] px-2.5 py-0.5 text-[10px] font-medium text-[#FBFAF7]">
                    {mobileSpreadProject.category}
                  </span>
                  <h2 className="mt-2 font-serif text-[28px] font-light leading-[1.08]">
                    {mobileSpreadProject.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.5] text-[#5C5B63]">
                    {mobileSpreadProject.summary}
                  </p>
                </div>
              </Link>
            ) : activeSpread === projects.length + 2 ? (
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-[rgba(22,22,26,0.12)] shadow-[0_24px_50px_-20px_rgba(22,20,16,0.3)]">
                {renderPhotoLeftPage()}
              </div>
            ) : (
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-[rgba(22,22,26,0.12)] shadow-[0_24px_50px_-20px_rgba(22,20,16,0.3)]">
                {renderContactEndPage()}
              </div>
            )}

            <div className="mt-5 flex items-center gap-1.5">
              {railLabels.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => scrollToSpread(idx)}
                  aria-label={`Chapter ${label}`}
                  className={`h-1.5 rounded-full transition-all ${
                    activeSpread === idx
                      ? "w-5 bg-[#9B1C31]"
                      : "w-1.5 bg-[rgba(22,22,26,0.2)]"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Bottom bar */}
        <div className="mx-auto flex w-full max-w-[1296px] items-center justify-between border-t border-[rgba(22,22,26,0.1)] pt-4">
          <div
            ref={cueRef}
            className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#5C5B63] transition-opacity duration-300"
          >
            <span>Scroll to open</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#index"
              className="inline-flex h-8 items-center rounded-full border border-[rgba(22,22,26,0.18)] px-3.5 font-sans text-[12px] font-medium text-[#16161A] no-underline transition-colors hover:border-[#16161A] hover:bg-[#16161A] hover:text-[#EFECE6]"
            >
              Skip to index
            </a>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-8 items-center rounded-full bg-[#9B1C31] px-3.5 font-sans text-[12px] font-medium text-[#FBFAF7] transition-colors hover:bg-[#8E1A2E]"
                >
                  Resume
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="min-w-[180px] border-[rgba(22,22,26,0.12)] bg-[#FBFAF7]"
              >
                <DropdownMenuItem
                  onClick={() =>
                    window.open(RESUME_PATH, "_blank", "noopener,noreferrer")
                  }
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View Resume
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href={RESUME_PATH} download={RESUME_FILENAME}>
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </section>
  );
};
