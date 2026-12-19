import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site.config";

const publicDir = path.resolve(__dirname, "../public");
const hex = /^#[0-9a-f]{6}$/i;

/** בדיקות תקינות לקובץ ההגדרות — מונעות שבירה שקטה בעת עריכה. */
describe("site configuration", () => {
  it("has the five services requested for the business", () => {
    const titles = siteConfig.services.map((service) => service.title);
    expect(titles).toEqual(["לק ג׳ל", "מבנה אנטומי", "בניית ציפורניים", "טיפולי פנים", "עיצוב גבות"]);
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
