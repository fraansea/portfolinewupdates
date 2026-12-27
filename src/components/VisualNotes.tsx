import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

const FRAMES = [
  {
    src: "/gallery/work-10.jpg",
    tag: "Architecture",
    title: "Warm arches & gallery light",
    meta: "Photography · Frame 10",
  },
  {
    src: "/gallery/work-69.jpg",
    tag: "Night",
    title: "Reflections after dusk",
    meta: "Photography · Frame 69",
  },
  {
    src: "/gallery/work-54.jpg",
    tag: "Minimal",
    title: "Quiet white geometry",
    meta: "Photography · Frame 54",
  },
];

export const VisualNotes: React.FC = () => {
  return (
    <section className="w-full border-t border-[rgba(22,22,26,0.1)] bg-[#FBFAF7] px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1296px]">
        <Reveal>
        <div className="flex flex-col justify-between gap-6 pb-12 sm:flex-row sm:items-end">
          <div>
            <p className="folia-eyebrow">Chapter 05 — From the lens</p>
            <SplitHeading
              as="h2"
              className="mt-4 font-serif text-[clamp(36px,4.2vw,55px)] font-light leading-[1.04] tracking-[-0.03em] text-[#16161A]"
              parts={[
                { text: "Frames from" },
                {
                  text: "the field.",
                  italic: true,
                  className: "text-[#9B1C31]",
                },
              ]}
            />
          </div>

          <Link
            to="/gallery"
            className="inline-flex w-fit items-center gap-2 font-sans text-[13.5px] font-medium text-[#16161A] no-underline transition-colors hover:text-[#9B1C31]"
          >
            <span>All photography</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {FRAMES.map((frame, idx) => (
            <Reveal key={frame.src} delay={idx * 100}>
            <Link
              to="/gallery"
              className="group block text-[#16161A] no-underline"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[rgba(22,22,26,0.08)] bg-[#F6F4EF]">
                <img
                  src={frame.src}
                  alt={frame.title}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-4 flex items-center gap-2.5 font-sans text-[12px] text-[#9A99A0]">
                <span className="inline-flex h-[22px] items-center rounded-full bg-[#9B1C31] px-2.5 text-[11px] font-medium text-[#FBFAF7]">
                  {frame.tag}
                </span>
                <span>{frame.meta}</span>
              </div>

              <h3 className="mt-3 font-serif text-[26px] font-light leading-[1.15] tracking-[-0.02em] transition-colors group-hover:text-[#9B1C31]">
                {frame.title}
              </h3>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
