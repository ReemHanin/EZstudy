import type { ServiceIconId, SiteColors, SiteConfig, SiteService, PriceCategory } from "@/types/site";

/** תבניות תחום פעילות: שירותים ברירת מחדל, מילות מפתח וטקסטים כלליים. */
export interface IndustryPreset {
  id: string;
  label: string;
  services: Array<Omit<SiteService, "image"> & { image?: string }>;
  pricing: PriceCategory[];
  keywords: string[];
}

const IMG: Record<ServiceIconId, string> = {
  "nail-polish": "/images/placeholders/service-gel-polish.svg",
  anatomic: "/images/placeholders/service-anatomic.svg",
  "nail-extensions": "/images/placeholders/service-nail-extensions.svg",
  facial: "/images/placeholders/service-facial.svg",
  brows: "/images/placeholders/service-brows.svg",
  lashes: "/images/placeholders/service-gel-polish.svg",
};

const svc = (id: ServiceIconId, title: string, description: string, highlight: string): SiteService => ({
  id,
  title,
  description,
  highlight,
  image: IMG[id],
});

export const INDUSTRIES: IndustryPreset[] = [
  {
    id: "general-beauty",
    label: "קוסמטיקה וטיפוח כללי",
    services: [
      svc("facial", "טיפולי פנים", "טיפול פנים מותאם לצרכי העור, בחומרים איכותיים ובאווירה רגועה.", "טיפוח והרגעה"),
      svc("brows", "עיצוב גבות", "עיצוב גבות מדויק שמדגיש את קו הפנים באופן טבעי.", "קו נקי ומאוזן"),
      svc("lashes", "הרמה והארכת ריסים", "הרמה או הארכה בהתאמה לעין ולסגנון.", "מבט מוארך וטבעי"),
    ],
    pricing: [],
    keywords: ["קוסמטיקה", "טיפולי יופי", "טיפוח"],
  },
  {
    id: "facial",
    label: "טיפולי פנים",
    services: [
      svc("facial", "טיפול פנים קלאסי", "טיפול ניקוי וטיפוח מותאם לסוג העור.", "ניקוי וטיפוח"),
      svc("facial", "טיפול הזנה ועור זוהר", "טיפול מזין שמחזיר לעור זוהר ורעננות.", "הזנה ורעננות"),
      svc("facial", "טיפול מרגיע לעור רגיש", "טיפול עדין במיוחד לעור רגיש ומגיב.", "עדינות מירבית"),
    ],
    pricing: [],
    keywords: ["טיפולי פנים", "טיפול פנים", "ניקוי פנים", "קוסמטיקה"],
  },
  {
    id: "nails",
    label: "ציפורניים ולק ג׳ל",
    services: [
      svc("nail-polish", "לק ג׳ל", "צבע ארוך טווח עם גימור מבריק ונקי.", "עמידות וברק"),
      svc("anatomic", "מבנה אנטומי", "בניית ציפורן בהתאמה למבנה הטבעי.", "טבעיות והתאמה"),
      svc("nail-extensions", "בניית ציפורניים", "הארכה ובנייה בצורה מעוצבת ומדויקת.", "צורה ואורך לפי רצון"),
    ],
    pricing: [],
    keywords: ["לק ג׳ל", "מבנה אנטומי", "בניית ציפורניים", "מניקור"],
  },
  {
    id: "brows-lashes",
    label: "גבות וריסים",
    services: [
      svc("brows", "עיצוב גבות", "עיצוב גבות מדויק וטבעי.", "קו נקי ומאוזן"),
      svc("lashes", "הרמת ריסים", "הרמה שמעניקה מבט מוארך ופתוח.", "מבט פתוח"),
      svc("lashes", "הארכת ריסים", "הארכה בהתאמה אישית לעין.", "נפח וטבעיות"),
    ],
    pricing: [],
    keywords: ["עיצוב גבות", "הרמת ריסים", "הארכת ריסים", "גבות וריסים"],
  },
];

export interface PalettePreset {
  id: string;
  label: string;
  colors: SiteColors;
}

