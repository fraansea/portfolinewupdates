import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { FunctionWorldCaseStudy } from "./FunctionWorldCaseStudy";
import { ServEaseCaseStudy } from "./ServEaseCaseStudy";
import { StudioAoiCaseStudy } from "./StudioAoiCaseStudy";
import { getProjects } from "@/lib/projectData";
import NotFound from "../NotFound";

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const projects = useMemo(() => getProjects(), []);

  if (id === "function-world") return <FunctionWorldCaseStudy />;
  if (id === "project_1771084172113_obj8ikw") return <ServEaseCaseStudy />;
  if (id === "studioaoi") return <StudioAoiCaseStudy />;

  const currentIndex = projects.findIndex((p) => p.id === id);
  const project = currentIndex !== -1 ? projects[currentIndex] : undefined;
  if (!project) return <NotFound />;

  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : undefined;

  return (
    <article className="w-full bg-[#EFECE6] px-5 pb-20 pt-8 sm:px-8 sm:pb-28 sm:pt-12 lg:px-12">
      <div className="mx-auto w-full max-w-[1160px]">
        <ProjectHero
          title={project.title}
          live_link={project.live_link}
          main_img={project.titleImageUrl}
          type={project.type}
          description={project.description}
        />

        <ProjectSection {...project} />

        {/* Bottom navigation */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[rgba(22,22,26,0.12)] pt-10 sm:mt-24 sm:flex-row sm:items-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(22,22,26,0.18)] px-5 py-2.5 font-sans text-[13px] font-medium text-[#16161A] no-underline transition-colors hover:border-[#16161A] hover:bg-[#16161A] hover:text-[#EFECE6]"
          >
            All Projects
          </Link>

          {nextProject && (
            <Link
              to={`/projects/${nextProject.id}`}
              className="group inline-flex flex-col items-start text-[#16161A] no-underline sm:items-end"
            >
              <span className="folia-eyebrow">Next Case Study</span>
              <span className="mt-1 inline-flex items-center gap-2 font-serif text-[clamp(24px,3vw,34px)] font-light leading-tight tracking-[-0.02em] transition-colors group-hover:text-[#9B1C31]">
                <span>{nextProject.title}</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectDetails;
