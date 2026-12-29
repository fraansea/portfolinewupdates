import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Briefcase, Globe, PenTool } from "lucide-react";

const FIGMA_URL =
  "https://www.figma.com/design/QGYqASzh5h5jA7bs7r0Nn2/servease?node-id=2-3705&t=YydScoJl9vloZP0y-1";

const COLOR_SWATCHES = [
  { hex: "#EBEBEB", border: true },
  { hex: "#131313", border: false },
  { hex: "#F28C63", border: false },
  { hex: "#2EB88A", border: false },
  { hex: "#F2C86B", border: false },
  { hex: "#E65B54", border: false },
];

export const ServEaseCaseStudy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      className="w-full bg-white text-[#131313]"
      style={{ fontFamily: "'Figtree', 'Manrope', sans-serif" }}
    >
      {/* Back utility row */}
      <div className="border-b border-zinc-100 px-5 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("/projects")}
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 transition-colors hover:text-black"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Projects</span>
        </button>
        <a
          href={FIGMA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1 text-xs font-medium text-zinc-800 transition-colors hover:bg-black hover:text-white"
        >
          <span>Open Figma</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        </div>
      </div>

      {/* SECTION 1 — TOP SIGNATURE BAR + GIANT "ServEase" + HAND HOLDING PHONE */}
      <section className="relative overflow-hidden bg-white px-4 pt-6 sm:px-8 sm:pt-8">
        <div className="mx-auto max-w-[1100px]">
        {/* Fraansea.design · 2026 */}
        <div className="flex items-center justify-between text-xs font-medium text-zinc-800 sm:text-sm">
          <span>Fraansea.design</span>
          <span className="text-zinc-500">2026</span>
        </div>

        {/* Giant display wordmark with hand cutting through the center */}
        <div className="relative mt-2 flex flex-col items-center">
          <h1
            className="w-full select-none text-center font-normal leading-[0.92] tracking-[-0.045em] text-black"
            style={{ fontSize: "clamp(3.2rem, 15vw, 10.6rem)" }}
          >
            ServEase
          </h1>

          {/* Hand holding ServEase splash phone */}
          <div className="relative z-10 -mt-[11vw] w-[82%] max-w-[480px] lg:-mt-[110px]">
            <img
              src="/projects/servease/hero-hand.png"
              alt="Hand holding ServEase app"
              className="mx-auto block w-full object-contain"
            />
          </div>

          <p className="mt-4 text-center text-[11px] font-medium tracking-[0.04em] text-zinc-500 sm:text-xs">
            UI/UX Design : Graphic Design : Mobile App
          </p>
        </div>
        </div>
      </section>

      {/* SECTION 2 — PROJECT & CHALLENGE */}
      <section className="mx-auto max-w-[660px] px-6 py-14 sm:py-20">
        <div>
          <h2 className="text-lg font-bold tracking-[-0.02em] text-[#131313] sm:text-xl">
            Project
          </h2>
          <p className="mt-3 text-sm leading-[1.7] text-zinc-600 sm:text-[15px]">
            Servease is a smart hotel and room service management mobile application
            designed to simplify hotel operations and improve guest experience. The
            app helps hotels manage food and beverage services, room service
            requests, table management, and billing through a single digital
            platform. Servease supports dine-in, room service, takeaway, and
            delivery orders while ensuring smooth coordination between service
            staff, kitchen, and billing departments. The system reduces manual work
            and increases efficiency in day-to-day hotel operations.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-lg font-bold tracking-[-0.02em] text-[#131313] sm:text-xl">
            Challenge
          </h2>
          <p className="mt-3 text-sm leading-[1.7] text-zinc-600 sm:text-[15px]">
            Many hotels still depend on manual processes or separate systems to
            manage restaurant and room services. This creates issues such as delayed
            order processing, billing errors, poor coordination between departments,
            and difficulty in tracking services and generating reports.
            Additionally, the system must be easy for staff to use while meeting
            guest expectations for fast and reliable service. Designing Servease
            required balancing simplicity, accuracy, and real hotel operational
            constraints while maintaining efficient service workflows.
          </p>
        </div>
      </section>

      {/* SECTION 3 — METADATA BAR (Location · Industry · Services) */}
      <section className="px-5 sm:px-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 rounded-[24px] bg-[#F5F5F5] px-6 py-7 sm:grid-cols-3 sm:px-9 sm:py-8">
          <div className="flex items-start gap-3">
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
            <div>
              <p className="text-sm font-semibold text-[#131313]">India</p>
              <p className="mt-0.5 text-xs text-zinc-500">Location</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
            <div>
              <p className="text-sm font-semibold text-[#131313]">
                Hotel &amp; Hospitality Management
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">Industry</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <PenTool className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
            <div>
              <p className="text-sm font-semibold text-[#131313]">
                UI/UX Design; Mobile App Development
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">Services</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — PROJECT NAME / ABOUT */}
      <section className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 px-6 pb-10 pt-16 sm:grid-cols-12 sm:px-10 sm:pt-20">
        <div className="sm:col-span-4">
          <p className="text-[11px] font-medium text-zinc-400">Project Name</p>
          <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#131313] sm:text-3xl">
            Servease
          </h2>
        </div>
        <div className="sm:col-span-8">
          <p className="text-[11px] font-medium text-zinc-400">About</p>
          <p className="mt-2 text-sm leading-[1.7] text-zinc-600 sm:text-[15px]">
            We designed Servease as a mobile-first hotel and room service management
            application focused on simplifying daily hotel operations. The app
            enables seamless management of food ordering, room services, table
            allocation, and billing through a unified system. Our UI/UX design
            prioritizes clarity, ease of navigation, and quick task completion for
            both hotel staff and guests. A key solution was combining dine-in, room
            service, takeaway, and delivery workflows into one platform, allowing
            better coordination between the kitchen, service staff, and billing
            while improving overall guest experience.
          </p>
        </div>
      </section>

      {/* SECTION 5 — EXACT 3-PHONE SHOWCASE (Scene 7 from Figma) */}
      <section className="px-5 sm:px-10">
        <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[26px] bg-[#FAFAFA]">
          <img
            src="/projects/servease/scene-phones.png"
            alt="ServEase Report, Select Area, and Order Details screens"
            className="block w-full object-cover"
          />
        </div>
      </section>

      {/* SECTION 6 — EXACT DESIGN PROCESS ORBITAL DIAGRAM */}
      <section className="px-5 py-12 sm:px-10 sm:py-16">
        <img
          src="/projects/servease/design-process.png"
          alt="ServEase Design process: Discovery, UX Stage, UI Design, Development"
          className="mx-auto block w-full max-w-[1100px] object-contain"
        />
      </section>

      {/* SECTION 7 — STAGE: USER FLOW / ABOUT */}
      <section className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 px-6 pb-8 pt-6 sm:grid-cols-12 sm:px-10">
        <div className="sm:col-span-4">
          <p className="text-[11px] font-medium text-zinc-400">stage</p>
          <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#131313] sm:text-3xl">
            User Flow
          </h2>
        </div>
        <div className="sm:col-span-8">
          <p className="text-[11px] font-medium text-zinc-400">About</p>
          <p className="mt-2 text-sm leading-[1.7] text-zinc-600 sm:text-[15px]">
            Visualizing the user flow for Servease, we mapped out the onboarding,
            hotel operations, and service request processes to ensure smooth
            transitions for staff and guests, optimizing the app&apos;s efficiency.
            The flow was designed to minimize navigation steps, reduce operational
            delays, and provide quick access to essential actions such as order
            management, table allocation, and billing. By structuring the user
            journey clearly, Servease enables staff to perform tasks faster while
            delivering a seamless and intuitive experience for hotel guests.
          </p>
        </div>
      </section>

      {/* SECTION 8 — EXACT USER FLOW DIAGRAM */}
      <section className="px-5 pb-16 sm:px-10 sm:pb-20">
        <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[22px] bg-[#FCFCFC]">
          <img
            src="/projects/servease/user-flow.png"
            alt="ServEase User Flow diagram"
            className="block w-full object-contain"
          />
        </div>
      </section>

      {/* SECTION 9 — STAGE: TYPOGRAPHY & COLORS / ABOUT */}
      <section className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 px-6 pb-10 sm:grid-cols-12 sm:px-10">
        <div className="sm:col-span-4">
          <p className="text-[11px] font-medium text-zinc-400">stage</p>
          <h2 className="mt-2 text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-[#131313] sm:text-3xl">
            Typography
            <br />
            &amp; Colors
          </h2>
        </div>
        <div className="sm:col-span-8">
          <p className="text-[11px] font-medium text-zinc-400">About</p>
          <p className="mt-2 text-sm leading-[1.7] text-zinc-600 sm:text-[15px]">
            The typography system for Servease uses Figtree as the primary font to
            ensure clarity, readability, and a modern visual style, with varied font
            weights creating a clear hierarchy for easy scanning by hotel staff and
            guests. The color palette combines soft neutral tones with a distinct
            accent color to highlight key actions, statuses, and alerts, reducing
            visual clutter while guiding user attention and enhancing overall
            usability and consistency.
          </p>
        </div>
      </section>

      {/* SECTION 10 — TYPOGRAPHY & COLOR PALETTE CARDS (Matching Figma 2:3744–2:3764) */}
      <section className="px-5 pb-16 sm:px-10 sm:pb-20">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Left card: Typography Figtree + Giant soft Aa */}
          <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#F7F7F7] p-7 sm:min-h-[480px] sm:p-9">
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#131313]">Typography</p>
                <p className="mt-5 text-sm font-medium text-zinc-700">Figtree</p>
              </div>
              <div className="text-right text-sm leading-[1.6] text-[#131313]">
                <p className="font-normal">Regular</p>
                <p className="font-medium">Medium</p>
                <p className="font-semibold">Semibold</p>
              </div>
            </div>

            <div
              className="pointer-events-none select-none font-bold leading-[0.8] tracking-[-0.06em] text-black/45"
              style={{
                fontSize: "clamp(10rem, 24vw, 15.5rem)",
                filter: "blur(3px)",
                marginBottom: "-28px",
                marginLeft: "-8px",
              }}
            >
              Aa
            </div>
          </div>

          {/* Right card: Color Palette vertical glass pill stack */}
          <div className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-[22px] bg-[#F7F7F7] p-7 sm:min-h-[480px] sm:p-9">
            <p className="absolute left-7 top-7 text-sm font-medium leading-tight text-[#131313] sm:left-9 sm:top-9">
              Color
              <br />
              Palette
            </p>

            {/* Ambient blurred shadow matching Figma Firefly render */}
            <div className="pointer-events-none absolute h-20 w-52 rounded-full bg-black/15 blur-2xl" />

            {/* Floating pill container */}
            <div className="relative z-10 flex flex-col gap-2.5 rounded-[28px] border border-white bg-white/85 p-3 shadow-[0_24px_50px_rgba(0,0,0,0.08)] backdrop-blur-md">
              {COLOR_SWATCHES.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="flex min-w-[168px] items-center gap-3.5 rounded-full border border-zinc-100 bg-white px-2.5 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
                >
                  <span
                    className={`h-8 w-8 shrink-0 rounded-full ${
                      swatch.border ? "border border-zinc-200" : ""
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="font-mono text-xs font-medium text-[#131313]">
                    {swatch.hex}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing navigation bar */}
      <section className="border-t border-zinc-200/80 bg-[#FAFAFA] px-5 py-14 text-center sm:px-10">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#131313] sm:text-3xl">
            Thanks for viewing ServEase
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Designed by Francis Gigi · Complete hospitality workflow &amp; UI system crafted in Figma.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={FIGMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#131313] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F28C63]"
            >
              <span>Explore Figma File</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium text-[#131313] transition-colors hover:border-black"
            >
              <span>Back to All Projects</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServEaseCaseStudy;
