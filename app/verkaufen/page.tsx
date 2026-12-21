import type { Metadata } from "next";
import { Banknote, PackageCheck, Search, Tag } from "lucide-react";
import { Bottle, Steps } from "@/components/Brand";
import { Faq, type QA } from "@/components/Faq";
import { Art, Footer, Header, Hero, Reassure, Section } from "@/components/Layout";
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

const EX = (() => {
  const newPrice = 280, fill = 60;
  const part = Math.round((newPrice * fill) / 100);
  return { newPrice, fill, part, ankauf: Math.round(part * 0.3), ours: Math.round((part * PRICING.sellerSharePercent) / 100) };
})();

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
          side={<Art name="hero-verkaufen" alt="Drei Parfum-Flakons mit unterschiedlichem Füllstand in einem Bogenfenster" />}
        >
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="light"><a href="#formular">Preis schätzen</a></Button>
            <Button asChild variant="ghostLight"><a href="#rechnung">Beispiel ansehen</a></Button>
          </div>
          <Reassure dark items={["Kostenlos", "Unverbindlich", "Kein Konto nötig"]} />
        </Hero>

        <Section id="formular" className="scroll-mt-16 bg-ground">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(36px,4.5vw,56px)] leading-none">Was ist dein Flakon wert?</h2>
            <p className="max-w-sm text-sm text-ink-2"><strong className="text-ink">Nicht erlaubt:</strong> Tester, Abfüllungen, Duftzwillinge.</p>
          </div>
          <div className="mb-8"><Reassure items={["Versand mit unserem vorbezahlten Label", "Geld nach bestandener Prüfung", "Du entscheidest erst nach dem Preisvorschlag"]} /></div>
          <SellFlow />
        </Section>

        <Section id="rechnung" className="scroll-mt-16 bg-night text-white" inner="flex flex-wrap items-center gap-12">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <span className="text-xs font-semibold tracking-[0.14em] text-lilac uppercase">Beispiel-Rechnung</span>
            <h2 className="text-[clamp(36px,4.5vw,56px)] leading-[1.05]">Ein Flakon, drei Wege.</h2>
            <p className="max-w-lg text-lg leading-relaxed text-[#E5D6F2]">Ein Duft mit {EX.newPrice} € Neupreis ist noch zu {EX.fill} % voll. Der anteilige Neupreis ist dann {EX.part} €.</p>
            <div className="flex items-end gap-6">
            <Bottle fill={EX.fill} width={72} tone="dark" />
            <dl className="grid max-w-md flex-1 grid-cols-[1fr_auto] gap-x-6 gap-y-2 font-mono text-sm">
              <dt className="text-[#E5D6F2]">Ankauf-Dienst (ca. 30 %)</dt><dd>ca. {EX.ankauf} €</dd>
              <dt className="font-semibold text-lilac">{SITE_NAME} (ca. {PRICING.sellerSharePercent} %)</dt><dd className="font-semibold text-lilac">ca. {EX.ours} €</dd>
            </dl>
            </div>
            <p className="text-sm text-[#E5D6F2]">Die Werte sind Richtwerte aus der Startphase. Den festen Preis bekommst du nach dem Eintrag.</p>
          </div>
          <div className="flex-[1_1_380px]"><Compare /></div>
        </Section>

        <Section id="ablauf">
          <h2 className="mb-12 text-[clamp(36px,4.5vw,56px)]">So funktioniert&apos;s</h2>
          <Steps items={[
            { icon: Search, title: "Flakon eintragen", text: "Duft suchen, Füllstand schätzen. Dauert 2 Minuten." },
            { icon: Tag, title: "Preisvorschlag erhalten", text: "Wir melden uns mit einem festen Preis." },
            { icon: PackageCheck, title: "Einschicken", text: "Nach dem Verkauf mit unserem vorbezahlten Label." },
            { icon: Banknote, title: "Geld erhalten", text: "Sobald der Flakon die Prüfung besteht." },
          ]} />
        </Section>

        <Section className="bg-ground"><Faq items={faq} /></Section>
      </main>
      <Footer />
    </>
  );
}
