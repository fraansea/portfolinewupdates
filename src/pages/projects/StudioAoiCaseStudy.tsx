import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Compass,
  Home,
  Images,
  Layers,
  MessageSquare,
  Sparkles,
  User,
  Users,
} from "lucide-react";

const FIGMA_URL =
  "https://www.figma.com/design/NTtyWTODPRykVPGuZjjbWh/STUDIO-AOI?node-id=248-1009&t=78tvqxyVsPgu55kl-1";

const TIMELINE_PHASES = [
  {
    label: "01. Discovery",
    sub: "Brand & Space Audit",
    start: 0,
    width: 22,
    color: "bg-[#EAE6DF] border-[#cfc7ba] text-[#3a332b]",
  },
  {
    label: "02. Moodboard & IA",
    sub: "Light & Material Tone",
    start: 15,
    width: 24,
    color: "bg-[#8C7A6B]/20 border-[#8C7A6B]/60 text-[#493d33]",
  },
  {
    label: "03. Wireframes",
    sub: "Home, About & Gallery",
    start: 30,
    width: 26,
    color: "bg-[#0A0A0A] text-white border-[#0A0A0A]",
  },
  {
    label: "04. Visual Design",
    sub: "Editorial System",
    start: 47,
    width: 32,
    color: "bg-gradient-to-r from-[#5c4f44] to-[#8C7A6B] text-white border-[#6b5d50]",
  },
  {
    label: "05. Responsive QA",
    sub: "Desktop & Mobile",
    start: 72,
    width: 28,
    color: "bg-zinc-200 border-zinc-300 text-zinc-900",
  },
];

const COLOR_SWATCHES = [
  { name: "Obsidian", hex: "#0A0A0A", text: "text-white", role: "Footer & Contrast" },
  { name: "Charcoal", hex: "#1E1E1E", text: "text-white", role: "UI Dark Surfaces" },
  { name: "Warm Walnut", hex: "#8C7A6B", text: "text-white", role: "Natural Accent" },
  { name: "Travertine", hex: "#EAE6DF", text: "text-zinc-900", role: "Soft Stone Base" },
  { name: "Gallery White", hex: "#FFFFFF", text: "text-zinc-900", role: "Primary Canvas" },
];

const IA_NODES = [
  { icon: Home, title: "Home & Hero", items: ["We Design Your Dreams", "Glass Feature Cards", "Studio Metrics"] },
  { icon: Sparkles, title: "Design Philosophy", items: ["Modern Minimalist", "Natural Light Study", "Material Storytelling"] },
  { icon: Users, title: "About & Team", items: ["Firm Vision", "Affrin Firos", "Anu Jojo"] },
  { icon: Images, title: "Curated Gallery", items: ["Residential Projects", "Hospitality Interiors", "Project Highlights"] },
  { icon: Compass, title: "Responsive Views", items: ["1920px Desktop Grid", "430px Mobile Stack", "Touch Gallery"] },
  { icon: MessageSquare, title: "InConversation", items: ["Consultation CTA", "Contact Details", "Social Channels"] },
];

