import type { SiteConfig } from "@/types/site";

/**
 * אתר הדגמה — NOA BEAUTY.
 * עסק פיקטיבי לצורכי הדגמה בלבד. אין בו פרטי קשר, המלצות, מחירים או תמונות אמיתיות.
 * כל ההתאמה נעשית בקובץ זה בלבד, על אותה תשתית ואותם רכיבים.
 */
export const noaBeautyConfig: SiteConfig = {
  demo: {
    label: "עסק פיקטיבי — אתר זה הוא הדגמה בלבד ואינו מייצג עסק אמיתי",
  },

  business: {
    name: "NOA BEAUTY",
    nameHebrew: "נואה ביוטי · הדגמה",
    tagline: "NOA BEAUTY — קליניקה לפנים, גבות וריסים",
    heroTitle: "הזוהר הטבעי שלך מתחיל כאן",
    heroSubtitle:
      "טיפולי פנים, עיצוב גבות והרמה והארכת ריסים, בליווי אישי ובסביבה רגועה. כל טיפול מותאם לצרכים שלך.",
    description:
      "קליניקה פיקטיבית לצורכי הדגמה: טיפולי פנים, עיצוב גבות והרמה והארכת ריסים.",
    url: "https://www.example.com",
    locale: "he_IL",
    language: "he",
    audience: "נשים המעוניינות בטיפולי פנים, גבות וריסים",
  },

  colors: {
    background: "#FAF6EE",
    surface: "#FFFDF8",
    tint: "#E4EADD",
    accent: "#8A9A7B",
    tintAlt: "#EEF0E6",
    highlight: "#C9A96E",
    highlightStrong: "#6F5A2B",
    foreground: "#34403A",
    foregroundMuted: "#56624F",
  },

  contact: {
    phoneInternational: "",
    phoneDisplay: "",
    whatsappInternational: "",
    email: "",
    city: "תל אביב",
    streetAddress: "",
    mapsUrl: "",
  },

  social: {
    instagramUrl: "",
    instagramHandle: "",
  },

  booking: {
    calmarkUrl: "",
    primaryLabel: "קביעת תור",
  },

  hero: {
    image: "/images/placeholders/hero.svg",
    imageAlt: "תמונה זמנית — אווירת הקליניקה (הדגמה)",
  },

  about: {
    ownerName: "NOA BEAUTY",
    ownerRole: "קליניקה פיקטיבית · הדגמה",
    paragraphs: [
      "זהו עסק פיקטיבי שנבנה לצורכי הדגמה של תבנית האתר. הטקסטים כאן כלליים ואינם מייצגים עסק אמיתי.",
      "הקליניקה מתמקדת בטיפולי פנים, עיצוב גבות והרמה והארכת ריסים, בסביבה שקטה ואישית.",
    ],
    portrait: "/images/placeholders/about-portrait.svg",
    portraitAlt: "תמונה זמנית — ייצוג בעל העסק (הדגמה)",
    highlights: ["ליווי אישי", "חומרים עדינים", "סביבה שקטה", "התאמה לכל לקוחה"],
  },

  services: [
    {
      id: "facial",
      title: "טיפולי פנים",
      description: "טיפול פנים מותאם לצרכי העור, בשלבים עדינים ובחומרים מתאימים.",
      highlight: "טיפוח והרגעה",
      image: "/images/placeholders/service-facial.svg",
    },
    {
      id: "brows",
      title: "עיצוב גבות",
      description: "עיצוב גבות שמדגיש את קו הפנים באופן טבעי ומאוזן.",
      highlight: "קו נקי ומאוזן",
      image: "/images/placeholders/service-brows.svg",
    },
    {
      id: "lashes",
      title: "הרמה והארכת ריסים",
      description: "הרמת ריסים או הארכה בהתאמה לעין ולסגנון, לתוצאה טבעית ונעימה לאורך זמן.",
      highlight: "מבט מוארך וטבעי",
      image: "/images/placeholders/service-gel-polish.svg",
    },
  ],

  pricing: {
    currency: "ILS",
    currencySymbol: "₪",
    disclaimer: "מחירון לא פורסם בגרסת ההדגמה. המחירים ייקבעו לפי הטיפול הרצוי.",
    categories: [
      {
        id: "face-brows-lashes",
        title: "פנים, גבות וריסים",
        items: [
          { name: "טיפול פנים", priceIls: null, durationMinutes: null },
          { name: "עיצוב גבות", priceIls: null, durationMinutes: null },
          { name: "הרמת ריסים", priceIls: null, durationMinutes: null },
        ],
      },
    ],
  },

  gallery: {
    title: "גלריה (הדגמה)",
    subtitle: "תמונות זמניות בלבד, לצורכי הדגמה.",
    images: [
      { src: "/images/placeholders/gallery-4.svg", alt: "תמונה זמנית — טיפול פנים (הדגמה)", caption: "טיפול פנים", ratio: "landscape" },
      { src: "/images/placeholders/gallery-5.svg", alt: "תמונה זמנית — עיצוב גבות (הדגמה)", caption: "עיצוב גבות", ratio: "square" },
      { src: "/images/placeholders/gallery-6.svg", alt: "תמונה זמנית — הקליניקה (הדגמה)", caption: "הקליניקה", ratio: "portrait" },
    ],
  },

  testimonials: {
    title: "המלצות",
    subtitle: "",
    items: [],
  },

  whatsapp: {
    defaultMessage: "היי, אשמח לקבוע תור לטיפול.",
  },

  seo: {
    keywords: ["טיפולי פנים", "עיצוב גבות", "הרמת ריסים", "הארכת ריסים", "קליניקה לטיפולי יופי", "הדגמה"],
    ogImage: "/images/placeholders/og-image.svg",
  },
};
