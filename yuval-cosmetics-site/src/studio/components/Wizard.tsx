"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ServiceIconId, SiteConfig, SiteService, PriceCategory, Testimonial } from "@/types/site";
import { INDUSTRIES, PALETTES } from "../lib/presets";
import { getSite, isBuiltinId, saveDraft, duplicateSite } from "../lib/storage";
import { hasBlockingErrors, validateSite, type Issue } from "../lib/validate";
import { useMounted } from "../lib/hooks";
import { exportSite } from "../lib/exporter";
import { toSlug, type StudioSite } from "../lib/model";
import { AssetPicker } from "./AssetPicker";
import { PreviewPanel } from "./PreviewPanel";
import { Button, Card, Field, Notice, PageTitle, TextArea, TextInput, Toggle } from "./ui";

const STEPS = [
  "פרטי העסק",
  "תחום פעילות",
  "פלטת צבעים",
  "לוגו ותמונות",
  "שירותים ומחירים",
  "קשר וקישורים",
  "טקסטים והמלצות",
  "תצוגה מקדימה",
] as const;

const ICONS: Array<{ id: ServiceIconId; label: string }> = [
  { id: "facial", label: "פנים" },
  { id: "brows", label: "גבות" },
  { id: "lashes", label: "ריסים" },
  { id: "nail-polish", label: "לק ג׳ל" },
  { id: "anatomic", label: "מבנה אנטומי" },
  { id: "nail-extensions", label: "בניית ציפורניים" },
];

const COLOR_LABELS: Array<[keyof SiteConfig["colors"], string]> = [
  ["background", "רקע ראשי"],
  ["surface", "משטח בהיר"],
  ["tint", "גוון רך ראשון"],
  ["tintAlt", "גוון רך שני"],
  ["accent", "הדגשה"],
  ["highlight", "זהב עדין"],
  ["highlightStrong", "זהב כהה לטקסט"],
  ["foreground", "טקסט ראשי"],
  ["foregroundMuted", "טקסט משני"],
];

type Patch = (fn: (config: SiteConfig) => SiteConfig) => void;

interface StepProps {
  config: SiteConfig;
  patch: Patch;
}

function lines(value: string[]): string {
  return value.join("\n");
}
function fromLines(value: string): string[] {
  return value.split("\n").map((line) => line.trim()).filter(Boolean);
}

/* ---------- שלב 1: פרטי העסק ---------- */
function BusinessStep({ config, patch, slug, onSlug }: StepProps & { slug: string; onSlug: (value: string) => void }) {
  const b = config.business;
  const set = (key: keyof SiteConfig["business"], value: string) => patch((c) => ({ ...c, business: { ...c.business, [key]: value } }));
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label="שם המותג (באנגלית)" htmlFor="name" hint="מופיע בלוגו ובכותרות.">
        <TextInput
          id="name"
          value={b.name}
          onChange={(e) => {
            set("name", e.target.value);
            // מזהה אוטומטי נעדכן רק כשהוא עדיין לא נערך ידנית
            if (slug.startsWith("site-") || slug === toSlug(b.name)) onSlug(toSlug(e.target.value));
          }}
          placeholder="Noa Beauty"
        />
      </Field>
      <Field label="שם בעברית" htmlFor="nameHe" hint="מופיע מתחת ללוגו.">
        <TextInput id="nameHe" value={b.nameHebrew} onChange={(e) => set("nameHebrew", e.target.value)} placeholder="נועה ביוטי" />
      </Field>
      <Field label="מזהה לקבצים (slug)" htmlFor="slug" hint="אותיות לועזיות ומקפים. משמש לשמות קבצי הייצוא.">
        <TextInput id="slug" value={slug} onChange={(e) => onSlug(toSlug(e.target.value))} />
      </Field>
      <Field label="עיר" htmlFor="city">
        <TextInput id="city" value={config.contact.city} onChange={(e) => patch((c) => ({ ...c, contact: { ...c.contact, city: e.target.value } }))} placeholder="תל אביב" />
      </Field>
      <Field label="כותרת ראשית" htmlFor="heroTitle" hint="המסר השיווקי הבולט בעמוד הפתיחה.">
        <TextInput id="heroTitle" value={b.heroTitle} onChange={(e) => set("heroTitle", e.target.value)} />
      </Field>
      <Field label="שורת מותג" htmlFor="tagline">
        <TextInput id="tagline" value={b.tagline} onChange={(e) => set("tagline", e.target.value)} />
      </Field>
      <div className="sm:col-span-2">
        <Field label="תיאור קצר" htmlFor="description">
          <TextArea id="description" value={b.description} onChange={(e) => set("description", e.target.value)} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Toggle
          checked={Boolean(config.demo)}
          onChange={(checked) =>
            patch((c) => {
              const rest = { ...c };
              delete rest.demo;
              return checked ? { ...rest, demo: { label: "עסק פיקטיבי — אתר זה הוא הדגמה בלבד ואינו מייצג עסק אמיתי" } } : rest;
            })
          }
          label="סמן כאתר הדגמה (עסק פיקטיבי)"
        />
      </div>
    </div>
  );
}

