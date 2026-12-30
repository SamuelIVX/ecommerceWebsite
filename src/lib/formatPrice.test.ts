/**
 * Unit tests for formatPrice currency formatting and invalid-input guards.
 */
import { describe, expect, it } from "vitest";
import { formatPrice } from "./formatPrice";

describe("formatPrice", () => {
  it("formats numbers and numeric strings as USD", () => {
    expect(formatPrice(25)).toBe("$25.00");
    expect(formatPrice("19.99")).toBe("$19.99");
    expect(formatPrice(0)).toBe("$0.00");
    expect(formatPrice(1234.5)).toBe("$1,234.50");
  });

  it("returns empty string for missing or invalid inputs", () => {
    expect(formatPrice(undefined)).toBe("");
    expect(formatPrice(null)).toBe("");
    expect(formatPrice("")).toBe("");
    expect(formatPrice("abc")).toBe("");
    expect(formatPrice(Number.NaN)).toBe("");
    expect(formatPrice(Number.POSITIVE_INFINITY)).toBe("");
  });
});
