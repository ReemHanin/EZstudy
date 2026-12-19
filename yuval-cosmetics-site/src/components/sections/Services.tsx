import { getBookingHref } from "@/lib/links";
import type { SiteService } from "@/types/site";
import { ServiceIcon } from "../icons/ServiceIcon";
import { ButtonLink } from "../ui/ButtonLink";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import type { SiteConfig } from "@/types/site";

function ServiceCard({ service, index, bookingHref }: { service: SiteService; index: number; bookingHref: string | null }) {
  return (
    <li className="h-full">
      <Reveal delay={index * 90} className="h-full">
        <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-highlight/20 bg-surface transition duration-700 ease-soft hover:border-highlight/50">
          <div className="relative aspect-[4/3] overflow-hidden bg-tint">
            {/* eslint-disable-next-line @next/next/no-img-element -- תמונה זמנית מקומית */}
            <img
              src={service.image}
              alt={`תמונה זמנית — ${service.title}`}
              width={800}
              height={600}
              loading="lazy"
              className="size-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.03]"
            />
            <span className="absolute start-4 top-4 inline-flex size-10 items-center justify-center rounded-full bg-surface text-highlight-strong">
              <ServiceIcon id={service.id} className="size-5" />
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-2.5 p-6 sm:p-7">
            <h3 className="text-xl text-foreground sm:text-2xl">{service.title}</h3>
            {service.highlight && <p className="text-xs font-medium text-highlight-strong">{service.highlight}</p>}
            <p className="flex-1 text-sm leading-relaxed text-foreground-muted sm:text-base">{service.description}</p>
            {bookingHref && (
              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`קביעת תור — ${service.title}`}
                className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground underline-offset-8 transition hover:text-highlight-strong hover:underline"
              >
                קביעת תור
                <span aria-hidden="true">←</span>
              </a>
            )}
          </div>
        </article>
      </Reveal>
    </li>
  );
}

/** הצגת השירותים בכרטיסיות. שישה עמודות בדסקטופ: כל כרטיס תופס שתיים, והשורה השנייה ממורכזת. */
export function Services({ config }: { config: SiteConfig }) {
  const booking = getBookingHref(config);

  return (
    <section id="services" aria-labelledby="services-title" className="bg-surface py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="services-title"
          eyebrow="השירותים"
          title="טיפולים שנבנים סביבכן"
          subtitle="מגוון טיפולי יופי וטיפוח, כל אחד מותאם אישית לצרכים, לסגנון ולאופי של כל לקוחה."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6 [&>li]:lg:col-span-2 [&>li:nth-child(4)]:lg:col-start-2">
          {config.services.map((service, index) => (
            <ServiceCard key={`${service.id}-${index}`} service={service} index={index} bookingHref={booking?.href ?? null} />
          ))}
        </ul>

        {booking && (
          <Reveal className="mt-12 flex justify-center">
            <ButtonLink href={booking.href} external>
              {config.booking.primaryLabel}
            </ButtonLink>
          </Reveal>
        )}
      </div>
    </section>
  );
}
