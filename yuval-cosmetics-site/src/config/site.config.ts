import type { SiteConfig } from "@/types/site";

/**
 * ============================================================================
 *  קובץ ההגדרות המרכזי — Yuval Cosmetics
 * ============================================================================
 *  כל פרטי העסק, הצבעים, השירותים, המחירים, התמונות והקישורים נמצאים כאן.
 *  להתאמה לעסק חדש: עדכנו את הערכים בקובץ זה בלבד.
 *
 *  הערות חשובות:
 *  - שדות שמסומנים כ"ריקים" אינם מוצגים באתר (או מפנים לסעיף יצירת הקשר).
 *  - לא הוזנו מחירים, המלצות, כתובת מדויקת או מספר טלפון — יש למלא אותם
 *    מהנתונים האמיתיים של העסק לפני פרסום.
 *  - תמונות בתיקייה /public/images/placeholders הן זמניות ומסומנות כך במפורש.
 * ============================================================================
 */
const yuvalCosmeticsConfig: SiteConfig = {
  business: {
    name: "Yuval Cosmetics",
    nameHebrew: "יובל קוסמטיקס",
    tagline: "Yuval Cosmetics — יופי שמתחיל ברוגע",
    heroTitle: "יופי שמתחיל ברוגע",
    heroSubtitle:
      "טיפולי יופי וטיפוח בהקשבה אישית, בחומרים איכותיים ובאווירה שקטה ונעימה, כדי שתצאי עם הרגשה של עצמך, רק מוצלחת יותר.",
    description:
      "סטודיו לקוסמטיקה וטיפוח בחריש: לק ג'ל, מבנה אנטומי, בניית ציפורניים, טיפולי פנים ועיצוב גבות.",
    url: "https://www.example.com",
    locale: "he_IL",
    language: "he",
    audience: "נשים המעוניינות בטיפולי יופי וטיפוח",
  },

  colors: {
    background: "#FBF6F0",
    surface: "#FFFDF9",
    tint: "#F7E4E6",
    accent: "#D9A5AE",
    tintAlt: "#E3EEF5",
    highlight: "#C9A96E",
    highlightStrong: "#7D5F2E",
    foreground: "#3A2F33",
    foregroundMuted: "#5E5055",
  },

  contact: {
    phoneInternational: "",
    phoneDisplay: "",
    whatsappInternational: "",
    email: "",
    city: "חריש",
    streetAddress: "",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=%D7%97%D7%A8%D7%99%D7%A9+%D7%99%D7%A9%D7%A8%D7%90%D7%9C",
  },

  social: {
    instagramUrl: "https://www.instagram.com/",
    instagramHandle: "",
  },

  booking: {
    calmarkUrl: "",
    primaryLabel: "קביעת תור",
  },

  hero: {
    image: "/images/placeholders/hero.svg",
    imageAlt: "תמונה זמנית — אווירת הסטודיו",
  },

  about: {
    ownerName: "יובל",
    ownerRole: "בעלת הסטודיו · קוסמטיקאית",
    paragraphs: [
      "הסטודיו נולד מתוך אהבה לעבודה עם הידיים, לתחושה הקטנה של רוגע שמגיעה אחרי טיפול טוב, ומתוך רצון ליצור מקום שבו כל לקוחה מרגישה שמקשיבים לה.",
      "כל טיפול מתחיל בשיחה קצרה על הצרכים והעדפות, ממשיך בעבודה קפדנית ומדויקת, ומסתיים בתוצאה טבעית ואלגנטית שמתאימה לכל אחת.",
      "החשיבות שאני שמה על היגיינה, חומרים איכותיים ושקיפות מול הלקוחה היא מה שמלווה אותי בכל פגישה.",
    ],
    portrait: "/images/placeholders/about-portrait.svg",
    portraitAlt: "תמונה זמנית של בעלת הסטודיו — תהיה מוחלפת בתמונה אמיתית",
    highlights: ["קשב אישי לכל לקוחה", "חומרים איכותיים", "היגיינה ודיוק", "אווירה שקטה ונעימה"],
  },

  services: [
    {
      id: "nail-polish",
      title: "לק ג׳ל",
      description: "צבע ארוך טווח שמחזיק מבריק ונקי לאורך זמן, עם גימור חלק ואלגנטי.",
      highlight: "עמידות וברק",
      image: "/images/placeholders/service-gel-polish.svg",
    },
    {
      id: "anatomic",
      title: "מבנה אנטומי",
      description: "בניית ציפורן בהתאמה למבנה הטבעי שלכן, לתוצאה נעימה, טבעית ונוחה לאורך היום.",
      highlight: "טבעיות והתאמה",
      image: "/images/placeholders/service-anatomic.svg",
    },
    {
      id: "nail-extensions",
      title: "בניית ציפורניים",
      description: "הארכה ובניית ציפורניים בחומרים איכותיים, בצורה מעוצבת ומדויקת לפי הטעם שלכן.",
      highlight: "צורה ואורך לפי רצון",
      image: "/images/placeholders/service-nail-extensions.svg",
    },
    {
      id: "facial",
      title: "טיפולי פנים",
      description: "טיפול פנים מרגיע ומזין, שמתחיל באבחון קצר של צרכי העור ומותאם אליו.",
      highlight: "טיפוח והרגעה",
      image: "/images/placeholders/service-facial.svg",
    },
    {
      id: "brows",
      title: "עיצוב גבות",
      description: "עיצוב גבות מדויק שמדגיש את קו הפנים באופן טבעי, עדין ומאוזן.",
      highlight: "קו נקי ומאוזן",
      image: "/images/placeholders/service-brows.svg",
    },
  ],

  pricing: {
    currency: "ILS",
    currencySymbol: "₪",
    disclaimer:
      "המחירים להמחשה בלבד ועשויים להשתנות. יש לעדכן את המחירון לפני פרסום. לקביעת תור ולפרטים נוספים, מוזמנות ליצור קשר.",
    categories: [
      {
        id: "nails",
        title: "ציפורניים",
        items: [
          { name: "לק ג׳ל", priceIls: null, durationMinutes: null },
          { name: "מבנה אנטומי", priceIls: null, durationMinutes: null },
          { name: "בניית ציפורניים", priceIls: null, durationMinutes: null },
        ],
      },
      {
        id: "face-brows",
        title: "פנים וגבות",
        items: [
          { name: "טיפול פנים", priceIls: null, durationMinutes: null },
          { name: "עיצוב גבות", priceIls: null, durationMinutes: null },
        ],
      },
    ],
  },

  gallery: {
    title: "גלריית עבודות",
    subtitle: "לחצו על תמונה כדי להגדיל. התמונות כאן זמניות ויוחלפו בעבודות אמיתיות של הסטודיו.",
    images: [
      { src: "/images/placeholders/gallery-1.svg", alt: "תמונה זמנית — לק ג׳ל בגוון פסטל", caption: "לק ג׳ל", ratio: "portrait" },
      { src: "/images/placeholders/gallery-2.svg", alt: "תמונה זמנית — מבנה אנטומי", caption: "מבנה אנטומי", ratio: "square" },
      { src: "/images/placeholders/gallery-3.svg", alt: "תמונה זמנית — בניית ציפורניים", caption: "בניית ציפורניים", ratio: "portrait" },
      { src: "/images/placeholders/gallery-4.svg", alt: "תמונה זמנית — טיפול פנים", caption: "טיפול פנים", ratio: "landscape" },
      { src: "/images/placeholders/gallery-5.svg", alt: "תמונה זמנית — עיצוב גבות", caption: "עיצוב גבות", ratio: "square" },
      { src: "/images/placeholders/gallery-6.svg", alt: "תמונה זמנית — סטודיו", caption: "הסטודיו", ratio: "portrait" },
    ],
  },

  testimonials: {
    title: "מה אומרות הלקוחות",
    subtitle: "חוויות אמיתיות מלקוחות הסטודיו.",
    items: [],
  },

  whatsapp: {
    defaultMessage: "היי! אשמח לקבוע תור לטיפול.",
  },

  seo: {
    keywords: [
      "קוסמטיקה חריש",
      "לק ג׳ל חריש",
      "מבנה אנטומי",
      "בניית ציפורניים",
      "טיפולי פנים",
      "עיצוב גבות",
      "קוסמטיקאית בחריש",
    ],
    ogImage: "/images/placeholders/og-image.svg",
  },
};

/* ----------------------------------------------------------------------------
 *  בחירת אתר: ברירת המחדל היא Yuval Cosmetics.
 *  להרצת אתר הדגמה אחר יש להגדיר NEXT_PUBLIC_SITE_ID (ראו README).
 * ------------------------------------------------------------------------- */
import { noaBeautyConfig } from "./sites/noa-beauty.config";

export const sites = {
  "yuval-cosmetics": yuvalCosmeticsConfig,
  "noa-beauty": noaBeautyConfig,
} as const;

export type SiteId = keyof typeof sites;

const selectedSiteId = (process.env.NEXT_PUBLIC_SITE_ID ?? "yuval-cosmetics") as SiteId;

export const siteConfig: SiteConfig = sites[selectedSiteId] ?? yuvalCosmeticsConfig;
