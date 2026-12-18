import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site.config";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";

describe("rendered sections", () => {
  it("hero shows the business name and a booking call to action", () => {
    const html = renderToStaticMarkup(<Hero />);
    expect(html).toContain(siteConfig.business.heroTitle);
    expect(html).toContain(siteConfig.booking.primaryLabel);
  });

  it("services renders a card for each configured service", () => {
    const html = renderToStaticMarkup(<Services />);
    for (const service of siteConfig.services) {
      expect(html).toContain(service.title);
    }
  });

  it("pricing shows a placeholder instead of a price when none is entered", () => {
    const html = renderToStaticMarkup(<Pricing />);
    expect(html).toContain("ייעודכן בקרוב");
    expect(html).not.toMatch(/₪\d/);
  });

  it("testimonials shows the empty-state message when no reviews are configured", () => {
    const html = renderToStaticMarkup(<Testimonials />);
    expect(html).toContain(siteConfig.testimonials.emptyMessage);
    expect(html).not.toContain("<blockquote");
  });

  it("contact does not render a phone link while the phone number is empty", () => {
    const html = renderToStaticMarkup(<Contact />);
    expect(html).not.toContain("tel:");
    expect(html).toContain(siteConfig.contact.city);
  });

  it("contact sections are reachable through the anchor used by the navigation", () => {
    const html = renderToStaticMarkup(<Contact />);
    expect(html).toContain('id="contact"');
  });
});

describe("structured data", () => {
  it("describes a local beauty business in Hebrew", () => {
    const jsonLd = buildLocalBusinessJsonLd(siteConfig);
    expect(jsonLd["@type"]).toContain("BeautySalon");
    expect(jsonLd.inLanguage).toBe("he");
    expect(jsonLd.address.addressLocality).toBe(siteConfig.contact.city);
    expect(jsonLd).not.toHaveProperty("telephone");
    expect(jsonLd.makesOffer).toHaveLength(siteConfig.services.length);
  });
});