export const StudioAoiCaseStudy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white font-manrope text-[#0A0A0A]">
      {/* Top utility bar */}
      <div className="border-b border-zinc-200/80 px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("/projects")}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 transition-colors hover:text-black"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All Projects</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#EAE6DF] px-3 py-1 text-xs font-semibold text-[#493d33]">
            Architecture Case Study
          </span>
          <a
            href={FIGMA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <span>Open Figma</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        </div>
      </div>

      {/* BAND 01 — HERO BANNER (Warm Travertine → Obsidian, Zevoa Band 1) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f6f3ee] via-[#e6dfd4] to-[#0A0A0A] px-5 pt-14 text-center sm:px-10 sm:pt-16">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#8C7A6B]/30 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8C7A6B]/30 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#493d33] backdrop-blur-sm">
            Architecture &amp; Interior Website
          </span>
          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A] sm:text-[56px]">
            Studio <span className="font-light text-[#6e5e50]">Aoi</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
            An editorial portfolio website showcasing contemporary residential and
            commercial architecture, natural light storytelling, and bespoke
            client consultations.
          </p>
        </div>

        {/* Floating framed desktop hero */}
        <div className="relative z-10 mx-auto mt-10 max-w-3xl pb-12 sm:mt-12">
          <div className="overflow-hidden rounded-[22px] border border-white/60 bg-[#0A0A0A] p-2 shadow-[0_40px_90px_rgba(0,0,0,0.45)]">
            <img
              src="/projects/studio-aoi/hero-bg.png"
              alt="Studio Aoi hero visual"
              className="aspect-[16/9] w-full rounded-[15px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* BAND 02 — PROJECT OVERVIEW (Obsidian Dark, Zevoa Band 2) */}
      <section className="relative overflow-hidden bg-[#0A0A0A] px-5 py-16 text-white sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8C7A6B]/25 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c7b6a6]">
              01 · Project Overview
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Where minimalism meets natural light.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-zinc-300">
              <strong className="text-white">Studio Aoi</strong> crafts calm,
              timeless spaces defined by clean lines, laterite materials, and warm
              daylight. The digital experience was designed to mirror their
              architectural philosophy—letting photography breathe across generous
              whitespace and guiding prospective clients into collaborative
              <strong className="text-white"> “InConversation”</strong> briefings.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { num: "100+", label: "Products" },
                { num: "25+", label: "Projects" },
                { num: "80+", label: "Clients" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 sm:p-4"
                >
                  <div className="text-xl font-bold text-[#eae6df] sm:text-2xl">
                    {stat.num}
                  </div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-zinc-400 sm:text-[11px]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-[26px] border border-white/15 bg-[#161616] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
              <img
                src="/projects/studio-aoi/modern-minimalist.png"
                alt="Studio Aoi modern minimalist interior"
                className="aspect-[4/3] w-full rounded-[18px] object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              {[
                { k: "Role", v: "UI/UX Designer" },
                { k: "Scope", v: "Web + Mobile" },
                { k: "Industry", v: "Architecture" },
                { k: "Tool", v: "Figma" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                >
                  <div className="text-[10px] uppercase tracking-[0.12em] text-[#c7b6a6]">
                    {m.k}
                  </div>
                  <div className="mt-0.5 font-semibold text-white">{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 03 — DESIGN PROCESS TIMELINE (Crisp White, Zevoa Band 3) */}
      <section className="border-b border-zinc-100 bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C7A6B]">
              02 · Design Process
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              From spatial moodboards to responsive launch
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-xs font-medium text-zinc-600">
            <Calendar className="h-3.5 w-3.5 text-[#8C7A6B]" />
            <span>5-Stage Editorial Workflow</span>
          </div>
        </div>

        {/* Mobile stacked timeline */}
        <div className="mt-8 space-y-3 sm:hidden">
          {TIMELINE_PHASES.map((phase, idx) => (
            <div
              key={phase.label}
              className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 shadow-sm ${phase.color}`}
            >
              <div>
                <div className="text-sm font-bold">{phase.label}</div>
                <div className="text-xs opacity-80">{phase.sub}</div>
              </div>
              <span className="shrink-0 text-[11px] font-semibold uppercase opacity-75">
                Wk {idx + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Desktop Gantt timeline */}
        <div className="mt-10 hidden rounded-3xl border border-zinc-200 bg-[#f8f6f2] p-5 sm:block sm:p-7">
          <div className="mb-4 grid grid-cols-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 3</span>
            <span>Week 4</span>
            <span>Week 5</span>
          </div>
          <div className="space-y-3.5">
            {TIMELINE_PHASES.map((phase) => (
              <div key={phase.label} className="relative h-12 rounded-xl bg-white/90">
                <div
                  className={`absolute inset-y-0 flex items-center justify-between gap-2 rounded-xl border px-4 shadow-sm ${phase.color}`}
                  style={{ left: `${phase.start}%`, width: `${phase.width}%` }}
                >
                  <span className="truncate text-xs font-bold sm:text-sm">
                    {phase.label}
                  </span>
                  <span className="hidden truncate text-[11px] opacity-80 md:inline">
                    {phase.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* BAND 04 — DESIGN PILLARS & VISUAL SHOWCASE (Crisp White, Zevoa Band 4) */}
      <section className="bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-14 w-24 items-center justify-center overflow-hidden rounded-2xl bg-[#111] shadow-md">
            <img
              src="/projects/studio-aoi/logo-dark.png"
              alt="Studio Aoi logo"
              className="h-10 w-auto object-contain"
            />
          </div>
          <h2 className="mt-5 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Quiet luxury across every viewport
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Balancing architectural imagery, crisp hierarchy, and seamless client
            discovery on desktop and mobile.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="overflow-hidden rounded-[24px] border border-zinc-200 shadow-sm md:col-span-6">
            <img
              src="/projects/studio-aoi/natural-light.png"
              alt="Minimalist chair in natural daylight"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="space-y-3.5 md:col-span-6">
            {[
              {
                title: "Gallery-First Storytelling",
                desc: "Oversized residential and interior imagery leads the narrative with minimal text clutter.",
              },
              {
                title: "Glassmorphism Hero Accents",
                desc: "Subtle translucent cards layer studio storytelling over warm interior photography.",
              },
              {
                title: "People Behind the Work",
                desc: "Dedicated About section spotlighting architects Affrin Firos and Anu Jojo.",
              },
              {
                title: "Fully Responsive Layout",
                desc: "Tailored 1920px desktop showcase and 430px mobile experience built side-by-side.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200/80 bg-[#f8f6f2] p-4"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8C7A6B]" />
                  <span>{item.title}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* BAND 05 — TILTED EDITORIAL SPOTLIGHT (Warm Travertine, Zevoa Band 5) */}
      <section className="relative overflow-hidden bg-[#f3f0ea] px-5 py-16 text-center sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[15vw] font-extrabold tracking-[-0.06em] text-[#8C7A6B]/10 sm:text-[140px]">
          STUDIO AOI
        </div>
        <div className="relative z-10 mx-auto max-w-2xl -rotate-[2.5deg] overflow-hidden rounded-[26px] border border-white bg-white p-2.5 shadow-[0_38px_80px_rgba(35,28,20,0.22)]">
          <img
            src="/projects/studio-aoi/modern-minimalist.png"
            alt="Studio Aoi interior showcase"
            className="aspect-[16/10] w-full rounded-[18px] object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* BAND 06 — PROBLEM VS SOLUTION (Obsidian Dark, Zevoa Band 6) */}
      <section className="relative overflow-hidden bg-[#0A0A0A] px-5 py-16 text-white sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8C7A6B]/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[1160px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c7b6a6]">
            03 · Understanding the Gap
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
            Challenge vs. Solution
          </h2>
        </div>

        <div className="relative z-10 mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-[#cfc7ba] bg-[#f7f4ee] p-7 text-zinc-900">
            <span className="inline-block rounded-full bg-zinc-900/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-800">
              The Challenge
            </span>
            <h3 className="mt-4 text-xl font-bold">
              Translating tactile spaces to screens.
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
              <li>• Architecture relies on scale, light, and material nuance—hard to convey online.</li>
              <li>• Heavy templates overshadow residential and hospitality photography.</li>
              <li>• Prospective clients need clear proof of work before booking consultations.</li>
              <li>• The site needed equal visual calm across desktop monitors and phones.</li>
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#8C7A6B]/45 bg-gradient-to-br from-[#1b1815] via-[#11100e] to-[#080808] p-7 text-white">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#8C7A6B]/30 blur-2xl" />
            <span className="inline-block rounded-full bg-[#8C7A6B]/25 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#e6d5c4]">
              The Solution
            </span>
            <h3 className="mt-4 text-xl font-bold">
              An editorial monochrome digital gallery.
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
              <li>• Restraint-first monochrome palette lets warm wood &amp; daylight photos lead.</li>
              <li>• Dedicated Curated Gallery page organizes residential &amp; commercial work.</li>
              <li>• Humanizes the studio through founder portraits and story-driven About layout.</li>
              <li>• Strong twilight closing band funnels visitors straight into “InConversation”.</li>
            </ul>
          </div>
        </div>
        </div>
      </section>

      {/* BAND 07 — USER PERSONA (Crisp White Editorial, Zevoa Band 7) */}
      <section className="border-b border-zinc-100 bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C7A6B]">
          04 · User Persona
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          Designing for discerning homeowners
        </h2>

        <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border border-zinc-200 bg-[#f8f6f2] md:grid-cols-12">
          <div className="flex flex-col items-center justify-center bg-[#0A0A0A] p-8 text-center text-white md:col-span-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#8C7A6B] bg-gradient-to-br from-[#8C7A6B]/30 to-[#181614]">
              <User className="h-10 w-10 text-[#e6d5c4]" />
            </div>
            <h3 className="mt-5 text-xl font-bold">Rohan Menon</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#c7b6a6]">
              34 · Homeowner · Thrissur
            </p>
            <p className="mt-4 text-xs italic leading-relaxed text-zinc-300">
              “I want an architecture studio whose portfolio immediately feels calm,
              thoughtful, and timeless before we schedule a conversation.”
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 p-7 sm:grid-cols-2 md:col-span-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C7A6B]">
                Goals
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li>• Explore completed residences and interior craftsmanship easily.</li>
                <li>• Understand the architects&apos; design philosophy and materials.</li>
                <li>• Start a project consultation quickly from any page.</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                Pain Points
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li>• Cluttered firm sites packed with low-res project thumbnails.</li>
                <li>• Unclear studio leadership or design process transparency.</li>
                <li>• Slow, awkward browsing on mobile phones.</li>
              </ul>
            </div>
            <div className="sm:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                Studio Audience
              </h4>
              <div className="mt-2.5 flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 text-sm text-zinc-700">
                <Layers className="h-5 w-5 shrink-0 text-[#8C7A6B]" />
                <span>
                  <strong className="text-black">Hospitality &amp; Commercial Clients</strong>{" "}
                  — Scalable gallery grid showcases everything from cozy living rooms
                  to luxury boutiques and commercial structures.
                </span>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* BAND 08 — INFORMATION ARCHITECTURE HUB (Crisp White, Zevoa Band 8) */}
      <section className="bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C7A6B]">
            05 · Information Architecture
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Website structure &amp; user flow
          </h2>
        </div>

        <div className="mt-10 flex flex-col items-center">
          <div className="flex items-center gap-3 rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_36px_rgba(0,0,0,0.18)]">
            <span className="tracking-[0.2em]">STUDIO.AOI</span>
          </div>
          <div className="h-6 w-px bg-[#8C7A6B]/60" />
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {IA_NODES.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.title}
                  className="rounded-2xl border border-zinc-200 bg-[#f8f6f2] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A0A0A] text-[#eae6df]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-bold text-[#0A0A0A]">{node.title}</h3>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-zinc-600">
                    {node.items.map((it) => (
                      <li key={it}>→ {it}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
        </div>
      </section>

      {/* BAND 09 — BRAND & DESIGN SYSTEM (Obsidian Dark, Zevoa Band 9) */}
      <section className="relative overflow-hidden bg-[#0A0A0A] px-5 py-16 text-white sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-[#8C7A6B]/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[1160px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c7b6a6]">
            06 · Brand &amp; Design System
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
            Architectural restraint in monochrome &amp; stone.
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]"
              >
                <div
                  className={`flex h-24 items-end p-3 font-mono text-xs font-bold ${swatch.text}`}
                  style={{ backgroundColor: swatch.hex }}
                >
                  {swatch.hex}
                </div>
                <div className="p-3">
                  <div className="text-xs font-semibold text-white">{swatch.name}</div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">{swatch.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#141414] p-7 md:col-span-6">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-[#c7b6a6]">
                  Typography
                </div>
                <div className="mt-4 text-7xl font-light leading-none tracking-[-0.04em] text-[#eae6df]">
                  Aa
                </div>
                <h3 className="mt-5 text-2xl font-bold">Clean Geometric Sans</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Airy letter-spacing for structural headlines paired with crisp,
                  lightweight body copy so architectural photography always holds
                  visual priority.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#1A1A1A] p-8 md:col-span-6">
              <img
                src="/projects/studio-aoi/logo-dark.png"
                alt="Studio Aoi primary wordmark"
                className="max-h-44 w-auto object-contain"
              />
              <span className="mt-4 text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                Primary Monogram Wordmark
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 10 — FULL DESKTOP PAGES SHOWCASE (Crisp White, Zevoa Band 10) */}
      <section className="bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C7A6B]">
            07 · Desktop Experience
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Three signature desktop pages
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-600">
            Full-scroll views of Home, About Us, and Curated Project Gallery from
            the Figma design system.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { src: "/projects/studio-aoi/home-full.png", label: "Home Page" },
            { src: "/projects/studio-aoi/about-full.png", label: "About Us" },
            { src: "/projects/studio-aoi/gallery-full.png", label: "Curated Gallery" },
          ].map((page) => (
            <div key={page.label} className="mx-auto flex w-full max-w-[340px] flex-col items-center gap-3 sm:max-w-none">
              <div className="w-full overflow-hidden rounded-[20px] border border-zinc-200 bg-zinc-50 shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
                <img
                  src={page.src}
                  alt={page.label}
                  className="aspect-[1/2.1] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-700">
                {page.label}
              </span>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* BAND 11 — RESPONSIVE MOBILE EXPERIENCE (Warm Travertine, Zevoa Band 11) */}
      <section className="border-t border-zinc-200/70 bg-[#f3f0ea] px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C7A6B]">
            08 · Mobile Responsive System
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Designed natively for 430px viewports
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 sm:grid-cols-3">
          {[
            { src: "/projects/studio-aoi/mobile-home.png", label: "Mobile Home", shift: "" },
            { src: "/projects/studio-aoi/mobile-about.png", label: "Mobile About", shift: "sm:translate-y-8" },
            { src: "/projects/studio-aoi/mobile-gallery.png", label: "Mobile Gallery", shift: "" },
          ].map((m) => (
            <div
              key={m.label}
              className={`flex flex-col items-center gap-3 ${m.shift}`}
            >
              <div className="w-full max-w-[220px] overflow-hidden rounded-[30px] border-[6px] border-[#111] bg-white shadow-[0_28px_60px_rgba(35,28,20,0.22)]">
                <img
                  src={m.src}
                  alt={m.label}
                  className="aspect-[9/19.5] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <span className="text-xs font-semibold text-zinc-700">{m.label}</span>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* BAND 12 — CLOSING ENGAGE & THANK YOU (Obsidian Dark, Zevoa Final Band) */}
      <section className="relative overflow-hidden bg-[#000000] px-5 pb-16 pt-12 text-center text-white sm:px-10">
        <img
          src="/projects/studio-aoi/footer-engage.png"
          alt="Studio Aoi Engage With Us In Conversation"
          className="mx-auto w-full max-w-3xl rounded-2xl object-contain"
          loading="lazy"
        />

        <div className="mx-auto mt-10 max-w-xl border-t border-white/10 pt-10">
          <h2 className="text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
            Thanks for viewing <span className="text-[#c7b6a6]">Studio Aoi</span>
          </h2>
          <p className="mt-2.5 text-sm text-zinc-400">
            Designed by Francis Gigi · Architecture web &amp; mobile experience crafted
            in Figma.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={FIGMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#eae6df] px-6 py-3 text-sm font-bold text-[#0A0A0A] transition-transform hover:scale-[1.02]"
            >
              <span>Explore Figma File</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Back to All Projects</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudioAoiCaseStudy;
