import type { Metadata } from "next";
import Link from "next/link";
import { Camera, FileCheck2, FlaskConical, ListChecks, ScanSearch, TriangleAlert, UserCheck } from "lucide-react";
import { IconTile, ProtocolCard } from "@/components/Brand";
import { Faq, type QA } from "@/components/Faq";
import { Art, Footer, Header, Hero, Section } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Parfum auf Echtheit prüfen: So arbeiten wir",
  description: "So prüfen wir gebrauchte Parfums auf Echtheit: Fotos, Batch-Code, Flakon, Duftbild und bei Zweifel Laboranalyse. Offen erklärt, mit Grenzen.",
  alternates: { canonical: "/so-pruefen-wir" },
};

const steps = [
  { icon: Camera, title: "Online-Vorprüfung", text: "Der Verkäufer lädt Pflichtfotos hoch: Flakon von allen Seiten, Boden mit Batch-Code, Sprühkopf und Karton. Wir gleichen den Batch-Code mit dem Hersteller-Muster ab." },
  { icon: ScanSearch, title: "Prüfung im Prüfzentrum", text: "Der Flakon kommt zu uns. Wir prüfen Glas, Gravuren, Etikett, Sprühkopf und Verschluss. Wir vergleichen Farbe und Duftbild mit einem Referenz-Flakon und messen den Füllstand." },
  { icon: FlaskConical, title: "Laboranalyse bei Zweifel", text: "Bei Zweifel, bei sehr hohem Wert und als Stichprobe geht der Flakon ins Labor. Dort vergleicht ein Gaschromatograph den Inhalt mit einem Original." },
  { icon: FileCheck2, title: "Protokoll und Siegel", text: "Jeder geprüfte Flakon bekommt ein Prüfprotokoll mit Fotos und das Siegel „Flakon und Duftbild geprüft“. Erst dann geht er an den Käufer." },
];

const faq: QA[] = [
  { q: "Wie erkenne ich ein gefälschtes Parfum?", a: "Typische Hinweise sind ein fehlender oder unpassender Batch-Code, schiefe Etiketten, billige Sprühköpfe und ein Duft, der schnell verfliegt. Sicher ist nur ein Vergleich mit einem Original." },
  { q: "Prüft ihr jeden Flakon im Labor?", a: "Nein. Eine Laboranalyse für jeden Flakon wäre zu teuer. Wir prüfen jeden Flakon von Hand und schicken Flakons bei Zweifel oder als Stichprobe ins Labor." },
  { q: "Was passiert, wenn ein Flakon durchfällt?", a: `Der Verkauf findet nicht statt. Der Käufer bekommt sein Geld zurück, auch die Prüfgebühr von ${PRICING.checkFeeEuro} €.` },
];

export default function SoPruefenWir() {
  return (
    <>
      <Header dark />
      <main>
        <Hero eyebrow="Offen erklärt" title={<>So prüfen wir <em className="text-lilac">jeden</em> Flakon.</>} lead="Die größte Sorge bei gebrauchtem Parfum ist: Ist der Inhalt echt? Hier steht genau, was wir prüfen und was nicht." side={<Art name="hero-kaufen" alt="Parfum-Flakon mit Prüfanhänger und Lupe in einem Bogenfenster" />} />

        <Section inner="flex flex-wrap items-start gap-14">
          <ol className="flex min-w-0 flex-[1_1_480px] flex-col">
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 pb-10 last:pb-0">
                {i < steps.length - 1 && <span className="absolute top-10 bottom-0 left-[19px] w-0.5 bg-line" aria-hidden />}
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-check text-white"><s.icon className="size-5" aria-hidden /></span>
                <div>
                  <h3 className="text-[28px] leading-tight">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-2">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-[1_1_320px] flex-col gap-4 lg:sticky lg:top-24">
            <ProtocolCard />
            <p className="text-sm text-ink-3">So sieht ein Prüfprotokoll aus. Beispiel.</p>
          </div>
        </Section>

        <Section className="bg-ground" inner="grid gap-10 md:grid-cols-3">
          <div><IconTile icon={ListChecks} tone="check" className="mb-4" /><h3 className="text-[28px]">Was wir prüfen</h3><p className="mt-2 text-ink-2">Flakon, Etikett, Batch-Code, Sprühkopf, Duftbild, Farbe und Füllstand.</p></div>
          <div><IconTile icon={TriangleAlert} className="mb-4 bg-white" /><h3 className="text-[28px]">Grenzen der Prüfung</h3><p className="mt-2 text-ink-2">Ohne Labor können wir eine sehr gute Fälschung nicht in jedem Fall erkennen. Darum gibt es die Geld-zurück-Regel.</p></div>
          <div><IconTile icon={UserCheck} className="mb-4 bg-white" /><h3 className="text-[28px]">Wer prüft</h3><p className="mt-2 text-ink-2">Geschulte Prüfer mit Referenz-Flakons. Details veröffentlichen wir zum Start.</p></div>
        </Section>

        <Section>
          <Faq items={faq} />
          <div className="mx-auto mt-12 flex max-w-3xl flex-wrap gap-3">
            <Button asChild><Link href="/verkaufen">Flakon verkaufen</Link></Button>
            <Button asChild variant="secondary"><Link href="/kaufen">Geprüft kaufen</Link></Button>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
