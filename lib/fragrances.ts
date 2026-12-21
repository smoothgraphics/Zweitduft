/** Kleine Startliste für die Duft-Suche. Freitext bleibt erlaubt, wenn ein Duft fehlt. */
export type Fragrance = { brand: string; name: string };

export const FRAGRANCES: Fragrance[] = [
  ["Creed", "Aventus"], ["Creed", "Aventus for Her"], ["Creed", "Green Irish Tweed"], ["Creed", "Silver Mountain Water"], ["Creed", "Viking"],
  ["Tom Ford", "Oud Wood"], ["Tom Ford", "Tobacco Vanille"], ["Tom Ford", "Lost Cherry"], ["Tom Ford", "Ombré Leather"], ["Tom Ford", "Black Orchid"], ["Tom Ford", "Neroli Portofino"],
  ["Maison Francis Kurkdjian", "Baccarat Rouge 540"], ["Maison Francis Kurkdjian", "Grand Soir"], ["Maison Francis Kurkdjian", "Gentle Fluidity Silver"],
  ["Xerjoff", "Naxos"], ["Xerjoff", "Erba Pura"], ["Xerjoff", "Alexandria II"],
  ["Le Labo", "Santal 33"], ["Le Labo", "Another 13"], ["Le Labo", "Thé Noir 29"],
  ["Byredo", "Gypsy Water"], ["Byredo", "Mojave Ghost"], ["Byredo", "Bal d'Afrique"],
  ["Parfums de Marly", "Layton"], ["Parfums de Marly", "Delina"], ["Parfums de Marly", "Herod"],
  ["Initio", "Side Effect"], ["Initio", "Oud for Greatness"],
  ["Amouage", "Interlude Man"], ["Amouage", "Reflection Man"],
  ["Dior", "Sauvage"], ["Dior", "Fahrenheit"], ["Dior", "Oud Ispahan"],
  ["Chanel", "Bleu de Chanel"], ["Chanel", "Coco Mademoiselle"],
  ["Guerlain", "Shalimar"], ["Kilian", "Love, Don't Be Shy"], ["Kilian", "Angels' Share"],
  ["Diptyque", "Philosykos"], ["Diptyque", "Tam Dao"], ["Frédéric Malle", "Portrait of a Lady"],
  ["Nishane", "Hacivat"], ["Roja Parfums", "Elysium"], ["Montale", "Intense Café"],
].map(([brand, name]) => ({ brand, name }));
