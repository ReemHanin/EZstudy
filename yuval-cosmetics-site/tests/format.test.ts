import { describe, expect, it } from "vitest";
import { formatDuration, formatPrice } from "@/lib/format";

describe("formatPrice", () => {
  it("returns null when the price has not been entered yet", () => {
    expect(formatPrice({ priceIls: null }, "₪")).toBeNull();
  });

  it("prefixes the currency symbol", () => {
    expect(formatPrice({ priceIls: 250 }, "₪")).toBe("₪250");
  });

  it("formats zero as a real price rather than a placeholder", () => {
    expect(formatPrice({ priceIls: 0 }, "₪")).toBe("₪0");
  });
});

describe("formatDuration", () => {
  it("returns null for missing or non-positive durations", () => {
    expect(formatDuration(null)).toBeNull();
    expect(formatDuration(undefined)).toBeNull();
    expect(formatDuration(0)).toBeNull();
  });

  it("formats minutes in Hebrew", () => {
    expect(formatDuration(45)).toBe("45 דק׳");
  });
});
