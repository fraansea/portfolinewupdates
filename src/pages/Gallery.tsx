import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Instagram, X } from "lucide-react";
import { getGalleryImages, type GalleryImageItem } from "@/lib/adminStorage";
import { getDefaultGalleryImages } from "@/lib/galleryDefaults";
import { StoredImage } from "@/components/StoredImage";

const INSTAGRAM_URL =
  "https://www.instagram.com/fraansea?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

function loadItems(): GalleryImageItem[] {
  const stored = getGalleryImages();
  const source = stored.length > 0 ? stored : getDefaultGalleryImages();
  return source.filter((item) => item.category === "Photography");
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

  const filteredItems = items;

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

  return (
    <section className="mx-auto flex w-full max-w-[1296px] flex-col items-center px-5 pb-20 pt-14 sm:px-8 lg:pt-20">
      {/* Header */}
      <div className="flex max-w-xl flex-col items-center text-center">
        <span className="folia-eyebrow">Visual Archive</span>
        <h1 className="mt-4 font-serif text-[clamp(42px,5vw,64px)] font-light leading-[1.03] tracking-[-0.03em] text-[#16161A]">
          Gallery
        </h1>
        <p className="mt-3 font-sans text-[15.5px] font-normal leading-relaxed text-[#5C5B63]">
          Frames from behind the lens.
        </p>
      </div>

      {/* Category pill */}
      <div className="mt-8 flex flex-wrap items-center justify-center rounded-full border border-[rgba(22,22,26,0.12)] bg-[#FBFAF7] p-1.5">
        <span className="flex items-center gap-2 rounded-full bg-[#9B1C31] px-5 py-2 font-sans text-[13px] font-medium text-[#FBFAF7]">
          <span>Photography</span>
          <span className="text-xs text-[#F0D3A6]">{filteredItems.length}</span>
        </span>
      </div>

      {/* Image-only masonry grid */}
      <div className="mt-12 w-full columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, idx) => (
          <article
            key={item.id}
            className="group relative mb-4 break-inside-avoid overflow-hidden rounded-[12px] border border-[rgba(22,22,26,0.1)] bg-[#F6F4EF]"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B1C31] focus-visible:ring-offset-2"
              aria-label={`Open gallery image ${idx + 1} in full view`}
            >
              <StoredImage
                src={item.src}
                alt={`Gallery image ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </button>
          </article>
        ))}
      </div>

      {/* Subtle Instagram footer strip */}
      <div className="mt-14 flex w-full flex-col items-center justify-between gap-4 rounded-[12px] border border-[rgba(22,22,26,0.1)] bg-[#FBFAF7] px-6 py-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-serif text-[22px] font-light text-[#16161A]">
            More coming soon
          </p>
          <p className="mt-1 font-sans text-[13.5px] text-[#5C5B63]">
            See recent photography &amp; visual experiments on Instagram.
          </p>
        </div>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#16161A] px-5 py-2.5 font-sans text-[13px] font-medium text-[#EFECE6] transition-colors hover:bg-[#9B1C31]"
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
