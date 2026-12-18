const DB_NAME = "sdp_portfolio_figures_v1";
const STORE_NAME = "figures";
const DB_VERSION = 1;

export interface StoredFigureAsset {
  filename: string;
  dataUrl: string;
  fileNameOriginal: string;
  mimeType: string;
  updatedAt: number;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB is unavailable in this environment."));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "filename" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Failed to open IndexedDB."));
  });
}

export async function getStoredFigure(
  filename: string
): Promise<StoredFigureAsset | null> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(filename);
    req.onsuccess = () => {
      resolve((req.result as StoredFigureAsset | undefined) ?? null);
    };
    req.onerror = () =>
      reject(req.error ?? new Error("Failed to read figure from IndexedDB."));
    tx.oncomplete = () => db.close();
  });
}

export async function saveStoredFigure(
  asset: StoredFigureAsset
): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(asset);
    req.onsuccess = () => resolve();
    req.onerror = () =>
      reject(req.error ?? new Error("Failed to save figure in IndexedDB."));
    tx.oncomplete = () => db.close();
  });
}

export async function deleteStoredFigure(filename: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(filename);
    req.onsuccess = () => resolve();
    req.onerror = () =>
      reject(req.error ?? new Error("Failed to delete figure from IndexedDB."));
    tx.oncomplete = () => db.close();
  });
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read selected image file."));
      }
    };
    reader.onerror = () =>
      reject(reader.error ?? new Error("Error reading image file."));
    reader.readAsDataURL(file);
  });
}
