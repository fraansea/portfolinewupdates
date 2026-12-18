import type { ProjectDataInterface } from "./projectData";
import { saveFile } from "./fileStorage";
import { savePortfolioDataToFile } from "./portfolioDataFile";

export type GalleryCategoryType = "Photography" | "Design";

export interface GalleryImageItem {
  id: string;
  src: string;
  category: GalleryCategoryType;
}

const PROJECTS_STORAGE_KEY = "portfolio_admin_projects";
const HERO_CAROUSEL_STORAGE_KEY = "portfolio_hero_carousel_images";
const GALLERY_STORAGE_KEY = "portfolio_gallery_images";

export const getStoredProjects = (): ProjectDataInterface[] => {
  try {
    const stored = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error("Failed to parse stored projects:", e);
  }
  return [];
};

export const saveProjects = (
  projects: ProjectDataInterface[],
  persistToFile = true
): void => {
  try {
    const json = JSON.stringify(projects);
    localStorage.setItem(PROJECTS_STORAGE_KEY, json);
    const readBack = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!readBack || readBack !== json) {
      throw new Error("Save verification failed");
    }
    if (persistToFile) {
      savePortfolioDataToFile(
        getStoredProjects(),
        getHeroCarouselImages(),
        getGalleryImages()
      ).catch(() => {});
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === "QuotaExceededError") {
      throw new Error("Storage full. Try removing some images or use smaller files.");
    }
    throw e;
  }
};

/** Hero scrolling carousel images - each item is { src: string } */
export const getHeroCarouselImages = (): string[] => {
  try {
    const stored = localStorage.getItem(HERO_CAROUSEL_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (e) {
    console.error("Failed to parse hero carousel images:", e);
  }
  return [];
};

export const saveHeroCarouselImages = (
  images: string[],
  persistToFile = true
): void => {
  try {
    const json = JSON.stringify(images);
    localStorage.setItem(HERO_CAROUSEL_STORAGE_KEY, json);
    const readBack = localStorage.getItem(HERO_CAROUSEL_STORAGE_KEY);
    if (!readBack || readBack !== json) {
      throw new Error("Save verification failed");
    }
    if (persistToFile) {
      savePortfolioDataToFile(
        getStoredProjects(),
        getHeroCarouselImages(),
        getGalleryImages()
      ).catch(() => {});
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === "QuotaExceededError") {
      throw new Error("Storage full. Try smaller images or remove some carousel images.");
    }
    throw e;
  }
};

/** Gallery page images */
export const getGalleryImages = (): GalleryImageItem[] => {
  try {
    const stored = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (e) {
    console.error("Failed to parse gallery images:", e);
  }
  return [];
};

export const saveGalleryImages = (
  images: GalleryImageItem[],
  persistToFile = true
): void => {
  try {
    const json = JSON.stringify(images);
    localStorage.setItem(GALLERY_STORAGE_KEY, json);
    const readBack = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (!readBack || readBack !== json) {
      throw new Error("Save verification failed");
    }
    if (persistToFile) {
      savePortfolioDataToFile(
        getStoredProjects(),
        getHeroCarouselImages(),
        getGalleryImages()
      ).catch(() => {});
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === "QuotaExceededError") {
      throw new Error("Storage full. Try smaller images or remove some gallery images.");
    }
    throw e;
  }
};

export const generateGalleryId = (): string => {
  return `gallery_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
};

export const generateId = (): string => {
  return `project_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
};

/**
 * Compress image to base64 with max width to reduce storage size.
 * Kept for backward compatibility; prefer uploadFileToStorage for new uploads.
 */
export const compressImageToBase64 = (
  file: File,
  maxWidth = 1200
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = (e) => {
      img.src = e.target?.result as string;
    };

    img.onload = () => {
      const canvas = document.createElement("canvas");
      let { width, height } = img;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Could not get canvas context"));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      const base64 = canvas.toDataURL("image/jpeg", 0.8);
      resolve(base64);
    };

    img.onerror = () => reject(new Error("Failed to load image"));
    reader.readAsDataURL(file);
  });
};

/**
 * Compress image and save to storage (IndexedDB preferred, base64 fallback).
 * Returns a storage key (idb_xxx) or base64 data URL.
 */
export const uploadFileToStorage = async (
  file: File,
  maxWidth = 1200
): Promise<string> => {
  try {
    const blob = await compressImageToBlob(file, maxWidth);
    return await saveFile(blob, "image/jpeg");
  } catch (idbError) {
    console.warn("IndexedDB save failed, falling back to base64:", idbError);
    return compressImageToBase64(file, maxWidth);
  }
};

/**
 * Compress image to Blob with max width.
 */
function compressImageToBlob(
  file: File,
  maxWidth = 1200
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = (e) => {
      img.src = e.target?.result as string;
    };

    img.onload = () => {
      const canvas = document.createElement("canvas");
      let { width, height } = img;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Could not get canvas context"));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("Failed to create blob"))),
        "image/jpeg",
        0.8
      );
    };

    img.onerror = () => reject(new Error("Failed to load image"));
    reader.readAsDataURL(file);
  });
}
