export type Currency = "USD" | "EUR";

export const SUPPORTED_CURRENCIES: Currency[] = ["USD", "EUR"];

// 1 USD = 0.92 EUR. Keep this in one place so the UI and the
// payment intent always convert with the same rate.
export const USD_TO_EUR_RATE = 0.92;

export function isCurrency(value: unknown): value is Currency {
  return value === "USD" || value === "EUR";
}

export function convertFromUsd(amount: number, currency: Currency) {
  return currency === "USD" ? amount : amount * USD_TO_EUR_RATE;
}

/** Format an amount that is already in the given currency (no conversion). */
export function formatCurrencyAmount(amount: number, currency: Currency) {
  if (currency === "USD") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  }

  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}
