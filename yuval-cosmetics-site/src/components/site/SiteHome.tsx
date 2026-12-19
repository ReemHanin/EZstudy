import type { CSSProperties } from "react";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { getVisibleSections } from "@/lib/sections";
import type { SiteConfig } from "@/types/site";

/** משתני הצבע של האתר כ-style על מעטפת — כך אותה תצוגה יכולה לרוץ עם כל פלטה. */
export function colorStyle(config: SiteConfig): CSSProperties {
  const entries = Object.entries(config.colors).map(([key, value]) => [
    `--c-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`,
    value,
  ]);
  return Object.fromEntries(entries) as CSSProperties;
}

/**
 * עמוד האתר המלא כפי שנבנה מקובץ הגדרות. משמש את עמוד הבית של האתר,
 * וגם את תצוגת המקדימה של Website Studio.
 */
export function SiteHome({ config, wrapped = false }: { config: SiteConfig; wrapped?: boolean }) {
  const visible = getVisibleSections(config);

  const content = (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-foreground focus:px-5 focus:py-3 focus:text-surface"
      >
        דילוג לתוכן הראשי
      </a>

      <SiteHeader config={config} />

      <main id="main">
        <Hero config={config} />
        <About config={config} />
        <Services config={config} />
        {visible.gallery && <Gallery config={config} />}
        {visible.pricing && <Pricing config={config} />}
        {visible.testimonials && <Testimonials config={config} />}
        <Contact config={config} />
      </main>

      <SiteFooter config={config} />
      {visible.whatsapp && <WhatsAppFloat config={config} />}
      <DemoBanner config={config} />
    </>
  );

  if (!wrapped) return content;
  return (
    <div dir="rtl" className="min-h-dvh bg-background font-sans text-foreground" style={colorStyle(config)}>
      {content}
    </div>
  );
}
