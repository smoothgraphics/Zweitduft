import type { Metadata } from "next";
import { Faq, FaqJsonLd, PriceCompare, Steps, TrustBar, type QA } from "@/components/Blocks";
import { Footer, Header } from "@/components/Header";
import { SellForm } from "@/components/SellForm";
import { PRICING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Parfum verkaufen: Mehr Erlös für angebrochene Flakons",
  description: "Verkaufe angebrochene Original-Parfums an echte Liebhaber. Mehr Erlös als beim Ankauf, jeder Flakon geprüft, Geld nach der Prüfung.",
  alternates: { canonical: "/verkaufen" },
};

const faq: QA[] = [
  { q: "Was kostet der Verkauf?", a: `Eintragen ist kostenlos. Beim Verkauf behalten wir ${PRICING.commissionPercent} % vom Verkaufspreis ein.` },
  { q: "Welche Flakons nehmt ihr?", a: `Original-Flakons aus dem Handel in der EU mit einem Wert ab ca. ${PRICING.minValueEuro} €. Keine Tester, keine Abfüllungen, keine Duftzwillinge.` },
  { q: "Wer zahlt den Versand?", a: "Du bekommst ein vorbezahltes Label von uns." },
  { q: "Was passiert bei einer Fälschung?", a: "Der Verkauf findet nicht statt. Die genauen Regeln legen wir vor dem Start fest." },
  { q: "Wann startet ihr?", a: "Bald. Wer sich einträgt, erfährt es zuerst und bekommt als Erste:r einen Preisvorschlag." },
];

export default function Verkaufen() {
  return (
    <>
      <Header cta={{ href: "#formular", label: "Flakon eintragen" }} />
      <main>
        <section className="hero">
          <div className="wrap hero__in">
            <div className="hero__text stack">
              <span className="pill">Bald in Deutschland · Jetzt vormerken</span>
              <h1>Dein Parfum ist mehr wert als 30 %.</h1>
              <p className="lead">Verkaufe angebrochene Original-Flakons an echte Liebhaber. Wir prüfen jeden Flakon. Du bekommst dein Geld nach der Prüfung.</p>
              <div className="row">
                <a href="#formular" className="btn btn--primary">Flakon eintragen</a>
                <a href="#ablauf" className="btn btn--secondary">So funktioniert&apos;s</a>
              </div>
            </div>
            <div className="hero__side"><PriceCompare /></div>
          </div>
        </section>

        <section id="ablauf" className="section">
          <div className="wrap stack">
            <h2>So funktioniert&apos;s</h2>
            <Steps items={[
              { title: "Flakon eintragen", text: "Marke, Duft und Füllstand. Dauert 2 Minuten." },
              { title: "Preisvorschlag erhalten", text: "Wir melden uns mit einem fairen Preis." },
              { title: "Einschicken", text: "Nach dem Verkauf mit unserem vorbezahlten Label." },
              { title: "Geld erhalten", text: "Sobald der Flakon die Prüfung besteht." },
            ]} />
            <TrustBar />
          </div>
        </section>

        <section id="formular" className="section section--ground">
          <div className="wrap row" style={{ gap: 48, alignItems: "flex-start" }}>
            <div className="stack-s" style={{ flex: "1 1 320px" }}>
              <h2>Flakon eintragen</h2>
              <p className="lead" style={{ fontSize: 17 }}>Wir starten bald. Trag deinen Flakon jetzt ein. Du bekommst als Erste:r einen Preisvorschlag.</p>
              <p className="small muted"><strong style={{ color: "var(--ink)" }}>Nicht erlaubt:</strong> Tester, Abfüllungen, Duftzwillinge.</p>
            </div>
            <div style={{ flex: "999 1 560px", minWidth: 0 }}><SellForm /></div>
          </div>
        </section>

        <section className="section">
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
