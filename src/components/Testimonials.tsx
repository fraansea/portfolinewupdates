import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const HIGHLIGHTS = [
  {
    quote:
      "Most interfaces are designed to be noticed once. The ones that last feel effortless on the second look.",
    author: "Design Philosophy",
    detail: "Francis Gigi — Product & Brand Designer",
  },
  {
    quote:
      "Certified in user research, wireframing, prototyping, and accessibility-first interface design.",
    author: "Google UX Design",
    detail: "Professional Certificate — Coursera",
  },
  {
    quote:
      "Trained in structured design thinking, UI systems, and cross-functional developer handoff.",
    author: "IBM UI/UX Designer",
    detail: "Professional Certificate — Coursera",
  },
  {
    quote:
      "Combining product design with HTML, CSS, and React lets prototypes move straight to production without losing intent.",
    author: "Design → Code",
    detail: "B.Tech Computer Science — Christ College of Engineering",
  },
];

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);
  const current = HIGHLIGHTS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length);
  const next = () => setIndex((i) => (i + 1) % HIGHLIGHTS.length);

  return (
    <section className="w-full border-t border-[rgba(22,22,26,0.1)] bg-[#EFECE6] px-5 py-24 sm:px-8 lg:py-32">
      <Reveal className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
        <p className="folia-eyebrow">Chapter 04 — Notes &amp; credentials</p>

        <blockquote
          key={index}
          className="folia-quote-in mt-10 font-serif text-[clamp(28px,4.4vw,56px)] font-light leading-[1.14] tracking-[-0.025em] text-[#16161A]"
        >
          <span className="text-[#9B1C31]">“</span>
          {current.quote}
          <span className="text-[#9B1C31]">”</span>
        </blockquote>

        <cite
          key={`cite-${index}`}
          className="folia-quote-in mt-9 font-sans text-[13.5px] not-italic text-[#5C5B63]"
        >
          <strong className="font-semibold text-[#16161A]">
            {current.author}
          </strong>
          , {current.detail}
        </cite>

        {/* Circular hairline pager */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous note"
            className="grid h-[38px] w-[38px] place-items-center rounded-full border border-[rgba(22,22,26,0.18)] text-[#16161A] transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <span className="min-w-[56px] font-serif text-[15px] italic tabular-nums text-[#9A99A0]">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(HIGHLIGHTS.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={next}
            aria-label="Next note"
            className="grid h-[38px] w-[38px] place-items-center rounded-full border border-[rgba(22,22,26,0.18)] text-[#16161A] transition-colors hover:border-[#9B1C31] hover:text-[#9B1C31]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </Reveal>
    </section>
  );
};
