export interface NavItem {
  label: string;
  href: string;
}

/** פריטי התפריט. הסעיפים מופיעים לפי הסדר בעמוד הבית. */
export const NAV_ITEMS: NavItem[] = [
  { label: "השירותים", href: "#services" },
  { label: "אודות", href: "#about" },
  { label: "גלריה", href: "#gallery" },
  { label: "מחירון", href: "#pricing" },
  { label: "המלצות", href: "#testimonials" },
  { label: "יצירת קשר", href: "#contact" },
];
