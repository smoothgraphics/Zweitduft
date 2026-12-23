export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Zweitduft";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Echte Website auf Vercel. Dort dürfen Formulare ohne Datenbank oder Mail-Versand nicht „erfolgreich“ sein. */
export const IS_LIVE = process.env.VERCEL_ENV === "production";

/** Betreiber für Impressum, Datenschutz und E-Mails. Vor dem Livegang ausfüllen. */
export const LEGAL = {
  name: "[Vor- und Nachname / Firma]",
  street: "[Straße und Hausnummer]",
  city: "[PLZ Ort]",
  email: "[E-Mail-Adresse]",
};

/**
 * Unser Verdienst pro Verkauf. Den Preis selbst legt der Verkäufer fest, wir geben keinen vor.
 * Käufer zahlen zusätzlich die Prüfgebühr, Verkäufer die Provision vom Verkaufspreis.
 */
export const PRICING = {
  commissionPercent: 15,
  checkFeeEuro: 9,
};

/** Auszahlung an den Verkäufer nach Abzug der Provision, in ganzen Euro. */
export const payout = (price: number) => Math.round((price * (100 - PRICING.commissionPercent)) / 100);

export const MAX_PRICE_EURO = 5000;

export const BRANDS = ["Creed", "Tom Ford", "MFK", "Xerjoff", "Parfums de Marly", "Le Labo", "Byredo", "Dior", "Andere"];
export const BUDGETS = ["bis 50 €", "50–100 €", "100–200 €", "über 200 €"];
export const SIZES = ["30 ml", "35 ml", "50 ml", "70 ml", "75 ml", "90 ml", "100 ml", "125 ml", "andere"];
