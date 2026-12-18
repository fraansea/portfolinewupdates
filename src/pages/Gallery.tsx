import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Instagram, X } from "lucide-react";
import { getGalleryImages, type GalleryImageItem } from "@/lib/adminStorage";
import { getDefaultGalleryImages } from "@/lib/galleryDefaults";
import { StoredImage } from "@/components/StoredImage";

type GalleryCategory = "All" | "Photography" | "Design";

const INSTAGRAM_URL =
  "https://www.instagram.com/fraansea?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

const CATEGORIES: GalleryCategory[] = ["All", "Photography", "Design"];

function loadItems(): GalleryImageItem[] {
  const stored = getGalleryImages();
  return stored.length > 0 ? stored : getDefaultGalleryImages();
}

export const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryImageItem[]>(() => loadItems());
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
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

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const counts = useMemo(
    () => ({
      All: items.length,
      Photography: items.filter((i) => i.category === "Photography").length,
      Design: items.filter((i) => i.category === "Design").length,
    }),
    [items],
  );

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    );
  }, [filteredItems.length]);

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

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  return (
    <section
      className="flex w-full flex-col items-center px-4 pb-16 pt-12 sm:px-8 md:px-12"
      data-aos="fade-up"
    >
      {/* Header */}
      <div className="flex max-w-xl flex-col items-center text-center">
        <span className="rounded-full border border-[rgba(0,0,0,0.08)] bg-[rgba(242,242,242,0.8)] px-4 py-1.5 font-manrope text-xs font-medium uppercase tracking-[0.14em] text-zinc-600">
          Visual Archive
        </span>
        <h1 className="mt-5 font-manrope text-[2.2rem] font-extrabold leading-tight tracking-[-0.03em] text-black sm:text-[42px]">
          Gallery
        </h1>
        <p className="mt-3 font-manrope text-base font-normal leading-relaxed text-zinc-600 sm:text-lg">
          Frames from behind the lens alongside interface shots and design
          explorations.
        </p>
      </div>

      {/* Category filter bar */}
      <div
        className="mt-9 flex flex-wrap items-center justify-center gap-2 rounded-full border border-[rgba(0,0,0,0.08)] bg-neutral-50 p-1.5"
        role="tablist"
        aria-label="Filter gallery by category"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 font-manrope text-sm font-medium transition-all ${
                isActive
                  ? "bg-black text-white shadow-sm"
                  : "text-zinc-600 hover:bg-white hover:text-black"
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-xs ${
                  isActive ? "text-zinc-300" : "text-zinc-400"
                }`}
              >
                {counts[category]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Image-only bento grid */}
      <div className="mt-12 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12">
        {filteredItems.map((item, idx) => {
          const isWideFeature =
            activeCategory === "All" && item.src === "/three.png";
          const frameClass = isWideFeature
            ? "aspect-[16/9]"
            : item.category === "Photography"
              ? "aspect-[4/5]"
              : "aspect-[4/3]";

          return (
            <article
              key={item.id}
              className={`group relative overflow-hidden rounded-[22px] border border-[rgba(0,0,0,0.08)] bg-neutral-100 ${
                isWideFeature ? "md:col-span-12" : "md:col-span-6"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                aria-label={`Open gallery image ${idx + 1} in full view`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-neutral-100 ${frameClass}`}
                >
                  <StoredImage
                    src={item.src}
                    alt={`Gallery image ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </article>
          );
        })}
      </div>

      {/* Subtle Instagram footer strip */}
      <div className="mt-14 flex w-full flex-col items-center justify-between gap-4 rounded-[22px] border border-[rgba(0,0,0,0.08)] bg-neutral-50 px-6 py-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-manrope text-base font-semibold text-black">
            More coming soon
          </p>
          <p className="mt-1 font-manrope text-sm text-zinc-600">
            See recent photography &amp; visual experiments on Instagram.
          </p>
        </div>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 font-manrope text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        >
          <Instagram className="h-4 w-4" />
          <span>@fraansea</span>
        </a>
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

          {filteredItems.length > 1 && (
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
                alt={`Gallery image ${selectedIndex + 1}`}
                className="max-h-[85vh] w-auto max-w-full rounded-[16px] object-contain"
              />
            </div>
          </div>

          {filteredItems.length > 1 && (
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
