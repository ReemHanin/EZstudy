/**
 * מצב הבנייה. `SITE_MODE=studio` מכליל את Website Studio (לשימוש פנימי בלבד).
 * ברירת המחדל `public` — אתרי לקוחות בלבד, ללא נתיבי ניהול.
 * הערך מוזרק בזמן בנייה מ-next.config.ts ולכן אינו נקרא בזמן ריצה.
 */
export const isStudioMode = process.env.SITE_MODE === "studio";
