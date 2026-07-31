import React, { useState, useRef } from "react";
import {
  getHeroCarouselImages,
  saveHeroCarouselImages,
  uploadFileToStorage,
} from "@/lib/adminStorage";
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
import { Upload, X, Save } from "lucide-react";
import { toast } from "sonner";

const DEFAULT_IMAGES = ["/one.png", "/two.png", "/three.png"];

export const HeroCarouselSection: React.FC = () => {
  const [images, setImages] = useState<string[]>(() => {
    const stored = getHeroCarouselImages();
    if (stored.length > 0) return stored;
    saveHeroCarouselImages(DEFAULT_IMAGES);
    return DEFAULT_IMAGES;
  });
  const [isAdding, setIsAdding] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const [lastSaved, setLastSaved] = useState<string[]>(() => getHeroCarouselImages());

  const hasUnsavedChanges =
    images.length !== lastSaved.length ||
    images.some((img, i) => img !== lastSaved[i]);

  const persistSave = () => {
    try {
      saveHeroCarouselImages(images);
      setLastSaved([...images]);
      window.dispatchEvent(new Event("hero-carousel-updated"));
      toast.success("Carousel saved to storage and portfolio-data.json");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save images");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    try {
      const storageKey = await uploadFileToStorage(file);
      setImages([...images, storageKey]);
      toast.success("Image added (click Save to persist)");
      setIsAdding(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to upload image");
    }
    e.target.value = "";
  };

  const handleUrlAdd = (url: string) => {
    const trimmed = url.trim();
    if (trimmed && (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("/"))) {
      setImages([...images, trimmed]);
      toast.success("Image added (click Save to persist)");
      setIsAdding(false);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    toast.success("Image removed (click Save to persist)");
  };

  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    const updated = [...images];
    const [removed] = updated.splice(from, 1);
    updated.splice(to, 0, removed);
    setImages(updated);
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Hero Scrolling Carousel Images</CardTitle>
        <CardDescription>
          Add, reorder, or remove images shown in the horizontal scrolling section below your intro. Drag order: use ↑↓ buttons.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-3">
          {images.map((src, i) => (
            <div
              key={i}
              className="group relative flex items-center gap-2 rounded-lg border bg-white p-2"
            >
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => moveImage(i, i - 1)}
                  disabled={i === 0}
                >
                  ↑
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => moveImage(i, i + 1)}
                  disabled={i === images.length - 1}
                >
                  ↓
                </Button>
              </div>
              <StoredImage
                src={src}
                alt={`Carousel ${i + 1}`}
                className="h-20 w-28 rounded object-cover"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute -right-1 -top-1 h-6 w-6 rounded-full bg-red-100 text-red-600 hover:bg-red-200"
                onClick={() => removeImage(i)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>

        {isAdding ? (
          <div className="flex flex-wrap gap-3 rounded-lg border border-dashed p-4">
            <div className="space-y-2">
              <Label>Upload image</Label>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="block text-sm"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <Label>Or paste image URL</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="https://... or /image.png"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleUrlAdd((e.target as HTMLInputElement).value);
                      (e.target as HTMLInputElement).value = "";
                    }
                  }}
                />
                <Button
                  variant="outline"
                  onClick={(e) => {
                    const input = (e.target as HTMLElement).previousElementSibling as HTMLInputElement;
                    if (input?.value) {
                      handleUrlAdd(input.value);
                      input.value = "";
                    }
                  }}
                >
                  Add
                </Button>
              </div>
            </div>
            <Button variant="ghost" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
          </div>
        ) : (
          <Button variant="outline" onClick={() => setIsAdding(true)}>
            <Upload className="mr-2 h-4 w-4" />
            Add Image to Carousel
          </Button>
        )}

        <div className="flex items-center gap-2 border-t pt-4">
          <Button onClick={persistSave} disabled={!hasUnsavedChanges}>
            <Save className="mr-2 h-4 w-4" />
            Save Carousel
          </Button>
          {hasUnsavedChanges && (
            <span className="text-sm text-amber-600">Unsaved changes</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
