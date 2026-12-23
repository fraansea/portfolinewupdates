import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { FunctionWorldCaseStudy } from "./FunctionWorldCaseStudy";
import { ServEaseCaseStudy } from "./ServEaseCaseStudy";
import { StudioAoiCaseStudy } from "./StudioAoiCaseStudy";
import { getProjects } from "@/lib/projectData";
import { useParams } from "react-router-dom";
import NotFound from "../NotFound";
const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  if (id === "function-world") return <FunctionWorldCaseStudy />;
  if (id === "project_1771084172113_obj8ikw") return <ServEaseCaseStudy />;
  if (id === "studioaoi") return <StudioAoiCaseStudy />;
  const project = getProjects().find((project) => project.id == id);
  if (!project) return <NotFound />;
  return (
    <div className="flex w-[510px] max-w-full flex-col items-stretch px-8 md:px-0">
      <ProjectHero
        title={project.title}
        live_link={project.live_link}
        main_img={project.titleImageUrl}
        type={project.type}
      />

      <ProjectSection {...project} />
    </div>
  );
};

export default ProjectDetails;
