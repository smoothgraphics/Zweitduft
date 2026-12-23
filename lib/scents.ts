/**
 * Inhalte der Duft-Seiten (/duft/[slug]). Eine neue Seite = ein neuer Eintrag in RAW.
 * Der slug muss zu einem Duft mit Richtpreis in lib/fragrances.ts passen, sonst bricht der Build ab.
 *
 * Quellen (Stand 21.12.2026): Duftnoten, Jahr und Parfümeur von parfumo.com, nstperfume.com, Wikipedia,
 * Hersteller- und Händlerseiten. Batch-Code-Muster von scento.com (keine Herstellerangabe, darum
 * vorsichtig formuliert). Reihenfolge nach Sistrix-Suchvolumen des Duftnamens in Deutschland.
 *
 * Diese Seiten können Ziel von Google-Anzeigen sein. Darum hier keine Wörter wie „Fake“,
 * „Replica“ oder „Fälschung“ neben Markennamen verwenden.
 */
import { findBySlug, type Fragrance } from "./fragrances";

type Notes = { top: string[]; heart: string[]; base: string[] } | { all: string[] };

type Raw = {
  slug: string;
  /** Flakongröße für die Preistabelle */
  ml: number;
  concentration: string;
  year?: string;
  perfumer?: string;
  notes: Notes;
  /** Einleitung im Hero, 1–2 Sätze */
  lead: string;
  /** Wie riecht der Duft */
  character: string;
  /** Ähnlich benannte Versionen: der häufigste Fehler beim Kauf und Verkauf */
  versions: string;
  /** Duftspezifische Frage für die FAQ */
  faq: { q: string; a: string };
  related: string[];
};

export type Scent = Raw & { fragrance: Fragrance };

