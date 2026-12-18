import { siteConfig } from "@/config/site.config";
import { getBookingHref } from "@/lib/links";
import { ButtonLink } from "../ui/ButtonLink";

/** אזור פתיחה: שם העסק, משפט פתיחה, וכפתור לקביעת תור. */
export function Hero() {
  const { business, hero, booking } = siteConfig;
  const bookingTarget = getBookingHref(siteConfig);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* שכבות רקע רכות */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-24 start-[-10%] size-[28rem] rounded-full bg-blush blur-3xl" />
        <div className="float-slow absolute top-1/3 end-[-8%] size-[24rem] rounded-full bg-sky/80 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="flex flex-col items-start gap-7">
          <p className="eyebrow hero-enter">קוסמטיקה וטיפוח · {siteConfig.contact.city}</p>

          <h1
            id="hero-title"
            className="hero-enter hero-enter-delay-1 font-display text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl"
          >
            {business.heroTitle}
          </h1>

          <p className="hero-enter hero-enter-delay-2 font-display text-2xl text-gold-deep sm:text-3xl">
            {business.tagline}
          </p>

          <p className="hero-enter hero-enter-delay-2 max-w-xl text-base leading-loose text-ink-soft sm:text-lg">
            {business.heroSubtitle}
          </p>

          <div className="hero-enter hero-enter-delay-3 flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <ButtonLink href={bookingTarget.href} external={bookingTarget.external} ariaLabel={`${booking.primaryLabel} — ${business.name}`}>
              {booking.primaryLabel}
            </ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              לשירותים שלנו
            </ButtonLink>
          </div>
        </div>

        <div className="hero-enter hero-enter-delay-2 relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-4 rounded-[2.5rem] border border-gold/30" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] bg-blush shadow-soft">
            {/* eslint-disable-next-line @next/next/no-img-element -- תמונה זמנית מקומית */}
            <img
              src={hero.image}
              alt={hero.imageAlt}
              width={800}
              height={1000}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
