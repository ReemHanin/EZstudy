import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import type { SiteConfig } from "@/types/site";

/** אודות בעלת העסק: תמונה, סיפור קצר ורשימת ערכים. */
export function About({ config }: { config: SiteConfig }) {
  const { about } = config;

  return (
    <section id="about" aria-labelledby="about-title" className="bg-background py-18 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -start-3 -top-3 size-full rounded-[1.5rem] bg-tint-alt" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.5rem]">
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

        <div className="flex flex-col gap-7">
          <SectionHeading
            id="about-title"
            eyebrow="אודות"
            title={about.ownerName}
            subtitle={about.ownerRole}
            align="start"
          />

          <div className="flex flex-col gap-4 text-base leading-relaxed text-foreground-muted sm:text-lg">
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
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-highlight/25 bg-surface px-4 py-3.5 text-sm text-foreground">
                    <span className="size-1.5 shrink-0 rounded-full bg-highlight" aria-hidden="true" />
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
