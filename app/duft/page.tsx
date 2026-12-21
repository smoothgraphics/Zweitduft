import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer, Header, Hero, Section } from "@/components/Layout";
import { ScentLink } from "@/components/ScentLink";
import { Button } from "@/components/ui/button";
import { SCENTS } from "@/lib/scents";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Luxusdüfte gebraucht: Preise und Verkaufswert",
  description: "Was kosten Creed Aventus, Baccarat Rouge 540 oder Xerjoff Naxos gebraucht? Richtwerte je Füllstand für Käufer und Verkäufer.",
  alternates: { canonical: "/duft" },
};

export default function Duefte() {
  return (
    <>
      <Header dark cta={{ href: "/verkaufen", label: "Preis schätzen" }} />
      <main>
        <Breadcrumbs items={[{ name: "Start", path: "/" }, { name: "Düfte", path: "/duft" }]} />
        <Hero eyebrow="Bald in Deutschland" title={<>Was ist dein Duft <em className="text-lilac">gebraucht</em> wert?</>} lead="Wähle deinen Duft. Du siehst Richtwerte je Füllstand, die Duftnoten und Hinweise zum Batch-Code." />
        <Section className="bg-ground">
          <h2 className="mb-10 text-[clamp(36px,4.5vw,56px)] leading-none">Alle Düfte</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{SCENTS.map((s) => <ScentLink key={s.slug} scent={s} />)}</div>
          <p className="mt-10 max-w-2xl text-ink-2">Dein Duft fehlt? Du kannst jeden Original-Flakon eintragen. Die Schätzung rechnet dann mit deinem Kaufpreis.</p>
          <Button asChild className="mt-5"><Link href="/verkaufen">Anderen Duft eintragen</Link></Button>
          <p className="mt-10 max-w-2xl text-sm text-ink-3">{SITE_NAME} ist kein autorisierter Händler der genannten Marken. Die Markennamen beschreiben nur die Originalware.</p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
