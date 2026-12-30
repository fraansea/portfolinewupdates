import React, { useEffect, useMemo, useState } from "react";
import { Check, Download } from "lucide-react";
import { playTick } from "@/lib/zineSound";
import { GridShootingStars } from "@/components/GridShootingStars";

const CONTACT_STAR_PALETTE = [
  "24, 24, 28", // Charcoal Ink
  "82, 82, 90", // Graphite
  "128, 128, 136", // Soft Pencil Grey
];

const CONTACT_GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(0,0,0,0.038) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.038) 1px, transparent 1px)",
  backgroundSize: "140px 140px",
};

const EMAIL = "francis19gigi21@gmail.com";
const WHATSAPP_URL = "https://wa.me/+919495703736";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/francis-gigi-kuyilanparambil-39942a27b/";
const INSTAGRAM_URL =
  "https://www.instagram.com/fraansea?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const GITHUB_URL = "https://github.com/fraansea";
const RESUME_PATH = "/Francis Gigi Resume.pdf";
const RESUME_FILENAME = "Francis-Gigi-Resume.pdf";

const RECEIPT_BARS = [
  { w: 2 },
  { w: 1 },
  { w: 3 },
  { w: 1 },
  { w: 6 },
  { w: 2 },
  { w: 4 },
  { w: 1 },
  { w: 2 },
  { w: 3 },
  { w: 1 },
  { w: 8 },
  { w: 2 },
  { w: 1 },
  { w: 3 },
  { w: 5 },
  { w: 1 },
  { w: 4 },
  { w: 2 },
  { w: 1 },
  { w: 2 },
  { w: 4 },
];

const RECEIPT_ITEMS = [
  ["OBSERVATION", "01"],
  ["EXPLORATION", "12"],
  ["COMPOSITION", "04"],
  ["UI/UX DESIGN", "01"],
  ["REFINEMENT", "∞"],
  ["CLUTTER", "-17"],
];

function formatReceiptDate(date: Date) {
  const d = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
  const t = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .replace(/\s+/g, "");
  return `${d} - ${t}`;
}

/* Crisp redacted black marker bar matching anishdesignn.com/contact */
const RedactMark: React.FC = () => (
  <span
    aria-hidden="true"
    className="mx-1 inline-block h-[11px] w-[58px] -rotate-[0.8deg] rounded-[2px] bg-black align-middle opacity-90 sm:w-[68px]"
    style={{
      clipPath:
        "polygon(1% 14%, 99% 4%, 98% 90%, 68% 85%, 36% 96%, 2% 88%)",
    }}
  />
);

