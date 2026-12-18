import { siteConfig } from "@/config/site.config";
import { formatDuration, formatPrice } from "@/lib/format";
import { getBookingHref } from "@/lib/links";
import { ButtonLink } from "../ui/ButtonLink";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/**
 * מחירון מובנה לפי קטגוריות. הסעיף מוצג רק כשיש בו מחיר אמיתי (ראו getVisibleSections).
 * מחיר שטרם הוזן מוצג כ"ייעודכן בקרוב" ולא כמחיר.
 */
export function Pricing() {
  const { pricing } = siteConfig;
  const booking = getBookingHref(siteConfig);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-blush/50 py-18 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading id="pricing-title" eyebrow="מחירון" title="מחירון שירותים" subtitle="שקיפות מלאה לפני כל טיפול." />

        <div className="mt-12 flex flex-col gap-10">
          {pricing.categories.map((category, categoryIndex) => (
            <Reveal key={category.id} delay={categoryIndex * 90}>
              <div>
                <h3 className="mb-4 text-xl text-ink sm:text-2xl">{category.title}</h3>
                <ul className="divide-y divide-gold/20 overflow-hidden rounded-[1.5rem] border border-gold/25 bg-ivory">
                  {category.items.map((item) => {
                    const price = formatPrice(item, pricing.currencySymbol);
                    const duration = formatDuration(item.durationMinutes);
                    return (
                      <li key={item.name} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8 sm:py-5">
                        <div className="flex flex-col gap-1">
                          <span className="text-base text-ink sm:text-lg">{item.name}</span>
                          {(duration || item.note) && (
                            <span className="text-xs text-ink-soft">{[duration, item.note].filter(Boolean).join(" · ")}</span>
                          )}
                        </div>
                        {price ? (
                          <span className="font-display text-lg font-medium text-gold-deep" aria-label={`מחיר: ${price}`}>
                            {price}
                          </span>
                        ) : (
                          <span className="text-xs text-ink-soft" aria-label="מחיר ייקבע ויעודכן בקרוב">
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
          <ButtonLink href={booking?.href ?? null} external>
            {siteConfig.booking.primaryLabel}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
