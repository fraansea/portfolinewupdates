import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getGalleryImages, type GalleryImageItem } from "@/lib/adminStorage";
import { getDefaultGalleryImages } from "@/lib/galleryDefaults";
import { StoredImage } from "@/components/StoredImage";
import { playTick } from "@/lib/zineSound";
import { GridShootingStars } from "@/components/GridShootingStars";

const GALLERY_STAR_PALETTE = [
  "24, 24, 28", // Charcoal Ink
  "82, 82, 90", // Graphite
  "128, 128, 136", // Soft Pencil Grey
];

const GALLERY_GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, rgba(0,0,0,0.038) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.038) 1px, transparent 1px)",
  backgroundSize: "140px 140px",
};

const EMAIL = "francis19gigi21@gmail.com";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/francis-gigi-kuyilanparambil-39942a27b/";
const INSTAGRAM_URL =
  "https://www.instagram.com/fraansea?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const GITHUB_URL = "https://github.com/fraansea";

function loadItems(): GalleryImageItem[] {
  const stored = getGalleryImages();
  const source = stored.length > 0 ? stored : getDefaultGalleryImages();
  return source.filter((item) => item.category === "Photography");
}

/* Metallic silver paperclip matching anishdesignn.com/archive */
const Paperclip: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 80 44"
    aria-hidden="true"
    className={`pointer-events-none absolute z-20 drop-shadow-sm transition-transform duration-500 ${className}`}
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
      opacity="0.5"
    />
  </svg>
);

/* Translucent masking tape strip matching anishdesignn.com/archive */
const MaskingTape: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute z-20 h-7 w-28 rounded-[1px] ${className}`}
    style={{
      background:
        "linear-gradient(100deg, rgba(226,223,214,0.88) 0%, rgba(238,236,228,0.82) 50%, rgba(214,210,198,0.9) 100%)",
      boxShadow: "0 2px 5px rgba(0,0,0,0.12)",
      clipPath:
        "polygon(0% 10%, 100% 0%, 98% 92%, 78% 85%, 56% 98%, 34% 88%, 12% 96%, 2% 92%)",
    }}
  />
);

interface TileProps {
  item: GalleryImageItem;
  index: number;
  eager?: boolean;
  className?: string;
  onOpen: (index: number) => void;
  accessory?: "paperclip-right" | "paperclip-top" | "tape-top";
}

/* Strictly image-only tile with subtle zine stationery accents */
const PhotoTile: React.FC<TileProps> = ({
  item,
  index,
  eager = false,
  className = "",
  onOpen,
  accessory,
}) => {
  const hoverTilt =
    index % 2 === 0 ? "group-hover:rotate-[0.45deg]" : "group-hover:-rotate-[0.45deg]";

  return (
    <div className={`group relative min-h-0 min-w-0 ${className}`}>
      {accessory === "paperclip-right" && (
        <span className="animate-zine-clip-sway pointer-events-none absolute -right-6 top-[22%] z-20 hidden h-9 w-16 md:block">
          <Paperclip className="inset-0 h-9 w-16 rotate-[72deg] group-hover:rotate-[78deg]" />
        </span>
      )}
      {accessory === "paperclip-top" && (
        <span className="animate-zine-clip-sway pointer-events-none absolute -top-4 left-[14%] z-20 hidden h-9 w-16 md:block">
          <Paperclip className="inset-0 h-9 w-16 rotate-[108deg] group-hover:rotate-[114deg]" />
        </span>
      )}
      {accessory === "tape-top" && (
        <span className="animate-zine-clip-sway pointer-events-none absolute -top-3 left-1/2 z-20 hidden h-7 w-28 -translate-x-1/2 md:block">
          <MaskingTape className="inset-0 rotate-[2.5deg]" />
        </span>
      )}

      <button
        type="button"
        onClick={() => {
          playTick(500);
          onOpen(index);
        }}
        className={`block h-full w-full overflow-hidden rounded-[12px] border border-black/[0.06] bg-[#F5F5F5] transition-transform duration-500 ease-out group-hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-black sm:rounded-[14px] ${hoverTilt}`}
        aria-label={`Open photograph ${index + 1} in full view`}
      >
        <StoredImage
          src={item.src}
          alt={`Photograph ${index + 1}`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
      </button>
    </div>
  );
};

