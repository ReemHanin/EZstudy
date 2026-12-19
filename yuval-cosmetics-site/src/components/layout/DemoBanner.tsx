import { siteConfig } from "@/config/site.config";

/** פס הודעה קבוע לאתרי הדגמה: מסמן שהעסק פיקטיבי. לא מוצג באתר Yuval Cosmetics. */
export function DemoBanner() {
  if (!siteConfig.demo) return null;
  return (
    <div
      role="note"
      className="fixed inset-x-0 bottom-0 z-50 bg-ink px-4 py-2 text-center text-xs tracking-wide text-ivory"
    >
      {siteConfig.demo.label}
    </div>
  );
}