/* ---------- שלב 2: תחום פעילות ---------- */
function IndustryStep({ config, patch }: StepProps) {
  const [selected, setSelected] = useState("general-beauty");
  function applyIndustry() {
    const industry = INDUSTRIES.find((item) => item.id === selected);
    if (!industry) return;
    patch((c) => ({
      ...c,
      services: industry.services.map((service) => ({ ...service, image: service.image ?? c.services[0]?.image ?? "" })) as SiteService[],
      seo: { ...c.seo, keywords: industry.keywords },
    }));
  }
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {INDUSTRIES.map((industry) => (
          <button
            key={industry.id}
            type="button"
            onClick={() => setSelected(industry.id)}
            aria-pressed={selected === industry.id}
            className={`rounded-2xl border p-5 text-start transition ${
              selected === industry.id ? "border-foreground bg-background" : "border-highlight/30 bg-surface hover:border-highlight"
            }`}
          >
            <span className="block text-base font-medium text-foreground">{industry.label}</span>
            <span className="mt-1 block text-xs text-foreground-muted">{industry.services.map((s) => s.title).join(" · ")}</span>
          </button>
        ))}
      </div>
      <Notice tone="warning">
        החלת התחום תחליף את רשימת השירותים הנוכחית בשירותי התבנית של התחום. ניתן לערוך אותם בשלב הבא.
        <div className="mt-3">
          <Button onClick={() => (window.confirm("להחליף את השירותים הקיימים בשירותי התחום?") ? applyIndustry() : undefined)}>
            החלת שירותי התחום
          </Button>
        </div>
      </Notice>
      <p className="text-xs text-foreground-muted">התחום הנוכחי: {config.services.length} שירותים מוגדרים.</p>
    </div>
  );
}