/** פלטות מוכנות. כל הפלטות בנויות לקריאות גבוהה (טקסט משני ≥ 4.5:1 על הרקע). */
export const PALETTES: PalettePreset[] = [
  {
    id: "cream-gold",
    label: "שמנת וזהב",
    colors: {
      background: "#FBF6F0", surface: "#FFFDF9", tint: "#F7E4E6", tintAlt: "#E3EEF5", accent: "#D9A5AE",
      highlight: "#C9A96E", highlightStrong: "#7D5F2E", foreground: "#3A2F33", foregroundMuted: "#5E5055",
    },
  },
  {
    id: "sage",
    label: "ירוק מרווה",
    colors: {
      background: "#FAF6EE", surface: "#FFFDF8", tint: "#E4EADD", tintAlt: "#EEF0E6", accent: "#8A9A7B",
      highlight: "#C9A96E", highlightStrong: "#6F5A2B", foreground: "#34403A", foregroundMuted: "#56624F",
    },
  },
  {
    id: "rose",
    label: "ורוד פסטל",
    colors: {
      background: "#FCF7F6", surface: "#FFFFFF", tint: "#F6E1E3", tintAlt: "#F2EAE6", accent: "#C98D98",
      highlight: "#C9A96E", highlightStrong: "#7A5B3A", foreground: "#3D2F31", foregroundMuted: "#64555A",
    },
  },
  {
    id: "lavender",
    label: "לבנדר רך",
    colors: {
      background: "#F9F7FB", surface: "#FFFFFF", tint: "#E8E1F0", tintAlt: "#EFEFF7", accent: "#9D8AB8",
      highlight: "#C9A96E", highlightStrong: "#6E5A3A", foreground: "#33293D", foregroundMuted: "#5B4F66",
    },
  },
  {
    id: "mist-blue",
    label: "כחול ערפילי",
    colors: {
      background: "#F7FAFB", surface: "#FFFFFF", tint: "#E1ECF1", tintAlt: "#EEF4F6", accent: "#7F9FAE",
      highlight: "#C9A96E", highlightStrong: "#5F6E3C", foreground: "#26363D", foregroundMuted: "#4F6168",
    },
  },
];

export interface NewSiteInput {
  name: string;
  nameHebrew: string;
  city: string;
  industryId: string;
  paletteId: string;
  demo: boolean;
}

/** בונה קובץ הגדרות מלא ואחיד מתוך הקלט של האשף. */
export function createSiteConfig(input: NewSiteInput): SiteConfig {
  const industry = INDUSTRIES.find((item) => item.id === input.industryId) ?? INDUSTRIES[0];
  const palette = PALETTES.find((item) => item.id === input.paletteId) ?? PALETTES[0];
  const city = input.city.trim();

  return {
    ...(input.demo
      ? { demo: { label: "עסק פיקטיבי — אתר זה הוא הדגמה בלבד ואינו מייצג עסק אמיתי" } }
      : {}),
    business: {
      name: input.name.trim(),
      nameHebrew: input.nameHebrew.trim(),
      tagline: `${input.name.trim()} — ${industry.label}`,
      heroTitle: "יופי שמתחיל ברוגע",
      heroSubtitle: "טיפולים מותאמים אישית, בחומרים איכותיים ובאווירה שקטה ונעימה.",
      description: `${industry.label}${city ? ` ב${city}` : ""}.`,
      url: "",
      locale: "he_IL",
      language: "he",
      audience: "נשים המעוניינות בטיפולי יופי וטיפוח",
    },
    colors: { ...palette.colors },
    contact: {
      phoneInternational: "",
      phoneDisplay: "",
      whatsappInternational: "",
      email: "",
      city,
      streetAddress: "",
      mapsUrl: "",
    },
    social: { instagramUrl: "", instagramHandle: "" },
    booking: { calmarkUrl: "", primaryLabel: "קביעת תור" },
    hero: {
      image: "/images/placeholders/hero.svg",
      imageAlt: "תמונה זמנית — אווירת העסק",
    },
    about: {
      ownerName: input.nameHebrew.trim() || input.name.trim(),
      ownerRole: industry.label,
      paragraphs: ["ספרו כאן בכמה משפטים על העסק, על הגישה ועל מה שמייחד אתכם."],
      portrait: "/images/placeholders/about-portrait.svg",
      portraitAlt: "תמונה זמנית — בעלת העסק",
      highlights: ["ליווי אישי", "חומרים איכותיים", "היגיינה ודיוק", "אווירה נעימה"],
    },
    services: industry.services.map((service) => ({ ...service, image: service.image ?? IMG[service.id] })),
    pricing: {
      currency: "ILS",
      currencySymbol: "₪",
      disclaimer: "המחירים להמחשה בלבד ועשויים להשתנות. לקביעת תור ולפרטים נוספים, מוזמנות ליצור קשר.",
      categories: industry.pricing,
    },
    gallery: {
      title: "גלריית עבודות",
      subtitle: "תמונות זמניות. יוחלפו בעבודות אמיתיות של העסק.",
      images: [
        { src: "/images/placeholders/gallery-1.svg", alt: "תמונה זמנית — עבודה", caption: "עבודה", ratio: "portrait" },
        { src: "/images/placeholders/gallery-2.svg", alt: "תמונה זמנית — עבודה", caption: "עבודה", ratio: "square" },
        { src: "/images/placeholders/gallery-3.svg", alt: "תמונה זמנית — עבודה", caption: "עבודה", ratio: "portrait" },
      ],
    },
    testimonials: { title: "המלצות", subtitle: "חוויות אמיתיות מלקוחות העסק.", items: [] },
    whatsapp: { defaultMessage: `היי, אשמח לקבוע תור ל${input.name.trim()}.` },
    seo: { keywords: industry.keywords, ogImage: "/images/placeholders/og-image.svg" },
  };
}

export function paletteById(id: string): PalettePreset {
  return PALETTES.find((item) => item.id === id) ?? PALETTES[0];
}
