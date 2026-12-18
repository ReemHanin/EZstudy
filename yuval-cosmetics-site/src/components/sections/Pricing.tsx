import { siteConfig } from "@/config/site.config";
import { getBookingHref } from "@/lib/links";
import { formatDuration, formatPrice } from "@/lib/format";
import { ButtonLink } from "../ui/ButtonLink";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/**
 * מחירון מובנה לפי קטגוריות. מחיר שלא הוזן (null) מוצג כמקום שמור,
 * כדי שלא יופיעו מחירים שאינם מאושרים.
 */
export function Pricing() {
  const { pricing } = siteConfig;
  const booking = getBookingHref(siteConfig);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-blush/35 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          id="pricing-title"
          eyebrow="מחירון"
          title="מחירון שירותים"
          subtitle="שקיפות מלאה לפני כל טיפול."
        />

        <div className="mt-16 flex flex-col gap-12">
          {pricing.categories.map((category, categoryIndex) => (
            <Reveal key={category.id} delay={categoryIndex * 120}>
              <div>
                <h3 className="mb-6 text-2xl text-ink">{category.title}</h3>
                <ul className="divide-y divide-gold/25 overflow-hidden rounded-[1.5rem] border border-gold/25 bg-ivory/80 shadow-card">
                  {category.items.map((item) => {
                    const price = formatPrice(item, pricing.currencySymbol);
                    const duration = formatDuration(item.durationMinutes);
                    return (
                      <li key={item.name} className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 sm:px-8">
                        <div className="flex flex-col gap-1">
                          <span className="text-base text-ink sm:text-lg">{item.name}</span>
                          {(duration || item.note) && (
                            <span className="text-xs text-ink-soft">
                              {[duration, item.note].filter(Boolean).join(" · ")}
                            </span>
                          )}
                        </div>
                        {price ? (
                          <span className="font-display text-xl text-gold-deep" aria-label={`מחיר: ${price}`}>
                            {price}
                          </span>
                        ) : (
                          <span
                            className="rounded-full border border-dashed border-gold/60 px-3 py-1 text-xs text-ink-soft"
                            aria-label="מחיר ייקבע ויעודכן בקרוב"
                          >
                            ייעודכן בקרוב
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-6 text-center">
          <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">{pricing.disclaimer}</p>
          <ButtonLink href={booking.href} external={booking.external}>
            {siteConfig.booking.primaryLabel}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
