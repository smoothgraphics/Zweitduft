import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bottle, ProtocolCard } from "@/components/Brand";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq, type QA } from "@/components/Faq";
import { Arch, Footer, Header, Hero, Reassure, Section } from "@/components/Layout";
import { ScentLink } from "@/components/ScentLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Waitlist } from "@/components/Waitlist";
import { buyerPrice, estimate } from "@/lib/estimate";
import { refPriceFor } from "@/lib/fragrances";
import { BATCH, SCENTS, scentBySlug, type Scent } from "@/lib/scents";
import { PRICING, SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SCENTS.map((s) => ({ slug: s.slug }));

const FILLS = [90, 75, 50, 25];
const h2 = "text-[clamp(36px,4.5vw,56px)] leading-[1.05]";

/** Kurzer Name für Titel und Überschriften. „Bleu de Chanel“ enthält die Marke schon. */
const label = ({ fragrance: f }: Scent) => (f.name.includes(f.brand) || f.brand.length > 20 ? f.name : `${f.brand} ${f.name}`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = scentBySlug((await params).slug);
  if (!s) return {};
  const price = refPriceFor(s.fragrance, s.ml)!;
  const title = `${label(s)} gebraucht: Preis und Verkaufswert`;
  const description = `Was kostet ${label(s)} gebraucht? Richtwerte je Füllstand für ${s.ml} ml (Neupreis ca. ${price.eur} €), Duftnoten und Hinweise zum Batch-Code.`;
  return { title, description, alternates: { canonical: `/duft/${s.slug}` }, openGraph: { title, description, url: `/duft/${s.slug}` } };
}

export default async function DuftSeite({ params }: Props) {
  const s = scentBySlug((await params).slug);
  if (!s) notFound();

  const { brand, name } = s.fragrance;
  const price = refPriceFor(s.fragrance, s.ml)!;
  const rows = FILLS.map((fill) => ({ fill, part: Math.round((price.eur * fill) / 100), buy: buyerPrice(price.eur, fill), sell: estimate(price.eur, fill)! }));
  const example = rows.find((r) => r.fill === 75)!;
  const lowest = rows.filter((r) => r.buy.ok).at(-1);
  const batch = BATCH[brand];
  const sellHref = `/verkaufen?duft=${s.slug}&ml=${s.ml}`;

  const faq: QA[] = [
    {
      q: `Was kostet ${label(s)} gebraucht?`,
      a: example.buy.ok
        ? `Ein Flakon mit ${s.ml} ml und 75 % Füllstand kostet als Richtwert ca. ${example.buy.price} € plus ${PRICING.checkFeeEuro} € Prüfgebühr. Der Neupreis liegt bei ca. ${price.eur} €.`
        : `Der Neupreis liegt bei ca. ${price.eur} € für ${s.ml} ml. Bei 75 % Füllstand liegt der Preis schon unter unserem Mindestwert von ${PRICING.minValueEuro} €.`,
    },
    {
      q: `Wie viel bekomme ich für meinen Flakon ${name}?`,
      a: `Als Verkäufer bekommst du ca. ${PRICING.sellerSharePercent} % vom anteiligen Neupreis. ${lowest ? `Bei ${s.ml} ml und ${example.buy.ok ? 75 : lowest.fill} % Füllstand sind das ca. ${(example.buy.ok ? example : lowest).sell.low} bis ${(example.buy.ok ? example : lowest).sell.high} €. ` : ""}Den festen Preis schlagen wir dir nach dem Eintrag vor.`,
    },
    s.faq,
    { q: `Kann ich ${name} jetzt schon kaufen?`, a: "Nein, wir starten bald. Mit der Wunschliste erfährst du zuerst, wenn ein geprüfter Flakon da ist." },
  ];

  return (
    <>
      <Header dark cta={{ href: sellHref, label: "Preis schätzen" }} />
      <main>
        <Breadcrumbs items={[{ name: "Start", path: "/" }, { name: "Düfte", path: "/duft" }, { name: label(s), path: `/duft/${s.slug}` }]} />
        <Hero
          eyebrow={`${brand} · Bald in Deutschland`}
          title={<>{label(s)} <em className="text-lilac">gebraucht</em></>}
          lead={s.lead}
          side={<Arch><Bottle fill={75} width={150} tone="dark" label="Gezeichneter Flakon, zu 75 Prozent gefüllt" /></Arch>}
        >
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="light"><Link href={sellHref}>Diesen Duft verkaufen</Link></Button>
            <Button asChild variant="ghostLight"><a href="#wunschliste">Auf die Wunschliste</a></Button>
          </div>
          <Reassure dark items={["Kostenlos", "Unverbindlich", "Kein Konto nötig"]} />
        </Hero>

        <Section id="preis" className="scroll-mt-16">
          <h2 className={h2}>Preis je Füllstand</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-2">
            Der Neupreis für {s.ml} ml {s.concentration} liegt bei ca. {price.eur} € {price.exact ? "(Richtpreis im Handel, Dezember 2026)" : "(geschätzt aus dem Preis einer anderen Größe, Dezember 2026)"}. Daraus ergeben sich diese Richtwerte.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left">
              <caption className="sr-only">Richtwerte für {label(s)}, {s.ml} ml, je Füllstand</caption>
              <thead className="bg-ground text-sm text-ink-2">
                <tr>{["Füllstand", "Anteiliger Neupreis", "Käufer zahlt", "Verkäufer bekommt"].map((t, i) => <th key={t} scope="col" className={cn("px-3 py-4 font-semibold sm:px-5", i === 1 && "hidden sm:table-cell")}>{t}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.fill} className="border-t border-line">
                    <th scope="row" className="px-3 py-4 sm:px-5 font-serif text-2xl font-normal">{r.fill} %</th>
                    <td className="hidden px-5 py-4 text-ink-2 sm:table-cell">ca. {r.part} €</td>
                    {r.buy.ok ? (
                      <>
                        <td className="px-3 py-4 sm:px-5">ca. {r.buy.price} € <span className="block text-sm text-ink-3 sm:inline">+ {PRICING.checkFeeEuro} € Prüfgebühr</span></td>
                        <td className="px-3 py-4 sm:px-5 font-semibold text-plum">ca. {r.sell.low} bis {r.sell.high} €</td>
                      </>
                    ) : (
                      <td colSpan={2} className="px-3 py-4 sm:px-5 text-sm text-ink-3">Unter unserem Mindestwert von {PRICING.minValueEuro} €</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-2xl text-sm text-ink-3">Die Werte sind geplante Richtwerte für den Start, keine Angebote. Händler verkaufen Düfte oft mit Rabatt. Vergleiche darum auch den aktuellen Neupreis.</p>
          <Button asChild className="mt-6"><Link href={sellHref}>Meinen Flakon schätzen</Link></Button>
        </Section>

        <Section className="bg-ground" inner="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className={h2}>So riecht {name}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">{s.character}</p>
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
              <dt className="text-ink-3">Konzentration</dt><dd>{s.concentration}</dd>
              {s.year && <><dt className="text-ink-3">Erschienen</dt><dd>{s.year}</dd></>}
              {s.perfumer && <><dt className="text-ink-3">Parfümeur</dt><dd>{s.perfumer}</dd></>}
            </dl>
          </div>
          <div className="flex flex-col gap-6 self-start rounded-2xl bg-white p-7">
            {("all" in s.notes ? [["Duftnoten", s.notes.all] as const] : [["Kopfnote", s.notes.top] as const, ["Herznote", s.notes.heart] as const, ["Basisnote", s.notes.base] as const]).map(([title, notes]) => (
              <div key={title}>
                <h3 className="mb-3 text-2xl">{title}</h3>
                <ul className="flex flex-wrap gap-2">{notes.map((n) => <li key={n}><Badge variant="chip" className="text-sm">{n}</Badge></li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section inner="flex flex-wrap items-start gap-12">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-8">
            <h2 className={h2}>Darauf kommt es beim Original an</h2>
            <div>
              <h3 className="text-[26px]">Die richtige Version</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{s.versions}</p>
            </div>
            <div>
              <h3 className="text-[26px]">Der Batch-Code bei {brand}</h3>
              <dl className="mt-3 grid gap-3 text-ink-2">
                <div><dt className="font-semibold text-ink">Wo steht er?</dt><dd>{batch.where}</dd></div>
                <div><dt className="font-semibold text-ink">Wie sieht er aus?</dt><dd>{batch.format}</dd></div>
              </dl>
              <p className="mt-3 leading-relaxed text-ink-2">{batch.note} Die Angaben sind Erfahrungswerte, keine Auskunft des Herstellers. Ein passender Code allein beweist nicht, dass der Inhalt original ist.</p>
            </div>
            <Link href="/so-pruefen-wir" className="font-semibold text-plum underline-offset-4 hover:underline">So prüfen wir jeden Flakon →</Link>
          </div>
          <ProtocolCard className="flex-[1_1_340px]" />
        </Section>

        <Section id="wunschliste" className="scroll-mt-16 bg-ground" inner="max-w-3xl">
          <h2 className={h2}>{name} auf die Wunschliste</h2>
          <p className="mt-4 mb-8 text-lg text-ink-2">Es gibt noch keine Angebote. Wir melden uns, sobald ein geprüfter Flakon da ist.</p>
          <Waitlist scent={{ brand, name }} />
        </Section>

        <Section><Faq items={faq} title={`Fragen zu ${name}`} /></Section>

        <Section className="bg-ground">
          <h2 className="mb-8 text-[clamp(34px,4vw,48px)]">Ähnliche Düfte</h2>
          <div className="grid gap-5 sm:grid-cols-3">{s.related.map((r) => <ScentLink key={r} scent={scentBySlug(r)!} />)}</div>
          <p className="mt-8"><Link href="/duft" className="font-semibold text-plum underline-offset-4 hover:underline">Alle Düfte ansehen →</Link></p>
          <p className="mt-8 max-w-2xl text-sm text-ink-3">{SITE_NAME} ist kein autorisierter Händler von {brand}. Der Markenname beschreibt nur die Originalware. Die Marke gehört ihrem Inhaber.</p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