const RAW: Raw[] = [
  {
    slug: "dior-sauvage", ml: 100, concentration: "Eau de Parfum", perfumer: "François Demachy",
    notes: { all: ["Bergamotte", "Sichuanpfeffer", "Rosa Pfeffer", "Muskatnuss", "Ambroxan", "Vanille", "Patchouli"] },
    lead: "Sauvage hat für 100 ml Eau de Parfum einen Listenpreis von 155 €. Händler verkaufen den Duft oft deutlich günstiger. Das zählt auch für den Gebrauchtpreis.",
    character: "Sauvage beginnt mit Bergamotte und Pfeffer. Ambroxan gibt dem Duft seine klare, holzige Wirkung. Im Eau de Parfum macht Vanille die Basis weicher.",
    versions: "Es gibt vier Versionen: Eau de Toilette, Eau de Parfum, Parfum und Elixir. Eau Sauvage ist ein anderer, viel älterer Duft. Die Tabelle gilt für das Eau de Parfum.",
    faq: { q: "Warum ist der Gebrauchtpreis bei Sauvage niedriger als gedacht?", a: "Der Listenpreis liegt bei 155 € für 100 ml. Im Dezember 2026 gab es den Flakon neu aber schon für unter 100 €. Orientiere dich darum am aktuellen Neupreis und nicht am Listenpreis." },
    related: ["chanel-bleu-de-chanel", "creed-aventus", "tom-ford-ombre-leather"],
  },
  {
    slug: "creed-aventus", ml: 100, concentration: "Eau de Parfum", year: "2010", perfumer: "Jean-Christophe Hérault",
    notes: { top: ["Bergamotte", "Apfel", "Schwarze Johannisbeere", "Zitrone", "Rosa Pfeffer"], heart: ["Ananas", "Patchouli", "Jasmin"], base: ["Birke", "Ambra", "Zedernholz", "Moschus", "Eichenmoos"] },
    lead: "Aventus kostet neu rund 330 € für 100 ml. Ein angebrochener Flakon ist darum für Käufer und Verkäufer interessant.",
    character: "Aventus verbindet eine fruchtige Ananas-Note mit rauchiger Birke. Fans vergleichen einzelne Chargen miteinander. Der Batch-Code ist bei diesem Duft deshalb auch ein Verkaufsargument.",
    versions: "Aventus for Her, Aventus Cologne und Absolu Aventus sind eigene Düfte mit eigenen Preisen. Prüfe den genauen Namen auf Etikett und Karton.",
    faq: { q: "Ist eine bestimmte Aventus-Charge mehr wert?", a: "Manche Sammler zahlen für einzelne Chargen mehr. Nenne den Batch-Code darum in deinem Angebot." },
    related: ["parfums-de-marly-layton", "chanel-bleu-de-chanel", "xerjoff-naxos"],
  },
  {
    slug: "maison-francis-kurkdjian-baccarat-rouge-540", ml: 70, concentration: "Eau de Parfum", year: "2015 (limitierte Edition 2014)", perfumer: "Francis Kurkdjian",
    notes: { all: ["Safran", "Jasmin", "Ambra", "Zedernholz"] },
    lead: "Baccarat Rouge 540 kostet neu rund 265 € für 70 ml. Gebraucht zahlst du nur für den Inhalt, der noch im Flakon ist.",
    character: "Der Duft kommt mit wenigen Noten aus: Safran und Jasmin treffen auf Ambra und Zedernholz. Der Name nennt die 540 Grad, bei denen das rote Baccarat-Kristall entsteht. Der Duft entstand zum 250. Jubiläum von Baccarat.",
    versions: "Es gibt ein Eau de Parfum und ein Extrait de Parfum. Das Extrait ist stärker konzentriert und steckt in einem roten Flakon. Unsere Preistabelle gilt nur für das Eau de Parfum.",
    faq: { q: "Eau de Parfum oder Extrait: Woran erkenne ich den Unterschied?", a: "Das Extrait steckt in einem roten Glasflakon, das Eau de Parfum in einem klaren. Die Bezeichnung steht auch auf Etikett und Karton. Gib beim Eintrag die genaue Version an." },
    related: ["maison-francis-kurkdjian-grand-soir", "tom-ford-lost-cherry", "xerjoff-erba-pura"],
  },
  {
    slug: "xerjoff-naxos", ml: 100, concentration: "Eau de Parfum", year: "2015",
    notes: { top: ["Bergamotte", "Zitrone", "Lavendel"], heart: ["Jasmin Sambac", "Zimt", "Honig", "Kaschmirholz"], base: ["Tabakblatt", "Tonkabohne", "Vanille"] },
    lead: "Naxos kostet neu rund 245 € für 100 ml. Wenn du den süßen Tabakduft nur selten trägst, kannst du den Rest des Flakons weitergeben.",
    character: "Naxos beginnt frisch mit Zitrone und Lavendel. Danach kommen Honig und Zimt. Am Ende bleiben Tabak, Tonkabohne und Vanille.",
    versions: "Naxos heißt auf manchen Seiten auch „XJ 1861 Naxos“. Gemeint ist derselbe Duft aus der Reihe 1861.",
    faq: { q: "Passt Naxos nur in den Winter?", a: "Honig, Tabak und Vanille wirken warm und süß. Das passt gut zu kühlem Wetter. Eine feste Regel gibt es aber nicht." },
    related: ["xerjoff-erba-pura", "tom-ford-tobacco-vanille", "initio-side-effect"],
  },
  {
    slug: "xerjoff-erba-pura", ml: 100, concentration: "Eau de Parfum",
    notes: { top: ["Sizilianische Orange", "Sizilianische Zitrone", "Kalabrische Bergamotte"], heart: ["Mediterrane Früchte"], base: ["Weißer Moschus", "Ambra", "Madagaskar-Vanille"] },
    lead: "Erba Pura kostet neu rund 245 € für 100 ml. Mit einem angebrochenen Flakon testest du den fruchtigen Duft für weniger Geld.",
    character: "Erba Pura setzt auf Orange, Zitrone und einen ganzen Korb Früchte. Weißer Moschus, Ambra und Vanille geben dem Duft eine süße Basis.",
    versions: "Erba Gold ist ein eigener Duft. Erba Pura gibt es mit 50 ml und 100 ml. Im Handel steht der Duft je nach Shop unter „V“ oder „Vibe“.",
    faq: { q: "Lohnt sich der Verkauf auch bei 50 ml?", a: "Ein 50-ml-Flakon kostet neu rund 165 €. Rechne die Provision und die Prüfgebühr mit ein. Je voller der Flakon ist, desto eher lohnt sich der Verkauf." },
    related: ["xerjoff-naxos", "maison-francis-kurkdjian-baccarat-rouge-540", "tom-ford-lost-cherry"],
  },
  {
    slug: "chanel-bleu-de-chanel", ml: 100, concentration: "Eau de Parfum", year: "2014 (Eau de Toilette 2010)", perfumer: "Jacques Polge",
    notes: { top: ["Zitrone", "Minze", "Rosa Pfeffer", "Grapefruit"], heart: ["Ingwer", "Muskatnuss", "Jasmin"], base: ["Labdanum", "Sandelholz", "Patchouli", "Vetiver", "Weihrauch", "Zedernholz", "Weißer Moschus"] },
    lead: "Bleu de Chanel kostet neu rund 150 € für 100 ml. Ein Weiterverkauf lohnt sich vor allem bei fast vollen Flakons.",
    character: "Bleu de Chanel startet frisch mit Zitrone, Minze und Grapefruit. Ingwer und Muskatnuss bringen Würze. Hölzer und Weihrauch bilden die Basis.",
    versions: "Es gibt drei Versionen: Eau de Toilette (2010), Eau de Parfum (2014) und Parfum (2018). Die Preistabelle gilt für das Eau de Parfum.",
    faq: { q: "Welche Version von Bleu de Chanel habe ich?", a: "Die Version steht auf dem Etikett und auf dem Karton: Eau de Toilette, Eau de Parfum oder Parfum. Die drei Versionen haben verschiedene Neupreise." },
    related: ["chanel-coco-mademoiselle", "creed-aventus", "parfums-de-marly-layton"],
  },
  {
    slug: "tom-ford-lost-cherry", ml: 50, concentration: "Eau de Parfum", year: "2018", perfumer: "Louise Turner",
    notes: { top: ["Schwarzkirsche", "Kirschlikör", "Bittermandel"], heart: ["Sauerkirsche", "Türkische Rose", "Jasmin Sambac"], base: ["Perubalsam", "Tonkabohne", "Sandelholz", "Vetiver", "Zedernholz"] },
    lead: "Lost Cherry kostet neu rund 265 € für nur 50 ml. Pro Milliliter gehört der Duft zu den teuersten auf dieser Seite.",
    character: "Lost Cherry riecht nach Schwarzkirsche, Kirschlikör und Bittermandel. Rose und Jasmin liegen in der Mitte. Perubalsam und Tonkabohne machen den Duft süß und dicht.",
    versions: "Electric Cherry und Cherry Smoke sind eigene Düfte aus dem Jahr 2023. Prüfe den Namen auf dem Etikett.",
    faq: { q: "Wie viel ist ein 30-ml-Flakon Lost Cherry wert?", a: "30 ml kosten neu rund 220 €. Pro Milliliter ist die kleine Größe also teurer. Bei halbem Füllstand steckt noch Duft für etwa 110 € im Flakon." },
    related: ["tom-ford-tobacco-vanille", "tom-ford-black-orchid", "maison-francis-kurkdjian-baccarat-rouge-540"],
  },
  {
    slug: "tom-ford-tobacco-vanille", ml: 50, concentration: "Eau de Parfum", year: "2007",
    notes: { all: ["Tabak", "Vanille", "Ingwer", "Tonkabohne", "Kakao", "Trockenfrüchte", "Harze"] },
    lead: "Tobacco Vanille ist seit 2007 im Handel. 50 ml kosten neu je nach Händler etwa 180 bis 275 €.",
    character: "Tabak und Vanille geben dem Duft den Namen. Dazu kommen Ingwer, Kakao, Tonkabohne und Trockenfrüchte. Das Ergebnis ist süß, würzig und schwer.",
    versions: "Den Duft gibt es unter anderem mit 30, 50 und 100 ml. Die Preise der Händler liegen weit auseinander. Vergleiche den aktuellen Neupreis, bevor du deinen Preis festlegst.",
    faq: { q: "Kann ich am Batch-Code die Rezeptur erkennen?", a: "Nein. Der Code zeigt nur, wann der Flakon ungefähr hergestellt wurde. Über die Rezeptur sagt er nichts." },
    related: ["xerjoff-naxos", "initio-side-effect", "tom-ford-oud-wood"],
  },
  {
    slug: "initio-side-effect", ml: 90, concentration: "Eau de Parfum", year: "2016",
    notes: { all: ["Rum", "Tabak", "Zimt", "Vanille", "Safran", "Sandelholz", "Hedion"] },
    lead: "Side Effect kostet neu 280 € für 90 ml und 220 € für 50 ml. Der große Flakon ist pro Milliliter deutlich günstiger.",
    character: "Rum, Tabak und Zimt bestimmen den Duft. Vanille macht ihn süß. Safran und Sandelholz geben Tiefe.",
    versions: "Side Effect gibt es mit 50 ml und 90 ml. Gib die Größe beim Eintrag genau an, denn der Preis pro Milliliter ist verschieden.",
    faq: { q: "Was ist mit Side Effect vergleichbar?", a: "Tabak und Vanille findest du auch in Tobacco Vanille von Tom Ford und in Naxos von Xerjoff. Side Effect unterscheidet sich durch die Rum-Note." },
    related: ["tom-ford-tobacco-vanille", "xerjoff-naxos", "maison-francis-kurkdjian-grand-soir"],
  },
  {
    slug: "tom-ford-ombre-leather", ml: 100, concentration: "Eau de Parfum", year: "2018",
    notes: { top: ["Kardamom", "Jasmin Sambac", "Safran"], heart: ["Schwarzes Leder", "Patchouli", "Vetiver"], base: ["Ambra", "Weißes Moos"] },
    lead: "Ombré Leather kostet neu rund 210 € für 100 ml. Der Lederduft ist günstiger als viele andere Düfte von Tom Ford.",
    character: "Schwarzes Leder steht im Zentrum. Kardamom und Safran öffnen den Duft. Patchouli, Vetiver und Ambra halten ihn trocken und dunkel.",
    versions: "Neben dem Eau de Parfum von 2018 gibt es ein Parfum und die ältere Version Ombré Leather 16. Unsere Preise gelten für das Eau de Parfum.",
    faq: { q: "Was ist der Unterschied zu Ombré Leather 16?", a: "Ombré Leather 16 ist die frühere Version. Seit 2018 gibt es das heutige Eau de Parfum. Gib beim Eintrag an, welche Version du hast." },
    related: ["tom-ford-oud-wood", "tom-ford-black-orchid", "le-labo-santal-33"],
  },
  {
    slug: "tom-ford-oud-wood", ml: 50, concentration: "Eau de Parfum", year: "2007", perfumer: "Richard Herpin",
    notes: { all: ["Oud", "Rosenholz", "Kardamom", "Sichuanpfeffer", "Sandelholz", "Vetiver", "Tonkabohne", "Ambra"] },
    lead: "Oud Wood kostet neu rund 205 € für 50 ml. Ein geprüfter, angebrochener Flakon ist ein günstiger Einstieg in Oud-Düfte.",
    character: "Oud Wood beginnt mit Rosenholz und Kardamom. Danach folgen Oud, Sandelholz und Vetiver. Tonkabohne und Ambra machen den Duft weich.",
    versions: "Es gibt Oud Wood als Eau de Parfum und als Parfum. Die Preistabelle gilt für das Eau de Parfum mit 50 ml.",
    faq: { q: "Riecht Oud Wood stark nach Oud?", a: "Oud ist nur eine von mehreren Holznoten. Rosenholz, Sandelholz und Kardamom sind ebenso wichtig. Der Duft wirkt darum weicher als ein reiner Oud-Duft." },
    related: ["le-labo-santal-33", "tom-ford-ombre-leather", "tom-ford-tobacco-vanille"],
  },
  {
    slug: "tom-ford-black-orchid", ml: 100, concentration: "Eau de Parfum", year: "2006", perfumer: "David Apel und Pierre Negrin",
    notes: { top: ["Schwarze Trüffel", "Bitterorange", "Ylang-Ylang", "Bergamotte"], heart: ["Schwarze Orchidee", "Schwarze Pflaume", "Rum"], base: ["Patchouli", "Vanille"] },
    lead: "Black Orchid bekommst du neu für rund 140 € für 100 ml. Je voller der Flakon ist, desto eher lohnt sich der Verkauf.",
    character: "Black Orchid ist dunkel und üppig. Trüffel und Ylang-Ylang treffen auf Pflaume und Rum. Patchouli und Vanille bilden die Basis.",
    versions: "Es gibt Black Orchid als Eau de Parfum und als Parfum. Prüfe die Bezeichnung auf dem Karton. Die Preistabelle gilt für das Eau de Parfum.",
    faq: { q: "Lohnt sich der Verkauf eines halb vollen Flakons?", a: "Das hängt von deinem Preis ab. In einem halb vollen Flakon mit 100 ml steckt noch Duft für rund 70 €. Nach Abzug der Provision bleibt weniger übrig als bei teureren Düften." },
    related: ["tom-ford-lost-cherry", "tom-ford-ombre-leather", "chanel-coco-mademoiselle"],
  },
  {
    slug: "chanel-coco-mademoiselle", ml: 100, concentration: "Eau de Parfum", year: "2001", perfumer: "Jacques Polge",
    notes: { top: ["Orange", "Bergamotte", "Mandarine"], heart: ["Rose", "Jasmin", "Ylang-Ylang", "Mimose", "Iris"], base: ["Patchouli", "Vetiver", "Vanille", "Weißer Moschus", "Opoponax", "Tonkabohne"] },
    lead: "Coco Mademoiselle kostet neu rund 170 € für 100 ml. Passt ein Geschenk nicht zu deinem Geschmack, kannst du den Flakon verkaufen.",
    character: "Orange und Bergamotte machen den Auftakt frisch. Rose und Jasmin stehen in der Mitte. Patchouli und Vanille geben dem Duft Halt.",
    versions: "Coco von Chanel ist ein anderer Duft. Auch bei Coco Mademoiselle gibt es mehrere Konzentrationen. Die Preistabelle gilt für das Eau de Parfum.",
    faq: { q: "Kann ich ein ungeöffnetes Geschenk verkaufen?", a: "Ja, wenn der Flakon aus dem Handel in der EU stammt. Wähle im Formular 100 % Füllstand." },
    related: ["chanel-bleu-de-chanel", "tom-ford-black-orchid", "maison-francis-kurkdjian-baccarat-rouge-540"],
  },
  {
    slug: "maison-francis-kurkdjian-grand-soir", ml: 70, concentration: "Eau de Parfum", year: "2016", perfumer: "Francis Kurkdjian",
    notes: { all: ["Labdanum", "Benzoe", "Ambra", "Tonkabohne", "Vanille"] },
    lead: "Grand Soir kostet neu rund 255 € für 70 ml. Ein angebrochener Flakon kostet je nach Füllstand deutlich weniger.",
    character: "Grand Soir ist ein klassischer Ambra-Duft. Labdanum und Benzoe wirken harzig und warm. Tonkabohne und Vanille machen ihn weich.",
    versions: "Der Duft ist mit 70 ml und 200 ml im Handel. Baccarat Rouge 540 kommt aus demselben Haus, riecht aber deutlich anders.",
    faq: { q: "Verändert sich ein Ambra-Duft im angebrochenen Flakon?", a: "Licht, Wärme und Luft verändern jeden Duft mit der Zeit. Lagere den Flakon kühl und dunkel. Wir vergleichen Farbe und Duftbild mit einem Referenz-Flakon." },
    related: ["maison-francis-kurkdjian-baccarat-rouge-540", "initio-side-effect", "tom-ford-tobacco-vanille"],
  },
  {
    slug: "parfums-de-marly-layton", ml: 125, concentration: "Eau de Parfum", year: "2016",
    notes: { all: ["Apfel", "Mandarine", "Lavendel", "Veilchen", "Jasmin", "Geranie", "Kardamom", "Pfeffer", "Guajakholz", "Sandelholz", "Patchouli", "Vanille"] },
    lead: "Layton kostet neu rund 290 € für 125 ml. Auch ein halb voller Flakon enthält noch mehr als 60 ml.",
    character: "Layton verbindet Apfel und Lavendel mit Vanille. Kardamom und Pfeffer geben Würze. Guajakholz und Sandelholz machen den Duft rund.",
    versions: "Layton Exclusif ist ein eigener Duft aus dem Jahr 2017. Layton selbst gibt es mit 75 ml und 125 ml.",
    faq: { q: "Was ist der Unterschied zwischen Layton und Layton Exclusif?", a: "Layton kam 2016 heraus, Layton Exclusif folgte 2017 als eigener Duft. Beide haben eigene Preise. Diese Seite gilt nur für Layton." },
    related: ["creed-aventus", "chanel-bleu-de-chanel", "xerjoff-naxos"],
  },
  {
    slug: "le-labo-santal-33", ml: 100, concentration: "Eau de Parfum", year: "2011", perfumer: "Frank Voelkl",
    notes: { all: ["Sandelholz", "Zedernholz", "Kardamom", "Iris", "Veilchen", "Ambrox", "Leder"] },
    lead: "Santal 33 kostet neu rund 300 € für 100 ml. Ein persönliches Etikett ist bei Le Labo normal und kein Grund gegen den Verkauf.",
    character: "Santal 33 ist trocken und holzig. Sandelholz und Zeder stehen im Mittelpunkt. Kardamom, Iris, Veilchen und Leder geben dem Duft sein eigenes Profil.",
    versions: "Santal 26 ist eine Raumduft-Linie aus Kerze und Raumspray, kein Parfum. Von Santal 33 gibt es auch andere Pflegeprodukte. Wir nehmen nur das Eau de Parfum.",
    faq: { q: "Kann ich einen Flakon mit meinem Namen auf dem Etikett verkaufen?", a: "Ja. Le Labo druckt auf Wunsch einen eigenen Text auf das Etikett. Schreib den Text in dein Angebot, damit Käufer es vorher wissen." },
    related: ["tom-ford-oud-wood", "tom-ford-ombre-leather", "maison-francis-kurkdjian-grand-soir"],
  },
];

