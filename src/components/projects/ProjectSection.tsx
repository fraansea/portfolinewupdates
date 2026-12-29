import type { ProjectDataInterface } from "@/lib/projectData";
import React from "react";
import { StoredImage } from "@/components/StoredImage";

function cleanText(text: string | undefined): string {
  return (text ?? "").replace(/\u2028|\u2029/g, " ").replace(/\s+/g, " ").trim();
}

export const ProjectSection: React.FC<ProjectDataInterface> = ({
  title,
  sections,
}) => {
  const validSections = (sections ?? []).filter(
    (s) =>
      cleanText(s.title) ||
      cleanText(s.description) ||
      s.images?.some((img) => img.visible && img.url),
  );

  if (validSections.length === 0) {
    return (
      <section className="mt-14 border-t border-[rgba(22,22,26,0.1)] pt-10 sm:mt-20">
        <p className="folia-eyebrow">Status</p>
        <h2 className="mt-3 font-serif text-[clamp(26px,3vw,36px)] font-light tracking-[-0.02em] text-[#16161A]">
          Full breakdown coming soon.
        </h2>
        <p className="mt-3 max-w-[56ch] font-sans text-[15px] leading-[1.65] text-[#5C5B63]">
          Use the Figma link above to explore the complete {title} screens,
          flows, and components.
        </p>
      </section>
    );
  }

  return (
    <div className="mt-16 space-y-16 sm:mt-24 sm:space-y-24">
      {validSections.map((section, i) => {
        const heading = cleanText(section.title);
        const body = cleanText(section.description);
        const visibleImages =
          section.images?.filter((img) => img.visible && img.url) ?? [];
        const num = String(i + 1).padStart(2, "0");

        return (
          <section
            key={i}
            className="border-t border-[rgba(22,22,26,0.1)] pt-10 sm:pt-14"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-5">
                <span className="font-serif text-[16px] italic text-[#9A99A0]">
                  {num}
                </span>
                {heading && (
                  <h2 className="mt-2 font-serif text-[clamp(26px,3.2vw,40px)] font-light leading-[1.1] tracking-[-0.025em] text-[#16161A]">
                    {heading}
                  </h2>
                )}
              </div>

              {body && (
                <div className="flex items-end md:col-span-7">
                  <p className="max-w-[58ch] font-sans text-[15px] leading-[1.7] text-[#5C5B63] sm:text-[16px]">
                    {body}
                  </p>
                </div>
              )}
            </div>

            {visibleImages.length > 0 && (
              <div
                className={`mt-8 grid gap-5 sm:mt-12 ${
                  visibleImages.length > 1
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1"
                }`}
              >
                {visibleImages.map((img, j) => (
                  <div
                    key={j}
                    className="overflow-hidden rounded-[12px] border border-[rgba(22,22,26,0.1)] bg-[#FBFAF7] p-2 shadow-[0_18px_46px_-22px_rgba(22,20,16,0.16)] sm:rounded-[16px] sm:p-3.5"
                  >
                    <StoredImage
                      src={img.url}
                      alt={heading || `${title} screen ${j + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full rounded-[8px] object-contain sm:rounded-[10px]"
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};