/* ---------- שלב 3: פלטת צבעים ---------- */
function PaletteStep({ config, patch }: StepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PALETTES.map((palette) => (
          <button
            key={palette.id}
            type="button"
            onClick={() => patch((c) => ({ ...c, colors: { ...palette.colors } }))}
            className="flex flex-col gap-3 rounded-2xl border border-highlight/30 bg-surface p-4 text-start hover:border-highlight"
          >
            <span className="text-sm font-medium text-foreground">{palette.label}</span>
            <span className="flex h-8 overflow-hidden rounded-full border border-highlight/30">
              {[palette.colors.background, palette.colors.tint, palette.colors.tintAlt, palette.colors.accent, palette.colors.highlight, palette.colors.foreground].map((color) => (
                <span key={color} style={{ background: color }} className="flex-1" />
              ))}
            </span>
          </button>
        ))}
      </div>
      <Card>
        <div className="mb-4 flex flex-col gap-1">
          <h3 className="text-lg text-foreground">התאמה אישית</h3>
          <p className="text-xs text-foreground-muted">ניתן לבחור פלטה מוכנה למעלה, ולשנות כל צבע בנפרד.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {COLOR_LABELS.map(([key, label]) => (
            <Field key={key} label={label} htmlFor={`color-${key}`}>
              <div className="flex items-center gap-3">
                <input
                  id={`color-${key}`}
                  type="color"
                  value={config.colors[key]}
                  onChange={(e) => patch((c) => ({ ...c, colors: { ...c.colors, [key]: e.target.value } }))}
                  className="h-10 w-14 cursor-pointer rounded-lg border border-highlight/40 bg-background p-1"
                />
                <TextInput
                  value={config.colors[key]}
                  onChange={(e) => patch((c) => ({ ...c, colors: { ...c.colors, [key]: e.target.value } }))}
                  dir="ltr"
                  className="font-mono"
                />
              </div>
            </Field>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------- שלב 4: לוגו ותמונות ---------- */
function ImagesStep({ config, patch }: StepProps) {
  const fallbacks = ["gallery-1", "gallery-2", "gallery-3", "gallery-4", "gallery-5", "gallery-6"];
  return (
    <div className="flex flex-col gap-5">
      <AssetPicker label="לוגו (אופציונלי)" value={config.business.logo ?? ""} onChange={(value) => patch((c) => ({ ...c, business: { ...c.business, logo: value || undefined } }))} />
      <div className="grid gap-4 sm:grid-cols-2">
        <AssetPicker label="תמונת פתיחה" value={config.hero.image} onChange={(value) => patch((c) => ({ ...c, hero: { ...c.hero, image: value || "/images/placeholders/hero.svg" } }))} allowRemove={false} />
        <AssetPicker label="תמונת בעלת העסק / אודות" value={config.about.portrait} onChange={(value) => patch((c) => ({ ...c, about: { ...c.about, portrait: value || "/images/placeholders/about-portrait.svg" } }))} allowRemove={false} />
      </div>
      <Card>
        <h3 className="mb-4 text-lg text-foreground">גלריית עבודות</h3>
        <div className="flex flex-col gap-4">
          {config.gallery.images.map((image, index) => (
            <div key={index} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <AssetPicker
                label={`תמונה ${index + 1}`}
                value={image.src}
                onChange={(value) =>
                  patch((c) => ({
                    ...c,
                    gallery: { ...c.gallery, images: c.gallery.images.map((item, i) => (i === index ? { ...item, src: value || `/images/placeholders/${fallbacks[index % 6]}.svg` } : item)) },
                  }))
                }
                allowRemove={false}
              />
              <Field label="כיתוב" htmlFor={`cap-${index}`}>
                <TextInput
                  id={`cap-${index}`}
                  value={image.caption ?? ""}
                  onChange={(e) =>
                    patch((c) => ({ ...c, gallery: { ...c.gallery, images: c.gallery.images.map((item, i) => (i === index ? { ...item, caption: e.target.value, alt: e.target.value || item.alt } : item)) } }))
                  }
                />
              </Field>
              <div className="flex items-end">
                <Button
                  variant="danger"
                  onClick={() => patch((c) => ({ ...c, gallery: { ...c.gallery, images: c.gallery.images.filter((_, i) => i !== index) } }))}
                >
                  הסרה
                </Button>
              </div>
            </div>
          ))}
          <div>
            <Button
              disabled={config.gallery.images.length >= 12}
              onClick={() =>
                patch((c) => ({
                  ...c,
                  gallery: {
                    ...c.gallery,
                    images: [...c.gallery.images, { src: `/images/placeholders/${fallbacks[c.gallery.images.length % 6]}.svg`, alt: "תמונה זמנית — עבודה", caption: "", ratio: "portrait" }],
                  },
                }))
              }
            >
              הוספת תמונה לגלריה
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* ---------- שלב 5: שירותים ומחירים ---------- */
function ServicesStep({ config, patch }: StepProps) {
  const setService = (index: number, next: Partial<SiteService>) =>
    patch((c) => ({ ...c, services: c.services.map((s, i) => (i === index ? { ...s, ...next } : s)) }));
  const setCategories = (categories: PriceCategory[]) => patch((c) => ({ ...c, pricing: { ...c.pricing, categories } }));

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <h3 className="mb-4 text-lg text-foreground">שירותים</h3>
        <div className="flex flex-col gap-5">
          {config.services.map((service, index) => (
            <div key={index} className="grid gap-4 rounded-xl border border-highlight/25 bg-background p-4 sm:grid-cols-2">
              <Field label="שם השירות" htmlFor={`svc-${index}`}>
                <TextInput id={`svc-${index}`} value={service.title} onChange={(e) => setService(index, { title: e.target.value })} />
              </Field>
              <Field label="סוג אייקון" htmlFor={`icon-${index}`}>
                <select
                  id={`icon-${index}`}
                  value={service.id}
                  onChange={(e) => setService(index, { id: e.target.value as ServiceIconId })}
                  className="w-full rounded-xl border border-highlight/40 bg-surface px-3.5 py-2.5 text-sm text-foreground"
                >
                  {ICONS.map((icon) => (
                    <option key={icon.id} value={icon.id}>
                      {icon.label}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="תיאור" htmlFor={`desc-${index}`}>
                  <TextArea id={`desc-${index}`} value={service.description} onChange={(e) => setService(index, { description: e.target.value })} />
                </Field>
              </div>
              <Field label="תווית קצרה" htmlFor={`hl-${index}`}>
                <TextInput id={`hl-${index}`} value={service.highlight ?? ""} onChange={(e) => setService(index, { highlight: e.target.value })} />
              </Field>
              <AssetPicker label="תמונה לשירות" value={service.image} onChange={(value) => setService(index, { image: value })} />
              <div className="sm:col-span-2">
                <Button variant="danger" onClick={() => patch((c) => ({ ...c, services: c.services.filter((_, i) => i !== index) }))}>
                  הסרת שירות
                </Button>
              </div>
            </div>
          ))}
          <div>
            <Button
              onClick={() =>
                patch((c) => ({
                  ...c,
                  services: [...c.services, { id: "facial", title: "שירות חדש", description: "", highlight: "", image: "/images/placeholders/service-facial.svg" }],
                }))
              }
            >
              הוספת שירות
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="mb-2 text-lg text-foreground">מחירון</h3>
        <p className="mb-4 text-xs text-foreground-muted">מחיר ריק = המחירון יוסתר עד שיוזן לפחות מחיר אחד.</p>
        <div className="flex flex-col gap-5">
          {config.pricing.categories.map((category, ci) => (
            <div key={ci} className="flex flex-col gap-3 rounded-xl border border-highlight/25 bg-background p-4">
              <div className="flex flex-wrap items-end gap-3">
                <div className="grow">
                  <Field label="שם קטגוריה" htmlFor={`cat-${ci}`}>
                    <TextInput
                      id={`cat-${ci}`}
                      value={category.title}
                      onChange={(e) => setCategories(config.pricing.categories.map((cat, i) => (i === ci ? { ...cat, title: e.target.value } : cat)))}
                    />
                  </Field>
                </div>
                <Button variant="danger" onClick={() => setCategories(config.pricing.categories.filter((_, i) => i !== ci))}>
                  הסרת קטגוריה
                </Button>
              </div>
              {category.items.map((item, ii) => (
                <div key={ii} className="grid gap-3 sm:grid-cols-[1fr_140px_auto]">
                  <TextInput
                    aria-label="שם הטיפול"
                    placeholder="שם הטיפול"
                    value={item.name}
                    onChange={(e) =>
                      setCategories(config.pricing.categories.map((cat, i) => (i === ci ? { ...cat, items: cat.items.map((it, j) => (j === ii ? { ...it, name: e.target.value } : it)) } : cat)))
                    }
                  />
                  <TextInput
                    aria-label="מחיר בשקלים"
                    placeholder="מחיר ₪"
                    inputMode="numeric"
                    value={item.priceIls ?? ""}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/\D/g, "");
                      setCategories(config.pricing.categories.map((cat, i) => (i === ci ? { ...cat, items: cat.items.map((it, j) => (j === ii ? { ...it, priceIls: raw === "" ? null : Number(raw) } : it)) } : cat)));
                    }}
                  />
                  <Button
                    variant="ghost"
                    onClick={() => setCategories(config.pricing.categories.map((cat, i) => (i === ci ? { ...cat, items: cat.items.filter((_, j) => j !== ii) } : cat)))}
                  >
                    הסרה
                  </Button>
                </div>
              ))}
              <div>
                <Button
                  onClick={() =>
                    setCategories(config.pricing.categories.map((cat, i) => (i === ci ? { ...cat, items: [...cat.items, { name: "", priceIls: null }] } : cat)))
                  }
                >
                  הוספת טיפול
                </Button>
              </div>
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => setCategories([...config.pricing.categories, { id: `cat-${Date.now()}`, title: "קטגוריה חדשה", items: [] }])}>הוספת קטגוריה</Button>
          </div>
          <Field label="הערה מתחת למחירון" htmlFor="disclaimer">
            <TextArea id="disclaimer" value={config.pricing.disclaimer} onChange={(e) => patch((c) => ({ ...c, pricing: { ...c.pricing, disclaimer: e.target.value } }))} />
          </Field>
        </div>
      </Card>
    </div>
  );
}

/* ---------- שלב 6: קשר וקישורים ---------- */
function ContactStep({ config, patch }: StepProps) {
  const setContact = (key: keyof SiteConfig["contact"], value: string) => patch((c) => ({ ...c, contact: { ...c.contact, [key]: value } }));
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field label="טלפון (בינלאומי, ללא סימנים)" htmlFor="phone" hint="לדוגמה: 972501234567">
        <TextInput id="phone" dir="ltr" value={config.contact.phoneInternational} onChange={(e) => setContact("phoneInternational", e.target.value.replace(/\D/g, ""))} />
      </Field>
      <Field label="טלפון לתצוגה" htmlFor="phoneDisplay" hint="לדוגמה: 050-123-4567">
        <TextInput id="phoneDisplay" dir="ltr" value={config.contact.phoneDisplay} onChange={(e) => setContact("phoneDisplay", e.target.value)} />
      </Field>
      <Field label="וואטסאפ (בינלאומי)" htmlFor="wa" hint="ריק = כפתור הוואטסאפ לא יוצג.">
        <TextInput id="wa" dir="ltr" value={config.contact.whatsappInternational} onChange={(e) => setContact("whatsappInternational", e.target.value.replace(/\D/g, ""))} />
      </Field>
      <Field label="הודעה מוכנה לוואטסאפ" htmlFor="waMsg">
        <TextInput id="waMsg" value={config.whatsapp.defaultMessage} onChange={(e) => patch((c) => ({ ...c, whatsapp: { defaultMessage: e.target.value } }))} />
      </Field>
      <Field label="אימייל" htmlFor="email">
        <TextInput id="email" dir="ltr" type="email" value={config.contact.email} onChange={(e) => setContact("email", e.target.value)} />
      </Field>
      <Field label="כתובת מדויקת (אופציונלי)" htmlFor="street">
        <TextInput id="street" value={config.contact.streetAddress} onChange={(e) => setContact("streetAddress", e.target.value)} />
      </Field>
      <Field label="קישור למפות" htmlFor="maps" hint="ריק = לא יוצג קישור.">
        <TextInput id="maps" dir="ltr" value={config.contact.mapsUrl} onChange={(e) => setContact("mapsUrl", e.target.value)} />
      </Field>
      <Field label="קישור לאינסטגרם" htmlFor="ig" hint="ריק = לא יוצג קישור.">
        <TextInput id="ig" dir="ltr" value={config.social.instagramUrl} onChange={(e) => patch((c) => ({ ...c, social: { ...c.social, instagramUrl: e.target.value } }))} />
      </Field>
      <Field label="שם משתמש באינסטגרם" htmlFor="igh" hint="לדוגמה: noa.beauty (בלי @)">
        <TextInput id="igh" dir="ltr" value={config.social.instagramHandle} onChange={(e) => patch((c) => ({ ...c, social: { ...c.social, instagramHandle: e.target.value.replace(/^@/, "") } }))} />
      </Field>
      <div className="sm:col-span-2">
        <Field label="קישור Calmark לקביעת תורים" htmlFor="calmark" hint="ריק = כפתורי התור יוצגו כלא פעילים.">
          <TextInput id="calmark" dir="ltr" value={config.booking.calmarkUrl} onChange={(e) => patch((c) => ({ ...c, booking: { ...c.booking, calmarkUrl: e.target.value.trim() } }))} />
        </Field>
      </div>
    </div>
  );
}

/* ---------- שלב 7: טקסטים והמלצות ---------- */
function TextsStep({ config, patch }: StepProps) {
  const setTestimonials = (items: Testimonial[]) => patch((c) => ({ ...c, testimonials: { ...c.testimonials, items } }));
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="אודות — פסקאות (שורה לכל פסקה)" htmlFor="about" hint="הסיפור של העסק, בכמה משפטים.">
            <TextArea id="about" rows={5} value={lines(config.about.paragraphs)} onChange={(e) => patch((c) => ({ ...c, about: { ...c.about, paragraphs: fromLines(e.target.value) } }))} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="נקודות ערך (שורה לכל נקודה)" htmlFor="highlights">
            <TextArea id="highlights" rows={3} value={lines(config.about.highlights)} onChange={(e) => patch((c) => ({ ...c, about: { ...c.about, highlights: fromLines(e.target.value) } }))} />
          </Field>
        </div>
        <Field label="כותרת הגלריה" htmlFor="galT">
          <TextInput id="galT" value={config.gallery.title} onChange={(e) => patch((c) => ({ ...c, gallery: { ...c.gallery, title: e.target.value } }))} />
        </Field>
        <Field label="תת-כותרת הגלריה" htmlFor="galS">
          <TextInput id="galS" value={config.gallery.subtitle} onChange={(e) => patch((c) => ({ ...c, gallery: { ...c.gallery, subtitle: e.target.value } }))} />
        </Field>
      </div>

      <Card>
        <div className="mb-4 flex flex-col gap-1">
          <h3 className="text-lg text-foreground">המלצות לקוחות</h3>
          <p className="text-xs leading-relaxed text-foreground-muted">
            יש להזין רק המלצות אמיתיות שאושרו על ידי הלקוחות. ללא המלצות הסעיף לא יוצג באתר.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          {config.testimonials.items.map((item, index) => (
            <div key={index} className="grid gap-3 rounded-xl border border-highlight/25 bg-background p-4 sm:grid-cols-2">
              <Field label="שם הלקוחה" htmlFor={`tn-${index}`}>
                <TextInput id={`tn-${index}`} value={item.name} onChange={(e) => setTestimonials(config.testimonials.items.map((t, i) => (i === index ? { ...t, name: e.target.value } : t)))} />
              </Field>
              <Field label="טיפול (אופציונלי)" htmlFor={`ts-${index}`}>
                <TextInput id={`ts-${index}`} value={item.service ?? ""} onChange={(e) => setTestimonials(config.testimonials.items.map((t, i) => (i === index ? { ...t, service: e.target.value } : t)))} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="טקסט ההמלצה" htmlFor={`tt-${index}`}>
                  <TextArea id={`tt-${index}`} value={item.text} onChange={(e) => setTestimonials(config.testimonials.items.map((t, i) => (i === index ? { ...t, text: e.target.value } : t)))} />
                </Field>
              </div>
              <div>
                <Button variant="danger" onClick={() => setTestimonials(config.testimonials.items.filter((_, i) => i !== index))}>
                  הסרת המלצה
                </Button>
              </div>
            </div>
          ))}
          <div>
            <Button onClick={() => setTestimonials([...config.testimonials.items, { name: "", text: "" }])}>הוספת המלצה</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* ---------- שלב 8: תצוגה מקדימה ---------- */
function PreviewStep({ site, issues }: { site: StudioSite; issues: Issue[] }) {
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const blocking = hasBlockingErrors(issues);

  async function runExport() {
    setExporting(true);
    setMessage(null);
    try {
      const count = await exportSite(site);
      setMessage(`הקבצים הורדו: קובץ הגדרות (TS ו-JSON) ו-${count} תמונות.`);
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "הייצוא נכשל");
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {issues.length > 0 ? (
        <div className="flex flex-col gap-2">
          {issues.map((issue, index) => (
            <Notice key={index} tone={issue.severity === "error" ? "error" : "warning"}>
              {issue.severity === "error" ? "חובה לתקן: " : "המלצה: "}
              {issue.message}
            </Notice>
          ))}
        </div>
      ) : (
        <Notice tone="success">כל הבדיקות עברו. ניתן לייצא את האתר.</Notice>
      )}

      <PreviewPanel src={`/studio/render?id=${encodeURIComponent(site.id)}`} version={site.updatedAt} />

      <Card>
        <h3 className="mb-2 text-lg text-foreground">ייצוא</h3>
        <p className="mb-4 text-sm leading-relaxed text-foreground-muted">
          הייצוא מוריד קובץ הגדרות (TypeScript ו-JSON) וקבצי התמונות בנפרד. יש להעתיק את התמונות לתיקייה{" "}
          <span dir="ltr" className="font-mono text-xs">public/images/{site.slug}/</span>.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" onClick={runExport} disabled={blocking || exporting}>
            {exporting ? "מייצא…" : "ייצוא הגדרות ותמונות"}
          </Button>
          <Link href={`/studio/preview?id=${encodeURIComponent(site.id)}`} className="inline-flex min-h-10 items-center rounded-full border border-highlight/50 bg-surface px-5 text-sm text-foreground hover:border-highlight">
            תצוגה מלאה במסך נפרד
          </Link>
        </div>
        {blocking && <p className="mt-3 text-xs text-red-700">לא ניתן לייצא לפני תיקון השגיאות.</p>}
        {message && <p className="mt-3 text-sm text-foreground">{message}</p>}
      </Card>
    </div>
  );
}

/* ---------- מסך האשף ---------- */
export function Wizard({ siteId, initialStep = 0 }: { siteId: string; initialStep?: number }) {
  const router = useRouter();
  const mounted = useMounted();
  const [, setRevision] = useState(0);
  const [step, setStep] = useState(initialStep);
  const [copying, setCopying] = useState(false);
  const site = mounted ? getSite(siteId) : null;
  const loaded = mounted;

  const refreshView = () => setRevision((r) => r + 1);

  const patch: Patch = (fn) => {
    const current = getSite(siteId);
    if (!current || isBuiltinId(current.id)) return;
    saveDraft({ ...current, config: fn(current.config) });
    refreshView();
  };

  const setSlug = (slug: string) => {
    const current = getSite(siteId);
    if (!current || isBuiltinId(current.id)) return;
    saveDraft({ ...current, slug });
    refreshView();
  };

  const readOnly = site ? isBuiltinId(site.id) : false;

  if (!loaded) return <p className="text-sm text-foreground-muted">טוען…</p>;
  if (!site) {
    return (
      <Notice tone="error">
        האתר לא נמצא בדפדפן זה. <Link href="/studio" className="underline">חזרה לרשימת האתרים</Link>
      </Notice>
    );
  }

  const issues = validateSite(site.config);
  const errorsCount = issues.filter((i) => i.severity === "error").length;

  async function copyForEdit() {
    if (!site) return;
    setCopying(true);
    const copy = await duplicateSite(site.id, "copy");
    router.replace(`/studio/edit?id=${encodeURIComponent(copy.id)}`);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title={site.config.business.name || "אתר חדש"}
        description={readOnly ? "אתר מובנה לקריאה בלבד. כדי לערוך, צרו עותק." : `מזהה: ${site.slug} · עודכן ${new Date(site.updatedAt).toLocaleString("he-IL")}`}
        actions={
          <Link href="/studio" className="inline-flex min-h-10 items-center rounded-full border border-highlight/50 bg-surface px-5 text-sm text-foreground hover:border-highlight">
            חזרה לרשימה
          </Link>
        }
      />

      {readOnly && (
        <Notice tone="warning">
          <div className="flex flex-wrap items-center gap-3">
            <span>אתר מובנה — אינו נערך ישירות כדי לא לדרוס אותו.</span>
            <Button variant="primary" onClick={copyForEdit} disabled={copying}>
              {copying ? "יוצר עותק…" : "יצירת עותק לעריכה"}
            </Button>
          </div>
        </Notice>
      )}

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav aria-label="שלבי האשף" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {STEPS.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(index)}
              aria-current={step === index ? "step" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-start text-sm transition ${
                step === index ? "border-foreground bg-surface text-foreground" : "border-transparent text-foreground-muted hover:bg-surface"
              }`}
            >
              <span className={`flex size-6 items-center justify-center rounded-full text-xs ${step === index ? "bg-foreground text-surface" : "bg-tint text-foreground"}`}>
                {index + 1}
              </span>
              <span className="whitespace-nowrap">{label}</span>
              {index === 7 && errorsCount > 0 && <span className="ms-auto text-xs text-red-700">{errorsCount} שגיאות</span>}
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-5">
          <Card>
            <h2 className="mb-5 text-xl text-foreground">
              שלב {step + 1} מתוך {STEPS.length}: {STEPS[step]}
            </h2>
            <fieldset disabled={readOnly} className="min-w-0">
              {step === 0 && <BusinessStep config={site.config} patch={patch} slug={site.slug} onSlug={setSlug} />}
              {step === 1 && <IndustryStep config={site.config} patch={patch} />}
              {step === 2 && <PaletteStep config={site.config} patch={patch} />}
              {step === 3 && <ImagesStep config={site.config} patch={patch} />}
              {step === 4 && <ServicesStep config={site.config} patch={patch} />}
              {step === 5 && <ContactStep config={site.config} patch={patch} />}
              {step === 6 && <TextsStep config={site.config} patch={patch} />}
              {step === 7 && <PreviewStep site={site} issues={issues} />}
            </fieldset>
          </Card>

          <div className="flex items-center justify-between gap-3">
            <Button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              הקודם
            </Button>
            <span className="text-xs text-foreground-muted">נשמר אוטומטית בדפדפן</span>
            <Button variant="primary" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} disabled={step === STEPS.length - 1}>
              הבא
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