interface BentoChunk {
  kind: "pair" | "mosaic" | "trio" | "tail";
  entries: Array<{ item: GalleryImageItem; index: number }>;
  cycle: number;
}

/* Groups all photography items into rhythmic anishdesignn.com/archive bento clusters */
function buildChunks(items: GalleryImageItem[]): BentoChunk[] {
  const chunks: BentoChunk[] = [];
  let cursor = 0;
  let cycle = 0;

  while (cursor < items.length) {
    const remaining = items.length - cursor;

    if (cycle % 3 === 0 && remaining >= 2) {
      chunks.push({
        kind: "pair",
        cycle,
        entries: [
          { item: items[cursor], index: cursor },
          { item: items[cursor + 1], index: cursor + 1 },
        ],
      });
      cursor += 2;
    } else if (cycle % 3 === 1 && remaining >= 5) {
      chunks.push({
        kind: "mosaic",
        cycle,
        entries: Array.from({ length: 5 }, (_, k) => ({
          item: items[cursor + k],
          index: cursor + k,
        })),
      });
      cursor += 5;
    } else if (cycle % 3 === 2 && remaining >= 3) {
      chunks.push({
        kind: "trio",
        cycle,
        entries: Array.from({ length: 3 }, (_, k) => ({
          item: items[cursor + k],
          index: cursor + k,
        })),
      });
      cursor += 3;
    } else {
      chunks.push({
        kind: "tail",
        cycle,
        entries: Array.from({ length: remaining }, (_, k) => ({
          item: items[cursor + k],
          index: cursor + k,
        })),
      });
      break;
    }

    cycle += 1;
  }

  return chunks;
}

