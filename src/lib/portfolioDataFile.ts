/**
 * Saves portfolio data (projects + hero carousel) to public/portfolio-data.json
 * via the dev server API. Only works when running `npm run dev`.
 * Data is written to a file in the codebase so it persists across deploys.
 */

import type { ProjectDataInterface } from "./projectData";
import { inlineAllStoredImages } from "./fileStorage";

export interface PortfolioDataFile {
  projects: ProjectDataInterface[];
  heroCarouselImages: string[];
}

export async function loadPortfolioDataFromFile(): Promise<PortfolioDataFile | null> {
  try {
    const base = import.meta.env.BASE_URL || "/";
    const url = `${base}portfolio-data.json`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = (await res.json()) as PortfolioDataFile;
    if (data && Array.isArray(data.projects) && Array.isArray(data.heroCarouselImages)) {
      return data;
    }
  } catch {
    // File may not exist
  }
  return null;
}

/**
 * Save current portfolio data to the JSON file (dev server only).
 * Converts idb_ refs to base64 before saving.
 */
export async function savePortfolioDataToFile(
  projects: ProjectDataInterface[],
  heroCarouselImages: string[]
): Promise<boolean> {
  try {
    const inlinedProjects = (await inlineAllStoredImages(projects)) as ProjectDataInterface[];
    const inlinedCarousel = (await inlineAllStoredImages(heroCarouselImages)) as string[];
    const data: PortfolioDataFile = {
      projects: inlinedProjects,
      heroCarouselImages: inlinedCarousel,
    };
    const base = import.meta.env.BASE_URL || "/";
    const res = await fetch(`${base}api/save-portfolio-data`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch {
    return false;
  }
}
