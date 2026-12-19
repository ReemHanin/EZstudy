import type { SiteConfig } from "@/types/site";

/** פס הודעה קבוע לאתרי הדגמה: מסמן שהעסק פיקטיבי. לא מוצג באתר Yuval Cosmetics. */
export function DemoBanner({ config }: { config: SiteConfig }) {
  if (!config.demo) return null;
  return (
    <div
      role="note"
      className="fixed inset-x-0 bottom-0 z-50 bg-foreground px-4 py-2 text-center text-xs tracking-wide text-surface"
    >
      {config.demo.label}
    </div>
  );
}
