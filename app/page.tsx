import Link from "next/link";
import { Faq, FaqJsonLd, Seal, Steps, TrustBar, type QA } from "@/components/Blocks";
import { Bottle } from "@/components/Bottle";
import { Footer, Header } from "@/components/Header";
import { PRICING } from "@/lib/site";

const faq: QA[] = [
  { q: "Was ist das hier?", a: "Ein Marktplatz für angebrochene Original-Flakons. Verkäufer tragen ihren Flakon ein, wir prüfen ihn, Käufer bekommen einen geprüften Duft zum fairen Preis." },
  { q: "Wie prüft ihr die Echtheit?", a: "Wir prüfen Flakon, Etikett, Batch-Code, Duftbild und Füllstand. Eine Laboranalyse machen wir nur bei Zweifeln. Details stehen auf der Seite „So prüfen wir“." },
  { q: "Was kostet es?", a: `Eintragen ist kostenlos. Verkäufer zahlen ${PRICING.commissionPercent} % Provision beim Verkauf. Käufer zahlen ${PRICING.checkFeeEuro} € Prüfgebühr pro Flakon.` },
  { q: "Wann startet ihr?", a: "Bald. Wer sich jetzt einträgt, erfährt es zuerst." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap hero__in">
            <div className="hero__text stack">
              <span className="pill">Bald in Deutschland · Jetzt vormerken</span>
              <h1>Gebrauchte Luxusdüfte. Geprüft statt gehofft.</h1>
              <p className="lead">Der Marktplatz für angebrochene Original-Flakons. Wir prüfen jeden Flakon, bevor er den Besitzer wechselt.</p>
              <Seal />
            </div>
            <div className="hero__side" style={{ display: "flex", justifyContent: "center" }}>
              <Bottle fill={70} width={150} label="Flakon, zu 70 Prozent gefüllt" />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap choices">
            <Link href="/verkaufen" className="choice">
              <h2>Ich will verkaufen</h2>
              <p className="muted">Mehr Erlös als beim Ankauf. Du trägst deinen Flakon ein, wir prüfen, du bekommst dein Geld.</p>
              <span className="btn btn--primary" style={{ alignSelf: "flex-start" }}>Flakon eintragen</span>
            </Link>
            <Link href="/kaufen" className="choice">
              <h2>Ich will geprüft kaufen</h2>
              <p className="muted">Original-Düfte von Creed bis Xerjoff, angebrochen und deutlich günstiger. Jeder Flakon geprüft.</p>
              <span className="btn btn--secondary" style={{ alignSelf: "flex-start" }}>Auf die Warteliste</span>
            </Link>
          </div>
        </section>

        <section className="section section--ground">
          <div className="wrap"><TrustBar /></div>
        </section>

        <section className="section">
          <div className="wrap stack">
            <h2>So funktioniert&apos;s</h2>
            <Steps items={[
              { title: "Eintragen", text: "Verkäufer tragen Marke, Duft und Füllstand ein." },
              { title: "Preis erhalten", text: "Wir schlagen einen fairen Preis vor." },
              { title: "Prüfen", text: "Der Flakon kommt zu uns und wird geprüft." },
              { title: "Weiter an Käufer", text: "Erst nach bestandener Prüfung fließt das Geld." },
            ]} />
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
