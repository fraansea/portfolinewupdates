import React, { useState, useRef } from "react";
import {
  generateGalleryId,
  getGalleryImages,
  saveGalleryImages,
  uploadFileToStorage,
  type GalleryCategoryType,
  type GalleryImageItem,
} from "@/lib/adminStorage";
import { getDefaultGalleryImages } from "@/lib/galleryDefaults";
import { StoredImage } from "@/components/StoredImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload, X, Save, ArrowUp, ArrowDown } from "lucide-react";
import { toast } from "sonner";

export const GalleryAdminSection: React.FC = () => {
  const [images, setImages] = useState<GalleryImageItem[]>(() => {
    const stored = getGalleryImages();
    if (stored.length > 0) return stored;
    return getDefaultGalleryImages();
  });
  const [lastSaved, setLastSaved] = useState<GalleryImageItem[]>(() => {
    const stored = getGalleryImages();
    return stored.length > 0 ? stored : getDefaultGalleryImages();
  });
  const [isAdding, setIsAdding] = useState(false);
  const [newCategory, setNewCategory] =
    useState<GalleryCategoryType>("Photography");
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasUnsavedChanges =
    images.length !== lastSaved.length ||
    images.some(
      (img, i) =>
        img.id !== lastSaved[i]?.id ||
        img.src !== lastSaved[i]?.src ||
        img.category !== lastSaved[i]?.category
    );

  const persistSave = () => {
    try {
      saveGalleryImages(images);
      setLastSaved(images.map((item) => ({ ...item })));
      window.dispatchEvent(new Event("gallery-updated"));
      toast.success("Gallery saved to storage and portfolio-data.json");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save gallery images"
      );
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const validFiles = files.filter((file) => file.type.startsWith("image/"));
    if (validFiles.length === 0) {
      toast.error("Please select image file(s)");
      e.target.value = "";
      return;
    }

    setUploading(true);
    try {
      const added: GalleryImageItem[] = [];
      for (const file of validFiles) {
        const storageKey = await uploadFileToStorage(file, 1600);
        added.push({
          id: generateGalleryId(),
          src: storageKey,
          category: newCategory,
        });
      }
      setImages((prev) => [...prev, ...added]);
      toast.success(
        added.length === 1
          ? "Image added (click Save Gallery to persist)"
          : `${added.length} images added (click Save Gallery to persist)`
      );
      setIsAdding(false);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to upload image"
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleUrlAdd = () => {
    const trimmed = urlInput.trim();
    if (
      trimmed &&
      (trimmed.startsWith("http://") ||
        trimmed.startsWith("https://") ||
        trimmed.startsWith("/"))
    ) {
      setImages((prev) => [
        ...prev,
        {
          id: generateGalleryId(),
          src: trimmed,
          category: newCategory,
        },
      ]);
      setUrlInput("");
      toast.success("Image added (click Save Gallery to persist)");
      setIsAdding(false);
    } else {
      toast.error("Enter a valid image URL (https://... or /image.png)");
    }
  };

  const toggleCategory = (index: number) => {
    setImages((prev) =>
      prev.map((img, i) =>
        i === index
          ? {
              ...img,
              category: img.category === "Photography" ? "Design" : "Photography",
            }
          : img
      )
    );
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    toast.success("Image removed (click Save Gallery to persist)");
  };

  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    setImages((prev) => {
      const updated = [...prev];
      const [removed] = updated.splice(from, 1);
      updated.splice(to, 0, removed);
      return updated;
    });
  };

  return (
    <Card className="mb-8">
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
        <div>
          <CardTitle>Gallery Images</CardTitle>
          <CardDescription>
            Upload, reorder, categorize, or remove images shown on your /gallery
            page.
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <a href="/gallery">View Gallery</a>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {images.length === 0 ? (
          <div className="rounded-lg border border-dashed py-10 text-center text-sm text-zinc-500">
            No gallery images yet. Click &ldquo;Add Image to Gallery&rdquo;
            below.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {images.map((item, i) => (
              <div
                key={item.id}
                className="group relative flex flex-col gap-2 rounded-lg border bg-white p-2"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-neutral-100">
                  <StoredImage
                    src={item.src}
                    alt={`Gallery ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1.5 top-1.5 h-6 w-6 rounded-full bg-red-100 text-red-600 hover:bg-red-200"
                    onClick={() => removeImage(i)}
                    aria-label="Remove gallery image"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCategory(i)}
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                      item.category === "Photography"
                        ? "bg-zinc-900 text-white hover:bg-zinc-700"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                    }`}
                    title="Click to switch category"
                  >
                    {item.category}
                  </button>

                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => moveImage(i, i - 1)}
                      disabled={i === 0}
                      aria-label="Move image earlier"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => moveImage(i, i + 1)}
                      disabled={i === images.length - 1}
                      aria-label="Move image later"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {isAdding ? (
          <div className="space-y-4 rounded-lg border border-dashed p-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <div className="flex gap-2">
                {(["Photography", "Design"] as GalleryCategoryType[]).map(
                  (cat) => (
                    <Button
                      key={cat}
                      type="button"
                      size="sm"
                      variant={newCategory === cat ? "default" : "outline"}
                      onClick={() => setNewCategory(cat)}
                    >
                      {cat}
                    </Button>
                  )
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="space-y-2">
                <Label>Upload image(s)</Label>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploading}
                  onChange={handleFileUpload}
                  className="block text-sm"
                />
              </div>

              <div className="flex min-w-[220px] flex-1 flex-col gap-2">
                <Label>Or paste image URL</Label>
                <div className="flex gap-2">
                  <Input
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://... or /image.png"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleUrlAdd();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={handleUrlAdd}>
                    Add
                  </Button>
                </div>
              </div>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsAdding(false)}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="outline" onClick={() => setIsAdding(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Add Image to Gallery
          </Button>
        )}

        <div className="flex items-center gap-2 border-t pt-4">
          <Button onClick={persistSave} disabled={!hasUnsavedChanges}>
            <Save className="mr-2 h-4 w-4" />
            Save Gallery
          </Button>
          {hasUnsavedChanges && (
            <span className="text-sm text-amber-600">Unsaved changes</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
