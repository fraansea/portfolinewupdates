import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { SplitHeading } from "./SplitHeading";

const AVATAR_URL =
  "https://cdn.builder.io/api/v1/image/assets/75b8460b6ce84d6296a26b9d9db8bac5/b284fec22e4056f40d299282ece95dba8a6e297f?placeholderIfAbsent=true";
const RESUME_PATH = "/Francis Gigi Resume.pdf";

const EXPERIENCE = [
  {
    period: "May 2025 – Present",
    role: "Freelance Product Designer",
    company: "Independent",
    location: "Remote",
  },
  {
    period: "Mar 2025 – Nov 2025",
    role: "Product Designer Intern",
    company: "Kodabyte Technologies",
    location: "Thrissur",
  },
  {
    period: "Oct 2024 – Feb 2025",
    role: "Product Designer Intern",
    company: "Levantate Labs",
    location: "Kochi",
  },
  {
    period: "Jul 2024 – Oct 2024",
    role: "UI/UX Designer Intern",
    company: "Markets Mojo",
    location: "Mumbai",
  },
];

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="w-full border-t border-[rgba(22,22,26,0.1)] bg-[#EFECE6] px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-[1296px]">
        {/* Editorial 2-column About spread */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Portrait column */}
          <Reveal>
            <div>
              <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[8px] border border-[rgba(22,22,26,0.1)] bg-[#F6F4EF] p-8 sm:p-10">
                <div className="aspect-square w-full max-w-[360px] overflow-hidden rounded-full border border-[rgba(22,22,26,0.12)] bg-[#16161A] shadow-[0_24px_60px_-24px_rgba(22,22,26,0.28)] transition-transform duration-700 hover:scale-[1.03]">
                  <img
                    src={AVATAR_URL}
                    alt="Francis Gigi portrait"
                    className="h-full w-full scale-[1.06] object-cover object-top"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between font-sans text-[12.5px] text-[#9A99A0]">
                <span>Francis Gigi, Thrissur</span>
                <span>B.Tech CS · Est. 2024</span>
              </div>
            </div>
          </Reveal>

          {/* Right statement & stats */}
          <Reveal delay={120}>
          <div className="flex flex-col justify-between lg:pt-2">
            <p className="folia-eyebrow">Chapter 02 — About</p>

            <SplitHeading
              as="h2"
              staggerMs={34}
              className="mt-6 max-w-[24ch] font-serif text-[clamp(28px,3vw,40px)] font-light leading-[1.24] tracking-[-0.02em] text-[#16161A]"
              parts={[
                { text: "I design calm products and" },
                {
                  text: "honest interfaces",
                  italic: true,
                  className: "text-[#9B1C31]",
                },
                { text: "for teams who care about the second look." },
              ]}
            />

            <p className="mt-7 max-w-[58ch] font-sans text-[15.5px] leading-[1.68] text-[#5C5B63]">
              I’m Francis Gigi — a Computer Science graduate from Christ College
              of Engineering and Google &amp; IBM certified UX designer. I pair
              product thinking and visual craft with HTML, CSS, and React
              knowledge so ideas ship faithfully from Figma to production.
            </p>

            {/* Hairline stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-y border-[rgba(22,22,26,0.1)] py-7">
              <div>
                <p className="font-serif text-[clamp(30px,3.2vw,42px)] font-light leading-none tabular-nums text-[#16161A]">
                  2+
                </p>
                <p className="mt-2 font-sans text-[12.5px] text-[#5C5B63]">
                  years in practice
                </p>
              </div>
              <div>
                <p className="font-serif text-[clamp(30px,3.2vw,42px)] font-light leading-none tabular-nums text-[#16161A]">
                  8
                </p>
                <p className="mt-2 font-sans text-[12.5px] text-[#5C5B63]">
                  projects shipped
                </p>
              </div>
              <Link to="/gallery" className="group no-underline">
                <p className="font-serif text-[clamp(30px,3.2vw,42px)] font-light leading-none tabular-nums text-[#16161A] transition-colors group-hover:text-[#9B1C31]">
                  98
                </p>
                <p className="mt-2 font-sans text-[12.5px] text-[#5C5B63] group-hover:text-[#9B1C31]">
                  gallery frames
                </p>
              </Link>
            </div>

            {/* Action links */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#16161A] px-5 font-sans text-[13px] font-medium text-[#EFECE6] transition-colors hover:bg-[#9B1C31]"
              >
                <span>View Résumé</span>
              </a>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 font-sans text-[13.5px] font-medium text-[#16161A] no-underline transition-colors hover:text-[#9B1C31]"
              >
                <span>More from the lens</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          </Reveal>
        </div>

        {/* Experience ledger */}
        <Reveal delay={80}>
        <div className="mt-24 border-t border-[rgba(22,22,26,0.1)] pt-12">
          <div className="flex flex-col justify-between gap-2 pb-8 sm:flex-row sm:items-end">
            <h3 className="font-serif text-[clamp(26px,2.6vw,34px)] font-light tracking-[-0.02em] text-[#16161A]">
              Experience
            </h3>
            <span className="folia-eyebrow">2024 — Present</span>
          </div>

          <div className="divide-y divide-[rgba(22,22,26,0.1)] border-y border-[rgba(22,22,26,0.1)]">
            {EXPERIENCE.map((exp) => (
              <div
                key={`${exp.period}-${exp.company}`}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[190px_1fr_auto] sm:items-center sm:gap-6"
              >
                <span className="font-sans text-[13px] tabular-nums text-[#9A99A0]">
                  {exp.period}
                </span>
                <span className="font-serif text-[21px] font-light text-[#16161A]">
                  {exp.role}{" "}
                  <span className="font-sans text-[14px] text-[#5C5B63]">
                    — {exp.company}
                  </span>
                </span>
                <span className="inline-flex w-fit items-center rounded-full border border-[rgba(22,22,26,0.14)] px-3 py-1 font-sans text-[11.5px] text-[#5C5B63]">
                  {exp.location}
                </span>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};
