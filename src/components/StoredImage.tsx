import React, { useState, useEffect, useRef } from "react";
import { getStoredFileUrl, revokeStoredFileUrl, isStoredFileKey } from "@/lib/fileStorage";

interface StoredImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string | null | undefined;
}

/**
 * Image component that resolves stored file keys (idb_xxx) to object URLs.
 * Use for displaying images that may be stored in IndexedDB.
 */
export const StoredImage: React.FC<StoredImageProps> = ({ src, ...props }) => {
  const [resolvedSrc, setResolvedSrc] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const blobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!src) {
      setResolvedSrc(null);
      setError(false);
      return;
    }
    if (!isStoredFileKey(src)) {
      setResolvedSrc(src);
      setError(false);
      return;
    }
    setError(false);
    let cancelled = false;
    getStoredFileUrl(src)
      .then((url) => {
        if (!cancelled) {
          if (blobUrlRef.current) revokeStoredFileUrl(blobUrlRef.current);
          blobUrlRef.current = url;
          setResolvedSrc(url);
        } else if (url.startsWith("blob:")) {
          revokeStoredFileUrl(url);
        }
      })
      .catch(() => { if (!cancelled) setError(true); });
    return () => {
      cancelled = true;
      if (blobUrlRef.current && blobUrlRef.current.startsWith("blob:")) {
        revokeStoredFileUrl(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [src]);

  if (!src) return null;
  if (error) return <span className="text-red-500 text-sm">Failed to load image</span>;
  return <img {...props} src={resolvedSrc || undefined} alt={props.alt ?? ""} />;
};