/* Industrial "HANDLE WITH CURIOSITY" H-W-C crosshair emblem */
const HwcBadge: React.FC = () => (
  <div
    aria-hidden="true"
    className="hidden select-none flex-col items-center sm:flex"
  >
    <span className="mb-1 font-mono text-[6.5px] font-bold uppercase tracking-[0.14em] text-black/80">
      Handle with curiosity
    </span>
    <svg viewBox="0 0 92 34" className="h-[30px] w-[82px]">
      {/* Crosshair ticks */}
      <line x1="46" y1="1" x2="46" y2="5" stroke="#000" strokeWidth="0.8" />
      <line x1="46" y1="29" x2="46" y2="33" stroke="#000" strokeWidth="0.8" />
      <line x1="2" y1="17" x2="6" y2="17" stroke="#000" strokeWidth="0.8" />
      <line x1="86" y1="17" x2="90" y2="17" stroke="#000" strokeWidth="0.8" />
      {/* 3 overlapping ovals */}
      <ellipse cx="22" cy="17" rx="16" ry="11" fill="none" stroke="#000" strokeWidth="0.8" />
      <ellipse cx="46" cy="17" rx="16" ry="11" fill="none" stroke="#000" strokeWidth="0.8" />
      <ellipse cx="70" cy="17" rx="16" ry="11" fill="none" stroke="#000" strokeWidth="0.8" />
      <text x="22" y="21.5" textAnchor="middle" fontFamily="Martian Mono, monospace" fontSize="11.5" fontWeight="700" fill="#000">
        H
      </text>
      <text x="46" y="21.5" textAnchor="middle" fontFamily="Martian Mono, monospace" fontSize="11.5" fontWeight="700" fill="#000">
        W
      </text>
      <text x="70" y="21.5" textAnchor="middle" fontFamily="Martian Mono, monospace" fontSize="11.5" fontWeight="700" fill="#000">
        C
      </text>
    </svg>
  </div>
);

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const receiptDate = useMemo(() => formatReceiptDate(now), [now]);

  const copyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    playTick(560);
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="relative flex min-h-[calc(100svh-76px)] w-full flex-col justify-between bg-white text-black">
      {/* Subtle drifting 140px drafting grid + locked streaks, nodes & ticks */}
      <GridShootingStars
        gridSize={140}
        gridStyle={CONTACT_GRID_STYLE}
        palette={CONTACT_STAR_PALETTE}
        count={6}
        nodeCount={7}
        tickCount={4}
        horizontalBias={0.5}
      />

      <h1 className="sr-only">Contact Francis Gigi</h1>

      {/* Vertical version stamp matching /projects & /about */}
      <span
        aria-hidden="true"
        className="pointer-events-none fixed bottom-12 right-5 z-20 hidden font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-black/55 xl:block"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        2026 . Ver . 02
      </span>

      <div className="relative z-[1] mx-auto flex w-full max-w-[1220px] flex-1 flex-col justify-between px-6 pb-7 pt-10 sm:px-10 sm:pt-11 lg:px-16">
        {/* Top Row: LET'S TALK + HWC Crosshair Emblem */}
        <div className="flex items-start justify-between gap-6">
          <div className="relative inline-block">
            <h2 className="font-mono text-[clamp(40px,6.4vw,76px)] font-medium uppercase leading-[0.98] tracking-[-0.05em] text-black">
              Let&apos;s talk
            </h2>
            {/* Hand-painted brush underline beneath "LET" */}
            <svg
              viewBox="0 0 180 14"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="mt-2 h-[8px] w-[36%] min-w-[96px]"
            >
              <path
                d="M2 7 C 34 4, 96 9, 178 5"
                fill="none"
                stroke="#000"
                strokeWidth="7"
                strokeLinecap="square"
              />
            </svg>
          </div>

          <HwcBadge />
        </div>

        {/* Middle Row: Tilted Thermal Receipt (left) + Staggered Notes (right) */}
        <div className="my-10 grid grid-cols-1 items-center gap-12 lg:my-4 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Left: Interactive Thermal Store Receipt */}
          <div className="flex justify-center lg:justify-center">
            <button
              type="button"
              onClick={() => {
                playTick(480);
                setReceiptOpen((v) => !v);
              }}
              aria-label="Tilt receipt"
              className={`group relative w-full max-w-[272px] cursor-pointer text-left transition-transform duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-black ${
                receiptOpen
                  ? "rotate-[0deg] scale-[1.03]"
                  : "-rotate-[7deg] hover:-rotate-[2deg]"
              }`}
            >
              <div
                className="relative bg-[#FBFBF7] px-5 pb-6 pt-5 font-mono text-black shadow-[0_10px_28px_rgba(0,0,0,0.1),0_1px_4px_rgba(0,0,0,0.08)]"
                style={{
                  clipPath:
                    "polygon(0% 0%, 100% 0%, 100% 98.2%, 96% 100%, 92% 98.2%, 88% 100%, 84% 98.2%, 80% 100%, 76% 98.2%, 72% 100%, 68% 98.2%, 64% 100%, 60% 98.2%, 56% 100%, 52% 98.2%, 48% 100%, 44% 98.2%, 40% 100%, 36% 98.2%, 32% 100%, 28% 98.2%, 24% 100%, 20% 98.2%, 16% 100%, 12% 98.2%, 8% 100%, 4% 98.2%, 0% 100%)",
                }}
              >
                <div className="zine-grain pointer-events-none absolute inset-0 opacity-50" />

                {/* Barcode */}
                <div className="flex flex-col items-center">
                  <div
                    aria-hidden="true"
                    className="flex h-7 items-stretch gap-[2px]"
                  >
                    {RECEIPT_BARS.map((bar, idx) => (
                      <span
                        key={idx}
                        className="bg-black"
                        style={{ width: `${bar.w}px` }}
                      />
                    ))}
                  </div>
                  <span className="mt-1 text-[7.5px] tracking-[0.22em] text-black/65">
                    019210 202604
                  </span>
                </div>

                {/* Receipt Header */}
                <div className="mt-4 text-center">
                  <p className="text-[10.5px] font-bold leading-[1.35]">
                    Thank you!
                    <br />
                    Please visit again
                  </p>
                  <p className="mt-2 text-[7.5px] uppercase tracking-[0.06em] text-black/65">
                    Ref No: <strong className="text-black">#FG2026</strong>
                  </p>
                  <p className="mt-0.5 text-[7.5px] text-black/55">
                    {receiptDate} IST
                  </p>
                </div>

                <div className="my-3.5 border-t border-dashed border-black/35" />

                {/* Line Items */}
                <p className="text-center text-[8.5px] font-bold uppercase tracking-[0.12em]">
                  A Study in Craft
                </p>
                <ul className="mt-3 space-y-1.5 text-[8px] uppercase tracking-[0.04em]">
                  {RECEIPT_ITEMS.map(([label, val]) => (
                    <li key={label} className="flex justify-between gap-2">
                      <span className="text-black/80">{label}</span>
                      <span className="font-semibold tabular-nums">{val}</span>
                    </li>
                  ))}
                </ul>

                <div className="my-3.5 border-t border-dashed border-black/35" />

                {/* Totals */}
                <div className="space-y-1 text-[7.5px] uppercase tracking-[0.04em]">
                  <div className="flex justify-between gap-2">
                    <span className="text-black/65">Subtotal</span>
                    <span className="font-semibold">Time &amp; Intention</span>
                  </div>
                  <div className="flex justify-between gap-2 font-bold">
                    <span>Total</span>
                    <span>One Clear Direction</span>
                  </div>
                </div>

                <p className="mt-4 text-center text-[7px] font-semibold uppercase tracking-[0.1em] text-black/70">
                  Every pixel has a reason.
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-dashed border-black/25 pt-2.5 text-[6.5px] uppercase tracking-[0.08em] text-black/50">
                  <span>System 04</span>
                  <span>Thrissur · IN</span>
                </div>
              </div>
            </button>
          </div>

          {/* Right: Staggered Editorial Paragraphs */}
          <div className="flex flex-col gap-10 lg:gap-14">
            <p className="max-w-[30ch] font-mono text-[12.5px] leading-[1.8] text-black/90 sm:text-[13px]">
              Got a brief, a
              <RedactMark />
              half-formed idea, or a question about how something was made?
              Write to me. I read every message and reply to all of them.
            </p>

            <p className="max-w-[36ch] font-mono text-[12.5px] leading-[1.8] text-black/90 sm:text-[13px] lg:ml-auto">
              I&apos;m open to
              <RedactMark />
              new work for 2026: product design, UI/UX systems and web
              experiences, for startups and product teams alike. Based in
              Thrissur, working with people anywhere.
            </p>
          </div>
        </div>

        {/* Bottom Section: Divider + Connect with me + Links */}
        <div className="mt-3">
          <div className="h-[1px] w-full bg-black/80" />

          <div className="mt-5 flex flex-col gap-4">
            <h3 className="font-mono text-[clamp(22px,2.6vw,28px)] font-bold tracking-[-0.03em] text-black">
              Connect with me
            </h3>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-[13px] font-medium text-black sm:text-[14px]">
              <button
                type="button"
                onClick={copyEmail}
                title="Click to copy email"
                className="inline-flex cursor-pointer items-center gap-2 bg-transparent p-0 font-mono text-[13px] font-medium text-black transition-colors hover:text-[#FF7E4D] sm:text-[14px]"
              >
                <span className="break-all">{EMAIL}</span>
                {copied && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#C4FF72] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.06em] text-black">
                    <Check className="h-3 w-3" />
                    Copied
                  </span>
                )}
              </button>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTick(460)}
                className="uppercase tracking-[0.02em] text-black no-underline transition-colors hover:text-[#FF7E4D]"
              >
                WhatsApp
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTick(490)}
                className="uppercase tracking-[0.02em] text-black no-underline transition-colors hover:text-[#FF7E4D]"
              >
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTick(520)}
                className="uppercase tracking-[0.02em] text-black no-underline transition-colors hover:text-[#FF7E4D]"
              >
                LinkedIn
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTick(550)}
                className="uppercase tracking-[0.02em] text-black no-underline transition-colors hover:text-[#FF7E4D]"
              >
                Instagram
              </a>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-5 font-mono text-[10px] uppercase tracking-[0.08em] text-black/55">
              <a
                href={RESUME_PATH}
                download={RESUME_FILENAME}
                className="inline-flex items-center gap-1.5 font-semibold text-black no-underline transition-colors hover:text-[#FF7E4D]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
              <span>© {new Date().getFullYear()} Francis Gigi</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
