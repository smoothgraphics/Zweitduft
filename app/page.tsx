import Link from "next/link";
import { ArrowRight, HandCoins, PackageCheck, ScanSearch, Search, ShieldCheck, Tag } from "lucide-react";
import { IconTile, ProtocolCard, Seal, Steps } from "@/components/Brand";
import { Faq, type QA } from "@/components/Faq";
import { Art, Footer, Header, Hero, Section } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/site";

const faq: QA[] = [
  { q: "Was ist das hier?", a: "Ein Marktplatz für angebrochene Original-Flakons. Verkäufer tragen ihren Flakon ein, wir prüfen ihn, Käufer bekommen einen geprüften Duft zum fairen Preis." },
  { q: "Wie prüft ihr die Echtheit?", a: "Wir prüfen Flakon, Etikett, Batch-Code, Sprühkopf und Duftbild. Bei Zweifel geht der Flakon ins Labor. Details stehen auf der Seite „So prüfen wir“." },
  { q: "Was kostet es?", a: `Eintragen ist kostenlos. Verkäufer zahlen ${PRICING.commissionPercent} % Provision beim Verkauf. Käufer zahlen ${PRICING.checkFeeEuro} € Prüfgebühr pro Flakon.` },
  { q: "Wann startet ihr?", a: "Bald. Wer sich jetzt einträgt, erfährt es zuerst." },
];

export default function Home() {
  return (
    <>
      <Header dark />
      <main>
        <Hero
          eyebrow="Bald in Deutschland · Jetzt vormerken"
          title={<>Ein zweites Leben für <em className="text-lilac">große</em> Düfte.</>}
          lead="Angebrochene Original-Flakons kaufen und verkaufen. Jeder Flakon wird geprüft, bevor er den Besitzer wechselt."
          side={<Art name="hero-verkaufen" alt="Drei Parfum-Flakons mit unterschiedlichem Füllstand in einem Bogenfenster" />}
        >
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="light"><Link href="/verkaufen">Flakon verkaufen</Link></Button>
            <Button asChild variant="ghostLight"><Link href="/kaufen">Geprüft kaufen</Link></Button>
          </div>
        </Hero>

        <Section inner="grid gap-6 md:grid-cols-2">
          <Link href="/verkaufen" className="group flex flex-col gap-4 rounded-2xl border border-line p-8 transition-colors hover:border-plum">
            <div className="flex items-center justify-between"><IconTile icon={HandCoins} /><span className="font-mono text-xs text-ink-3">FÜR VERKÄUFER</span></div>
            <h2 className="text-[40px] leading-tight">Mehr als 30 % für deinen Flakon.</h2>
            <p className="text-ink-2">Ankauf-Dienste zahlen oft nur ein Viertel bis ein Drittel. Bei uns kaufen Liebhaber direkt, wir prüfen dazwischen.</p>
            <span className="mt-auto inline-flex items-center gap-2 font-semibold text-plum">Preis schätzen <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
          <Link href="/kaufen" className="group flex flex-col gap-4 rounded-2xl border border-line p-8 transition-colors hover:border-plum">
            <div className="flex items-center justify-between"><IconTile icon={ShieldCheck} tone="check" /><span className="font-mono text-xs text-ink-3">FÜR KÄUFER</span></div>
            <h2 className="text-[40px] leading-tight">Luxusdüfte, deutlich günstiger.</h2>
            <p className="text-ink-2">Creed, Tom Ford, MFK und mehr, angebrochen und geprüft. Kein Rätselraten wie bei Kleinanzeigen.</p>
            <span className="mt-auto inline-flex items-center gap-2 font-semibold text-plum">Wunschliste anlegen <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </Section>

        <Section className="bg-ground" inner="flex flex-wrap items-center gap-12">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            <Seal />
            <h2 className="text-[clamp(36px,4.5vw,56px)] leading-[1.05]">Geprüft statt gehofft.</h2>
            <p className="max-w-lg text-lg leading-relaxed text-ink-2">Jeder Flakon bekommt ein Prüfprotokoll. Du siehst genau, was wir geprüft haben, und was nicht.</p>
            <Link href="/so-pruefen-wir" className="font-semibold text-plum underline-offset-4 hover:underline">So prüfen wir →</Link>
          </div>
          <ProtocolCard className="flex-[1_1_340px]" />
        </Section>

        <Section>
          <h2 className="mb-12 text-[clamp(36px,4.5vw,56px)]">So funktioniert&apos;s</h2>
          <Steps items={[
            { icon: Search, title: "Eintragen", text: "Verkäufer suchen ihren Duft und schätzen den Füllstand." },
            { icon: Tag, title: "Preis erhalten", text: "Wir schlagen einen fairen Preis vor." },
            { icon: ScanSearch, title: "Prüfen", text: "Der Flakon kommt zu uns und wird geprüft." },
            { icon: PackageCheck, title: "Weiter an Käufer", text: "Erst nach bestandener Prüfung fließt das Geld." },
          ]} />
        </Section>

        <Section className="bg-ground"><Faq items={faq} /></Section>
      </main>
      <Footer />
    </>
  );
}
