import type { Metadata } from "next";
import { FlaskConical, ScanSearch, Undo2 } from "lucide-react";
import { IconTile, OfferCard, ProtocolCard, Seal } from "@/components/Brand";
import { Faq, type QA } from "@/components/Faq";
import { Art, Footer, Header, Hero, Reassure, Section } from "@/components/Layout";
import { Waitlist } from "@/components/Waitlist";
import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/site";

export const metadata: Metadata = {
  title: "Parfum Second Hand kaufen, geprüft auf Echtheit",
  description: "Gebrauchte Luxusdüfte von Creed bis Xerjoff kaufen. Angebrochene Original-Flakons, jeder vor dem Versand geprüft. Jetzt Wunschliste anlegen.",
  alternates: { canonical: "/kaufen" },
};

const examples = [
  { brand: "Creed", name: "Aventus", meta: "Eau de Parfum · 100 ml · ca. 80 % voll", fill: 80, notes: ["fruchtig", "rauchig"] },
  { brand: "Tom Ford", name: "Oud Wood", meta: "Eau de Parfum · 50 ml · ca. 60 % voll", fill: 60, notes: ["holzig", "oud", "warm"] },
  { brand: "Maison Francis Kurkdjian", name: "Baccarat Rouge 540", meta: "Eau de Parfum · 70 ml · ca. 45 % voll", fill: 45, notes: ["amber", "süß"] },
];

const faq: QA[] = [
  { q: "Ist das wirklich Original?", a: "Wir prüfen Flakon, Etikett, Batch-Code, Sprühkopf und Duftbild. Bei Zweifel geht der Flakon ins Labor. Eine Laboranalyse jedes Flakons machen wir nicht." },
  { q: "Wer legt den Preis fest?", a: "Der Verkäufer. Du siehst den Preis und die Prüfgebühr, bevor du kaufst." },
  { q: "Was kostet die Prüfung?", a: `${PRICING.checkFeeEuro} € pro Flakon, zahlt der Käufer. Wenn etwas nicht stimmt, bekommst du alles zurück.` },
  { q: "Kostet die Wunschliste etwas?", a: "Nein. Sie ist kostenlos und unverbindlich." },
  { q: "Wann startet ihr?", a: "Bald. Auf der Liste erfährst du es zuerst." },
];

export default function Kaufen() {
  return (
    <>
      <Header dark cta={{ href: "#wunschliste", label: "Wunschliste" }} />
      <main>
        <Hero
          eyebrow="Bald in Deutschland · Wunschliste offen"
          title={<>Luxusdüfte gebraucht. <em className="text-lilac">Geprüft</em> statt gehofft.</>}
          lead="Angebrochene Original-Flakons von Creed bis Xerjoff. Jeder Flakon geht vor dem Versand durch unsere Prüfung."
          side={<Art name="hero-kaufen" alt="Parfum-Flakon mit Prüfanhänger und Lupe in einem Bogenfenster" />}
        >
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild variant="light"><a href="#wunschliste">Wunschliste anlegen</a></Button>
            <Seal className="bg-white/10 text-white" />
          </div>
          <Reassure dark items={["Kostenlos", "Unverbindlich", "Kein Konto nötig"]} />
        </Hero>

        <Section>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(36px,4.5vw,56px)] leading-none">So sehen Angebote aus</h2>
            <span className="text-sm text-ink-3">Beispiele, noch keine echten Angebote</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{examples.map((e) => <OfferCard key={e.name} {...e} />)}</div>
        </Section>

        <Section className="bg-ground" inner="flex flex-wrap items-start gap-12">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-8">
            <h2 className="text-[clamp(36px,4.5vw,56px)] leading-[1.05]">Jeder Flakon mit Prüfprotokoll.</h2>
            <dl className="grid gap-6">
              <div className="flex gap-4"><IconTile icon={ScanSearch} tone="check" /><div><dt className="font-serif text-2xl">Was wir prüfen</dt><dd className="mt-1 text-ink-2">Flakon, Etikett, Batch-Code, Sprühkopf, Duftbild, Füllstand und Farbe.</dd></div></div>
              <div className="flex gap-4"><IconTile icon={FlaskConical} /><div><dt className="font-serif text-2xl">Was wir nicht prüfen</dt><dd className="mt-1 text-ink-2">Keine Laboranalyse jedes Flakons. Das sagen wir offen.</dd></div></div>
              <div className="flex gap-4"><IconTile icon={Undo2} /><div><dt className="font-serif text-2xl">Wenn etwas nicht stimmt</dt><dd className="mt-1 text-ink-2">Du bekommst dein Geld zurück, auch die Prüfgebühr von {PRICING.checkFeeEuro} €.</dd></div></div>
            </dl>
          </div>
          <ProtocolCard className="flex-[1_1_340px]" />
        </Section>

        <Section id="wunschliste" className="scroll-mt-16" inner="max-w-3xl">
          <h2 className="mb-3 text-[clamp(36px,4.5vw,56px)] leading-none">Deine Wunschliste</h2>
          <p className="mb-4 text-lg text-ink-2">Wir melden uns, sobald geprüfte Flakons deiner Lieblingshäuser da sind.</p>
          <div className="mb-8"><Reassure items={["Jeder Flakon mit Prüfprotokoll", "Geld zurück, wenn etwas nicht stimmt", "Abmeldung jederzeit"]} /></div>
          <Waitlist />
        </Section>

        <Section className="bg-ground"><Faq items={faq} /></Section>
      </main>
      <Footer />
    </>
  );
}