export const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryImageItem[]>(() => loadItems());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setItems(loadItems());
    window.addEventListener("storage", sync);
    window.addEventListener("gallery-updated", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("gallery-updated", sync);
    };
  }, []);

  const chunks = useMemo(() => buildChunks(items), [items]);

  const activeItem =
    selectedIndex !== null ? items[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length,
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length,
    );
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section className="relative min-h-[calc(100svh-76px)] w-full bg-white px-5 pb-16 pt-10 text-black sm:px-10 sm:pt-14 lg:px-16">
      {/* Subtle drifting 140px drafting grid + locked streaks, nodes & ticks */}
      <GridShootingStars
        gridSize={140}
        gridStyle={GALLERY_GRID_STYLE}
        palette={GALLERY_STAR_PALETTE}
        count={7}
        nodeCount={9}
        tickCount={5}
        horizontalBias={0.5}
      />

      {/* Subtle vertical version stamp matching /projects, /about, /contact */}
      <span
        aria-hidden="true"
        className="pointer-events-none fixed bottom-12 right-5 z-20 hidden font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-black/55 xl:block"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        2026 . Ver . 02
      </span>

      <div className="relative z-[1] mx-auto w-full max-w-[1160px]">
        {/* Editorial header row matching anishdesignn.com/archive */}
        <header className="grid grid-cols-1 items-end gap-6 pb-10 sm:pb-12 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative inline-block">
              <h1 className="font-mono text-[clamp(30px,4.5vw,52px)] font-medium uppercase leading-[1.02] tracking-[-0.04em] text-black">
                Photographs
              </h1>
              {/* Hand-painted brush underline */}
              <svg
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="mt-1.5 h-[7px] w-[58%]"
              >
                <path
                  d="M2 7 C 48 3, 134 10, 218 5"
                  fill="none"
                  stroke="#000"
                  strokeWidth="6"
                  strokeLinecap="square"
                />
              </svg>
            </div>

            {/* Single Photography pill (no All / Design buttons) */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/25 bg-[#FFF5B5] px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.04em] text-black">
              <span>Photography</span>
              <span className="text-black/55">{items.length}</span>
            </span>
          </div>

          {/* Handwritten "- explore." + pencil scribble doodle */}
          <div
            aria-hidden="true"
            className="hidden items-center justify-center gap-3 pb-2 xl:flex"
          >
            <span className="relative -rotate-[4deg] font-hand text-[22px] text-black/65">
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

          <p className="max-w-[38ch] font-mono text-[12px] leading-[1.7] text-black/80 lg:text-right">
            Frames from behind the lens: architecture, street details and quiet
            light, shot on the move across India.
          </p>
        </header>

        {/* Asymmetric bento image-only gallery matching anishdesignn.com/archive */}
        <div className="space-y-4 sm:space-y-5">
          {chunks.map((chunk) => {
            if (chunk.kind === "pair") {
              const [a, b] = chunk.entries;
              const isFirst = chunk.cycle === 0;
              return (
                <div
                  key={`pair-${chunk.cycle}`}
                  className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12"
                >
                  <PhotoTile
                    item={a.item}
                    index={a.index}
                    eager={isFirst}
                    onOpen={setSelectedIndex}
                    className="aspect-[3/4] md:col-span-5 md:aspect-auto md:h-[520px]"
                  />
                  <PhotoTile
                    item={b.item}
                    index={b.index}
                    eager={isFirst}
                    onOpen={setSelectedIndex}
                    accessory={chunk.cycle % 6 === 0 ? "paperclip-right" : undefined}
                    className="aspect-[4/3] md:col-span-7 md:aspect-auto md:h-[520px]"
                  />
                </div>
              );
            }

            if (chunk.kind === "mosaic") {
              const [big, s1, s2, s3, s4] = chunk.entries;
              const flip = chunk.cycle % 2 === 0;
              return (
                <div
                  key={`mosaic-${chunk.cycle}`}
                  className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12"
                >
                  <PhotoTile
                    item={big.item}
                    index={big.index}
                    eager={chunk.cycle === 1}
                    onOpen={setSelectedIndex}
                    accessory={chunk.cycle === 1 ? "paperclip-top" : undefined}
                    className={`aspect-square md:col-span-6 md:aspect-auto md:h-[500px] ${
                      flip ? "md:order-2" : "md:order-1"
                    }`}
                  />
                  <div
                    className={`grid grid-cols-2 gap-4 sm:gap-5 md:col-span-6 md:h-[500px] md:grid-rows-2 ${
                      flip ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    {[s1, s2, s3, s4].map((entry) => (
                      <PhotoTile
                        key={entry.item.id}
                        item={entry.item}
                        index={entry.index}
                        onOpen={setSelectedIndex}
                        className="aspect-square min-h-0 overflow-visible md:aspect-auto md:h-full"
                      />
                    ))}
                  </div>
                </div>
              );
            }

            if (chunk.kind === "trio") {
              return (
                <div
                  key={`trio-${chunk.cycle}`}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5"
                >
                  {chunk.entries.map((entry, idx) => (
                    <PhotoTile
                      key={entry.item.id}
                      item={entry.item}
                      index={entry.index}
                      onOpen={setSelectedIndex}
                      accessory={idx === 0 && chunk.cycle % 6 === 2 ? "tape-top" : undefined}
                      className="aspect-[4/4.3]"
                    />
                  ))}
                </div>
              );
            }

            return (
              <div
                key={`tail-${chunk.cycle}`}
                className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5"
              >
                {chunk.entries.map((entry) => (
                  <PhotoTile
                    key={entry.item.id}
                    item={entry.item}
                    index={entry.index}
                    onOpen={setSelectedIndex}
                    className="aspect-square"
                  />
                ))}
              </div>
            );
          })}
        </div>

        {/* Minimal footer matching /projects, /about, /contact */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-black/15 pt-10 font-mono text-[11px] uppercase tracking-[0.06em] text-black sm:flex-row sm:items-end">
          <div>
            <span className="block text-[10px] text-black/50">
              More on Instagram
            </span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-block text-[12.5px] font-semibold lowercase tracking-normal text-black no-underline hover:text-[#FF7E4D]"
            >
              @fraansea
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[10.5px] font-medium">
            <a
              href={`mailto:${EMAIL}`}
              className="text-black no-underline hover:text-[#FF7E4D]"
            >
              Email
            </a>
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
          </div>

          <span className="text-[10px] text-black/50">
            © {new Date().getFullYear()} Francis Gigi
          </span>
        </footer>
      </div>

      {/* Lightbox Modal (image only) */}
      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
            aria-label="Close gallery viewer"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <div
            className="flex max-h-[90vh] w-full max-w-4xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex max-h-[85vh] w-full items-center justify-center overflow-hidden rounded-[20px]">
              <StoredImage
                src={activeItem.src}
                alt={`Photograph ${selectedIndex + 1}`}
                className="max-h-[85vh] w-auto max-w-full rounded-[16px] object-contain"
              />
            </div>
          </div>

          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default Gallery;
