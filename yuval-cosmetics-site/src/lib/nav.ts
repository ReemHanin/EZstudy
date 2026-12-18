import type { SiteConfig } from "@/types/site";
import { getVisibleSections } from "./sections";

export interface NavItem {
  label: string;
  href: string;
}

/** פריטי התפריט. מוצגים רק סעיפים שיש בהם תוכן אמיתי, לפי הסדר בעמוד. */
export function getNavItems(config: SiteConfig): NavItem[] {
  const visible = getVisibleSections(config);
  const items: NavItem[] = [{ label: "השירותים", href: "#services" }, { label: "אודות", href: "#about" }];
  if (visible.gallery) items.push({ label: "גלריה", href: "#gallery" });
  if (visible.pricing) items.push({ label: "מחירון", href: "#pricing" });
  if (visible.testimonials) items.push({ label: "המלצות", href: "#testimonials" });
  items.push({ label: "יצירת קשר", href: "#contact" });
  return items;
}
