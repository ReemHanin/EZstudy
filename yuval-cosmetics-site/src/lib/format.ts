import type { PriceItem } from "@/types/site";

/** מחיר לתצוגה. מחזיר null כשהמחיר טרם הוזן. */
export function formatPrice(item: Pick<PriceItem, "priceIls">, symbol: string): string | null {
  if (item.priceIls === null || Number.isNaN(item.priceIls)) return null;
  return `${symbol}${item.priceIls.toLocaleString("he-IL")}`;
}

/** משך טיפול לתצוגה, למשל "45 דק׳". */
export function formatDuration(minutes: number | null | undefined): string | null {
  if (minutes === null || minutes === undefined || minutes <= 0) return null;
  return `${minutes} דק׳`;
}
