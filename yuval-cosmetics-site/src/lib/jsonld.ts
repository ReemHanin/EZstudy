import type { SiteConfig } from "@/types/site";

/** נתוני Schema.org מסוג LocalBusiness. שדות שטרם הוגדרו אינם נכללים. */
export function buildLocalBusinessJsonLd(config: SiteConfig) {
  const { business, contact, social } = config;
  const sameAs = [social.instagramUrl].filter(Boolean);

  const address = {
    "@type": "PostalAddress",
    addressLocality: contact.city,
    addressCountry: "IL",
    ...(contact.streetAddress ? { streetAddress: contact.streetAddress } : {}),
  };

  return {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "LocalBusiness"],
    name: business.name,
    alternateName: business.nameHebrew,
    description: business.description,
    url: business.url,
    inLanguage: business.language,
    address,
    areaServed: contact.city,
    ...(contact.phoneInternational ? { telephone: `+${contact.phoneInternational}` } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    makesOffer: config.services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.description },
    })),
  };
}
