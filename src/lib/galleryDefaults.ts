import type { GalleryImageItem } from "./adminStorage";
import { getProjects } from "./projectData";

const PORTFOLIO_PHOTO_COUNT = 96;
const EXCLUDED_PHOTO_INDICES = new Set([16, 92]); // Duplicates of work-01.jpg and /pic2.png

export function getDefaultGalleryImages(): GalleryImageItem[] {
  const projects = getProjects();
  const servease = projects.find((p) => p.title.toLowerCase() === "servease");
  const punarjani = projects.find((p) =>
    p.title.toLowerCase().includes("punarjani")
  );

  const items: GalleryImageItem[] = [
    { id: "photo-stepwell", src: "/pic1.png", category: "Photography" },
    { id: "photo-lattice", src: "/pic2.png", category: "Photography" },
    { id: "design-farmquest", src: "/three.png", category: "Design" },
    { id: "design-studio-aoi", src: "/one.png", category: "Design" },
    { id: "design-ai-interview", src: "/two.png", category: "Design" },
  ];

  if (servease?.titleImageUrl) {
    items.push({
      id: "design-servease",
      src: servease.titleImageUrl,
      category: "Design",
    });
  }

  if (punarjani?.titleImageUrl) {
    items.push({
      id: "design-punarjani",
      src: punarjani.titleImageUrl,
      category: "Design",
    });
  }

  for (let i = 1; i <= PORTFOLIO_PHOTO_COUNT; i++) {
    if (EXCLUDED_PHOTO_INDICES.has(i)) continue;
    const num = String(i).padStart(2, "0");
    items.push({
      id: `photo-work-${num}`,
      src: `/gallery/work-${num}.jpg`,
      category: "Photography",
    });
  }

  return items;
}
