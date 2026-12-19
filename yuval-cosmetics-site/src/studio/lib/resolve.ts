import type { SiteConfig } from "@/types/site";
import { ASSET_PREFIX, collectAssetIds, isAssetRef, mapStrings } from "./model";
import { getAsset } from "./assets";

/**
 * מחליף הפניות "asset:<id>" בכתובות blob: זמניות לתצוגה מקדימה.
 * הכתובות נוצרות בדפדפן בלבד.
 */
export async function resolveAssetsForPreview(config: SiteConfig): Promise<SiteConfig> {
  const urls = new Map<string, string>();
  for (const id of collectAssetIds(config)) {
    const asset = await getAsset(id);
    if (asset) urls.set(id, URL.createObjectURL(asset.blob));
  }
  return mapStrings(config, (s) => {
    if (!isAssetRef(s)) return s;
    return urls.get(s.slice(ASSET_PREFIX.length)) ?? "/images/placeholders/hero.svg";
  });
}
