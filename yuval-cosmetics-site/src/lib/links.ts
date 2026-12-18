import type { SiteConfig } from "@/types/site";

/** מזהה הסעיף ליצירת קשר — משמש לניווט פנימי בלבד (לא ליעד של כפתור תור). */
export const CONTACT_ANCHOR = "#contact";

/** מחזיר מספר טלפון נקי (ספרות בלבד). */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** קישור וואטסאפ עם הודעה מוכנה. מחזיר null אם אין מספר מוגדר. */
export function buildWhatsAppUrl(phoneInternational: string, message?: string): string | null {
  const phone = digitsOnly(phoneInternational);
  if (!phone) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${phone}${query}`;
}

/** קישור חיוג. מחזיר null אם אין מספר מוגדר. */
export function buildTelUrl(phoneInternational: string): string | null {
  const phone = digitsOnly(phoneInternational);
  return phone ? `tel:+${phone}` : null;
}

/**
 * יעד כפתור קביעת התור. null = לא הוגדר קישור אמיתי, והכפתור יוצג כלא פעיל.
 */
export function getBookingHref(config: SiteConfig): { href: string; external: true } | null {
  const url = config.booking.calmarkUrl.trim();
  return url ? { href: url, external: true } : null;
}

/** יעד וואטסאפ. null = לא הוגדר מספר, והכפתור הצף לא יוצג. */
export function getWhatsAppHref(config: SiteConfig): { href: string; external: true } | null {
  const url = buildWhatsAppUrl(config.contact.whatsappInternational, config.whatsapp.defaultMessage);
  return url ? { href: url, external: true } : null;
}
