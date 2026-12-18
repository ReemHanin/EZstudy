import { siteConfig } from "@/config/site.config";
import { getBookingHref } from "@/lib/links";
import type { SiteService } from "@/types/site";
import { ServiceIcon } from "../icons/ServiceIcon";
import { ButtonLink } from "../ui/ButtonLink";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

function ServiceCard({ service, index }: { service: SiteService; index: number }) {
  return (
    <li className="h-full">
      <Reveal delay={index * 110} className="h-full">
        <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold/20 bg-ivory shadow-card transition duration-700 ease-soft hover:-translate-y-1 hover:border-gold/50">
          <div className="relative aspect-[4/3] overflow-hidden bg-blush">
            {/* eslint-disable-next-line @next/next/no-img-element -- תמונה זמנית מקומית */}
            <img
              src={service.image}
              alt={`תמונה זמנית — ${service.title}`}
              width={800}
              height={600}
              loading="lazy"
              className="size-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-105"
            />
            <span className="absolute start-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-ivory/90 text-gold-deep shadow-sm">
              <ServiceIcon id={service.id} className="size-5" />
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-3 p-7">
            <h3 className="text-2xl text-ink">{service.title}</h3>
            {service.highlight && <p className="text-xs tracking-wide text-gold-deep">{service.highlight}</p>}
            <p className="flex-1 text-sm leading-relaxed text-ink-soft sm:text-base">{service.description}</p>
            <a
              href="#contact"
              className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-medium text-ink underline-offset-8 transition hover:text-gold-deep hover:underline"
              aria-label={`לפרטים וקביעת תור — ${service.title}`}
            >
              לפרטים וקביעת תור
              <span aria-hidden="true">←</span>
            </a>
          </div>
        </article>
      </Reveal>
    </li>
  );
}

/** הצגת השירותים בכרטיסיות מעוצבות. */
export function Services() {
  const booking = getBookingHref(siteConfig);

  return (
    <section id="services" aria-labelledby="services-title" className="bg-ivory/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="services-title"
          eyebrow="השירותים"
          title="טיפולים שנבנים סביבכן"
          subtitle="מגוון טיפולי יופי וטיפוח, כל אחד מותאם אישית לצרכים, לסגנון ולאופי של כל לקוחה."
        />

        {/* שישה עמודות בדסקטופ: כל כרטיס תופס שתיים, והשורה השנייה ממורכזת */}
        <ul className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-6 [&>li]:lg:col-span-2 [&>li:nth-child(4)]:lg:col-start-2">
          {siteConfig.services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </ul>

        <Reveal className="mt-14 flex justify-center">
          <ButtonLink href={booking.href} external={booking.external}>
            {siteConfig.booking.primaryLabel}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
