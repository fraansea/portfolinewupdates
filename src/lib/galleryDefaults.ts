import type { GalleryImageItem } from "./adminStorage";
import { getProjects } from "./projectData";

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

  return items;
}
