import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getProjects, type ProjectDataInterface } from "@/lib/projectData";
import { StoredImage } from "./StoredImage";
import { Reveal } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

const PRIORITY_ORDER = [
  "function-world",
  "project_1771084172113_obj8ikw",
  "studioaoi",
  "miles-cash",
  "the-side-dish",
  "plank",
  "framquest",
  "project_1771102648975_nyotvv5",
];

const PROJECT_META: Record<string, { label: string; year: string }> = {
  "function-world": { label: "Mobile App", year: "2026" },
  project_1771084172113_obj8ikw: { label: "Product", year: "2025" },
  studioaoi: { label: "Website", year: "2025" },
  "miles-cash": { label: "Product", year: "2026" },
  "the-side-dish": { label: "Editorial", year: "2026" },
  plank: { label: "Web3", year: "2026" },
  framquest: { label: "Mobile App", year: "2024" },
  project_1771102648975_nyotvv5: { label: "Website", year: "2024" },
};

function sortProjects(projects: ProjectDataInterface[]) {
  return [...projects].sort((a, b) => {
    const ia = PRIORITY_ORDER.indexOf(a.id);
    const ib = PRIORITY_ORDER.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}

export const WorkExperience: React.FC = () => {
  const projects = useMemo(() => sortProjects(getProjects()), []);
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const [hovered, setHovered] = useState<ProjectDataInterface | null>(null);

  // Damped spring state for card (lags slightly with velocity tilt) and View badge (tighter tracking)
  const motionRef = useRef({
    targetX: 0,
    targetY: 0,
    cardX: 0,
    cardY: 0,
    prevCardX: 0,
    tilt: 0,
    cursorX: 0,
    cursorY: 0,
    active: false,
  });

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const FRAME_INTERVAL = 1000 / 25; // 25 fps

    const tick = (now: number) => {
      const elapsed = now - lastTime;
      if (elapsed < FRAME_INTERVAL) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      lastTime = now - (elapsed % FRAME_INTERVAL);
      const m = motionRef.current;

      // Smooth damped lerp tuned for 25 fps
      m.cardX += (m.targetX - m.cardX) * 0.22;
      m.cardY += (m.targetY - m.cardY) * 0.22;

      // Velocity-based rotational tilt (-8deg .. +8deg)
      const vx = m.cardX - m.prevCardX;
      m.prevCardX = m.cardX;
      const targetTilt = Math.max(-8, Math.min(8, vx * 0.18 - 2));
      m.tilt += (targetTilt - m.tilt) * 0.3;

      // Tighter lerp for crimson circular "View" cursor
      m.cursorX += (m.targetX - m.cursorX) * 0.48;
      m.cursorY += (m.targetY - m.cursorY) * 0.48;

      if (previewRef.current) {
        const scale = m.active ? 1 : 0.86;
        previewRef.current.style.transform = `translate3d(${m.cardX - 150}px, ${m.cardY - 175}px, 0) rotate(${m.tilt.toFixed(2)}deg) scale(${scale})`;
        previewRef.current.style.opacity = m.active ? "1" : "0";
      }

      if (cursorRef.current) {
        const cScale = m.active ? 1 : 0.5;
        cursorRef.current.style.transform = `translate3d(${m.cursorX - 36}px, ${m.cursorY - 36}px, 0) scale(${cScale})`;
        cursorRef.current.style.opacity = m.active ? "1" : "0";
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    motionRef.current.targetX = e.clientX - rect.left;
    motionRef.current.targetY = e.clientY - rect.top;
  };

  const handleRowEnter = (
    project: ProjectDataInterface,
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    const section = sectionRef.current;
    if (section && !motionRef.current.active) {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      motionRef.current.targetX = x;
      motionRef.current.targetY = y;
      motionRef.current.cardX = x;
      motionRef.current.cardY = y;
      motionRef.current.prevCardX = x;
      motionRef.current.cursorX = x;
      motionRef.current.cursorY = y;
    }
    motionRef.current.active = true;
    setHovered(project);
  };

  const handleListLeave = () => {
    motionRef.current.active = false;
    setHovered(null);
  };

  return (
    <section
      id="index"
      ref={sectionRef}
      className="relative w-full border-t border-[rgba(22,22,26,0.1)] bg-[#EFECE6] px-5 py-24 sm:px-8 lg:py-32"
      onMouseMove={handleMouseMove}
    >
      <div className="mx-auto max-w-[1296px]">
        {/* Section Head */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[rgba(22,22,26,0.1)] pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="folia-eyebrow">Chapter 01 — The index</p>
              <SplitHeading
                as="h2"
                className="mt-4 font-serif text-[clamp(36px,4.2vw,55px)] font-light leading-[1.04] tracking-[-0.03em] text-[#16161A]"
                parts={[
                  {
                    text: `${projects.length === 8 ? "Eight" : projects.length} projects,`,
                  },
                  {
                    text: "one at a time.",
                    italic: true,
                    className: "text-[#9B1C31]",
                  },
                ]}
              />
            </div>

            <Link
              to="/projects"
              className="inline-flex w-fit items-center gap-2 border-b border-[#16161A]/30 pb-0.5 font-sans text-[13.5px] font-medium tracking-[0.01em] text-[#16161A] no-underline transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
            >
              <span>All work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Hairline index rows */}
        <div
          className="divide-y divide-[rgba(22,22,26,0.12)] border-b border-[rgba(22,22,26,0.12)]"
          onMouseLeave={handleListLeave}
        >
          {projects.map((project, i) => {
            const num = String(i + 1).padStart(2, "0");
            const meta = PROJECT_META[project.id] ?? {
              label: project.type === "app" ? "Mobile App" : "Website",
              year: "2025",
            };
            const displayTitle =
              project.title.length > 34 ? "Punarjani Clinic" : project.title;
            const isHovered = hovered?.id === project.id;

            return (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                onMouseEnter={(e) => handleRowEnter(project, e)}
                className="group relative grid grid-cols-[40px_1fr_auto] items-center gap-x-4 gap-y-3 py-7 text-[#16161A] no-underline transition-colors sm:grid-cols-[64px_minmax(0,1.6fr)_140px_72px_40px] sm:gap-x-6 sm:py-8 lg:cursor-none"
              >
                <span className="font-serif text-[18px] italic text-[#9A99A0]">
                  {num}
                </span>

                <span className="min-w-0">
                  <span
                    className={`block font-serif text-[clamp(28px,3.2vw,44px)] font-light leading-[1.06] tracking-[-0.03em] transition-all duration-300 ease-out ${
                      isHovered
                        ? "translate-x-2 italic text-[#9B1C31]"
                        : "text-[#16161A]"
                    }`}
                  >
                    {displayTitle}
                  </span>
                  <span className="mt-2 block max-w-[54ch] font-sans text-[13.5px] leading-[1.5] text-[#5C5B63]">
                    {project.description}
                  </span>
                </span>

                <span className="hidden sm:block">
                  <span className="inline-flex h-[22px] items-center rounded-full bg-[#9B1C31] px-2.5 font-sans text-[11px] font-medium text-[#FBFAF7]">
                    {meta.label}
                  </span>
                </span>

                <span className="hidden text-right font-sans text-[13px] tabular-nums text-[#9A99A0] sm:block">
                  {meta.year}
                </span>

                <span
                  className={`flex h-[32px] w-[32px] items-center justify-center justify-self-end rounded-full border transition-all duration-300 ${
                    isHovered
                      ? "border-[#16161A] bg-[#16161A] text-[#FBFAF7]"
                      : "border-[rgba(22,22,26,0.18)] text-[#16161A]"
                  }`}
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Floating spring-tilted editorial preview card (desktop) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[300px] overflow-hidden rounded-[10px] bg-[#F6F4EF] shadow-[0_32px_68px_-18px_rgba(22,20,16,0.38)] will-change-transform lg:block"
        style={{
          aspectRatio: "4 / 4.35",
          opacity: 0,
          transition: "opacity 0.25s ease",
        }}
      >
        {hovered?.titleImageUrl && (
          <StoredImage
            key={hovered.id}
            src={hovered.titleImageUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Floating circular crimson "View" cursor (desktop) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-30 hidden h-[72px] w-[72px] place-items-center rounded-full bg-[#9B1C31] font-sans text-[12px] font-medium tracking-[0.02em] text-[#FBFAF7] shadow-[0_14px_30px_-8px_rgba(155,28,49,0.55)] will-change-transform lg:grid"
        style={{
          opacity: 0,
          transition: "opacity 0.2s ease",
        }}
      >
        View
      </div>
    </section>
  );
};
