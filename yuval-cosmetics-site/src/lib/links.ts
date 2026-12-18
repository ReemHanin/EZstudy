import type { SiteConfig } from "@/types/site";

/** מזהה הסעיף ליצירת קשר — יעד ברירת המחדל לכפתורי תור כשאין קישור חיצוני. */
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

/** יעד כפתור קביעת תור: קישור Calmark אם הוגדר, אחרת סעיף יצירת הקשר. */
export function getBookingHref(config: SiteConfig): { href: string; external: boolean } {
  const url = config.booking.calmarkUrl.trim();
  if (url) return { href: url, external: true };
  return { href: CONTACT_ANCHOR, external: false };
}

/** יעד וואטסאפ: קישור וואטסאפ אם הוגדר מספר, אחרת סעיף יצירת הקשר. */
export function getWhatsAppHref(config: SiteConfig): { href: string; external: boolean } {
  const url = buildWhatsAppUrl(config.contact.whatsappInternational, config.whatsapp.defaultMessage);
  if (url) return { href: url, external: true };
  return { href: CONTACT_ANCHOR, external: false };
}
