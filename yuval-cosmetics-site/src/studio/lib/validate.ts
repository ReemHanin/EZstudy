import type { SiteConfig } from "@/types/site";

export type Severity = "error" | "warning";

export interface Issue {
  severity: Severity;
  message: string;
}

const HEX = /^#[0-9a-f]{6}$/i;

function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

/** יחס ניגודיות בין שני צבעים הקסדצימליים. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** בדיקות תקינות לכל אשף. שגיאה חוסמת תצוגה מוכנה לייצוא; אזהרה היא המלצה. */
export function validateSite(config: SiteConfig): Issue[] {
  const issues: Issue[] = [];
  const err = (message: string) => issues.push({ severity: "error", message });
  const warn = (message: string) => issues.push({ severity: "warning", message });

  if (!config.business.name.trim()) err("חסר שם מותג באנגלית.");
  if (!config.business.heroTitle.trim()) err("חסרה כותרת ראשית.");
  if (!config.business.nameHebrew.trim()) warn("מומלץ להזין שם בעברית.");
  if (!config.contact.city.trim()) warn("מומלץ להזין עיר.");
  if (!config.business.description.trim()) warn("מומלץ להזין תיאור קצר לעסק.");

  for (const [name, value] of Object.entries(config.colors)) {
    if (!HEX.test(value)) err(`צבע לא תקין: ${name} (נדרש פורמט #RRGGBB).`);
  }
  if (HEX.test(config.colors.foregroundMuted) && HEX.test(config.colors.background)) {
    const ratio = contrastRatio(config.colors.foregroundMuted, config.colors.background);
    if (ratio < 4.5) warn(`ניגודיות הטקסט המשני נמוכה (${ratio.toFixed(1)}:1). מומלץ לפחות 4.5:1.`);
  }

  if (config.services.length === 0) err("יש להזין לפחות שירות אחד.");
  config.services.forEach((service, index) => {
    if (!service.title.trim()) err(`שירות ${index + 1}: חסר שם.`);
  });

  const hasPhone = config.contact.phoneInternational.replace(/\D/g, "").length > 0;
  const hasWhatsapp = config.contact.whatsappInternational.replace(/\D/g, "").length > 0;
  if (!hasPhone && !hasWhatsapp && !config.contact.email.trim()) {
    warn("לא הוזן אמצעי יצירת קשר. האתר יציג את סעיף יצירת הקשר ללא טלפון.");
  }
  if (!config.booking.calmarkUrl.trim()) warn("לא הוזן קישור לקביעת תורים. כפתורי התור יוצגו כלא פעילים.");

  return issues;
}

export function hasBlockingErrors(issues: Issue[]): boolean {
  return issues.some((issue) => issue.severity === "error");
}
