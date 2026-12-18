import { siteConfig } from "@/config/site.config";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/**
 * אזור המלצות לקוחות. ההמלצות מגיעות מקובץ ההגדרות בלבד.
 * כשאין המלצות מאושרות מוצגת הודעת המתנה — לא מוצגות המלצות בדויות.
 */
export function Testimonials() {
  const { title, subtitle, emptyMessage, items } = siteConfig.testimonials;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="testimonials-title" eyebrow="המלצות" title={title} subtitle={subtitle} />

        {items.length > 0 ? (
          <ul className="mt-16 grid gap-6 md:grid-cols-3">
            {items.map((item, index) => (
              <li key={`${item.name}-${index}`} className="h-full">
                <Reveal delay={index * 120} className="h-full">
                  <figure className="flex h-full flex-col gap-6 rounded-[1.75rem] border border-gold/20 bg-ivory p-8 shadow-card">
                    <span aria-hidden="true" className="font-display text-5xl leading-none text-rose">
                      “
                    </span>
                    <blockquote className="flex-1 text-base leading-relaxed text-ink-soft">{item.text}</blockquote>
                    <figcaption className="flex flex-col gap-1 border-t border-gold/20 pt-4 text-sm">
                      <span className="font-medium text-ink">{item.name}</span>
                      {item.service && <span className="text-xs text-gold-deep">{item.service}</span>}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mx-auto mt-16 max-w-xl rounded-[1.75rem] border border-dashed border-gold/50 bg-ivory/60 px-8 py-14 text-center">
            <p className="font-display text-2xl text-ink">{emptyMessage}</p>
            <span className="hairline mx-auto mt-6 block" aria-hidden="true" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
