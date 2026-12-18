import type { SiteConfig } from "@/types/site";

/**
 * קובע אילו סעיפים מוצגים לפי התוכן האמיתי שבקובץ ההגדרות.
 * סעיף בלי תוכן אמיתי אינו מוצג כלל (ולא מופיע בתפריט).
 */
export interface VisibleSections {
  gallery: boolean;
  pricing: boolean;
  testimonials: boolean;
  booking: boolean;
  whatsapp: boolean;
}

export function getVisibleSections(config: SiteConfig): VisibleSections {
  const hasPrice = config.pricing.categories.some((category) =>
    category.items.some((item) => item.priceIls !== null),
  );
  return {
    gallery: config.gallery.images.length > 0,
    pricing: hasPrice,
    testimonials: config.testimonials.items.length > 0,
    booking: config.booking.calmarkUrl.trim().length > 0,
    whatsapp: config.contact.whatsappInternational.replace(/\D/g, "").length > 0,
  };
}
