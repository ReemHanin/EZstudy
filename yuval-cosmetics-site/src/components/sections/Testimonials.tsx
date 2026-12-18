import { siteConfig } from "@/config/site.config";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/**
 * המלצות לקוחות. ההמלצות מגיעות מקובץ ההגדרות בלבד ולא מוצגות המלצות בדויות.
 * ללא המלצות הסעיף אינו מוצג (ראו getVisibleSections).
 */
export function Testimonials() {
  const { title, subtitle, items } = siteConfig.testimonials;
  if (items.length === 0) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-cream py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="testimonials-title" eyebrow="המלצות" title={title} subtitle={subtitle} />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => (
            <li key={`${item.name}-${index}`} className="h-full">
              <Reveal delay={index * 90} className="h-full">
                <figure className="flex h-full flex-col gap-5 rounded-[1.5rem] border border-gold/20 bg-ivory p-7">
                  <blockquote className="flex-1 text-base leading-relaxed text-ink">{item.text}</blockquote>
                  <figcaption className="flex flex-col gap-1 border-t border-gold/20 pt-4 text-sm">
                    <span className="font-medium text-ink">{item.name}</span>
                    {item.service && <span className="text-xs text-gold-deep">{item.service}</span>}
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
