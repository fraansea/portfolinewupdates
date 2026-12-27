import React from "react";
import { Reveal } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

const SERVICES = [
  {
    num: "01",
    title: "Product design",
    text: "End-to-end product flows for web and mobile apps — from wireframes and high-fidelity UI to scalable Figma design systems engineers enjoy.",
    tag: "Web & Mobile",
    detail: "Figma Systems",
  },
  {
    num: "02",
    title: "Brand identity",
    text: "Visual direction, typography, color systems, and logo guidelines that give digital products a calm, memorable personality.",
    tag: "Identity",
    detail: "Visual Systems",
  },
  {
    num: "03",
    title: "Web design & code",
    text: "Conversion-focused marketing sites and responsive interfaces built cleanly with HTML, CSS, React, and Tailwind for pixel-accurate launch.",
    tag: "Design → Code",
    detail: "Responsive Web",
  },
  {
    num: "04",
    title: "UX research & QA",
    text: "User journeys, competitive audits, interactive prototypes, and hands-on design QA to validate decisions before and after shipping.",
    tag: "Validation",
    detail: "Prototyping",
  },
];

const CLIENTS = [
  "Kodabyte",
  "Levantate Labs",
  "Markets Mojo",
  "Studio Aoi",
  "FunctionWorld",
  "ServEase",
  "Planck Network",
  "The Side Dish",
  "Miles / Cash",
];

export const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="w-full border-t border-[rgba(22,22,26,0.1)] bg-[#FBFAF7] px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1296px]">
        {/* Section Head */}
        <Reveal>
        <div className="flex flex-col justify-between gap-6 pb-14 sm:flex-row sm:items-end">
          <div>
            <p className="folia-eyebrow">Chapter 03 — Services</p>
            <SplitHeading
              as="h2"
              className="mt-4 font-serif text-[clamp(36px,4.2vw,55px)] font-light leading-[1.04] tracking-[-0.03em] text-[#16161A]"
              parts={[
                { text: "Four things," },
                {
                  text: "done properly.",
                  italic: true,
                  className: "text-[#9B1C31]",
                },
              ]}
            />
          </div>
          <span className="folia-eyebrow">Capabilities &amp; craft</span>
        </div>
        </Reveal>

        {/* Hairline 4-card editorial grid */}
        <div className="grid grid-cols-1 border-l border-t border-[rgba(22,22,26,0.1)] md:grid-cols-2">
          {SERVICES.map((srv, idx) => (
            <Reveal
              key={srv.num}
              delay={idx * 90}
              className="border-b border-r border-[rgba(22,22,26,0.1)]"
            >
            <article className="flex h-full flex-col justify-between bg-[#FBFAF7] p-8 transition-colors duration-300 hover:bg-[#F6F4EF]/70 sm:p-10">
              <div>
                <span className="font-serif text-[16px] italic text-[#9A99A0]">
                  {srv.num}
                </span>
                <h3 className="mt-6 font-serif text-[32px] font-light leading-[1.12] tracking-[-0.02em] text-[#16161A]">
                  {srv.title}
                </h3>
                <p className="mt-4 max-w-[44ch] font-sans text-[14.5px] leading-[1.65] text-[#5C5B63]">
                  {srv.text}
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[rgba(22,22,26,0.1)] pt-5 font-sans text-[12.5px]">
                <span className="font-medium text-[#16161A]">{srv.tag}</span>
                <span className="text-[#9A99A0]">{srv.detail}</span>
              </div>
            </article>
            </Reveal>
          ))}
        </div>

        {/* Marquee strip of teams & projects */}
        <div className="folia-marquee-mask mt-20 overflow-hidden border-y border-[rgba(22,22,26,0.08)] py-7">
          <div className="animate-folia-marquee flex w-max items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-12 pr-12"
              >
                {CLIENTS.map((name) => (
                  <span
                    key={`${dup}-${name}`}
                    className="whitespace-nowrap font-serif text-[22px] font-light tracking-[-0.01em] text-[#9A99A0]"
                  >
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
