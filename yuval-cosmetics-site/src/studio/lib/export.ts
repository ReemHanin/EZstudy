import type { SiteConfig } from "@/types/site";
import { ASSET_PREFIX, collectAssetIds, isAssetRef, mapStrings } from "./model";

export interface ExportFile {
  /** נתיב בתוך תיקיית public של הפרויקט */
  path: string;
  assetId: string;
}

/**
 * מתכנן ייצוא: מחליף הפניות לנכסים בנתיבי קבצים סטטיים (/images/<slug>/...),
 * ומחזיר רשימת קבצי תמונה שצריך לייצא בנפרד.
 */
export function planExport(config: SiteConfig, slug: string, extensionOf: (id: string) => string): {
  config: SiteConfig;
  files: ExportFile[];
} {
  const files: ExportFile[] = collectAssetIds(config).map((assetId, index) => ({
    assetId,
    path: `/images/${slug}/image-${String(index + 1).padStart(2, "0")}.${extensionOf(assetId)}`,
  }));
  const byId = new Map(files.map((file) => [file.assetId, file.path]));
  const replaced = mapStrings(config, (s) => {
    if (!isAssetRef(s)) return s;
    return byId.get(s.slice(ASSET_PREFIX.length)) ?? s;
  });
  return { config: replaced, files };
}

/** ממיר הגדרה לקובץ TypeScript בפורמט זהה לקבצי ההגדרות הקיימים בפרויקט. */
export function toConfigModule(config: SiteConfig, exportName: string): string {
  const body = JSON.stringify(config, null, 2);
  return `import type { SiteConfig } from "@/types/site";

/** נוצר על ידי Website Studio. ניתן לערוך ידנית, או לייבא לאתר חדש ב-src/config/sites/. */
export const ${exportName}: SiteConfig = ${body};
`;
}

export function exportFileName(slug: string): string {
  return `${slug}.config`;
}

/** שם קבוע לייצוא בקובץ TypeScript, למשל "demoShopConfig". */
export function exportConstName(slug: string): string {
  const camel = slug.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
  return `${camel.charAt(0).toLowerCase()}${camel.slice(1)}Config`;
}
