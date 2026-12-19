import { buildTelUrl, buildWhatsAppUrl, getBookingHref } from "@/lib/links";
import { Reveal } from "../ui/Reveal";
import { ButtonLink } from "../ui/ButtonLink";
import { SectionHeading } from "../ui/SectionHeading";
import type { SiteConfig } from "@/types/site";

interface ContactRow {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

/** פרטי יצירת קשר, מיקום הקליניקה וקביעת תור. שדות ריקים בקובץ ההגדרות אינם מוצגים. */
export function Contact({ config }: { config: SiteConfig }) {
  const { contact, social, business } = config;
  const booking = getBookingHref(config);

  const rows: ContactRow[] = [];
  const tel = buildTelUrl(contact.phoneInternational);
  if (contact.phoneDisplay && tel) rows.push({ label: "טלפון", value: contact.phoneDisplay, href: tel });

  const wa = buildWhatsAppUrl(contact.whatsappInternational, config.whatsapp.defaultMessage);
  if (wa) rows.push({ label: "וואטסאפ", value: "שליחת הודעה", href: wa, external: true });

  if (contact.email) rows.push({ label: "אימייל", value: contact.email, href: `mailto:${contact.email}` });
  if (social.instagramUrl) {
    rows.push({
      label: "אינסטגרם",
      value: social.instagramHandle ? `@${social.instagramHandle}` : "לצפייה בעבודות",
      href: social.instagramUrl,
      external: true,
    });
  }

  const locationValue = contact.streetAddress ? `${contact.streetAddress}, ${contact.city}` : `${contact.city}, ישראל`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-tint/50 py-18 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="contact-title"
            eyebrow="יצירת קשר"
            title="נשמח לשמוע מכן"
            subtitle={`לקביעת תור, שאלות או התייעצות לפני הטיפול — ${business.name} זמינה עבורכן.`}
            align="start"
          />

          <Reveal>
            <ButtonLink href={booking?.href ?? null} external>
              {config.booking.primaryLabel}
            </ButtonLink>
          </Reveal>

          <Reveal>
            <dl className="grid gap-6">
              <div className="flex flex-col gap-1 border-b border-highlight/25 pb-5">
                <dt className="eyebrow">מיקום</dt>
                <dd className="text-base text-foreground">{locationValue}</dd>
                {contact.mapsUrl && (
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-fit text-sm text-highlight-strong underline-offset-4 hover:underline"
                  >
                    פתיחה במפות ←
                  </a>
                )}
              </div>

              {rows.map((row) => (
                <div key={row.label} className="flex flex-col gap-1 border-b border-highlight/25 pb-5">
                  <dt className="eyebrow">{row.label}</dt>
                  <dd>
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-base text-foreground transition hover:text-highlight-strong"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span className="text-base text-foreground">{row.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="flex min-h-72 flex-col justify-end rounded-[1.5rem] bg-surface p-8 sm:p-10">
          <p className="font-display text-3xl text-foreground">{contact.city}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground-muted">
            הסטודיו נמצא ב{contact.city}. לקבלת כתובת מדויקת ואישור הגעה, אנא פנו אלינו לפני הביקור.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
