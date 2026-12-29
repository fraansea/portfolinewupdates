import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Heart,
  Home,
  MessageSquare,
  Search,
  Sparkles,
  Store,
  User,
  Users,
} from "lucide-react";

const FIGMA_URL =
  "https://www.figma.com/design/3TLcX6vHhBKAfngSrp1VPw/FUNCTION-WORLD?node-id=1-759&t=s3y5UgRq5v6yN1Vb-1";

const TIMELINE_PHASES = [
  { label: "01. Discover", sub: "Research & Audit", start: 0, width: 22, color: "bg-[#C9B059]/25 border-[#C9B059]/60 text-[#5c4810]" },
  { label: "02. Define", sub: "Persona & Flows", start: 14, width: 24, color: "bg-[#FFCB74]/35 border-[#C9B059]/70 text-[#5c4810]" },
  { label: "03. IA & Wireframe", sub: "User & Vendor Map", start: 30, width: 26, color: "bg-zinc-900 text-white border-zinc-900" },
  { label: "04. Visual Design", sub: "Brand & Dark UI", start: 46, width: 32, color: "bg-gradient-to-r from-[#C9B059] to-[#FFCB74] text-black border-[#C9B059]" },
  { label: "05. Prototype", sub: "Flows & Handoff", start: 72, width: 28, color: "bg-zinc-200 border-zinc-300 text-zinc-900" },
];

const COLOR_SWATCHES = [
  { name: "Obsidian Base", hex: "#060606", text: "text-white", role: "Primary Canvas" },
  { name: "Carbon Surface", hex: "#1E1E1E", text: "text-white", role: "Cards & Nav Bars" },
  { name: "Brand Gold", hex: "#C9B059", text: "text-black", role: "Primary CTA & Active" },
  { name: "Champagne Glow", hex: "#FFCB74", text: "text-black", role: "Highlights & Badges" },
  { name: "Warm Ivory", hex: "#FAF7F0", text: "text-black", role: "Editorial Surfaces" },
];

const IA_NODES = [
  { icon: Sparkles, title: "Onboarding", items: ["Splash Screen", "User / Vendor Split", "Login & OTP"] },
  { icon: Home, title: "Discovery Feed", items: ["Curated Vendors", "Location Filter", "Event Inspiration"] },
  { icon: Search, title: "Categories", items: ["Catering & Decor", "Photographers", "Cars, Makeup & Halls"] },
  { icon: Store, title: "Vendor Profile", items: ["Photo Gallery", "Likes & Followers", "Verified Badge"] },
  { icon: Heart, title: "Favourites", items: ["Saved Posts", "Quick Revisit", "Shortlist Grid"] },
  { icon: MessageSquare, title: "Messages & Call", items: ["Vendor Inbox", "Schedule a Meet", "Direct Call CTA"] },
];

const ALL_SCREENS = [
  { src: "/projects/function-world/splash.png", label: "Splash" },
  { src: "/projects/function-world/intro.png", label: "Welcome" },
  { src: "/projects/function-world/login.png", label: "Sign In" },
  { src: "/projects/function-world/home.png", label: "Home Feed" },
  { src: "/projects/function-world/vendors.png", label: "Categories" },
  { src: "/projects/function-world/vendor-profile.png", label: "Vendor Profile" },
  { src: "/projects/function-world/favourites.png", label: "Favourites" },
  { src: "/projects/function-world/profile.png", label: "User Profile" },
  { src: "/projects/function-world/chats.png", label: "Messages" },
  { src: "/projects/function-world/chat-detail.png", label: "Schedule & Call" },
];

const PhoneFrame: React.FC<{
  src: string;
  alt: string;
  className?: string;
  island?: boolean;
}> = ({ src, alt, className = "", island = true }) => (
  <div
    className={`relative overflow-hidden rounded-[34px] border border-[#C9B059]/40 bg-[#0d0c0a] p-[7px] shadow-[0_32px_70px_rgba(0,0,0,0.45)] ${className}`}
  >
    <div className="relative h-full w-full overflow-hidden rounded-[27px] bg-[#060606]">
      {island && (
        <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
      )}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-top"
        loading="lazy"
      />
    </div>
  </div>
);

