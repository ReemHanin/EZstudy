import { siteConfig } from "@/config/site.config";
import { buildTelUrl, buildWhatsAppUrl, getBookingHref } from "@/lib/links";
import { Reveal } from "../ui/Reveal";
import { ButtonLink } from "../ui/ButtonLink";
import { SectionHeading } from "../ui/SectionHeading";

interface ContactRow {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

/** פרטי יצירת קשר, מיקום הקליניקה וקביעת תור. שדות ריקים בקובץ ההגדרות אינם מוצגים. */
export function Contact() {
  const { contact, social, business } = siteConfig;
  const booking = getBookingHref(siteConfig);

  const rows: ContactRow[] = [];
  const tel = buildTelUrl(contact.phoneInternational);
  if (contact.phoneDisplay && tel) rows.push({ label: "טלפון", value: contact.phoneDisplay, href: tel });

  const wa = buildWhatsAppUrl(contact.whatsappInternational, siteConfig.whatsapp.defaultMessage);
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
    <section id="contact" aria-labelledby="contact-title" className="bg-ivory/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="contact-title"
            eyebrow="יצירת קשר"
            title="נשמח לשמוע מכן"
            subtitle={`לקביעת תור, שאלות או התייעצות לפני הטיפול — ${business.name} זמינה עבורכן.`}
            align="start"
          />

          <Reveal>
            <ButtonLink href={booking.href} external={booking.external}>
              {siteConfig.booking.primaryLabel}
            </ButtonLink>
          </Reveal>

          <Reveal>
            <dl className="grid gap-6">
              <div className="flex flex-col gap-1 border-b border-gold/20 pb-5">
                <dt className="eyebrow">מיקום</dt>
                <dd className="text-base text-ink">{locationValue}</dd>
                {contact.mapsUrl && (
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-fit text-sm text-gold-deep underline-offset-4 hover:underline"
                  >
                    פתיחה במפות ←
                  </a>
                )}
              </div>

              {rows.map((row) => (
                <div key={row.label} className="flex flex-col gap-1 border-b border-gold/20 pb-5">
                  <dt className="eyebrow">{row.label}</dt>
                  <dd>
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-base text-ink transition hover:text-gold-deep"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span className="text-base text-ink">{row.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="relative flex min-h-80 flex-col justify-end overflow-hidden rounded-[2rem] border border-gold/25 bg-gradient-to-br from-blush via-cream to-sky p-8 shadow-soft sm:p-10">
          <div aria-hidden="true" className="float-slow absolute -top-10 end-6 size-40 rounded-full bg-ivory/60 blur-2xl" />
          <p className="font-display text-3xl text-ink">{contact.city}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
            הסטודיו נמצא ב{contact.city}. לקבלת כתובת מדויקת ואישור הגעה, אנא פנו אלינו לפני הביקור.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
