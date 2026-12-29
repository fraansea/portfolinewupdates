import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { StoredImage } from "@/components/StoredImage";

interface ProjectHeroProps {
  title: string;
  live_link: string;
  main_img: string;
  type: string;
  description?: string;
}

export const ProjectHero: React.FC<ProjectHeroProps> = ({
  title,
  live_link,
  main_img,
  type,
  description,
}) => {
  const isFigma = Boolean(live_link?.toLowerCase().includes("figma.com"));
  const categoryLabel =
    type?.toLowerCase() === "app" ? "Mobile App" : "Website";

  return (
    <header className="w-full">
      {/* Top breadcrumb row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(22,22,26,0.1)] pb-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[#5C5B63] no-underline transition-colors hover:text-[#9B1C31]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All Projects</span>
        </Link>

        <span className="inline-flex h-[24px] items-center rounded-full bg-[#9B1C31] px-3 font-sans text-[11px] font-medium text-[#FBFAF7]">
          {categoryLabel}
        </span>
      </div>

      {/* Title + overview + CTA */}
      <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_auto] lg:mt-14">
        <div className="min-w-0">
          <p className="folia-eyebrow">Case Study</p>
          <h1 className="mt-4 break-words font-serif text-[clamp(36px,5.4vw,68px)] font-light leading-[1.04] tracking-[-0.03em] text-[#16161A]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-[60ch] font-sans text-[15.5px] leading-[1.65] text-[#5C5B63] sm:text-[17px]">
              {description}
            </p>
          )}
        </div>

        {live_link && (
          <a
            href={live_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-[#16161A] px-6 font-sans text-[13.5px] font-medium text-[#EFECE6] no-underline transition-colors hover:bg-[#9B1C31]"
          >
            <span>{isFigma ? "Open Figma" : "Live Website"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>

      {/* Responsive showcase cover */}
      {main_img && (
        <div className="mt-10 overflow-hidden rounded-[12px] border border-[rgba(22,22,26,0.1)] bg-[#FBFAF7] p-2.5 shadow-[0_24px_60px_-24px_rgba(22,20,16,0.18)] sm:mt-14 sm:rounded-[18px] sm:p-4">
          <StoredImage
            src={main_img}
            alt={title}
            className="block max-h-[680px] w-full rounded-[8px] object-contain sm:rounded-[12px]"
          />
        </div>
      )}
    </header>
  );
};