export const FunctionWorldCaseStudy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white font-manrope text-black">
      {/* Top sticky utility bar inside column */}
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
          <span className="rounded-full bg-[#C9B059]/15 px-3 py-1 text-xs font-semibold text-[#6b5411]">
            UI/UX Case Study
          </span>
          <a
            href={FIGMA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <span>Open Figma</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        </div>
      </div>

      {/* BAND 01 — HERO BANNER (Warm Gold Radiant Stage, Zevoa Band 1) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fbf5e6] via-[#f2e2ba] to-[#0d0c09] px-5 pt-14 text-center sm:px-10 sm:pt-16">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#FFCB74]/40 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C9B059]/40 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6b5411] backdrop-blur-sm">
            Event Management Super App
          </span>
          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#0d0c09] sm:text-[56px]">
            Function<span className="text-[#9e7e1d]">World</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
            Connecting event hosts with trusted caterers, photographers, decorators,
            makeup artists, venues, and luxury rentals—all in one dark-gold mobile
            experience.
          </p>
        </div>

        <div className="relative z-10 mt-10 flex items-end justify-center pb-12 sm:mt-12">
          <PhoneFrame
            src="/projects/function-world/intro.png"
            alt="FunctionWorld Welcome Screen"
            className="hidden h-[360px] w-[170px] -translate-x-3 -rotate-[8deg] opacity-90 sm:block"
          />
          <PhoneFrame
            src="/projects/function-world/home.png"
            alt="FunctionWorld Discovery Feed"
            className="z-20 h-[470px] w-[224px] rotate-[2deg] border-[#FFCB74]/70 shadow-[0_40px_100px_rgba(201,176,89,0.28)] sm:h-[520px] sm:w-[248px]"
          />
          <PhoneFrame
            src="/projects/function-world/vendors.png"
            alt="FunctionWorld Vendor Categories"
            className="hidden h-[360px] w-[170px] translate-x-3 rotate-[8deg] opacity-90 sm:block"
          />
        </div>
      </section>

      {/* BAND 02 — PROJECT OVERVIEW (Obsidian Dark, Zevoa Band 2) */}
      <section className="relative overflow-hidden bg-[#070706] px-5 py-16 text-white sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C9B059]/20 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFCB74]">
              01 · Project Overview
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
              Planning celebrations without the chaos.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-zinc-300">
              Organizing a wedding, reception, or private celebration usually means
              juggling scattered Instagram pages, phone calls, and WhatsApp threads.
              <strong className="text-white"> FunctionWorld</strong> brings both{" "}
              <strong className="text-white">Users</strong> and{" "}
              <strong className="text-white">Vendors</strong> onto one luxury
              marketplace where portfolios can be discovered, saved, compared, and
              booked effortlessly.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: "Role", v: "Product Designer" },
                { k: "Platform", v: "iOS & Android" },
                { k: "Flows", v: "User + Vendor" },
                { k: "Tools", v: "Figma & Brand Kit" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                >
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[#C9B059]">
                    {m.k}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">{m.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center md:col-span-5">
            <div className="relative rounded-[28px] border border-[#C9B059]/35 bg-gradient-to-br from-[#C9B059]/25 via-[#181611] to-[#0b0a08] p-5 shadow-[0_24px_70px_rgba(201,176,89,0.14)]">
              <PhoneFrame
                src="/projects/function-world/vendor-profile.png"
                alt="RK Vendors Profile"
                className="mx-auto h-[420px] w-[198px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BAND 03 — PROJECT TIMELINE / PROCESS GANTT (Crisp White, Zevoa Band 3) */}
      <section className="border-b border-zinc-100 bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9e7e1d]">
              02 · Design Process
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              From concept to dev-ready screens
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-xs font-medium text-zinc-600">
            <Calendar className="h-3.5 w-3.5 text-[#9e7e1d]" />
            <span>5-Stage Iterative Workflow</span>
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
        <div className="mt-10 hidden rounded-3xl border border-zinc-200 bg-[#faf9f6] p-5 sm:block sm:p-7">
          <div className="mb-4 grid grid-cols-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 3</span>
            <span>Week 4</span>
            <span>Week 5</span>
          </div>
          <div className="space-y-3.5">
            {TIMELINE_PHASES.map((phase) => (
              <div key={phase.label} className="relative h-12 rounded-xl bg-white/80">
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

      {/* BAND 04 — APP HIGHLIGHTS & DUAL PHONE (Crisp White, Zevoa Band 4) */}
      <section className="bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C9B059]/40 bg-[#0b0a08] shadow-md">
            <img
              src="/projects/function-world/logo-splash.png"
              alt="FunctionWorld mark"
              className="h-10 w-10 object-contain"
            />
          </div>
          <h2 className="mt-5 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            One app for every occasion
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Curated visual discovery paired with instant vendor communication and
            streamlined scheduling.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 md:grid-cols-3">
          <div className="flex justify-center">
            <PhoneFrame
              src="/projects/function-world/home.png"
              alt="FunctionWorld Home"
              className="h-[430px] w-[204px] -rotate-[2deg]"
            />
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Visual Vendor Feed",
                desc: "Browse real photography, decor, catering, and bridal portfolios in a rich masonry layout.",
              },
              {
                title: "6 Core Categories",
                desc: "Jump directly into Catering, Decoration, Photographers, Rent a Car, Makeup Artist, and Event Halls.",
              },
              {
                title: "Verified Profiles",
                desc: "View likes, followers, service descriptions, and full work galleries before reaching out.",
              },
              {
                title: "Chat & Schedule a Meet",
                desc: "Message vendors directly, check availability, and request calls without leaving the app.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200/80 bg-[#faf9f6] p-4"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-black">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C9B059]" />
                  <span>{item.title}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <PhoneFrame
              src="/projects/function-world/favourites.png"
              alt="FunctionWorld Favourites"
              className="h-[430px] w-[204px] rotate-[2deg]"
            />
          </div>
        </div>
        </div>
      </section>

      {/* BAND 05 — TILTED HERO SPOTLIGHT (Warm Soft Neutral, Zevoa Band 5) */}
      <section className="relative overflow-hidden bg-[#f5f1e7] px-5 py-16 text-center sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[14vw] font-extrabold tracking-[-0.06em] text-[#C9B059]/10 sm:text-[130px]">
          FunctionWorld
        </div>
        <div className="relative z-10 flex justify-center">
          <PhoneFrame
            src="/projects/function-world/vendor-profile.png"
            alt="Vendor profile spotlight"
            className="h-[500px] w-[238px] -rotate-[9deg] border-[#C9B059]/50 shadow-[0_40px_90px_rgba(62,45,10,0.28)]"
          />
        </div>
      </section>

      {/* BAND 06 — PROBLEM & SOLUTION (Obsidian Dark, Zevoa Band 6) */}
      <section className="relative overflow-hidden bg-[#070706] px-5 py-16 text-white sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9B059]/15 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[1160px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFCB74]">
            03 · Understanding the Gap
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
            Problem vs. Solution
          </h2>
        </div>

        <div className="relative z-10 mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Problem Card (warm light card echoing Zevoa) */}
          <div className="rounded-3xl border border-[#C9B059]/30 bg-[#faf5e8] p-7 text-zinc-900">
            <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
              The Problem
            </span>
            <h3 className="mt-4 text-xl font-bold">
              Event vendors are scattered everywhere.
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700">
              <li>• Hosts waste hours hunting across social media and word of mouth.</li>
              <li>• No unified view to compare galleries, ratings, or availability.</li>
              <li>• Local vendors lack a dedicated space to showcase portfolios professionally.</li>
              <li>• Booking inquiries get buried across disconnected chats and calls.</li>
            </ul>
          </div>

          {/* Solution Card (dark glowing gold card echoing Zevoa) */}
          <div className="relative overflow-hidden rounded-3xl border border-[#C9B059]/45 bg-gradient-to-br from-[#1b170e] via-[#100e09] to-[#080706] p-7 text-white">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FFCB74]/25 blur-2xl" />
            <span className="inline-block rounded-full bg-[#C9B059]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFCB74]">
              The Solution
            </span>
            <h3 className="mt-4 text-xl font-bold">
              A curated dark-gold dual marketplace.
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
              <li>• Dual onboarding for both Event Hosts and Service Vendors.</li>
              <li>• Visual-first discovery feed organized across 6 core categories.</li>
              <li>• Save & shortlist favourite vendors inside a clean personal grid.</li>
              <li>• Built-in messaging with one-tap “Schedule a Meet” and call actions.</li>
            </ul>
          </div>
        </div>
        </div>
      </section>

      {/* BAND 07 — USER PERSONA (Crisp White Editorial, Zevoa Band 7) */}
      <section className="border-b border-zinc-100 bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9e7e1d]">
          04 · User Persona
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          Designing for real event hosts
        </h2>

        <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border border-zinc-200 bg-[#faf9f6] md:grid-cols-12">
          <div className="flex flex-col items-center justify-center bg-[#0d0c09] p-8 text-center text-white md:col-span-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#C9B059] bg-gradient-to-br from-[#C9B059]/30 to-[#1e1b14]">
              <User className="h-10 w-10 text-[#FFCB74]" />
            </div>
            <h3 className="mt-5 text-xl font-bold">Ananya Nair</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#C9B059]">
              27 · Event Host · Kochi
            </p>
            <p className="mt-4 text-xs italic leading-relaxed text-zinc-300">
              “I just want one trustworthy place to compare decorators, photographers,
              and caterers—and talk to them immediately.”
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 p-7 sm:grid-cols-2 md:col-span-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#9e7e1d]">
                Goals
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li>• Discover verified vendors matching event style &amp; location.</li>
                <li>• Shortlist top picks with family before reaching out.</li>
                <li>• Book discovery calls quickly without endless back-and-forth.</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                Pain Points
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                <li>• Scattered portfolios across Instagram &amp; WhatsApp forwards.</li>
                <li>• Hard to tell active, responsive vendors apart.</li>
                <li>• No centralized chat history or shortlist folder.</li>
              </ul>
            </div>
            <div className="sm:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                Secondary Audience
              </h4>
              <div className="mt-2.5 flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-3.5 text-sm text-zinc-700">
                <Users className="h-5 w-5 shrink-0 text-[#C9B059]" />
                <span>
                  <strong className="text-black">Event Vendors &amp; Studios</strong> —
                  Dedicated onboarding flow to register services, publish galleries,
                  manage leads, and handle payments.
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
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9e7e1d]">
            05 · Information Architecture
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Ecosystem structure at a glance
          </h2>
        </div>

        <div className="mt-10 flex flex-col items-center">
          <div className="flex items-center gap-3 rounded-full border border-[#C9B059]/60 bg-[#0b0a08] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_36px_rgba(201,176,89,0.22)]">
            <img
              src="/projects/function-world/logo-splash.png"
              alt=""
              className="h-6 w-6 object-contain"
            />
            <span>FunctionWorld Core App</span>
          </div>
          <div className="h-6 w-px bg-[#C9B059]/50" />
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {IA_NODES.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.title}
                  className="rounded-2xl border border-zinc-200 bg-[#faf9f6] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b0a08] text-[#FFCB74]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-bold text-black">{node.title}</h3>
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

      {/* BAND 09 — BRAND IDENTITY, COLORS & TYPOGRAPHY (Obsidian Dark, Zevoa Band 9) */}
      <section className="relative overflow-hidden bg-[#070706] px-5 py-16 text-white sm:px-10 sm:py-20">
        <div className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-[#C9B059]/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-[1160px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFCB74]">
            06 · Brand &amp; Design System
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
            Luxury obsidian meets warm gold.
          </h2>

          {/* Color Palette */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#141310]"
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

          {/* Typography + Brand Board */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#12110d] p-7 md:col-span-5">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-[#C9B059]">
                  Typography
                </div>
                <div className="mt-4 bg-gradient-to-br from-[#FFCB74] to-[#C9B059] bg-clip-text text-7xl font-extrabold leading-none tracking-tight text-transparent">
                  Aa
                </div>
                <h3 className="mt-5 text-2xl font-bold">Gilroy &amp; Product Sans</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Geometric clarity for high-contrast dark surfaces—bold Gilroy
                  headings paired with crisp Product Sans labels and navigation.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-[#C9B059]/30 bg-white/5 px-3 py-1">
                  Gilroy Bold
                </span>
                <span className="rounded-full border border-[#C9B059]/30 bg-white/5 px-3 py-1">
                  Gilroy Medium
                </span>
                <span className="rounded-full border border-[#C9B059]/30 bg-white/5 px-3 py-1">
                  Product Sans
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#C9B059]/30 bg-[#11100d] p-3 md:col-span-7">
              <img
                src="/projects/function-world/logo-fworld.png"
                alt="FunctionWorld Brand Identity Board"
                className="h-full max-h-[360px] w-full rounded-2xl object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Glowing Splash Spotlight */}
          <div className="relative mt-12 flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#C9B059]/25 bg-gradient-to-b from-[#17130a] to-[#080706] py-14">
            <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#C9B059]/30 blur-3xl" />
            <PhoneFrame
              src="/projects/function-world/splash.png"
              alt="FunctionWorld Splash"
              className="relative z-10 h-[400px] w-[190px]"
            />
          </div>
        </div>
      </section>

      {/* BAND 10 — ALL SCREENS STAGGERED SHOWCASE (Crisp White, Zevoa Band 10) */}
      <section className="bg-white px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1160px]">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9e7e1d]">
            07 · Final UI Screens
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Complete user experience gallery
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-600">
            All 10 core screens spanning splash, onboarding, discovery, vendor
            profiles, favourites, user profile, and real-time messaging.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-5">
          {ALL_SCREENS.map((screen, idx) => (
            <div
              key={screen.src}
              className={`flex flex-col items-center gap-2.5 ${
                idx % 2 === 1 ? "md:translate-y-6" : ""
              }`}
            >
              <div className="w-full overflow-hidden rounded-[22px] border border-zinc-200 bg-[#060606] shadow-[0_16px_38px_rgba(0,0,0,0.14)]">
                <img
                  src={screen.src}
                  alt={screen.label}
                  className="aspect-[9/19] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <span className="text-xs font-semibold text-zinc-700">
                {screen.label}
              </span>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* BAND 11 — KEY FLOW HIGHLIGHT: MESSAGING & SCHEDULING (Warm Ivory, Zevoa Band 11) */}
      <section className="border-t border-zinc-200/70 bg-[#f7f3e8] px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9e7e1d]">
              08 · Direct Conversion Flow
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              From discovery straight to a scheduled call
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-700">
              Once a host likes a vendor&apos;s portfolio, they can message directly
              from the inbox, verify online status, send a{" "}
              <strong className="text-black">Schedule a Meet</strong> request, or
              trigger an instant call—eliminating drop-off between inspiration and
              booking.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row md:col-span-7">
            <PhoneFrame
              src="/projects/function-world/chats.png"
              alt="FunctionWorld Messages Inbox"
              className="aspect-[9/19] w-[72%] max-w-[200px]"
            />
            <PhoneFrame
              src="/projects/function-world/chat-detail.png"
              alt="FunctionWorld Schedule a Meet Chat"
              className="aspect-[9/19] w-[72%] max-w-[200px] sm:translate-y-6"
            />
          </div>
        </div>
      </section>

      {/* BAND 12 — CLOSING THANK YOU BANNER (Obsidian Dark, Zevoa Final Band) */}
      <section className="relative overflow-hidden bg-[#070706] px-5 py-20 text-center text-white sm:px-10">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9B059]/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C9B059]/40 bg-[#14120e]">
            <img
              src="/projects/function-world/logo-splash.png"
              alt="FunctionWorld"
              className="h-12 w-12 object-contain"
            />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
            Thanks for viewing <span className="text-[#FFCB74]">FunctionWorld</span>
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Designed by Francis Gigi · Complete User &amp; Vendor flows, UI screens,
            and brand identity built in Figma.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={FIGMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9B059] to-[#FFCB74] px-6 py-3 text-sm font-bold text-black transition-transform hover:scale-[1.02]"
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

export default FunctionWorldCaseStudy;
