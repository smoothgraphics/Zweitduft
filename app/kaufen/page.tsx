import type { Metadata } from "next";
import { BottleCard, Faq, FaqJsonLd, Seal, type QA } from "@/components/Blocks";
import { Footer, Header } from "@/components/Header";
import { Waitlist } from "@/components/Waitlist";
import { PRICING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Parfum Second Hand kaufen, geprüft auf Echtheit",
  description: "Gebrauchte Luxusdüfte von Creed bis Xerjoff kaufen. Angebrochene Original-Flakons, jeder vor dem Versand geprüft. Jetzt auf die Warteliste.",
  alternates: { canonical: "/kaufen" },
};

const examples = [
  { brand: "Creed", name: "Aventus EdP", meta: "100 ml · ca. 80 % voll", fill: 80 },
  { brand: "Tom Ford", name: "Oud Wood EdP", meta: "50 ml · ca. 60 % voll", fill: 60 },
  { brand: "Maison Francis Kurkdjian", name: "Baccarat Rouge 540 EdP", meta: "70 ml · ca. 45 % voll", fill: 45 },
  { brand: "Xerjoff", name: "Naxos EdP", meta: "100 ml · ca. 90 % voll", fill: 90 },
];

const faq: QA[] = [
  { q: "Ist das wirklich Original?", a: "Wir prüfen Flakon, Etikett, Batch-Code, Duftbild und Füllstand. Bei Zweifeln lassen wir im Labor prüfen. Eine vollständige Laboranalyse jedes Flakons machen wir nicht." },
  { q: "Was kostet die Prüfung?", a: `${PRICING.checkFeeEuro} € pro Flakon, zahlt der Käufer. Wenn etwas nicht stimmt, bekommst du alles zurück.` },
  { q: "Kostet die Warteliste etwas?", a: "Nein. Die Warteliste ist kostenlos und unverbindlich." },
  { q: "Wann startet ihr?", a: "Bald. Auf der Warteliste erfährst du es zuerst." },
];

export default function Kaufen() {
  return (
    <>
      <Header cta={{ href: "#warteliste", label: "Auf die Warteliste" }} />
      <main>
        <section className="hero">
          <div className="wrap hero__in">
            <div className="hero__text stack">
              <span className="pill">Bald in Deutschland · Warteliste offen</span>
              <h1>Luxusdüfte gebraucht kaufen. Geprüft statt gehofft.</h1>
              <p className="lead">Angebrochene Original-Flakons von Creed bis Xerjoff. Jeder Flakon geht vor dem Versand durch unsere Prüfung.</p>
              <Seal />
              <a href="#warteliste" className="btn btn--primary" style={{ alignSelf: "flex-start" }}>Auf die Warteliste</a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap stack">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end" }}>
              <h2>So sehen Angebote aus</h2>
              <span className="small" style={{ color: "var(--ink-3)" }}>Beispiele, noch keine echten Angebote</span>
            </div>
            <div className="grid-auto">{examples.map((e) => <BottleCard key={e.name} {...e} />)}</div>
          </div>
        </section>

        <section className="section section--ground">
          <div className="wrap trust">
            <div className="stack-s"><h3>Was wir prüfen</h3><p className="muted">Flakon, Etikett, Batch-Code, Duftbild, Füllstand und Farbe.</p></div>
            <div className="stack-s"><h3>Was wir nicht prüfen</h3><p className="muted">Keine Laboranalyse jedes Flakons. Das sagen wir offen.</p></div>
            <div className="stack-s"><h3>Wenn etwas nicht stimmt</h3><p className="muted">Du bekommst dein Geld zurück, auch die Prüfgebühr von {PRICING.checkFeeEuro} €.</p></div>
          </div>
        </section>

        <section id="warteliste" className="section">
          <div className="wrap stack" style={{ maxWidth: 720 }}>
            <h2>Sichere dir deinen Platz</h2>
            <p className="lead" style={{ fontSize: 17 }}>Wir melden uns, sobald die ersten geprüften Flakons online sind.</p>
            <Waitlist />
          </div>
        </section>

        <section className="section section--ground">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <h2 style={{ marginBottom: 16 }}>Häufige Fragen</h2>
            <Faq items={faq} />
          </div>
        </section>
        <FaqJsonLd items={faq} />
      </main>
      <Footer />
    </>
  );
}
