import { getBookingHref } from "@/lib/links";
import { ButtonLink } from "../ui/ButtonLink";
import type { SiteConfig } from "@/types/site";

/**
 * אזור פתיחה: במובייל התמונה והמסר מופיעים כבר במסך הראשון, יחד עם כפתור קביעת התור.
 * בדסקטופ — טקסט ותמונה זה לצד זה.
 */
export function Hero({ config }: { config: SiteConfig }) {
  const { business, hero, booking } = config;
  const bookingTarget = getBookingHref(config);

  return (
    <section id="top" aria-labelledby="hero-title" className="bg-background pt-24 pb-14 sm:pt-36 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        {/* תמונה — ראשונה במובייל */}
        <div className="hero-enter hero-enter-delay-1 order-1 lg:order-2">
          <div className="overflow-hidden rounded-[1.5rem] bg-tint sm:rounded-[2rem]">
            {/* eslint-disable-next-line @next/next/no-img-element -- תמונה זמנית מקומית */}
            <img
              src={hero.image}
              alt={hero.imageAlt}
              width={800}
              height={1000}
              fetchPriority="high"
              className="aspect-[5/4] w-full object-cover sm:aspect-[4/5]"
            />
          </div>
        </div>

        <div className="order-2 flex flex-col items-start gap-5 lg:order-1 lg:gap-7">
          <p className="eyebrow hero-enter">קוסמטיקה וטיפוח · {config.contact.city}</p>

          <h1
            id="hero-title"
            className="hero-enter hero-enter-delay-1 text-[2.6rem] leading-[1.15] text-foreground sm:text-6xl lg:text-7xl"
          >
            {business.heroTitle}
          </h1>

          <p className="hero-enter hero-enter-delay-2 max-w-md text-base leading-relaxed text-foreground-muted sm:text-lg">
            {business.heroSubtitle}
          </p>

          <div className="hero-enter hero-enter-delay-3 flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center">
            <ButtonLink
              href={bookingTarget?.href ?? null}
              external
              ariaLabel={`${booking.primaryLabel} — ${business.name}`}
              className="w-full sm:w-auto"
            >
              {booking.primaryLabel}
            </ButtonLink>
            <ButtonLink href="#services" variant="secondary" className="w-full sm:w-auto">
              לשירותים שלנו
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
