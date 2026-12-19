import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import type { SiteConfig } from "@/types/site";

/**
 * המלצות לקוחות. ההמלצות מגיעות מקובץ ההגדרות בלבד ולא מוצגות המלצות בדויות.
 * ללא המלצות הסעיף אינו מוצג (ראו getVisibleSections).
 */
export function Testimonials({ config }: { config: SiteConfig }) {
  const { title, subtitle, items } = config.testimonials;
  if (items.length === 0) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-background py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="testimonials-title" eyebrow="המלצות" title={title} subtitle={subtitle} />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => (
            <li key={`${item.name}-${index}`} className="h-full">
              <Reveal delay={index * 90} className="h-full">
                <figure className="flex h-full flex-col gap-5 rounded-[1.5rem] border border-highlight/20 bg-surface p-7">
                  <blockquote className="flex-1 text-base leading-relaxed text-foreground">{item.text}</blockquote>
                  <figcaption className="flex flex-col gap-1 border-t border-highlight/20 pt-4 text-sm">
                    <span className="font-medium text-foreground">{item.name}</span>
                    {item.service && <span className="text-xs text-highlight-strong">{item.service}</span>}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
