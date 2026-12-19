import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { sites } from "@/config/site.config";
import { noaBeautyConfig } from "@/config/sites/noa-beauty.config";
import { getVisibleSections } from "@/lib/sections";
import type { SiteConfig } from "@/types/site";

const publicDir = path.resolve(__dirname, "../public");
const hex = /^#[0-9a-f]{6}$/i;

/** בדיקות תקינות שחלות על כל אתר במערכת — כולל אתרי הדגמה שנוספו בעתיד. */
describe.each(Object.entries(sites))("site %s", (_id, config: SiteConfig) => {
  it("has a valid hex value for every color", () => {
    for (const [name, value] of Object.entries(config.colors)) {
      expect(value, name).toMatch(hex);
    }
  });

  it("points every image to an existing file in /public", () => {
    const images = [
      config.hero.image,
      config.about.portrait,
      config.seo.ogImage,
      ...config.services.map((service) => service.image),
      ...config.gallery.images.map((image) => image.src),
    ];
    for (const src of images) {
      expect(existsSync(path.join(publicDir, src)), src).toBe(true);
    }
  });

  it("has unique service ids and non-empty image alt texts", () => {
    const ids = config.services.map((service) => service.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const alt of [config.hero.imageAlt, config.about.portraitAlt, ...config.gallery.images.map((i) => i.alt)]) {
      expect(alt.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("NOA BEAUTY demo site", () => {
  it("is clearly marked as a fictional demo business", () => {
    expect(noaBeautyConfig.demo?.label).toContain("פיקטיבי");
  });

  it("offers facial, brow and lash treatments", () => {
    const titles = noaBeautyConfig.services.map((service) => service.title);
    expect(titles).toEqual(["טיפולי פנים", "עיצוב גבות", "הרמה והארכת ריסים"]);
  });

  it("invents no testimonials, prices, phone, email or social links", () => {
    expect(noaBeautyConfig.testimonials.items).toEqual([]);
    expect(noaBeautyConfig.contact.phoneInternational).toBe("");
    expect(noaBeautyConfig.contact.email).toBe("");
    expect(noaBeautyConfig.social.instagramUrl).toBe("");
    for (const category of noaBeautyConfig.pricing.categories) {
      for (const item of category.items) expect(item.priceIls).toBeNull();
    }
  });

  it("hides every section and contact channel that has no real content", () => {
    const visible = getVisibleSections(noaBeautyConfig);
    expect(visible).toEqual({ gallery: true, pricing: false, testimonials: false, booking: false, whatsapp: false });
  });

  it("does not show the demo banner on the original Yuval Cosmetics site", () => {
    expect(sites["yuval-cosmetics"].demo).toBeUndefined();
  });
});
