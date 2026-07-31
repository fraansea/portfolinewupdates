import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { seedProjectsIfEmpty } from "@/lib/projectData";
import {
  getHeroCarouselImages,
  saveHeroCarouselImages,
  saveProjects,
} from "@/lib/adminStorage";
import { loadPortfolioDataFromFile } from "@/lib/portfolioDataFile";

async function init() {
  const fileData = await loadPortfolioDataFromFile();
  if (fileData) {
    if (fileData.projects.length > 0) {
      saveProjects(fileData.projects);
    }
    if (fileData.heroCarouselImages.length > 0) {
      saveHeroCarouselImages(fileData.heroCarouselImages);
    }
  }
  seedProjectsIfEmpty();
  if (getHeroCarouselImages().length === 0) {
    saveHeroCarouselImages(["/one.png", "/two.png", "/three.png"]);
  }
  createRoot(document.getElementById("root")!).render(<App />);
}

init();
