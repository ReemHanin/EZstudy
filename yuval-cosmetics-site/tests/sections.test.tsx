import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site.config";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";
import { getNavItems } from "@/lib/nav";
import { getVisibleSections } from "@/lib/sections";
import type { SiteConfig } from "@/types/site";

function withConfig(overrides: Partial<SiteConfig>): SiteConfig {
  return { ...siteConfig, ...overrides } as SiteConfig;
}

describe("rendered sections", () => {
  it("hero shows the marketing headline and a disabled booking button without a real link", () => {
    const html = renderToStaticMarkup(<Hero config={siteConfig} />);
    expect(html).toContain(siteConfig.business.heroTitle);
    expect(html).toContain("disabled");
    expect(html).not.toContain("<a href=\"https://calmark");
  });

  it("services renders a card for each configured service", () => {
    const html = renderToStaticMarkup(<Services config={siteConfig} />);
    for (const service of siteConfig.services) {
      expect(html).toContain(service.title);
    }
  });

  it("services shows no booking links without a real booking URL", () => {
    const html = renderToStaticMarkup(<Services config={siteConfig} />);
    expect(html).not.toContain("קביעת תור</a>");
    expect(html).not.toContain("calmark");
  });

  it("pricing marks entries without a price as coming soon, never as a price", () => {
    const html = renderToStaticMarkup(<Pricing config={siteConfig} />);
    expect(html).toContain("ייעודכן בקרוב");
    expect(html).not.toMatch(/₪\d/);
  });

  it("testimonials renders nothing when there are no real testimonials", () => {
    expect(renderToStaticMarkup(<Testimonials config={siteConfig} />)).toBe("");
  });

  it("contact does not render a phone link while the phone number is empty", () => {
    const html = renderToStaticMarkup(<Contact config={siteConfig} />);
    expect(html).not.toContain("tel:");
    expect(html).toContain(siteConfig.contact.city);
  });
});

describe("section visibility", () => {
  it("hides pricing, testimonials, WhatsApp and booking while their content is empty", () => {
    const visible = getVisibleSections(siteConfig);
    expect(visible.pricing).toBe(false);
    expect(visible.testimonials).toBe(false);
    expect(visible.whatsapp).toBe(false);
    expect(visible.booking).toBe(false);
    expect(visible.gallery).toBe(true);
  });

  it("shows pricing once at least one price is entered", () => {
    const config = withConfig({
      pricing: {
        ...siteConfig.pricing,
        categories: [{ id: "x", title: "x", items: [{ name: "לק ג׳ל", priceIls: 180 }] }],
      },
    });
    expect(getVisibleSections(config).pricing).toBe(true);
  });

  it("navigation only lists visible sections, in page order", () => {
    const labels = getNavItems(siteConfig).map((item) => item.href);
    expect(labels).toEqual(["#services", "#about", "#gallery", "#contact"]);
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
