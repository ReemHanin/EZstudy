import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site.config";

const publicDir = path.resolve(__dirname, "../public");
const hex = /^#[0-9a-f]{6}$/i;

/** בדיקות תקינות לקובץ ההגדרות — מונעות שבירה שקטה בעת עריכה. */
describe("site configuration", () => {
  it("defines every color as a 6-digit hex value", () => {
    for (const [name, value] of Object.entries(siteConfig.colors)) {
      expect(value, name).toMatch(hex);
    }
  });

  it("has the five services requested for the business", () => {
    const titles = siteConfig.services.map((service) => service.title);
    expect(titles).toEqual(["לק ג׳ל", "מבנה אנטומי", "בניית ציפורניים", "טיפולי פנים", "עיצוב גבות"]);
  });

  it("has unique service ids", () => {
    const ids = siteConfig.services.map((service) => service.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("points every image to an existing file in /public", () => {
    const images = [
      siteConfig.hero.image,
      siteConfig.about.portrait,
      siteConfig.seo.ogImage,
      ...siteConfig.services.map((service) => service.image),
      ...siteConfig.gallery.images.map((image) => image.src),
    ];
    for (const src of images) {
      expect(existsSync(path.join(publicDir, src)), src).toBe(true);
    }
  });

  it("gives every image a non-empty alt text", () => {
    const alts = [
      siteConfig.hero.imageAlt,
      siteConfig.about.portraitAlt,
      ...siteConfig.gallery.images.map((image) => image.alt),
    ];
    for (const alt of alts) {
      expect(alt.trim().length).toBeGreaterThan(0);
    }
  });

  it("does not invent contact details, prices or testimonials", () => {
    expect(siteConfig.testimonials.items).toEqual([]);
    for (const category of siteConfig.pricing.categories) {
      for (const item of category.items) {
        expect(item.priceIls).toBeNull();
      }
    }
  });

  it("is in Hebrew RTL", () => {
    expect(siteConfig.business.language).toBe("he");
    expect(siteConfig.business.locale).toBe("he_IL");
  });
});
