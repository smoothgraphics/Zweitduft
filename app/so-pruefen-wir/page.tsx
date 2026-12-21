import type { Metadata } from "next";
import Link from "next/link";
import { Faq, FaqJsonLd, Seal, type QA } from "@/components/Blocks";
import { Footer, Header } from "@/components/Header";
import { PRICING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Parfum auf Echtheit prüfen: So arbeiten wir",
  description: "So prüfen wir gebrauchte Parfums auf Echtheit: Fotos, Batch-Code, Flakon, Duftbild und bei Zweifel Laboranalyse. Offen erklärt, mit Grenzen.",
  alternates: { canonical: "/so-pruefen-wir" },
};

const steps = [
  { title: "Online-Vorprüfung", text: "Der Verkäufer lädt Pflichtfotos hoch: Flakon von allen Seiten, Boden mit Batch-Code, Sprühkopf und Karton. Wir gleichen den Batch-Code mit dem Hersteller-Muster ab." },
  { title: "Prüfung in unserem Prüfzentrum", text: "Der Flakon kommt zu uns. Wir prüfen Glas, Gravuren, Etikett, Sprühkopf und Verschluss. Wir vergleichen Farbe und Duftbild mit einem Referenz-Flakon. Wir messen den Füllstand." },
  { title: "Laboranalyse bei Zweifel", text: "Bei Zweifeln, bei sehr hohem Wert und als Stichprobe geht der Flakon ins Labor. Dort vergleicht ein Gaschromatograph den Inhalt mit einem Original." },
  { title: "Prüfprotokoll und Siegel", text: "Jeder geprüfte Flakon bekommt ein Prüfprotokoll mit Fotos und das Siegel „Flakon und Duftbild geprüft“. Erst dann geht er an den Käufer." },
];

const faq: QA[] = [
  { q: "Wie erkenne ich ein gefälschtes Parfum?", a: "Typische Hinweise sind ein fehlender oder unpassender Batch-Code, schiefe Etiketten, billige Sprühköpfe und ein Duft, der schnell verfliegt. Sicher ist nur ein Vergleich mit einem Original." },
  { q: "Prüft ihr jeden Flakon im Labor?", a: "Nein. Eine Laboranalyse für jeden Flakon wäre zu teuer. Wir prüfen jeden Flakon von Hand und schicken Flakons bei Zweifel oder als Stichprobe ins Labor." },
  { q: "Was passiert, wenn ein Flakon durchfällt?", a: `Der Verkauf findet nicht statt. Der Käufer bekommt sein Geld zurück, auch die Prüfgebühr von ${PRICING.checkFeeEuro} €.` },
];

export default function SoPruefenWir() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap hero__in">
            <div className="hero__text stack">
              <span className="pill">Offen erklärt</span>
              <h1>So prüfen wir jeden Flakon.</h1>
              <p className="lead">Die größte Sorge bei gebrauchtem Parfum ist: Ist der Inhalt echt? Hier steht genau, was wir prüfen und was nicht.</p>
              <Seal />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <ol className="timeline">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="steps__n">{i + 1}</span>
                  <h3 style={{ marginBottom: 6, paddingTop: 8 }}>{s.title}</h3>
                  <p className="muted" style={{ lineHeight: 1.6 }}>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--ground">
          <div className="wrap trust">
            <div className="stack-s"><h3>Was wir prüfen</h3><p className="muted">Flakon, Etikett, Batch-Code, Sprühkopf, Duftbild, Farbe und Füllstand.</p></div>
            <div className="stack-s"><h3>Grenzen der Prüfung</h3><p className="muted">Ohne Labor können wir eine sehr gute Fälschung nicht in jedem Fall erkennen. Darum gibt es die Geld-zurück-Regel.</p></div>
            <div className="stack-s"><h3>Wer prüft</h3><p className="muted">Geschulte Prüfer mit Referenz-Flakons. Details veröffentlichen wir zum Start.</p></div>
          </div>
        </section>

        <section className="section">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <h2 style={{ marginBottom: 16 }}>Häufige Fragen</h2>
            <Faq items={faq} />
            <div className="row" style={{ marginTop: 40 }}>
              <Link href="/verkaufen" className="btn btn--primary">Flakon verkaufen</Link>
              <Link href="/kaufen" className="btn btn--secondary">Geprüft kaufen</Link>
            </div>
          </div>
        </section>
        <FaqJsonLd items={faq} />
      </main>
      <Footer />
    </>
  );
}
