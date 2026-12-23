import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Footer, Header, Section } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { GUIDES, guideBySlug, type Block } from "@/lib/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  const url = `/ratgeber/${g.slug}`;
  return { title: g.metaTitle, description: g.description, alternates: { canonical: url }, openGraph: { type: "article", title: g.metaTitle, description: g.description, url, modifiedTime: g.updated } };
}

function BlockView({ block }: { block: Block }) {
  if (block.type === "p") return <p>{block.text}</p>;
  if (block.type === "list") return <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-plum">{block.items.map((i) => <li key={i}>{i}</li>)}</ul>;
  if (block.type === "steps") return <ol className="flex list-decimal flex-col gap-3 pl-6 marker:font-mono marker:text-sm marker:text-plum">{block.items.map((i) => <li key={i} className="pl-1">{i}</li>)}</ol>;
  return (
    <div className="overflow-x-auto rounded-2xl border border-line">
      <table className="block w-full text-left text-[15px] sm:table">
        <thead className="sr-only bg-ground text-sm sm:not-sr-only sm:table-header-group">
          <tr>{block.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody className="block sm:table-row-group">
          {block.rows.map(([first, ...rest]) => (
            <tr key={first} className="block border-t border-line px-4 py-3 align-top first:border-t-0 sm:table-row sm:p-0 sm:first:border-t">
              <th scope="row" className="block font-semibold text-ink sm:table-cell sm:px-4 sm:py-3">{first}</th>
              {rest.map((c, i) => <td key={i} className="mt-1 block sm:mt-0 sm:table-cell sm:px-4 sm:py-3"><span className="text-sm font-semibold sm:hidden">{block.head[i + 1]}: </span>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function RatgeberSeite({ params }: Props) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const path = `/ratgeber/${g.slug}`;
  const org = { "@type": "Organization", name: SITE_NAME, url: SITE_URL };

  return (
    <>
      <Header dark cta={{ href: g.cta.href, label: g.cta.label }} />
      <main>
        <Breadcrumbs items={[{ name: "Start", path: "/" }, { name: "Ratgeber", path: "/ratgeber" }, { name: g.title, path }]} />
        <JsonLd data={{ "@type": "Article", headline: g.title, description: g.description, inLanguage: "de", dateModified: g.updated, datePublished: g.updated, mainEntityOfPage: `${SITE_URL}${path}`, author: org, publisher: org }} />
        <section className="bg-night text-white">
          <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
            <h1 className="text-[clamp(38px,5.5vw,64px)] leading-[1.02]">{g.title}</h1>
            <p className="mt-5 text-sm text-[#E5D6F2]">Stand: <time dateTime={g.updated}>{new Date(g.updated).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p>
          </div>
        </section>
        <Section inner="max-w-3xl flex flex-col gap-12">
          <div className="rounded-2xl bg-plum-soft p-7">
            <h2 className="text-2xl">Kurz gesagt</h2>
            <p className="mt-3 text-lg leading-relaxed">{g.short}</p>
          </div>
          {g.sections.map((s) => (
            <section key={s.h} className="flex flex-col gap-5 leading-relaxed text-ink-2">
              <h2 className="text-[clamp(30px,3.6vw,42px)] leading-tight text-ink">{s.h}</h2>
              {s.blocks.map((b, i) => <BlockView key={i} block={b} />)}
            </section>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-ground p-7">
            <p className="font-serif text-2xl">{g.cta.text}</p>
            <Button asChild><Link href={g.cta.href}>{g.cta.label}</Link></Button>
          </div>
        </Section>
        <Section className="bg-ground"><Faq items={g.faq} /></Section>
        <Section inner="max-w-3xl flex flex-col gap-10">
          <div>
            <h2 className="mb-4 text-3xl">Quellen</h2>
            <ul className="flex list-disc flex-col gap-2 pl-6 text-[15px]">{g.sources.map((s) => <li key={s.url}><a href={s.url} className="text-plum underline underline-offset-4">{s.label}</a></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-4 text-3xl">Weiterlesen</h2>
            <ul className="flex flex-col gap-2">
              {GUIDES.filter((x) => x.slug !== g.slug).map((x) => <li key={x.slug}><Link href={`/ratgeber/${x.slug}`} className="text-plum underline-offset-4 hover:underline">{x.title}</Link></li>)}
              <li><Link href="/duft" className="text-plum underline-offset-4 hover:underline">Alle Düfte mit Neupreis und Duftnoten</Link></li>
            </ul>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
