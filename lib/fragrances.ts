/**
 * Kleine Startliste für die Duft-Suche. Freitext bleibt erlaubt, wenn ein Duft fehlt.
 * ref = Richtpreis im Handel (ml, €), Stand Dezember 2026, aus Händler- und Herstellerseiten.
 * Düfte ohne ref: kein Preis gefunden, der Verkäufer tippt den Neupreis selbst ein.
 */
export type Fragrance = { brand: string; name: string; ref?: { ml: number; eur: number } };

const F = (brand: string, name: string, ml?: number, eur?: number): Fragrance => ({ brand, name, ...(ml && eur ? { ref: { ml, eur } } : {}) });

export const FRAGRANCES: Fragrance[] = [
  F("Creed", "Aventus", 100, 330),
  F("Creed", "Aventus for Her", 75, 290),
  F("Creed", "Green Irish Tweed", 100, 320),
  F("Creed", "Silver Mountain Water", 100, 320),
  F("Creed", "Viking", 100, 320),
  F("Tom Ford", "Oud Wood", 30, 165),
  F("Tom Ford", "Tobacco Vanille", 30, 165),
  F("Tom Ford", "Lost Cherry", 30, 220),
  F("Tom Ford", "Ombré Leather", 100, 210),
  F("Tom Ford", "Black Orchid", 30, 97),
  F("Tom Ford", "Neroli Portofino", 100, 358),
  F("Maison Francis Kurkdjian", "Baccarat Rouge 540", 35, 170),
  F("Maison Francis Kurkdjian", "Grand Soir", 70, 255),
  F("Maison Francis Kurkdjian", "Gentle Fluidity Silver", 70, 205),
  F("Xerjoff", "Naxos", 100, 245),
  F("Xerjoff", "Erba Pura", 50, 165),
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
  F("Initio", "Side Effect", 90, 280),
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

/**
 * Richtpreis für eine andere Flakongröße. Größere Flakons kosten pro ml weniger:
 * der Preis wächst etwa mit der Wurzel der Größe (geprüft an Creed, Chanel, Parfums de Marly).
 */
export function refPrice(f: Fragrance | null, sizeLabel: string): number | null {
  const ml = parseInt(sizeLabel, 10);
  if (!f?.ref || !ml) return null;
  return Math.round((f.ref.eur * Math.sqrt(ml / f.ref.ml)) / 5) * 5;
}
