import type { Metadata } from "next";
import { Banknote, PackageCheck, Search, Tag } from "lucide-react";
import { Steps } from "@/components/Brand";
import { Faq, type QA } from "@/components/Faq";
import { Art, Footer, Header, Hero, Reassure, Section } from "@/components/Layout";
import { SellFlow } from "@/components/SellFlow";
import { Button } from "@/components/ui/button";
import { payout, PRICING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Parfum verkaufen: Angebrochene Flakons zu deinem Preis",
  description: "Verkaufe angebrochene Original-Parfums an echte Liebhaber. Du legst den Preis fest, wir prüfen den Flakon, du bekommst dein Geld nach der Prüfung.",
  alternates: { canonical: "/verkaufen" },
};

const faq: QA[] = [
  { q: "Was kostet der Verkauf?", a: `Eintragen ist kostenlos. Beim Verkauf behalten wir ${PRICING.commissionPercent} % vom Verkaufspreis ein.` },
  { q: "Welche Flakons nehmt ihr?", a: "Original-Flakons aus dem Handel in der EU. Keine Tester, keine Abfüllungen, keine Duftzwillinge." },
  { q: "Wer legt den Preis fest?", a: "Du. Wir geben keinen Preis vor. Du kannst deinen Wunschpreis später ändern." },
  { q: "Wer zahlt den Versand?", a: "Die Versandregeln für Parfum legen wir vor dem Start fest. Du erfährst sie, bevor du etwas verkaufst." },
  { q: "Was passiert bei einer Fälschung?", a: "Der Verkauf findet nicht statt. Die genauen Regeln legen wir vor dem Start fest." },
];

const EXAMPLE_PRICE = 120;

export default function Verkaufen() {
  return (
    <>
      <Header dark cta={{ href: "#formular", label: "Flakon eintragen" }} />
      <main className="pb-24 lg:pb-0">
        <Hero
          eyebrow="Bald in Deutschland · Jetzt vormerken"
          title={<>Dein Parfum. <em className="text-lilac">Dein Preis.</em></>}
          lead="Verkaufe angebrochene Original-Flakons an echte Liebhaber. Wir prüfen jeden Flakon. Du bekommst dein Geld nach der Prüfung."
          side={<Art name="hero-verkaufen" alt="Drei Parfum-Flakons mit unterschiedlichem Füllstand in einem Bogenfenster" />}
        >
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="light"><a href="#formular">Flakon eintragen</a></Button>
            <Button asChild variant="ghostLight"><a href="#rechnung">Was kostet das?</a></Button>
          </div>
          <Reassure dark items={["Kostenlos", "Unverbindlich", "Kein Konto nötig"]} />
        </Hero>

        <Section id="formular" className="scroll-mt-16 bg-ground">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(36px,4.5vw,56px)] leading-none">Was möchtest du für deinen Flakon?</h2>
            <p className="max-w-sm text-sm text-ink-2"><strong className="text-ink">Nicht erlaubt:</strong> Tester, Abfüllungen, Duftzwillinge.</p>
          </div>
          <div className="mb-8"><Reassure items={["Eintrag kostenlos und unverbindlich", "Geld nach bestandener Prüfung", "Du legst den Preis fest"]} /></div>
          <SellFlow />
        </Section>

        <Section id="rechnung" className="scroll-mt-16 bg-night text-white" inner="flex flex-wrap items-center gap-12">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <span className="text-xs font-semibold tracking-[0.14em] text-lilac uppercase">Beispiel-Rechnung</span>
            <h2 className="text-[clamp(36px,4.5vw,56px)] leading-[1.05]">Wir verdienen erst, wenn du verkaufst.</h2>
            <p className="max-w-lg text-lg leading-relaxed text-[#E5D6F2]">Der Eintrag ist kostenlos. Beim Verkauf ziehen wir unsere Provision ab. Die Prüfgebühr von {PRICING.checkFeeEuro} € zahlt der Käufer.</p>
          </div>
          <dl className="grid flex-[1_1_380px] grid-cols-[1fr_auto] gap-x-6 gap-y-4 rounded-2xl bg-night-2 p-7 font-mono text-sm">
            <dt className="text-[#E5D6F2]">Dein Verkaufspreis</dt><dd className="text-right">{EXAMPLE_PRICE} €</dd>
            <dt className="text-[#E5D6F2]">Provision ({PRICING.commissionPercent} %)</dt><dd className="text-right">−{EXAMPLE_PRICE - payout(EXAMPLE_PRICE)} €</dd>
            <dt className="border-t border-white/15 pt-4 font-semibold text-lilac">Du bekommst</dt><dd className="border-t border-white/15 pt-4 text-right font-semibold text-lilac">{payout(EXAMPLE_PRICE)} €</dd>
          </dl>
        </Section>

        <Section id="ablauf">
          <h2 className="mb-12 text-[clamp(36px,4.5vw,56px)]">So funktioniert&apos;s</h2>
          <Steps items={[
            { icon: Search, title: "Flakon eintragen", text: "Duft suchen, Füllstand schätzen. Dauert 2 Minuten." },
            { icon: Tag, title: "Preis festlegen", text: "Du bestimmst deinen Wunschpreis selbst." },
            { icon: PackageCheck, title: "Einschicken", text: "Nach dem Verkauf schickst du den Flakon zur Prüfung an uns." },
            { icon: Banknote, title: "Geld erhalten", text: "Sobald der Flakon die Prüfung besteht." },
          ]} />
        </Section>

        <Section className="bg-ground"><Faq items={faq} /></Section>
      </main>
      <Footer />
    </>
  );
}
