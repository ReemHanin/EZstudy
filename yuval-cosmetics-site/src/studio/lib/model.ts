import type { SiteConfig } from "@/types/site";

/** אתר שנוצר או נערך בסטודיו. ההגדרות שמורות כ-SiteConfig; תמונות מיוצגות כ-"asset:<id>". */
export interface StudioSite {
  id: string;
  /** מזהה ידידותי לקבצים ולנתיבי תמונות, באותיות לועזיות ומספרים בלבד */
  slug: string;
  /** מזהה האתר המובנה שממנו נוצר (אם נוצר משכפול). null = נוצר מאשף. */
  baseId: string | null;
  createdAt: string;
  updatedAt: string;
  config: SiteConfig;
}

export const ASSET_PREFIX = "asset:";

export function isAssetRef(value: string): boolean {
  return value.startsWith(ASSET_PREFIX);
}

/** מחזיר כתובת נוחה לשם קובץ/נתיב: אותיות לועזיות, מספרים ומקפים. */
export function toSlug(input: string): string {
  const slug = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || `site-${Date.now().toString(36)}`;
}

/** מיפוי רקורסיבי של כל מחרוזות בהגדרה (לשימוש בהחלפת נתיבי תמונות). */
export function mapStrings<T>(value: T, fn: (s: string) => string): T {
  if (typeof value === "string") return fn(value) as T;
  if (Array.isArray(value)) return value.map((item) => mapStrings(item, fn)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, mapStrings(v, fn)]),
    ) as T;
  }
  return value;
}

/** רשימת כל מזהי הנכסים (תמונות) שמופיעים בהגדרה, בלי כפילויות. */
export function collectAssetIds(config: SiteConfig): string[] {
  const ids = new Set<string>();
  mapStrings(config, (s) => {
    if (isAssetRef(s)) ids.add(s.slice(ASSET_PREFIX.length));
    return s;
  });
  return [...ids];
}
