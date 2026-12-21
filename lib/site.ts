export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "[Name]";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Zielpreise (Vorschlag, noch nicht bestätigt). An einer Stelle, damit Texte konsistent bleiben. */
export const PRICING = {
  sellerSharePercent: 50,
  buyerSharePercent: 60,
  commissionPercent: 15,
  checkFeeEuro: 9,
  minValueEuro: 60,
};

export const BRANDS = ["Creed", "Tom Ford", "MFK", "Xerjoff", "Parfums de Marly", "Le Labo", "Byredo", "Dior", "Andere"];
export const BUDGETS = ["bis 50 €", "50–100 €", "100–200 €", "über 200 €"];
export const SIZES = ["30 ml", "35 ml", "50 ml", "70 ml", "75 ml", "90 ml", "100 ml", "125 ml", "andere"];
