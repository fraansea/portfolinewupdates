import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { getProjects, type ProjectDataInterface } from "@/lib/projectData";
import { StoredImage } from "@/components/StoredImage";
import { Reveal } from "@/components/Reveal";
import { playTick } from "@/lib/zineSound";
import { GridShootingStars } from "@/components/GridShootingStars";

const WORK_STAR_PALETTE = [
  "24, 24, 28", // Charcoal Ink
  "82, 82, 90", // Graphite
  "128, 128, 136", // Soft Pencil Grey
];

const WORK_GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(0,0,0,0.038) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.038) 1px, transparent 1px)",
  backgroundSize: "140px 140px",
};

const EMAIL = "francis19gigi21@gmail.com";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/francis-gigi-kuyilanparambil-39942a27b/";
const INSTAGRAM_URL =
  "https://www.instagram.com/fraansea?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const GITHUB_URL = "https://github.com/fraansea";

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

const PROJECT_CATEGORY: Record<string, string> = {
  "function-world": "Mobile App Design",
  project_1771084172113_obj8ikw: "Product & UI/UX",
  studioaoi: "Architecture Website",
  "miles-cash": "Web Product Design",
  "the-side-dish": "Editorial Media Site",
  plank: "Web3 Infrastructure",
  framquest: "Gamified App Design",
  project_1771102648975_nyotvv5: "Healthcare Website",
};

function sortProjects(projects: ProjectDataInterface[]) {
  return [...projects].sort((a, b) => {
    const ia = PRIORITY_ORDER.indexOf(a.id);
    const ib = PRIORITY_ORDER.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}

const ProjectsListing: React.FC = () => {
  const projects = useMemo(() => sortProjects(getProjects()), []);

  return (
    <section className="relative min-h-[calc(100svh-76px)] w-full bg-white px-5 pb-16 pt-10 text-black sm:px-10 sm:pt-14 lg:px-20">
      {/* Subtle drifting 140px drafting grid + locked streaks, nodes & ticks */}
      <GridShootingStars
        gridSize={140}
        gridStyle={WORK_GRID_STYLE}
        palette={WORK_STAR_PALETTE}
        count={7}
        nodeCount={8}
        tickCount={5}
        horizontalBias={0.5}
      />

      {/* Subtle vertical version stamp on right edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none fixed bottom-12 right-5 z-20 hidden font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-black/55 xl:block"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        2026 . Ver . 02
      </span>

      <div className="relative z-[1] mx-auto max-w-[1160px]">
        {/* Header block matching anishdesignn.com/work */}
        <div className="grid grid-cols-1 items-center gap-6 pb-10 sm:pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <h1 className="font-mono text-[clamp(34px,5.2vw,60px)] font-medium uppercase leading-[1.02] tracking-[-0.04em] text-black">
            Selected work
          </h1>

          <p className="max-w-[44ch] font-mono text-[12px] leading-[1.75] text-black/85 sm:text-[13px] lg:justify-self-end">
            Recent projects: mobile apps, product interfaces and web
            experiences, each taken from{" "}
            <span className="bg-[#FFF5B5] px-1 py-0.5">
              first sketch to final pixel.
            </span>
          </p>
        </div>

        {/* Clean 2-column borderless rounded showcase grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-x-9 md:gap-y-14">
          {projects.map((project, i) => {
            const category =
              PROJECT_CATEGORY[project.id] ??
              (project.type === "app" ? "Mobile App" : "Website Design");
            const displayTitle =
              project.title.length > 34 ? "Punarjani Clinic" : project.title;

            const card = (
              <Link
                to={`/projects/${project.id}`}
                onMouseEnter={() => playTick(460)}
                className="group relative block text-black no-underline"
              >
                {/* Metallic paperclip clipped onto first card */}
                {i === 0 && (
                  <span className="animate-zine-clip-sway pointer-events-none absolute -right-5 top-[26%] z-20 hidden h-9 w-16 md:block">
                    <svg
                      viewBox="0 0 80 44"
                      aria-hidden="true"
                      className="h-9 w-16 rotate-[22deg] drop-shadow-sm transition-transform duration-500 group-hover:rotate-[28deg]"
                    >
                      <path
                        d="M6 20 C 6 10, 16 6, 26 6 L 62 6 C 72 6, 76 14, 76 22 C 76 30, 72 38, 62 38 L 22 38 C 16 38, 12 34, 12 28 C 12 22, 16 18, 22 18 L 56 18"
                        fill="none"
                        stroke="#C5C7CA"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M6 20 C 6 10, 16 6, 26 6 L 62 6 C 72 6, 76 14, 76 22 C 76 30, 72 38, 62 38 L 22 38 C 16 38, 12 34, 12 28 C 12 22, 16 18, 22 18 L 56 18"
                        fill="none"
                        stroke="#6E7075"
                        strokeWidth="1"
                        strokeLinecap="round"
                        opacity="0.45"
                      />
                    </svg>
                  </span>
                )}

                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-black/[0.07] bg-[#F5F5F5] transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:rounded-[24px] ${
                    i % 2 === 0 ? "group-hover:rotate-[0.35deg]" : "group-hover:-rotate-[0.35deg]"
                  }`}
                >
                  <StoredImage
                    src={project.titleImageUrl}
                    alt={displayTitle}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* Minimal 1-line metadata footer */}
                <div className="mt-3.5 flex items-baseline justify-between gap-4 px-0.5">
                  <h2 className="truncate font-mono text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black transition-colors group-hover:text-[#FF7E4D] sm:text-[12.5px]">
                    {displayTitle}
                  </h2>
                  <span className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-black/45 sm:text-[11px]">
                    {category}
                  </span>
                </div>
              </Link>
            );

            return i < 4 ? (
              <div key={project.id}>{card}</div>
            ) : (
              <Reveal key={project.id} delay={(i % 2) * 90} y={24}>
                {card}
              </Reveal>
            );
          })}
        </div>

        {/* Minimal footer matching anishdesignn.com/work */}
        <footer className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-black/15 pt-10 font-mono text-[11px] uppercase tracking-[0.06em] text-black sm:flex-row sm:items-end">
          <div>
            <span className="block text-[10px] text-black/50">Say hello</span>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-1.5 inline-block break-all text-[12.5px] font-semibold lowercase tracking-normal text-black no-underline hover:text-[#FF7E4D]"
            >
              {EMAIL}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[10.5px] font-medium">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black no-underline hover:text-[#FF7E4D]"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black no-underline hover:text-[#FF7E4D]"
            >
              LinkedIn
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black no-underline hover:text-[#FF7E4D]"
            >
              Instagram
            </a>
          </div>

          <span className="text-[10px] text-black/50">
            © {new Date().getFullYear()} Francis Gigi
          </span>
        </footer>
      </div>
    </section>
  );
};

export default ProjectsListing;
