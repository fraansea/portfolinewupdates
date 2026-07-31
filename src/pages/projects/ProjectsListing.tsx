import React from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/projectData";

const ProjectsListing: React.FC = () => {
  const projects = getProjects();

  return (
    <section
      className="flex w-full flex-col items-center px-4 py-16 max-md:items-center max-md:text-center sm:px-8 md:px-12"
      data-aos="fade-up"
    >
      <h1 className="font-manrope text-[32px] font-semibold leading-none tracking-[-0.96px] text-black">
        All Projects
      </h1>
      <p className="mt-4 font-manrope text-base font-normal text-zinc-600">
        A collection of work I'm proud to share.
      </p>
      <div className="mt-12 flex w-full max-w-6xl flex-wrap justify-center gap-8">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            title={project.title}
            description={project.description}
            titleImageUrl={project.titleImageUrl}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsListing;
