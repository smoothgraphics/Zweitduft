import { PRICING } from "./site";

export const round5 = (n: number) => Math.round(n / 5) * 5;

/** Erlös-Spanne für Verkäufer aus Neupreis (€) und Füllstand (%). */
export function estimate(newPrice: number, fill: number) {
  if (!newPrice || newPrice < 10) return null;
  const part = (newPrice * fill) / 100;
  const share = PRICING.sellerSharePercent / 100;
  return { low: round5(part * (share - 0.05)), high: round5(part * (share + 0.05)), ankauf: round5(part * 0.3) };
}

/** Kaufpreis ohne Prüfgebühr. ok = false: der Preis liegt unter dem Mindestwert. */
export function buyerPrice(newPrice: number, fill: number) {
  const price = round5((newPrice * fill * PRICING.buyerSharePercent) / 10000);
  return { price, ok: price >= PRICING.minValueEuro };
}
