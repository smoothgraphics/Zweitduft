/**
 * Ratgeber-Seiten (/ratgeber/[slug]). Eine neue Seite = ein neuer Eintrag.
 * Aufbau: Die ersten Sätze (short) beantworten die Frage vollständig. So können Suchmaschinen und
 * KI-Dienste die Antwort zitieren. Jede Aussage über andere Anbieter braucht eine Quelle in sources.
 * Bei einer inhaltlichen Änderung updated anpassen.
 */
import type { QA } from "@/components/Faq";
import { BATCH } from "./scents";
import { PRICING, SITE_NAME } from "./site";

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Guide = {
  slug: string;
  title: string;
  /** Title-Tag, höchstens ca. 55 Zeichen, der Name kommt dazu */
  metaTitle: string;
  description: string;
  updated: string;
  short: string;
  sections: { h: string; blocks: Block[] }[];
  faq: QA[];
  sources: { label: string; url: string }[];
  cta: { text: string; href: string; label: string };
};

const p = (text: string): Block => ({ type: "p", text });
const list = (...items: string[]): Block => ({ type: "list", items });

export const GUIDES: Guide[] = [
  {
    slug: "gebrauchtes-parfum-verkaufen",
    title: "Gebrauchtes Parfum verkaufen: Wo ist es erlaubt?",
    metaTitle: "Gebrauchtes Parfum verkaufen: Wo ist es erlaubt?",
    description: "eBay verbietet angebrochenes Parfum, Kleinanzeigen erlaubt nur leere Flakons. Die Regeln der Plattformen und die Alternativen im Überblick.",
    updated: "2026-12-23",
    short: "Auf eBay.de darfst du kein angebrochenes Parfum verkaufen. Kleinanzeigen verbietet Parfum ganz, erlaubt sind nur leere Flakons. Vinted verbietet gebrauchte Kosmetik. Es bleiben Ankauf-Dienste, die Tauschbörse von Parfumo und Marktplätze, die auf Düfte spezialisiert sind.",
    sections: [
      {
        h: "Die Regeln der Plattformen",
        blocks: [
          {
            type: "table",
            head: ["Plattform", "Angebrochenes Parfum", "Was die Regeln sagen"],
            rows: [
              ["eBay.de", "Nicht erlaubt", "Verboten sind angebrochenes Parfüm, teilweise gefüllte Flakons, Tester und umgefüllte Düfte."],
              ["Kleinanzeigen", "Nicht erlaubt", "Parfum steht auf der Liste verbotener Produkte. Ausgenommen sind leere Flakons und Factice."],
              ["Vinted", "Riskant", "Gebrauchte Kosmetika sind verboten. Parfum nennt die Hilfe-Seite nicht ausdrücklich."],
            ],
          },
          p("Die Plattformen können eine Anzeige löschen, die gegen diese Regeln verstößt. Regeln ändern sich. Lies darum vor dem Einstellen die aktuelle Fassung."),
        ],
      },
      {
        h: "Welche Wege bleiben",
        blocks: [
          list(
            "Ankauf-Dienste: Das geht schnell. Sie zahlen nach unserer Recherche etwa 25 bis 35 % vom Neupreis.",
            "Souk von Parfumo: Mitglieder der Community handeln dort direkt miteinander. Eine Prüfung des Flakons durch eine dritte Stelle gehört nicht dazu.",
            `${SITE_NAME}: Wir bauen einen Marktplatz für angebrochene Original-Flakons. Du bestimmst deinen Preis. Nach dem Verkauf prüfen wir den Flakon. Wir starten bald.`,
          ),
        ],
      },
      {
        h: "So bereitest du den Verkauf vor",
        blocks: [
          {
            type: "steps",
            items: [
              "Suche den genauen Namen und die Konzentration auf dem Etikett, zum Beispiel Eau de Parfum.",
              "Fotografiere den Flakon von allen Seiten vor einer hellen Fläche. So ist der Füllstand gut sichtbar.",
              "Fotografiere den Batch-Code auf dem Flakon und auf dem Karton.",
              "Suche den Kaufbeleg. Er zeigt Käufern, woher der Flakon stammt.",
              "Rechne den anteiligen Neupreis aus: Neupreis mal Füllstand. Das ist die Obergrenze für einen realistischen Preis.",
            ],
          },
        ],
      },
      {
        h: "Parfum richtig verschicken",
        blocks: [
          p("Parfum enthält Alkohol und gilt beim Versand als Gefahrgut. DHL lässt es innerhalb Deutschlands nur als begrenzte Menge zu, mit passender Verpackung und Kennzeichnung. Hermes schließt Parfum aus. Frag vor dem Versand beim Paketdienst nach, ob du als Privatperson verschicken darfst."),
        ],
      },
    ],
    faq: [
      { q: "Darf ich ungeöffnetes Parfum auf Kleinanzeigen verkaufen?", a: "Nein. Die Grundsätze von Kleinanzeigen nennen Parfum ohne Unterschied zwischen offen und verschlossen. Nur leere Flakons und Factice sind ausgenommen." },
      { q: "Darf ich Parfum-Tester auf eBay verkaufen?", a: "Nein. eBay nennt Kosmetik- und Parfümtester ausdrücklich als verboten." },
      { q: "Darf ich Abfüllungen verkaufen?", a: `Auf eBay ist umgefülltes Parfum verboten. Auch wir nehmen keine Abfüllungen an, weil sich die Herkunft dann nicht mehr prüfen lässt.` },
      { q: `Was kostet der Verkauf bei ${SITE_NAME}?`, a: `Eintragen ist kostenlos. Beim Verkauf behalten wir ${PRICING.commissionPercent} % Provision ein. Der Käufer zahlt ${PRICING.checkFeeEuro} € für die Prüfung.` },
    ],
    sources: [
      { label: "eBay.de: Grundsatz zu Kosmetikartikeln und Parfüms", url: "https://www.ebay.de/help/policies/prohibited-restricted-items/grundsatz-zu-kosmetikartikeln-und-parfms?id=4290" },
      { label: "Kleinanzeigen: Grundsätze", url: "https://themen.kleinanzeigen.de/policy/" },
      { label: "Vinted: Artikel, die auf Vinted nicht erlaubt sind", url: "https://www.vinted.de/help/52-mida-saad-vintedis-muua" },
      { label: "DHL: Infoblatt nationaler Gefahrgutversand (PDF)", url: "https://www.dhl.de/dam/jcr:11be2e7e-e7f6-4f59-9167-f6fb2952ce11/dhl-gefahrgutversand-infoblatt-de-072025.pdf" },
      { label: "Hermes: Ausgeschlossene Versandgüter (PDF)", url: "https://www.myhermes.de/content/pdf/ausgeschlossene_versandgueter.pdf" },
    ],
    cta: { text: "Du willst einen angebrochenen Flakon verkaufen?", href: "/verkaufen", label: "Flakon eintragen" },
  },
  {
    slug: "parfum-original-erkennen",
    title: "Parfum: Original erkennen in 7 Schritten",
    metaTitle: "Parfum Original erkennen: 7 Schritte zur Echtheit",
    description: "So prüfst du ein Parfum auf Echtheit: Herkunft, Karton, Flakon, Sprühkopf, Batch-Code und Duft. Mit den Grenzen jeder Prüfung.",
    updated: "2026-12-23",
    short: "Prüfe zuerst die Herkunft und den Kaufbeleg. Vergleiche dann Karton, Etikett, Flakon, Sprühkopf und Batch-Code mit einem sicheren Original. Teste zuletzt den Duft. Kein einzelnes Merkmal beweist die Echtheit. Auch ein passender Batch-Code reicht nicht, denn Codes lassen sich kopieren und Flakons nachfüllen.",
    sections: [
      {
        h: "Die 7 Schritte",
        blocks: [
          {
            type: "steps",
            items: [
              "Herkunft: Frag nach Händler, Kaufdatum und Kaufbeleg. Ein Preis weit unter dem üblichen Preis ist ein Warnzeichen.",
              "Karton: Achte auf Rechtschreibung, sauberen Druck und gerade Kanten.",
              "Etikett und Gravur: Schrift und Position sollen zum Original passen. Vergleiche mit Fotos auf der Seite des Herstellers.",
              "Flakon: Das Glas soll sauber verarbeitet sein. Achte auf Blasen, schiefe Kanten und eine wackelige Kappe.",
              "Sprühkopf: Er soll fest sitzen und fein zerstäuben.",
              "Batch-Code: Der Code auf Flakon und Karton soll zusammenpassen. Fehlt er oder weicht er ab, frag nach.",
              "Duft: Vergleiche auf einem Papierstreifen mit einer Probe aus dem Handel, direkt nach dem Sprühen und nach einigen Stunden.",
            ],
          },
        ],
      },
      {
        h: "Was ein Batch-Code beweist und was nicht",
        blocks: [
          p("Ein Batch-Code zeigt, zu welcher Produktion ein Flakon gehört. Er zeigt nicht, ob der Inhalt original ist. Ein Code gilt für viele Flakons und lässt sich abschreiben. Ein fehlender oder unpassender Code ist ein starkes Warnzeichen. Ein passender Code ist nur ein schwacher Beleg."),
        ],
      },
      {
        h: "Das besondere Risiko bei gebrauchten Flakons",
        blocks: [
          p("Ein echter Flakon kann nachgefüllt sein. Glas, Etikett und Code stimmen dann, aber der Inhalt nicht. Darum gehört der Vergleich von Farbe und Duft mit einem sicheren Original dazu. Ganz sicher ist nur eine Laboranalyse."),
          list("Kaufe nur mit klaren Fotos von Flakon, Boden und Karton.", "Zahle mit einer Methode, die einen Käuferschutz hat.", "Lass dir den Batch-Code vor dem Kauf zeigen."),
        ],
      },
    ],
    faq: [
      { q: "Gibt es eine Seriennummer, mit der ich mein Parfum abfragen kann?", a: "Meist nicht. Der Code auf dem Flakon ist in der Regel ein Batch-Code, keine einzelne Seriennummer. Online-Dienste lesen daraus höchstens ein ungefähres Datum." },
      { q: "Ist mein Parfum falsch, wenn der Batch-Code fehlt?", a: "Das ist nicht sicher, aber ein Warnzeichen. Der Code kann auch abgerieben sein. Prüfe dann den Karton und die anderen Merkmale besonders genau." },
      { q: `Wie prüft ${SITE_NAME} einen Flakon?`, a: "Wir prüfen Flakon, Etikett, Batch-Code, Sprühkopf, Farbe und Duftbild gegen einen Referenz-Flakon. Bei Zweifel geht der Flakon ins Labor. Eine Laboranalyse jedes Flakons machen wir nicht." },
    ],
    sources: [{ label: "Scento: Batch-Codes und ihre Grenzen", url: "https://www.scento.com/de/perfume-batch-code" }],
    cta: { text: "Du willst einen geprüften Flakon kaufen?", href: "/kaufen", label: "Wunschliste anlegen" },
  },
  {
    slug: "parfum-batch-code",
    title: "Batch-Code beim Parfum finden und lesen",
    metaTitle: "Parfum Batch-Code: finden, lesen und prüfen",
    description: "Wo steht der Batch-Code bei Creed, Chanel, Dior, Tom Ford und Xerjoff? Fundort und Muster je Marke, dazu die Grenzen von Online-Prüfern.",
    updated: "2026-12-23",
    short: "Der Batch-Code ist die Chargennummer eines Parfums. Er steht meist auf dem Boden des Flakons und unten auf dem Karton. Je nach Marke hat er 3 bis 10 Zeichen. Aus manchen Codes lässt sich das Herstellungsdatum lesen. Ein Beweis für die Echtheit ist der Code nicht.",
    sections: [
      {
        h: "Fundort und Muster je Marke",
        blocks: [
          { type: "table", head: ["Marke", "Wo steht der Code?", "Wie sieht er aus?"], rows: Object.entries(BATCH).map(([brand, b]) => [brand, b.where, b.format]) },
          p("Die Angaben sind Erfahrungswerte und keine Auskunft der Hersteller. Einzelne Flakons können abweichen."),
        ],
      },
      {
        h: "So liest du den Code",
        blocks: [
          {
            type: "steps",
            items: [
              "Dreh den Flakon um und suche eine kurze Folge aus Ziffern und Buchstaben. Gutes Licht hilft.",
              "Verwechsle den Code nicht mit dem Barcode. Der Barcode steht unter den Strichen und ist länger.",
              "Vergleiche den Code auf dem Flakon mit dem Code auf dem Karton.",
              "Gib den Code in einen Online-Prüfer ein, zum Beispiel CheckFresh. Behandle das Datum als Hinweis, nicht als Beweis.",
            ],
          },
        ],
      },
      { h: "Besonderheiten der Marken", blocks: [list(...Object.entries(BATCH).map(([brand, b]) => `${brand}: ${b.note}`))] },
    ],
    faq: [
      { q: "Kann ein Batch-Code mehrere Jahre bedeuten?", a: "Ja. Einige Marken wiederholen ihre Codes nach einigen Jahren. Bei Tom Ford steht im kurzen Code zum Beispiel nur die letzte Ziffer des Jahres." },
      { q: "Warum erkennt der Online-Prüfer meinen Code nicht?", a: "Viele Nischenmarken erklären ihre Codes nicht öffentlich. Dann kann der Prüfer nur schätzen oder findet nichts. Das allein spricht nicht gegen den Flakon." },
      { q: "Müssen Code auf Flakon und Karton gleich sein?", a: "Sie sollen zusammenpassen. Bei einzelnen Marken kann ein Zeichen abweichen. Bei zwei ganz verschiedenen Codes solltest du nachfragen." },
    ],
    sources: [
      { label: "Scento: Batch-Code-Muster je Marke", url: "https://www.scento.com/de/perfume-batch-code" },
      { label: "CheckFresh: Batch-Code-Prüfer", url: "https://www.checkfresh.com/" },
    ],
    cta: { text: "Dein Flakon hat einen lesbaren Batch-Code?", href: "/verkaufen", label: "Flakon eintragen" },
  },
  {
    slug: "parfum-haltbarkeit",
    title: "Parfum-Haltbarkeit: Wie lange hält ein offener Flakon?",
    metaTitle: "Parfum Haltbarkeit: Wie lange hält ein Flakon?",
    description: "Ein geöffnetes Parfum hält meist 3 bis 5 Jahre, bei guter Lagerung oft länger. So lagerst du richtig und erkennst einen gekippten Duft.",
    updated: "2026-12-23",
    short: "Ein geöffnetes Parfum hält als Faustregel 3 bis 5 Jahre. Dunkel und kühl gelagert hält es oft länger. Licht, Wärme und Luft verkürzen die Zeit. Riecht der Duft sauer oder muffig, ist er gekippt. Auch eine deutlich dunklere Farbe oder eine trübe Flüssigkeit sind Warnzeichen.",
    sections: [
      {
        h: "So erkennst du ein gekipptes Parfum",
        blocks: [
          list("Geruch: Der Auftakt riecht sauer, stechend, metallisch oder muffig.", "Farbe: Die Flüssigkeit ist deutlich dunkler als früher. Leichtes Nachdunkeln nach vielen Jahren ist normal.", "Flüssigkeit: Du siehst Trübung, Schlieren oder Bodensatz."),
          p("Teste zuerst auf einem Papierstreifen und nicht auf der Haut. Ein gekippter Duft kann empfindliche Haut reizen."),
        ],
      },
      {
        h: "So lagerst du Parfum richtig",
        blocks: [list("Lagere den Flakon dunkel, am besten im Originalkarton.", "Wähle einen Raum mit gleichmäßiger, kühler Temperatur. Das Bad ist zu warm und zu feucht.", "Setze die Kappe nach dem Sprühen wieder auf.", "Fülle den Duft nicht um. Dabei kommt Luft an die Flüssigkeit.")],
      },
      {
        h: "Was das für gebrauchte Flakons bedeutet",
        blocks: [p("Ein angebrochener Flakon ist nicht automatisch schlecht. Wichtig sind Alter und Lagerung. Frag beim Kauf nach dem Kaufdatum und dem Ort der Lagerung. Das Symbol mit dem offenen Tiegel auf dem Karton nennt die empfohlene Dauer nach dem Öffnen, zum Beispiel 36M für 36 Monate.")],
      },
    ],
    faq: [
      { q: "Kann man 10 Jahre altes Parfum noch verwenden?", a: "Das ist möglich, wenn der Flakon dunkel und kühl stand. Prüfe Farbe und Geruch auf einem Papierstreifen. Riecht der Duft sauer oder muffig, verwende ihn nicht mehr." },
      { q: "Gehört Parfum in den Kühlschrank?", a: "Das ist nicht nötig. Ein dunkler Schrank mit gleichmäßiger Temperatur reicht." },
      { q: "Halten alle Düfte gleich lange?", a: "Nein. Frische Zitrus-Düfte verändern sich meist schneller als warme, harzige Düfte." },
    ],
    sources: [
      { label: "parfumdreams: Haltbarkeit von Parfum", url: "https://www.parfumdreams.de/Beauty-Journal/Parfum/Parfum-Haltbarkeit" },
      { label: "Duftmoment: Kann Parfüm schlecht werden?", url: "https://duftmoment.net/ratgeber/parfum-schlecht-geworden.html" },
    ],
    cta: { text: "Du trägst einen Duft nicht mehr? Verkaufe ihn, bevor er altert.", href: "/verkaufen", label: "Flakon eintragen" },
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
