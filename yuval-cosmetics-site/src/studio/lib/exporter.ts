import { getAsset } from "./assets";
import { exportConstName, exportFileName, planExport, toConfigModule } from "./export";
import { collectAssetIds, type StudioSite } from "./model";
import { downloadBlob, downloadText } from "./download";

/**
 * מוריד את קבצי האתר: קובץ הגדרות (TypeScript ו-JSON) וקבצי התמונות בנפרד.
 * תמונות שמורות בתיקייה public/images/<slug>/ בפרויקט, בשמות שמופיעים בהגדרה.
 */
export async function exportSite(site: StudioSite): Promise<number> {
  const assets = new Map<string, { blob: Blob; mime: string }>();
  for (const id of collectAssetIds(site.config)) {
    const asset = await getAsset(id);
    if (asset) assets.set(id, { blob: asset.blob, mime: asset.mime });
  }

  const plan = planExport(site.config, site.slug, (id) => (assets.get(id)?.mime === "image/png" ? "png" : "jpg"));
  downloadText(`${exportFileName(site.slug)}.ts`, toConfigModule(plan.config, exportConstName(site.slug)), "text/plain;charset=utf-8");
  downloadText(`${exportFileName(site.slug)}.json`, JSON.stringify(plan.config, null, 2), "application/json;charset=utf-8");

  for (const file of plan.files) {
    const asset = assets.get(file.assetId);
    if (!asset) continue;
    const name = file.path.split("/").pop() ?? "image.jpg";
    downloadBlob(`${site.slug}-${name}`, asset.blob);
  }
  return plan.files.length;
}
