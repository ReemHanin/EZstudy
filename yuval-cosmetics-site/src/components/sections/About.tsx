import { siteConfig } from "@/config/site.config";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

/** אודות בעלת העסק: תמונה, סיפור קצר ורשימת ערכים. */
export function About() {
  const { about } = siteConfig;

  return (
    <section id="about" aria-labelledby="about-title" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -start-4 -top-4 size-full rounded-[2rem] bg-sky/70" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-soft">
            {/* eslint-disable-next-line @next/next/no-img-element -- תמונה זמנית מקומית */}
            <img
              src={about.portrait}
              alt={about.portraitAlt}
              width={800}
              height={1000}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            id="about-title"
            eyebrow="אודות"
            title={about.ownerName}
            subtitle={about.ownerRole}
            align="start"
          />

          <div className="flex flex-col gap-5 text-base leading-loose text-ink-soft sm:text-lg">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 120}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <ul className="grid grid-cols-2 gap-3 pt-2">
            {about.highlights.map((item, index) => (
              <li key={item}>
                <Reveal delay={index * 90} className="h-full">
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-gold/25 bg-ivory/70 px-4 py-4 text-sm text-ink">
                    <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {item}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
