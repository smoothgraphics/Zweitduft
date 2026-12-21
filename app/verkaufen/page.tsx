import type { Metadata } from "next";
import { Steps } from "@/components/Brand";
import { Faq, type QA } from "@/components/Faq";
import { Footer, Header, Hero, Section } from "@/components/Layout";
import { SellFlow } from "@/components/SellFlow";
import { Button } from "@/components/ui/button";
import { PRICING, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Parfum verkaufen: Mehr Erlös für angebrochene Flakons",
  description: "Verkaufe angebrochene Original-Parfums an echte Liebhaber. Mehr Erlös als beim Ankauf, jeder Flakon geprüft, Geld nach der Prüfung.",
  alternates: { canonical: "/verkaufen" },
};

const faq: QA[] = [
  { q: "Was kostet der Verkauf?", a: `Eintragen ist kostenlos. Beim Verkauf behalten wir ${PRICING.commissionPercent} % vom Verkaufspreis ein.` },
  { q: "Welche Flakons nehmt ihr?", a: `Original-Flakons aus dem Handel in der EU mit einem Wert ab ca. ${PRICING.minValueEuro} €. Keine Tester, keine Abfüllungen, keine Duftzwillinge.` },
  { q: "Wie genau ist die Schätzung?", a: "Sie ist eine grobe Spanne aus Neupreis und Füllstand. Den festen Preis schlagen wir dir nach dem Eintrag vor." },
  { q: "Wer zahlt den Versand?", a: "Du bekommst ein vorbezahltes Label von uns." },
  { q: "Was passiert bei einer Fälschung?", a: "Der Verkauf findet nicht statt. Die genauen Regeln legen wir vor dem Start fest." },
];

function Compare() {
  const rows = [
    { label: "Ankauf-Dienste", w: "30%", note: "ca. 25–35 % vom Neupreis", cls: "bg-white/25" },
    { label: "Kleinanzeigen, Vinted", w: "45%", note: "möglich, aber Käufer fürchten Fakes", cls: "bg-[repeating-linear-gradient(90deg,rgba(255,255,255,.35)_0_6px,transparent_6px_10px)]" },
    { label: SITE_NAME, w: `${PRICING.sellerSharePercent}%`, note: `ca. ${PRICING.sellerSharePercent} % vom anteiligen Neupreis`, cls: "bg-lilac" },
  ];
  return (
    <div className="flex w-full flex-col gap-5 rounded-2xl bg-night-2 p-7">
      {rows.map((r) => (
        <div key={r.label} className="flex flex-col gap-1.5">
          <div className="flex justify-between text-sm"><span className="font-semibold">{r.label}</span><span className="text-[#E5D6F2]">{r.note}</span></div>
          <div className="h-3 rounded-full bg-white/10"><div className={`h-full rounded-full ${r.cls}`} style={{ width: r.w }} /></div>
        </div>
      ))}
    </div>
  );
}

export default function Verkaufen() {
  return (
    <>
      <Header dark cta={{ href: "#formular", label: "Preis schätzen" }} />
      <main className="pb-24 lg:pb-0">
        <Hero
          eyebrow="Bald in Deutschland · Jetzt vormerken"
          title={<>Dein Parfum ist mehr wert als <em className="text-lilac">{"30\u00a0%."}</em></>}
          lead="Verkaufe angebrochene Original-Flakons an echte Liebhaber. Wir prüfen jeden Flakon. Du bekommst dein Geld nach der Prüfung."
          side={<Compare />}
        >
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="light"><a href="#formular">Preis schätzen</a></Button>
            <Button asChild variant="ghostLight"><a href="#ablauf">So funktioniert&apos;s</a></Button>
          </div>
        </Hero>

        <Section id="formular" className="scroll-mt-16 bg-ground">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(36px,4.5vw,56px)] leading-none">Was ist dein Flakon wert?</h2>
            <p className="max-w-sm text-sm text-ink-2"><strong className="text-ink">Nicht erlaubt:</strong> Tester, Abfüllungen, Duftzwillinge.</p>
          </div>
          <SellFlow />
        </Section>

        <Section id="ablauf">
          <h2 className="mb-12 text-[clamp(36px,4.5vw,56px)]">So funktioniert&apos;s</h2>
          <Steps items={[
            { title: "Flakon eintragen", text: "Duft suchen, Füllstand schätzen. Dauert 2 Minuten." },
            { title: "Preisvorschlag erhalten", text: "Wir melden uns mit einem festen Preis." },
            { title: "Einschicken", text: "Nach dem Verkauf mit unserem vorbezahlten Label." },
            { title: "Geld erhalten", text: "Sobald der Flakon die Prüfung besteht." },
          ]} />
        </Section>

        <Section className="bg-ground"><Faq items={faq} /></Section>
      </main>
      <Footer />
    </>
  );
}
