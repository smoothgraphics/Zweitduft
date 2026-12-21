/**
 * Kleine Startliste für die Duft-Suche. Freitext bleibt erlaubt, wenn ein Duft fehlt.
 * ref = Richtpreis im Handel (ml, €), Stand Dezember 2026, aus Händler- und Herstellerseiten.
 * more = weitere Größen mit gefundenem Preis, als [ml, €].
 * Düfte ohne ref: kein Preis gefunden, der Verkäufer tippt den Neupreis selbst ein.
 */
export type Fragrance = { brand: string; name: string; ref?: { ml: number; eur: number }; more?: [ml: number, eur: number][] };

const F = (brand: string, name: string, ml?: number, eur?: number, more?: [number, number][]): Fragrance => ({ brand, name, ...(ml && eur ? { ref: { ml, eur } } : {}), ...(more ? { more } : {}) });

export const FRAGRANCES: Fragrance[] = [
  F("Creed", "Aventus", 100, 330),
  F("Creed", "Aventus for Her", 75, 290),
  F("Creed", "Green Irish Tweed", 100, 320),
  F("Creed", "Silver Mountain Water", 100, 320),
  F("Creed", "Viking", 100, 320),
  F("Tom Ford", "Oud Wood", 30, 165, [[50, 203]]),
  F("Tom Ford", "Tobacco Vanille", 30, 165),
  F("Tom Ford", "Lost Cherry", 30, 220, [[50, 266]]),
  F("Tom Ford", "Ombré Leather", 100, 210),
  F("Tom Ford", "Black Orchid", 30, 97, [[100, 140]]),
  F("Tom Ford", "Neroli Portofino", 100, 358),
  F("Maison Francis Kurkdjian", "Baccarat Rouge 540", 35, 170, [[70, 265], [200, 525]]),
  F("Maison Francis Kurkdjian", "Grand Soir", 70, 255),
  F("Maison Francis Kurkdjian", "Gentle Fluidity Silver", 70, 205),
  F("Xerjoff", "Naxos", 100, 245),
  F("Xerjoff", "Erba Pura", 50, 165, [[100, 245]]),
  F("Xerjoff", "Alexandria II"),
  F("Le Labo", "Santal 33", 100, 300),
  F("Le Labo", "Another 13", 15, 90),
  F("Le Labo", "Thé Noir 29"),
  F("Byredo", "Gypsy Water", 100, 245),
  F("Byredo", "Mojave Ghost"),
  F("Byredo", "Bal d'Afrique"),
  F("Parfums de Marly", "Layton", 125, 290),
  F("Parfums de Marly", "Delina", 75, 285),
  F("Parfums de Marly", "Herod", 125, 290),
  F("Initio", "Side Effect", 90, 280, [[50, 220]]),
  F("Initio", "Oud for Greatness"),
  F("Amouage", "Interlude Man", 100, 365),
  F("Amouage", "Reflection Man"),
  F("Dior", "Sauvage", 100, 155),
  F("Dior", "Fahrenheit"),
  F("Dior", "Oud Ispahan"),
  F("Chanel", "Bleu de Chanel", 100, 148),
  F("Chanel", "Coco Mademoiselle", 100, 172),
  F("Guerlain", "Shalimar"),
  F("Kilian", "Love, Don't Be Shy"),
  F("Kilian", "Angels' Share"),
  F("Diptyque", "Philosykos", 75, 180),
  F("Diptyque", "Tam Dao", 75, 180),
  F("Frédéric Malle", "Portrait of a Lady"),
  F("Nishane", "Hacivat"),
  F("Roja Parfums", "Elysium", 100, 350),
  F("Montale", "Intense Café", 100, 135),
];

/** URL-Name eines Dufts, z. B. "creed-aventus". */
export function slugOf(f: Fragrance): string {
  return `${f.brand} ${f.name}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const findBySlug = (slug: string) => FRAGRANCES.find((f) => slugOf(f) === slug);

/**
 * Richtpreis für eine Flakongröße. Bekannte Größen kommen direkt aus der Liste (exact).
 * Sonst gilt: Größere Flakons kosten pro ml weniger, der Preis wächst etwa mit der Wurzel
 * der Größe (geprüft an Creed, Chanel, Parfums de Marly). Basis ist die nächstliegende Größe.
 */
export function refPriceFor(f: Fragrance | null, ml: number): { eur: number; exact: boolean } | null {
  if (!f?.ref || !ml) return null;
  const known: [number, number][] = [[f.ref.ml, f.ref.eur], ...(f.more ?? [])];
  const dist = (m: number) => Math.abs(Math.log(m / ml));
  const [m, eur] = known.reduce((a, b) => (dist(b[0]) < dist(a[0]) ? b : a));
  return { eur: Math.round((eur * Math.sqrt(ml / m)) / 5) * 5, exact: m === ml };
}

export const refPrice = (f: Fragrance | null, sizeLabel: string) => refPriceFor(f, parseInt(sizeLabel, 10))?.eur ?? null;
