import type { ProjectDataInterface } from "@/lib/projectData";
import React from "react";
import { StoredImage } from "@/components/StoredImage";

export const ProjectSection: React.FC<ProjectDataInterface> = ({
  title,
  description,
  sections,
}) => {
  const displaySections = sections && sections.length > 0
    ? sections
    : [
        { title: "Solution", description: "", images: [] as { url: string; visible: boolean }[] },
      ];

  return (
    <>
      <section className="w-full">
        <h2 className="mt-[74px] text-2xl font-semibold leading-[1.1] tracking-[-0.72px] text-black max-md:mt-8 max-md:text-xl">
          Project Overview
        </h2>

        <p className="mt-5 text-base font-medium leading-[22px] tracking-[0.16px] text-[rgba(90,90,90,1)] max-md:mr-2.5 max-md:max-w-full max-md:line-clamp-6">
          {description}
        </p>
      </section>

      {displaySections.map((section, i) => (
        <section key={i} className="w-full">
          <h2 className="mt-[74px] text-2xl font-semibold leading-[1.1] tracking-[-0.72px] text-black max-md:mt-8 max-md:text-xl">
            {section.title}
          </h2>

          <p className="mt-5 text-base font-medium leading-[22px] tracking-[0.16px] text-[rgba(90,90,90,1)] max-md:mr-2.5 max-md:max-w-full max-md:line-clamp-4">
            {section.description}
          </p>

          {section.images
            ?.filter((img) => img.visible && img.url)
            .map((img, j) => (
              <StoredImage
                key={j}
                src={img.url}
                alt={section.description}
                className="mt-[72px] aspect-[1.34] w-full rounded-[20px] object-contain max-md:mt-6 max-md:max-h-[280px] max-md:object-contain"
              />
            ))}
        </section>
      ))}
    </>
  );
};
