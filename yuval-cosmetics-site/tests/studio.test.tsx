import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteHome } from "@/components/site/SiteHome";
import { createSiteConfig, INDUSTRIES, PALETTES } from "@/studio/lib/presets";
import { exportConstName, planExport, toConfigModule } from "@/studio/lib/export";
import { ASSET_PREFIX, collectAssetIds, mapStrings, toSlug } from "@/studio/lib/model";
import { contrastRatio, hasBlockingErrors, validateSite } from "@/studio/lib/validate";
import type { SiteConfig } from "@/types/site";

const filled = (overrides: Partial<Parameters<typeof createSiteConfig>[0]> = {}) =>
  createSiteConfig({
    name: "Lior Studio",
    nameHebrew: "ליאור סטודיו",
    city: "חיפה",
    industryId: "facial",
    paletteId: "sage",
    demo: false,
    ...overrides,
  });

describe("website studio presets", () => {
  it("creates a complete config for every industry and palette combination", () => {
    for (const industry of INDUSTRIES) {
      for (const palette of PALETTES) {
        const config = filled({ industryId: industry.id, paletteId: palette.id });
        expect(config.services.length).toBeGreaterThan(0);
        expect(Object.keys(config.colors)).toHaveLength(9);
      }
    }
  });

  it("uses generic color token names (no brand-specific names)", () => {
    const keys = Object.keys(filled().colors);
    expect(keys).toEqual(
      expect.arrayContaining(["background", "surface", "tint", "tintAlt", "accent", "highlight", "highlightStrong", "foreground", "foregroundMuted"]),
    );
    expect(keys.some((k) => /cream|ivory|blush|sky|rose|gold|ink/i.test(k))).toBe(false);
  });

  it("every palette keeps muted text readable on the background (WCAG AA)", () => {
    for (const palette of PALETTES) {
      expect(contrastRatio(palette.colors.foregroundMuted, palette.colors.background), palette.id).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("marks demo sites with a visible fictional-business label", () => {
    expect(filled({ demo: true }).demo?.label).toContain("פיקטיבי");
    expect(filled({ demo: false }).demo).toBeUndefined();
  });
});

describe("website studio validation", () => {
  it("blocks export when the name or hero title is missing", () => {
    const config = filled({ name: "" });
    const issues = validateSite(config);
    expect(hasBlockingErrors(issues)).toBe(true);
    expect(issues.some((i) => i.message.includes("שם מותג"))).toBe(true);
  });

  it("rejects invalid colors", () => {
    const config: SiteConfig = { ...filled(), colors: { ...filled().colors, accent: "pink" } };
    expect(validateSite(config).some((i) => i.severity === "error" && i.message.includes("accent"))).toBe(true);
  });

  it("warns about missing booking link and contact channels without blocking", () => {
    const issues = validateSite(filled());
    expect(hasBlockingErrors(issues)).toBe(false);
    expect(issues.some((i) => i.message.includes("קישור לקביעת תורים"))).toBe(true);
  });
});

describe("website studio export", () => {
  it("normalizes names to safe slugs", () => {
    expect(toSlug("Noa Beauty!")).toBe("noa-beauty");
    expect(toSlug("  ")).toMatch(/^site-/);
  });

  it("creates a camel-case export constant name", () => {
    expect(exportConstName("noa-beauty")).toBe("noaBeautyConfig");
  });

  it("replaces asset references with static image paths and lists the files to export", () => {
    const base = filled();
    const config: SiteConfig = {
      ...base,
      hero: { ...base.hero, image: `${ASSET_PREFIX}abc` },
      business: { ...base.business, logo: `${ASSET_PREFIX}logo1` },
    };
    expect(collectAssetIds(config).sort()).toEqual(["abc", "logo1"]);

    const plan = planExport(config, "lior-studio", (id) => (id === "logo1" ? "png" : "jpg"));
    expect(plan.config.hero.image).toBe("/images/lior-studio/image-02.jpg");
    expect(plan.config.business.logo).toMatch(/^\/images\/lior-studio\/image-\d\d\.png$/);
    expect(JSON.stringify(plan.config)).not.toContain(ASSET_PREFIX);
    expect(plan.files).toHaveLength(2);
  });

  it("produces a TypeScript module that exports the config under the expected name", () => {
    const source = toConfigModule(filled(), "liorStudioConfig");
    expect(source).toContain('import type { SiteConfig } from "@/types/site";');
    expect(source).toContain("export const liorStudioConfig: SiteConfig = {");
  });

  it("maps strings deeply without changing structure", () => {
    const mapped = mapStrings({ a: ["x", { b: "x" }] }, (s) => s.toUpperCase());
    expect(mapped).toEqual({ a: ["X", { b: "X" }] });
  });
});

describe("generated site renders with the shared site components", () => {
  it("a freshly created site renders its name, services and a disabled booking button", () => {
    const html = renderToStaticMarkup(<SiteHome config={filled({ industryId: "brows-lashes" })} wrapped />);
    expect(html).toContain("Lior Studio");
    expect(html).toContain("עיצוב גבות");
    expect(html).toContain("disabled");
    expect(html).not.toContain("tel:");
    expect(html).toContain('dir="rtl"');
  });

  it("applies the chosen palette as CSS variables on the wrapper", () => {
    const html = renderToStaticMarkup(<SiteHome config={filled({ paletteId: "lavender" })} wrapped />);
    expect(html).toContain("--c-accent:#9D8AB8");
  });
});
