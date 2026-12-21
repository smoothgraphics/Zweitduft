import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export type Crumb = { name: string; path: string };

/** Brotkrumen mit strukturierten Daten (BreadcrumbList). Der letzte Eintrag ist die aktuelle Seite. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
  };
  return (
    <nav aria-label="Brotkrumen" className="bg-night text-sm text-[#E5D6F2]">
      <ol className="mx-auto flex max-w-6xl flex-wrap gap-x-2 px-6 pt-5">
        {items.map((c, i) => (
          <li key={c.path} className="flex gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i < items.length - 1 ? <Link href={c.path} className="hover:underline">{c.name}</Link> : <span aria-current="page" className="text-white">{c.name}</span>}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </nav>
  );
}
