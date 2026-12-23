import { BRANDS, BUDGETS, MAX_PRICE_EURO, SIZES } from "./site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export type Attribution = {
  utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_content?: string; utm_term?: string;
  landing_page?: string; referrer?: string;
};

export function cleanAttribution(a: unknown): Attribution {
  const o = (a && typeof a === "object" ? a : {}) as Record<string, unknown>;
  return {
    utm_source: str(o.utm_source, 100) || undefined,
    utm_medium: str(o.utm_medium, 100) || undefined,
    utm_campaign: str(o.utm_campaign, 150) || undefined,
    utm_content: str(o.utm_content, 150) || undefined,
    utm_term: str(o.utm_term, 150) || undefined,
    landing_page: str(o.landing_page, 300) || undefined,
    referrer: str(o.referrer, 300) || undefined,
  };
}

export type LeadInput =
  | { kind: "seller"; email: string; consent: boolean; data: { brand: string; scent: string; size: string; fill: number; box: boolean; boughtInEu: true; wishPrice: number } }
  | { kind: "buyer"; email: string; consent: boolean; data: { brands: string[]; budget: string; scent: string } };

export function parseLead(body: Record<string, unknown>): { ok: true; lead: LeadInput } | { ok: false; error: string } {
  const email = str(body.email, 200).toLowerCase();
  if (!EMAIL.test(email)) return { ok: false, error: "Bitte gib eine gültige E-Mail-Adresse ein." };
  const consent = body.consent === true;
  const d = (body.data && typeof body.data === "object" ? body.data : {}) as Record<string, unknown>;

  if (body.kind === "seller") {
    const brand = str(d.brand, 80);
    const scent = str(d.scent, 120);
    if (!brand || !scent) return { ok: false, error: "Bitte gib Marke und Duft an." };
    if (d.boughtInEu !== true) return { ok: false, error: "Wir nehmen nur Flakons an, die im Handel in der EU gekauft wurden." };
    const wishPrice = Math.round(Number(d.wishPrice) || 0);
    if (wishPrice < 1 || wishPrice > MAX_PRICE_EURO) return { ok: false, error: `Bitte gib einen Wunschpreis zwischen 1 und ${MAX_PRICE_EURO} € an.` };
    const fill = Math.min(100, Math.max(10, Math.round(Number(d.fill) || 0)));
    const size = SIZES.includes(str(d.size)) ? str(d.size) : "andere";
    return {
      ok: true,
      lead: {
        kind: "seller", email, consent,
        data: { brand, scent, size, fill, box: d.box === true, boughtInEu: true, wishPrice },
      },
    };
  }
  if (body.kind === "buyer") {
    const brands = Array.isArray(d.brands) ? d.brands.map((b) => str(b)).filter((b) => BRANDS.includes(b)) : [];
    const budget = BUDGETS.includes(str(d.budget)) ? str(d.budget) : "";
    return { ok: true, lead: { kind: "buyer", email, consent, data: { brands, budget, scent: str(d.scent, 200) } } };
  }
  return { ok: false, error: "Unbekannter Eintrag." };
}
