/**
 * טיפוסים לקובץ ההגדרות המרכזי של האתר.
 * כל שינוי בפרטי העסק, בצבעים, בשירותים, במחירים ובקישורים נעשה ב-src/config/site.config.ts
 * ולא בתוך הקומפוננטות.
 */

export type ServiceIconId = "nail-polish" | "anatomic" | "nail-extensions" | "facial" | "brows" | "lashes";

export interface SiteColors {
  /** רקע ראשי של האתר */
  background: string;
  /** משטח בהיר — כרטיסיות ותפריט */
  surface: string;
  /** גוון רקע רך ראשון — אזורים מודגשים */
  tint: string;
  /** גוון רקע רך שני — אזורים משניים */
  tintAlt: string;
  /** צבע הדגשה ראשי (מודגש ומשני) */
  accent: string;
  /** צבע זהב/הדגשה עדין — קווים וקטעים דקורטיביים */
  highlight: string;
  /** הדגשה כהה לטקסט על רקע בהיר (מכוון ליחס ניגודיות AA) */
  highlightStrong: string;
  /** צבע טקסט ראשי וכפתורים כהים */
  foreground: string;
  /** טקסט משני (מכוון ליחס ניגודיות AA) */
  foregroundMuted: string;
}

export interface SiteContact {
  /** מספר טלפון בפורמט בינלאומי ללא סימנים, למשל 972501234567. ריק = לא מוצג. */
  phoneInternational: string;
  /** מספר לתצוגה, למשל 050-123-4567. ריק = לא מוצג. */
  phoneDisplay: string;
  /** מספר וואטסאפ בפורמט בינלאומי ללא סימנים. ריק = הכפתור מפנה לסעיף יצירת הקשר. */
  whatsappInternational: string;
  email: string;
  /** עיר בלבד. כתובת מדויקת תתווסף כאשר בעלת העסק תאשר אותה. */
  city: string;
  /** שם הרחוב/הכתובת המלאה. ריק = לא מוצג. */
  streetAddress: string;
  /** קישור לחיפוש במפות. */
  mapsUrl: string;
}

export interface SiteSocial {
  instagramUrl: string;
  instagramHandle: string;
}

export interface SiteHero {
  image: string;
  imageAlt: string;
}

export interface SiteBooking {
  /** קישור לדף קביעת תורים במערכת Calmark. ריק = הכפתורים מפנים לסעיף יצירת הקשר. */
  calmarkUrl: string;
  /** טקסט הכפתור הראשי */
  primaryLabel: string;
}

export interface SiteService {
  id: ServiceIconId;
  title: string;
  description: string;
  /** תווית קצרה לכרטיסייה, למשל "הסרה ללא נזק" — אופציונלי */
  highlight?: string;
  /** תמונה זמנית לכרטיסייה */
  image: string;
}

export interface PriceItem {
  name: string;
  /** מחיר בשקלים. null = טרם הוזן (יוצג כמקום שמור). */
  priceIls: number | null;
  /** משך טיפול משוער בדקות — אופציונלי */
  durationMinutes?: number | null;
  note?: string;
}

export interface PriceCategory {
  id: string;
  title: string;
  items: PriceItem[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  /** יחס גובה/רוחב לתצוגה — ברירת מחדל 4/5 */
  ratio?: "portrait" | "square" | "landscape";
}

export interface Testimonial {
  name: string;
  text: string;
  /** שם הטיפול שבוצע — אופציונלי */
  service?: string;
}

export interface SiteAbout {
  ownerName: string;
  ownerRole: string;
  paragraphs: string[];
  portrait: string;
  portraitAlt: string;
  highlights: string[];
}

export interface SiteConfig {
  /** סימון עסק פיקטיבי לצורכי הדגמה. אם מוגדר — מוצגת פס הודעה בתחתית המסך. */
  demo?: { label: string };

  business: {
    name: string;
    nameHebrew: string;
    tagline: string;
    /** כותרת ראשית בעברית — מסר שיווקי, לא שם העסק (שם העסק מופיע בלוגו) */
    heroTitle: string;
    heroSubtitle: string;
    description: string;
    /** נתיב ללוגו תמונה (אופציונלי). ריק = לוגו טקסטואלי. */
  logo?: string;
  /** כתובת האתר המלאה, ללא / בסוף — משמש ל-SEO, sitemap ו-canonical */
    url: string;
    locale: "he_IL";
    language: "he";
    /** סימני הקשר: מיקום, קהל יעד ודומיין (לשימוש בלוגו ובמטא) */
    audience: string;
  };
  colors: SiteColors;
  contact: SiteContact;
  social: SiteSocial;
  booking: SiteBooking;
  hero: SiteHero;
  about: SiteAbout;
  services: SiteService[];
  pricing: {
    currency: "ILS";
    currencySymbol: string;
    /** הודעה שמוצגת מתחת למחירון */
    disclaimer: string;
    categories: PriceCategory[];
  };
  gallery: {
    title: string;
    subtitle: string;
    images: GalleryImage[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  whatsapp: {
    defaultMessage: string;
  };
  seo: {
    keywords: string[];
    ogImage: string;
  };
}
