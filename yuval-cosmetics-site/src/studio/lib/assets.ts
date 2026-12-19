/**
 * אחסון תמונות מקומי בדפדפן (IndexedDB). התמונות אינן נשלחות לשום שרת.
 * התמונות מוקטנות לפני השמירה כדי לחסוך מקום.
 */
const DB_NAME = "website-studio";
const STORE = "assets";
const MAX_SIDE = 1600;

export interface StoredAsset {
  id: string;
  blob: Blob;
  name: string;
  mime: string;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withStore<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = run(tx.objectStore(STORE));
    tx.oncomplete = () => {
      db.close();
      resolve(request.result);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function getAsset(id: string): Promise<StoredAsset | undefined> {
  return withStore<StoredAsset | undefined>("readonly", (store) => store.get(id));
}

export async function putAsset(asset: StoredAsset): Promise<void> {
  await withStore("readwrite", (store) => store.put(asset));
}

export async function deleteAsset(id: string): Promise<void> {
  await withStore("readwrite", (store) => store.delete(id));
}

/** מקטין תמונה (בצד הלקוח) ומחזיר Blob בפורמט מתאים. */
export async function shrinkImage(file: File): Promise<{ blob: Blob; mime: string }> {
  if (!file.type.startsWith("image/")) throw new Error("יש להעלות קובץ תמונה בלבד");
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("הדפדפן אינו תומך בעיבוד התמונה");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const keepAlpha = file.type === "image/png" || file.type === "image/webp";
  const mime = keepAlpha ? "image/png" : "image/jpeg";
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("כשל בשמירת התמונה"))), mime, 0.86),
  );
  return { blob, mime };
}

export function newId(): string {
  return crypto.randomUUID();
}
