import React, { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { isSoundEnabled, playTick, setSoundEnabled } from "@/lib/zineSound";

const StarburstSoundIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <span className="relative inline-flex h-10 w-10 items-center justify-center">
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="animate-zine-spin-slow h-10 w-10"
    >
      <path
        d="M24 2l4.8 4.4 6.4-1.2 2.2 6.1 6.3 1.7-.7 6.5 4.6 4.5-4.6 4.5.7 6.5-6.3 1.7-2.2 6.1-6.4-1.2L24 46l-4.8-4.4-6.4 1.2-2.2-6.1-6.3-1.7.7-6.5L.4 24l4.6-4.5-.7-6.5 6.3-1.7 2.2-6.1 6.4 1.2L24 2z"
        fill="#AFAEEF"
        stroke="#000000"
        strokeWidth="1.4"
      />
    </svg>
    <span className="absolute inset-0 flex items-center justify-center text-black">
      {active ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
    </span>
  </span>
);

const TabUnderline: React.FC = () => (
  <svg
    viewBox="0 0 120 12"
    preserveAspectRatio="none"
    aria-hidden="true"
    className="zine-tab-underline pointer-events-none absolute -bottom-1.5 left-[-4%] h-[7px] w-[108%]"
  >
    <path
      d="M2 8 C 22 2, 40 10, 62 6 C 84 2, 102 9, 118 5"
      fill="none"
      stroke="#000"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

const SUB_TABS = [
  {
    to: "/projects",
    match: (p: string) => p.startsWith("/projects"),
    num: "01",
    label: "Work",
    shortLabel: "Work",
    color: "#FFFFFF",
    idleColor: "#FF7E4D",
  },
  {
    to: "/gallery",
    match: (p: string) => p === "/gallery",
    num: "02",
    label: "Photographs",
    shortLabel: "Photos",
    color: "#FFF5B5",
    idleColor: "#FFF5B5",
  },
  {
    to: "/about",
    match: (p: string) => p === "/about",
    num: "03",
    label: "About",
    shortLabel: "About",
    color: "#CAE5F0",
    idleColor: "#CAE5F0",
  },
  {
    to: "/contact",
    match: (p: string) => p === "/contact",
    num: "04",
    label: "Contact",
    shortLabel: "Contact",
    color: "#FFD6EC",
    idleColor: "#FFD6EC",
  },
];

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const isHome = pathname === "/";
  const isWorkPage = pathname.startsWith("/projects");
  const isGalleryPage = pathname === "/gallery";
  const isAboutPage = pathname === "/about";
  const isContactPage = pathname === "/contact";
  const usesWhiteCanvas =
    isWorkPage || isGalleryPage || isAboutPage || isContactPage;
  const homePillColor = isGalleryPage
    ? "#FFF5B5"
    : isAboutPage
      ? "#CAE5F0"
      : isContactPage
        ? "#FFD6EC"
        : "#FF7E4D";

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
  };

  /* Subpages use the exact anishdesignn.com/work curved folder-tab strip */
  if (!isHome) {
    return (
      <header className="fixed left-0 right-0 top-0 z-50 h-[76px] w-full bg-[#F5F5F5]">
        <div className="mx-auto flex h-full w-full items-end justify-start gap-2 px-3 pt-4 sm:gap-4 sm:px-8 lg:px-14">
          {/* Left Home Pill matching current page accent with tab-bounce */}
          <Link
            to="/"
            onClick={() => playTick(480)}
            style={{ backgroundColor: homePillColor }}
            className="zine-tab-bounce mb-2.5 inline-flex shrink-0 items-center rounded-full px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[-0.02em] text-black no-underline sm:mb-3 sm:px-5 sm:text-[11px]"
          >
            Francis Gigi
          </Link>

          {/* Connected Curved SVG Folder Tabs */}
          <nav
            aria-label="Folder navigation"
            className="no-scrollbar flex min-w-0 flex-1 items-end overflow-x-auto sm:flex-none sm:overflow-visible"
          >
            {SUB_TABS.map((tab, idx) => {
              const active = tab.match(pathname);
              const fill = active
                ? usesWhiteCanvas
                  ? "#FFFFFF"
                  : tab.color
                : tab.idleColor;

              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  onClick={() => playTick(460 + idx * 45)}
                  style={{ zIndex: active ? 20 : 10 - idx }}
                  className={`relative -ml-3 inline-flex shrink-0 items-center justify-center font-mono uppercase text-black no-underline first:ml-0 sm:-ml-5 ${
                    active
                      ? "h-[54px] min-w-[82px] px-5 sm:h-[60px] sm:min-w-[164px] sm:px-8"
                      : "zine-tab-bounce h-[40px] min-w-[66px] px-4 sm:h-[44px] sm:min-w-[146px] sm:px-7"
                  }`}
                >
                  {/* Curved trapezoid SVG tab shape matching SectionLayout */}
                  <svg
                    viewBox="0 0 220 68"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M0 68 L14 14 C 17 4, 24 0, 34 0 L186 0 C 196 0, 203 4, 206 14 L220 68 Z"
                      fill={fill}
                    />
                  </svg>

                  <span
                    className={`relative z-10 inline-flex items-center whitespace-nowrap ${
                      active
                        ? "text-[12px] font-bold tracking-[-0.03em] sm:text-[18px]"
                        : "text-[9px] font-semibold tracking-[0.01em] text-black/90 sm:text-[10.5px]"
                    }`}
                  >
                    {active ? (
                      <span>{tab.shortLabel}</span>
                    ) : (
                      <>
                        <span className="hidden md:inline">
                          {tab.num} {tab.label}
                        </span>
                        <span className="md:hidden">{tab.shortLabel}</span>
                        <TabUnderline />
                      </>
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right sound toggle on desktop */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute interface sounds" : "Enable interface sounds"}
            className="mb-2.5 ml-auto hidden shrink-0 cursor-pointer bg-transparent p-0 transition-transform hover:scale-105 md:inline-flex"
          >
            <StarburstSoundIcon active={soundOn} />
          </button>
        </div>
      </header>
    );
  }

  /* Home / Header matching Figma 390w (64px) & 1440w (76px) proportions */
  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-[64px] w-full border-b border-black bg-[#F5F5F5] md:h-[76px]">
      <div className="mx-auto flex h-full w-full items-center justify-between gap-3 px-4 sm:px-8 md:px-10 lg:px-[6.3%]">
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            to="/"
            onClick={() => playTick(500)}
            className="flex items-center gap-4 text-black no-underline md:gap-8"
          >
            <span className="whitespace-nowrap font-mono text-[19px] font-normal uppercase tracking-[-0.05em] md:text-[26px]">
              Francis Gigi
            </span>
            <span className="hidden flex-col font-mono text-[10.5px] font-normal uppercase leading-[1.28] tracking-[0.09em] text-black/85 md:flex">
              <span>Product design /</span>
              <span>UI/UX / Branding</span>
            </span>
          </Link>

          {/* Mobile starburst sound toggle right beside name (exact Figma 390w) */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute interface sounds" : "Enable interface sounds"}
            title={soundOn ? "Sound on" : "Sound off"}
            className="inline-flex cursor-pointer bg-transparent p-0 transition-transform hover:scale-105 active:scale-95 md:hidden"
          >
            <StarburstSoundIcon active={soundOn} />
          </button>
        </div>

        {/* Mobile right-aligned 3-line role subtitle */}
        <span className="flex flex-col text-right font-mono text-[8.5px] font-normal uppercase leading-[1.24] tracking-[0.06em] text-black/90 md:hidden">
          <span>Product Design</span>
          <span>UI/UX</span>
          <span>Branding</span>
        </span>

        {/* Desktop right-side sound toggle + portfolio index badge */}
        <div className="hidden items-center gap-4 md:flex">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute interface sounds" : "Enable interface sounds"}
            title={soundOn ? "Sound on" : "Sound off"}
            className="cursor-pointer bg-transparent p-0 transition-transform hover:scale-105 active:scale-95"
          >
            <StarburstSoundIcon active={soundOn} />
          </button>

          <Link
            to="/projects"
            onClick={() => playTick(520)}
            className="zine-tab-bounce flex flex-col rounded-[8px] border border-black bg-transparent px-4 py-1.5 text-center font-mono text-[10.5px] font-normal uppercase leading-[1.3] tracking-[0.08em] text-black no-underline transition-colors hover:bg-black hover:text-white"
          >
            <span>Portfolio Index</span>
            <span>2026 . Ver . 02</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
