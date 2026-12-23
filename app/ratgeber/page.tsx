import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer, Header, Hero, Section } from "@/components/Layout";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Ratgeber: Parfum gebraucht kaufen und verkaufen",
  description: "Klare Antworten zu gebrauchtem Parfum: Wo du verkaufen darfst, wie du ein Original erkennst, was der Batch-Code sagt und wie lange ein Duft hält.",
  alternates: { canonical: "/ratgeber" },
};

export default function Ratgeber() {
  return (
    <>
      <Header dark cta={{ href: "/verkaufen", label: "Flakon eintragen" }} />
      <main>
        <Breadcrumbs items={[{ name: "Start", path: "/" }, { name: "Ratgeber", path: "/ratgeber" }]} />
        <Hero eyebrow="Ratgeber" title={<>Gut zu wissen über <em className="text-lilac">gebrauchte</em> Düfte.</>} lead="Kurze Antworten mit Quellen: Verkauf, Echtheit, Batch-Code und Haltbarkeit." />
        <Section className="bg-ground" inner="grid gap-5 md:grid-cols-2">
          {GUIDES.map((g) => (
            <Link key={g.slug} href={`/ratgeber/${g.slug}`} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-7 transition-colors hover:border-plum">
              <h2 className="text-[28px] leading-tight">{g.title}</h2>
              <p className="text-ink-2">{g.description}</p>
            </Link>
          ))}
        </Section>
      </main>
      <Footer />
    </>
  );
}
