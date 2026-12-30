/**
 * Currency formatting helper for consistent tabular USD display across
 * product cards, product detail pages, and the cart popover.
 */

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/**
 * Formats a numeric or numeric-string price into USD currency (e.g. "$24.00").
 * Returns an empty string when the input is missing or not a finite number.
 * @param value - Price number or string from Wix SDK responses.
 * @returns Formatted currency string, or `""` when invalid.
 * @example
 * formatPrice(25) // "$25.00"
 * formatPrice("19.99") // "$19.99"
 */
export function formatPrice(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === "") {
    return "";
  }
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) {
    return "";
  }
  return usdFormatter.format(numeric);
}
