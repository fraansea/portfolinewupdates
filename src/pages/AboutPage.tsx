import React, { useState } from "react";
import { ArrowUpRight, Coffee, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { playTick } from "@/lib/zineSound";
import { GridShootingStars } from "@/components/GridShootingStars";

const ABOUT_STAR_PALETTE = [
  "24, 24, 28", // Charcoal Ink
  "82, 82, 90", // Graphite
  "128, 128, 136", // Soft Pencil Grey
];

const ABOUT_GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(0,0,0,0.038) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.038) 1px, transparent 1px)",
  backgroundSize: "140px 140px",
};

const AVATAR_URL =
  "https://cdn.builder.io/api/v1/image/assets/75b8460b6ce84d6296a26b9d9db8bac5/b284fec22e4056f40d299282ece95dba8a6e297f?placeholderIfAbsent=true";
const RESUME_PATH = "/Francis Gigi Resume.pdf";
const RESUME_FILENAME = "Francis-Gigi-Resume.pdf";

const EMAIL = "francis19gigi21@gmail.com";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/francis-gigi-kuyilanparambil-39942a27b/";
const INSTAGRAM_URL =
  "https://www.instagram.com/fraansea?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const GITHUB_URL = "https://github.com/fraansea";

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

const SKILLS = [
  "Product Design",
  "UI/UX Systems",
  "Brand Identity",
  "Wireframing",
  "Prototyping",
  "User Research",
  "Figma",
  "HTML / CSS / React",
  "Design QA",
  "Photography",
];

/* Thin diagonal arrow matching anishdesignn.com/about */
const DiagArrow: React.FC = () => (
  <svg
    viewBox="0 0 10 10"
    aria-hidden="true"
    className="h-[0.65em] w-[0.65em] fill-none stroke-current transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    strokeWidth="1.25"
    strokeLinecap="square"
  >
    <path d="M2 8 8 2M3.5 2H8V6.5" />
  </svg>
);

