import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site.config";
import { CONTACT_ANCHOR, buildTelUrl, buildWhatsAppUrl, digitsOnly, getBookingHref, getWhatsAppHref } from "@/lib/links";
import type { SiteConfig } from "@/types/site";

function withConfig(overrides: Partial<SiteConfig>): SiteConfig {
  return { ...siteConfig, ...overrides } as SiteConfig;
}

describe("digitsOnly", () => {
  it("strips everything that is not a digit", () => {
    expect(digitsOnly("+972 50-123-4567")).toBe("972501234567");
  });
});

describe("buildWhatsAppUrl", () => {
  it("returns null when no number is configured", () => {
    expect(buildWhatsAppUrl("")).toBeNull();
    expect(buildWhatsAppUrl("  ")).toBeNull();
  });

  it("builds a wa.me link with an encoded message", () => {
    expect(buildWhatsAppUrl("972501234567", "היי!")).toBe(
      `https://wa.me/972501234567?text=${encodeURIComponent("היי!")}`,
    );
  });

  it("omits the query string when there is no message", () => {
    expect(buildWhatsAppUrl("972501234567")).toBe("https://wa.me/972501234567");
  });
});

describe("buildTelUrl", () => {
  it("returns null when no number is configured", () => {
    expect(buildTelUrl("")).toBeNull();
  });

  it("builds an international tel link", () => {
    expect(buildTelUrl("972501234567")).toBe("tel:+972501234567");
  });
});

describe("getBookingHref", () => {
  it("falls back to the contact section when no Calmark URL is set", () => {
    expect(getBookingHref(siteConfig)).toEqual({ href: CONTACT_ANCHOR, external: false });
  });

  it("uses the Calmark URL as an external link when set", () => {
    const config = withConfig({
      booking: { ...siteConfig.booking, calmarkUrl: "https://calmark.example/book" },
    });
    expect(getBookingHref(config)).toEqual({ href: "https://calmark.example/book", external: true });
  });
});

describe("getWhatsAppHref", () => {
  it("falls back to the contact section when no WhatsApp number is set", () => {
    expect(getWhatsAppHref(siteConfig)).toEqual({ href: CONTACT_ANCHOR, external: false });
  });

  it("uses wa.me when a number is set", () => {
    const config = withConfig({
      contact: { ...siteConfig.contact, whatsappInternational: "972501234567" },
    });
    const target = getWhatsAppHref(config);
    expect(target.external).toBe(true);
    expect(target.href.startsWith("https://wa.me/972501234567?text=")).toBe(true);
  });
});
