/**
 * IndexedDB-based file storage for admin uploads.
 * Stores uploaded files as blobs to avoid localStorage size limits (~5MB).
 * Use prefix "idb_" for stored file keys.
 */

const DB_NAME = "portfolio_admin_storage";
const DB_VERSION = 1;
const STORE_NAME = "files";

const IDB_PREFIX = "idb_";

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is not available"));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
  });
}

/**
 * Save a file/blob to IndexedDB and return a storage key.
 * Use this key in place of URLs (projects, carousel) - it will be resolved when displaying.
 */
export async function saveFile(
  blob: Blob,
  mimeType = "image/jpeg"
): Promise<string> {
  const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put({
      id,
      blob,
      mimeType,
      savedAt: Date.now(),
    });
    tx.oncomplete = () => {
      db.close();
      resolve(IDB_PREFIX + id);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

/**
 * Check if a URL/key is a stored file reference.
 */
export function isStoredFileKey(value: string): boolean {
  return typeof value === "string" && value.startsWith(IDB_PREFIX);
}

/**
 * Get an object URL for a stored file by its key.
 * Call revokeStoredFileUrl when done displaying to free memory.
 */
export async function getStoredFileUrl(key: string): Promise<string> {
  if (!isStoredFileKey(key)) {
    return key; // Not a stored file, return as-is (e.g. http URL)
  }
  const id = key.slice(IDB_PREFIX.length);
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(id);
    req.onsuccess = () => {
      db.close();
      const record = req.result;
      if (!record?.blob) {
        reject(new Error(`Stored file not found: ${id}`));
        return;
      }
      const url = URL.createObjectURL(record.blob);
      resolve(url);
    };
    req.onerror = () => {
      db.close();
      reject(req.error);
    };
  });
}

/**
 * Revoke an object URL created by getStoredFileUrl.
 */
export function revokeStoredFileUrl(url: string): void {
  if (url.startsWith("blob:")) {
    URL.revokeObjectURL(url);
  }
}

/**
 * Get stored file as base64 data URL (for saving to JSON file).
 */
export async function getStoredFileAsBase64(key: string): Promise<string> {
  if (!isStoredFileKey(key)) return key;
  const id = key.slice(IDB_PREFIX.length);
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(id);
    req.onsuccess = () => {
      db.close();
      const record = req.result;
      if (!record?.blob) {
        reject(new Error(`Stored file not found: ${id}`));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(record.blob);
    };
    req.onerror = () => {
      db.close();
      reject(req.error);
    };
  });
}

/**
 * Convert all idb_ image refs in a string to base64 (async).
 */
export async function inlineStoredImages(value: string): Promise<string> {
  if (!isStoredFileKey(value)) return value;
  try {
    return await getStoredFileAsBase64(value);
  } catch {
    return value;
  }
}

/**
 * Convert all idb_ refs in an object tree to base64 recursively.
 */
export async function inlineAllStoredImages(obj: unknown): Promise<unknown> {
  if (typeof obj === "string") {
    return inlineStoredImages(obj);
  }
  if (Array.isArray(obj)) {
    return Promise.all(obj.map(inlineAllStoredImages));
  }
  if (obj && typeof obj === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = await inlineAllStoredImages(v);
    }
    return out;
  }
  return obj;
}

/**
 * Delete a stored file by its key (e.g. when removing from carousel).
 */
export async function deleteStoredFile(key: string): Promise<void> {
  if (!isStoredFileKey(key)) return;
  const id = key.slice(IDB_PREFIX.length);
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}
