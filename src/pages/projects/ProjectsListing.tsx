import React, { useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getProjects, type ProjectDataInterface } from "@/lib/projectData";
import { StoredImage } from "@/components/StoredImage";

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

const ProjectsListing: React.FC = () => {
  const projects = useMemo(() => sortProjects(getProjects()), []);

  return (
    <section className="w-full bg-[#EFECE6] px-5 pb-24 pt-16 sm:px-8 lg:pt-24">
      <div className="mx-auto max-w-[1296px]">
        <div className="border-b border-[rgba(22,22,26,0.1)] pb-12">
          <p className="folia-eyebrow">Complete Index</p>
          <h1 className="mt-4 font-serif text-[clamp(42px,5.2vw,68px)] font-light leading-[1.03] tracking-[-0.03em] text-[#16161A]">
            Selected <em className="italic text-[#9B1C31]">work.</em>
          </h1>
          <p className="mt-4 max-w-[52ch] font-sans text-[15px] leading-[1.6] text-[#5C5B63]">
            Mobile apps, web products, and brand systems designed from research
            to handoff.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((project, i) => {
            const meta = PROJECT_META[project.id] ?? {
              label: project.type === "app" ? "Mobile App" : "Website",
              year: "2025",
            };
            const num = String(i + 1).padStart(2, "0");

            return (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group block text-[#16161A] no-underline"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-[rgba(22,22,26,0.1)] bg-[#F6F4EF]">
                  <StoredImage
                    src={project.titleImageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5 flex items-start justify-between gap-4 border-b border-[rgba(22,22,26,0.1)] pb-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-[14px] italic text-[#9A99A0]">
                        {num}
                      </span>
                      <span className="inline-flex h-[20px] items-center rounded-full bg-[#9B1C31] px-2.5 font-sans text-[10.5px] font-medium text-[#FBFAF7]">
                        {meta.label}
                      </span>
                      <span className="font-sans text-[12px] tabular-nums text-[#9A99A0]">
                        {meta.year}
                      </span>
                    </div>
                    <h2 className="mt-2.5 font-serif text-[30px] font-light leading-[1.1] tracking-[-0.02em] transition-colors group-hover:text-[#9B1C31]">
                      {project.title}
                    </h2>
                    <p className="mt-2 max-w-[46ch] font-sans text-[13.5px] leading-[1.55] text-[#5C5B63]">
                      {project.description}
                    </p>
                  </div>

                  <span className="mt-6 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-[rgba(22,22,26,0.18)] transition-all duration-300 group-hover:border-[#9B1C31] group-hover:bg-[#9B1C31] group-hover:text-[#FBFAF7]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsListing;