export const AboutPage: React.FC = () => {
  const [stickerPeeled, setStickerPeeled] = useState(false);

  return (
    <section className="relative w-full bg-white text-black">
      {/* Subtle drifting 140px drafting grid + locked streaks, nodes & ticks */}
      <GridShootingStars
        gridSize={140}
        gridStyle={ABOUT_GRID_STYLE}
        palette={ABOUT_STAR_PALETTE}
        count={7}
        nodeCount={8}
        tickCount={5}
        horizontalBias={0.5}
      />

      {/* Visually hidden page heading for accessibility */}
      <h1 className="sr-only">About Francis Gigi</h1>

      {/* Vertical version stamp matching anishdesignn.com/about */}
      <span
        aria-hidden="true"
        className="pointer-events-none fixed bottom-12 right-5 z-20 hidden font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-black/55 xl:block"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        2026 . Ver . 02
      </span>

      {/* Above-the-fold hero matching anishdesignn.com/about */}
      <div className="relative z-[1] mx-auto grid min-h-[min(calc(100svh-76px),840px)] max-w-[1200px] grid-cols-1 items-center gap-14 px-6 py-14 sm:px-10 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-14">
        {/* Left: Scrapbook taped photo collage */}
        <div className="relative mx-auto w-full max-w-[340px] select-none sm:max-w-[370px]">
          {/* Off-white backing paper sheet */}
          <div className="relative rounded-[2px] bg-[#ECEAE6] px-6 pb-10 pt-14 shadow-[-2px_3px_2px_rgba(0,0,0,0.18)]">
            {/* Subtle paper noise grain */}
            <div className="zine-grain pointer-events-none absolute inset-0 opacity-60" />

            {/* Realistic translucent duct/masking tape across the top edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 left-1/2 z-30 h-11 w-[74%] -translate-x-1/2 rotate-[2.2deg] rounded-[1px]"
              style={{
                background:
                  "linear-gradient(100deg, rgba(212,209,199,0.9) 0%, rgba(226,223,214,0.88) 42%, rgba(196,192,182,0.92) 55%, rgba(220,217,208,0.85) 100%)",
                boxShadow:
                  "0 3px 6px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.5)",
                clipPath:
                  "polygon(0% 10%, 100% 0%, 98% 92%, 82% 86%, 68% 98%, 50% 88%, 28% 96%, 12% 89%, 2% 98%)",
              }}
            >
              {/* Tape crinkle crease */}
              <div
                className="absolute inset-y-0 left-[58%] w-6 -skew-x-12"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 45%, rgba(0,0,0,0.12) 60%, transparent 100%)",
                }}
              />
            </div>

            {/* Handwritten signature peeking out above the photo */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-10 top-5 z-10 -rotate-[5deg] font-hand text-[32px] font-bold tracking-[-0.02em] text-black/85 sm:text-[36px]"
            >
              Francis Gigi
            </span>

            {/* Tilted high-contrast B&W portrait */}
            <div className="group relative z-20 mx-auto w-[86%] -rotate-[2.7deg] bg-[#141414] p-3 pb-7 shadow-[0_5px_12px_rgba(0,0,0,0.28)] transition-transform duration-500 ease-out hover:-rotate-[1deg]">
              <div className="relative aspect-square w-full overflow-hidden rounded-full border border-white/15 bg-black">
                <img
                  src={AVATAR_URL}
                  alt="Francis Gigi portrait"
                  className="h-full w-full scale-[1.06] object-cover object-top grayscale contrast-125"
                />
                {/* Subtle photocopy scratch/grain texture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(-18deg, transparent 0px, transparent 34px, rgba(255,255,255,0.35) 35px, transparent 36px)",
                  }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/60">
                <span>Portrait · 03</span>
                <span>Thrissur</span>
              </div>

              {/* Metallic paperclip clipped onto right edge of portrait */}
              <svg
                viewBox="0 0 80 44"
                aria-hidden="true"
                className="pointer-events-none absolute -right-9 top-[44%] z-30 h-9 w-16 rotate-[18deg] drop-shadow-sm transition-transform duration-500 group-hover:rotate-[26deg]"
              >
                <path
                  d="M6 20 C 6 10, 16 6, 26 6 L 62 6 C 72 6, 76 14, 76 22 C 76 30, 72 38, 62 38 L 22 38 C 16 38, 12 34, 12 28 C 12 22, 16 18, 22 18 L 56 18"
                  fill="none"
                  stroke="#C5C7CA"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M6 20 C 6 10, 16 6, 26 6 L 62 6 C 72 6, 76 14, 76 22 C 76 30, 72 38, 62 38 L 22 38 C 16 38, 12 34, 12 28 C 12 22, 16 18, 22 18 L 56 18"
                  fill="none"
                  stroke="#5E6064"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
            </div>

            {/* Bottom-left retro pixel ring sticker */}
            <svg
              viewBox="0 0 44 44"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -left-4 z-30 h-11 w-11 -rotate-[10deg] drop-shadow-sm"
            >
              <circle
                cx="22"
                cy="22"
                r="17"
                fill="#CAE5F0"
                stroke="#000"
                strokeWidth="3"
                strokeDasharray="6 2"
              />
              <circle
                cx="22"
                cy="22"
                r="8"
                fill="#FFFFFF"
                stroke="#000"
                strokeWidth="2.5"
              />
            </svg>

            {/* Bottom-center periwinkle ribbon doodle */}
            <svg
              viewBox="0 0 36 32"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 left-1/2 z-30 h-7 w-8 -translate-x-1/2 rotate-[6deg]"
            >
              <path
                d="M10 4 C 14 14, 22 2, 18 28 M18 28 C 14 14, 26 10, 26 26"
                fill="none"
                stroke="#6C6BB6"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            {/* Bottom-right yellow stamp sticker */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-3 z-30 flex h-12 w-12 rotate-[12deg] flex-col items-center justify-center rounded-[10px] border-2 border-black bg-[#FFF5B5] font-mono text-[11px] font-bold leading-none text-black shadow-sm"
            >
              <span>UX</span>
              <span className="mt-0.5 text-[8px] font-semibold">IN</span>
            </div>

            {/* Tiny ink splatter dots near bottom-right */}
            <svg
              viewBox="0 0 28 24"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 right-5 z-20 h-6 w-7"
            >
              <circle cx="8" cy="10" r="2.2" fill="#000" />
              <circle cx="15" cy="15" r="1.4" fill="#000" />
              <circle cx="21" cy="6" r="1.2" fill="#000" />
              <circle cx="10" cy="18" r="1" fill="#000" />
            </svg>
          </div>
        </div>

        {/* Right: Clean editorial bio + arrow links + peel sticker pill */}
        <div className="relative flex flex-col justify-center lg:pl-4">
          <p className="max-w-[49ch] font-mono text-[13.5px] font-normal leading-[1.82] tracking-[-0.015em] text-black sm:text-[15px]">
            I&apos;m Francis Gigi, a Product &amp; UI/UX Designer and Computer
            Science graduate crafting mobile apps,{" "}
            <span className="bg-[#FFF5B5] px-1 py-[1px]">
              visual identities
            </span>
            , and web experiences. My work sits at the intersection of UX
            thinking, craft, and frontend code, bringing{" "}
            <span className="bg-[#FFF5B5] px-1 py-[1px]">ideas to life</span>{" "}
            through thoughtful systems,{" "}
            <span className="relative inline-block whitespace-nowrap px-1">
              playful details
              <svg
                viewBox="0 0 144 30"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 h-[calc(100%+4px)] w-[calc(100%+8px)]"
              >
                <path
                  d="M4 5 C 32 2, 108 3, 140 5 C 141 12, 141 20, 139 26 C 102 28, 36 27, 4 25 C 2 18, 3 11, 4 5 Z"
                  fill="none"
                  stroke="#000"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            , and a touch of experimentation.
          </p>

          {/* Handwritten "- explore." + pencil scribble matching reference */}
          <div
            aria-hidden="true"
            className="mt-2 flex max-w-[49ch] items-center justify-end gap-3 pr-2"
          >
            <span className="relative font-hand text-[22px] text-black/65 -rotate-[4deg]">
              — explore.
              <svg
                viewBox="0 0 90 10"
                className="absolute -bottom-0.5 left-0 h-2 w-full"
                fill="none"
                stroke="#000"
                strokeWidth="0.9"
                strokeOpacity="0.45"
              >
                <path d="M2 7 Q 45 2, 88 5" />
              </svg>
            </span>
            <svg
              viewBox="0 0 64 32"
              className="h-7 w-14 opacity-50"
              fill="none"
              stroke="#000"
              strokeWidth="0.85"
              strokeLinecap="round"
            >
              <path d="M4 26 L16 6 L12 27 L24 7 L20 26 L32 8 L28 24 L40 10 L37 22 L48 12 L46 20 L58 14" />
            </svg>
          </div>

          {/* 3 clean action links */}
          <nav
            aria-label="About links"
            className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4 font-mono text-[14px] font-medium tracking-[-0.02em] text-black sm:text-[15.5px]"
          >
            <Link
              to="/contact"
              onClick={() => playTick(500)}
              className="group inline-flex items-center gap-1.5 text-black no-underline transition-colors hover:text-[#FF7E4D]"
            >
              <span>Get in Touch</span>
              <DiagArrow />
            </Link>
            <Link
              to="/projects"
              onClick={() => playTick(460)}
              className="group inline-flex items-center gap-1.5 text-black no-underline transition-colors hover:text-[#FF7E4D]"
            >
              <span>View Work</span>
              <DiagArrow />
            </Link>
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTick(540)}
              className="group inline-flex items-center gap-1.5 text-black no-underline transition-colors hover:text-[#FF7E4D]"
            >
              <span>Resume</span>
              <DiagArrow />
            </a>
          </nav>

          {/* Interactive periwinkle sticker pill matching anishdesignn.com/about */}
          <div className="mt-10 flex max-w-[420px] justify-center sm:mt-12">
            <button
              type="button"
              onClick={() => {
                playTick(620);
                setStickerPeeled((v) => !v);
              }}
              aria-label="Toggle status sticker"
              title="Tap to peel sticker"
              className="relative h-[42px] w-[132px] -rotate-[6deg] cursor-pointer rounded-full border border-black bg-[#FFF5B5] font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-black shadow-sm transition-transform hover:scale-105"
            >
              {/* Underneath status text revealed when peeled */}
              <span className="flex h-full w-full items-center justify-center px-2 text-center">
                {stickerPeeled ? "Open to Work" : "Thrissur · IN"}
              </span>

              {/* Top periwinkle sticker layer that peels away */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 flex items-center justify-center gap-3 rounded-full border border-black bg-[#AFAEEF] text-black transition-all duration-500 ease-out ${
                  stickerPeeled
                    ? "translate-x-[58%] translate-y-[-46%] rotate-[18deg] opacity-90 shadow-md"
                    : "translate-x-0 translate-y-0 rotate-0"
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-black text-[10px] font-bold leading-none">
                  T
                </span>
                <Coffee className="h-3.5 w-3.5 fill-black" />
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.2]" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Below-the-fold details (Experience, Skills, Certs, Footer) in matching graph-grid zine style */}
      <div className="relative z-[1] mx-auto max-w-[1160px] px-6 pb-16 sm:px-10 lg:px-14">
        {/* Experience ledger */}
        <div className="border-t border-black/15 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-mono text-[clamp(22px,3vw,32px)] font-medium uppercase tracking-[-0.03em] text-black">
              Experience
            </h2>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-black/50">
              2024 — Present
            </span>
          </div>

          <div className="mt-6 divide-y divide-black/15 border-y border-black/15">
            {EXPERIENCE.map((exp) => (
              <div
                key={`${exp.period}-${exp.company}`}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[230px_1fr_auto] sm:items-center sm:gap-6"
              >
                <span className="font-mono text-[11.5px] tabular-nums text-black/55">
                  {exp.period}
                </span>
                <span className="font-mono text-[13px] font-semibold text-black sm:text-[14px]">
                  {exp.role}{" "}
                  <span className="font-normal text-black/60">
                    — {exp.company}
                  </span>
                </span>
                <span className="w-fit rounded-full border border-black/25 bg-[#FFF5B5] px-3 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.04em] text-black">
                  {exp.location}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills + Education & Certs */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="rounded-[20px] border border-black/10 bg-[#F9F9F9] p-6 sm:p-8">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-black/60">
              Core Skills
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-black/20 bg-white px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.03em] text-black"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] border border-black/10 bg-[#F9F9F9] p-6 sm:p-8">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-black/60">
              Education &amp; Certifications
            </h3>
            <ul className="mt-5 space-y-3.5 font-mono text-[12px] leading-[1.6] text-black">
              <li className="border-b border-black/10 pb-3">
                <strong className="font-semibold">
                  B.Tech in Computer Science
                </strong>
                <div className="text-black/55">
                  Christ College of Engineering, Thrissur
                </div>
              </li>
              <li className="border-b border-black/10 pb-3">
                <strong className="font-semibold">
                  Google UX Design Professional Certificate
                </strong>
                <div className="text-black/55">Google · Coursera</div>
              </li>
              <li>
                <strong className="font-semibold">
                  IBM UI/UX Designer Professional Certificate
                </strong>
                <div className="text-black/55">IBM · Coursera</div>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-black no-underline hover:text-[#FF7E4D]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </a>
              <Link
                to="/gallery"
                className="group inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-black underline underline-offset-4 hover:text-[#FF7E4D]"
              >
                <span>See 96 Photographs</span>
                <DiagArrow />
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal footer matching /projects */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-black/15 pt-10 font-mono text-[11px] uppercase tracking-[0.06em] text-black sm:flex-row sm:items-end">
          <div>
            <span className="block text-[10px] text-black/50">Say hello</span>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-1.5 inline-block break-all text-[12.5px] font-semibold lowercase tracking-normal text-black no-underline hover:text-[#FF7E4D]"
            >
              {EMAIL}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[10.5px] font-medium">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black no-underline hover:text-[#FF7E4D]"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black no-underline hover:text-[#FF7E4D]"
            >
              LinkedIn
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black no-underline hover:text-[#FF7E4D]"
            >
              Instagram
            </a>
          </div>

          <span className="text-[10px] text-black/50">
            © {new Date().getFullYear()} Francis Gigi
          </span>
        </footer>
      </div>
    </section>
  );
};

export default AboutPage;
