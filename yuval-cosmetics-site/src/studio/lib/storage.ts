import { sites } from "@/config/site.config";
import type { SiteConfig } from "@/types/site";
import { collectAssetIds, toSlug, type StudioSite } from "./model";
import { deleteAsset, getAsset, newId, putAsset } from "./assets";

const KEY = "website-studio.sites.v1";
export const BUILTIN_PREFIX = "builtin:";

/** שלוש קטגוריות של אתרים: מובנים (לקריאה בלבד), וטיוטות שנשמרו בדפדפן. */
export interface BuiltinEntry {
  id: string;
  label: string;
  config: SiteConfig;
  builtinKey: keyof typeof sites;
}

export function builtinEntries(): BuiltinEntry[] {
  return (Object.keys(sites) as Array<keyof typeof sites>).map((key) => ({
    id: `${BUILTIN_PREFIX}${key}`,
    label: sites[key].business.name,
    config: sites[key],
    builtinKey: key,
  }));
}

export function isBuiltinId(id: string): boolean {
  return id.startsWith(BUILTIN_PREFIX);
}

function readAll(): StudioSite[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StudioSite[]) : [];
  } catch {
    return [];
  }
}

function writeAll(sites: StudioSite[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(sites));
  } catch {
    throw new Error("שמירת הטיוטה נכשלה: נגמר מקום האחסון בדפדפן.");
  }
}

export function listDrafts(): StudioSite[] {
  return readAll().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

/** מחזיר אתר לפי מזהה: טיוטה או אתר מובנה (לקריאה בלבד). */
export function getSite(id: string): StudioSite | null {
  if (isBuiltinId(id)) {
    const entry = builtinEntries().find((item) => item.id === id);
    if (!entry) return null;
    const now = new Date(0).toISOString();
    return { id, slug: entry.builtinKey, baseId: id, createdAt: now, updatedAt: now, config: entry.config };
  }
  return readAll().find((item) => item.id === id) ?? null;
}

export function saveDraft(site: StudioSite): StudioSite {
  const updated: StudioSite = { ...site, updatedAt: new Date().toISOString() };
  const all = readAll().filter((item) => item.id !== updated.id);
  writeAll([...all, updated]);
  return updated;
}

export function createDraft(config: SiteConfig, baseId: string | null, slugSource: string): StudioSite {
  const now = new Date().toISOString();
  const site: StudioSite = {
    id: newId(),
    slug: toSlug(slugSource),
    baseId,
    createdAt: now,
    updatedAt: now,
    config,
  };
  writeAll([...readAll(), site]);
  return site;
}

/** שכפול: יוצר טיוטה חדשה עם עותק של התמונות, כך שהשינויים לא ישפיעו על המקור. */
export async function duplicateSite(id: string, nameSuffix: string): Promise<StudioSite> {
  const source = getSite(id);
  if (!source) throw new Error("האתר לא נמצא");
  const copy = await cloneAssets(source.config);
  return createDraft(copy, id, `${source.slug}-${nameSuffix}`);
}

async function cloneAssets(config: SiteConfig): Promise<SiteConfig> {
  const mapping = new Map<string, string>();
  for (const oldId of collectAssetIds(config)) {
    const asset = await getAsset(oldId);
    if (!asset) continue;
    const newAssetId = newId();
    await putAsset({ ...asset, id: newAssetId });
    mapping.set(oldId, newAssetId);
  }
  const json = JSON.stringify(config).replace(/asset:([\w-]+)/g, (match, oldId: string) =>
    mapping.has(oldId) ? `asset:${mapping.get(oldId)}` : match,
  );
  return JSON.parse(json) as SiteConfig;
}

export async function deleteDraft(id: string): Promise<void> {
  const draft = readAll().find((item) => item.id === id);
  if (!draft) return;
  writeAll(readAll().filter((item) => item.id !== id));
  for (const assetId of collectAssetIds(draft.config)) {
    await deleteAsset(assetId).catch(() => undefined);
  }
}