export const SCENTS: Scent[] = RAW.map((r) => {
  const fragrance = findBySlug(r.slug);
  if (!fragrance?.ref) throw new Error(`Duft-Seite ${r.slug}: kein Duft mit Richtpreis in lib/fragrances.ts`);
  for (const rel of r.related) if (!RAW.some((x) => x.slug === rel)) throw new Error(`Duft-Seite ${r.slug}: ${rel} fehlt`);
  return { ...r, fragrance };
});

export const scentBySlug = (slug: string) => SCENTS.find((s) => s.slug === slug);

/** Hinweise zum Batch-Code je Marke. where = Fundort, format = übliches Muster, note = Besonderheit. */
export const BATCH: Record<string, { where: string; format: string; note: string }> = {
  Creed: { where: "Flakonboden und untere Lasche des Kartons", format: "5 bis 10 Zeichen, z. B. A4220M01. Neuere Flakons: F und sechs Ziffern", note: "Bei älteren Codes stehen Jahr und Monat im Code. Bei den neueren F-Codes ist das nicht so." },
  "Maison Francis Kurkdjian": { where: "Flakonboden und Innenlasche des Kartons", format: "Meist 5 Ziffern, teils mit Buchstabe, z. B. S22070", note: "Der Hersteller erklärt den Code nicht öffentlich. Ein Datum aus Online-Prüfern ist nur eine Schätzung." },
  Xerjoff: { where: "Flakonboden und untere Lasche des Kartons", format: "Meist 6 Zeichen", note: "Der Hersteller erklärt den Code nicht öffentlich. Ein Datum aus Online-Prüfern ist nur eine Schätzung." },
  Dior: { where: "Meist Flakonboden und Karton", format: "4 Zeichen, z. B. 1L01", note: "Im Code stehen Jahr und Monat. Vom Jahr steht dort nur eine Ziffer." },
  Chanel: { where: "Flakonboden und untere Lasche des Kartons", format: "4 Ziffern, z. B. 8302", note: "Die Codes wiederholen sich nach einigen Jahren. Ein Code kann also zu mehreren Jahrgängen passen." },
  "Tom Ford": { where: "Flakonboden, bei kleinen Flakons am Sprühkopf, und untere Lasche des Kartons", format: "3 Zeichen, z. B. A47. Neuere Flakons: 8 Zeichen", note: "Im kurzen Code steht nur die letzte Ziffer des Jahres. Er kann also zu mehreren Jahrzehnten passen." },
  Initio: { where: "Meist Flakonboden und Karton", format: "Kein öffentlich bekanntes Muster", note: "Wichtig ist, dass der Code auf Flakon und Karton zusammenpasst." },
  "Parfums de Marly": { where: "Flakonboden und untere Lasche des Kartons", format: "6 bis 9 Zeichen, z. B. 949902", note: "Der Hersteller erklärt den Code nicht öffentlich. Ein Datum aus Online-Prüfern ist nur eine Schätzung." },
  "Le Labo": { where: "Meist Flakonboden und Karton", format: "Kein öffentlich bekanntes Muster", note: "Das Etikett kann einen persönlichen Text tragen. Ohne eigenen Text steht dort „For: You“." },
};
