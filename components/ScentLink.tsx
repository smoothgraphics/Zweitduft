import Link from "next/link";
import { refPriceFor } from "@/lib/fragrances";
import type { Scent } from "@/lib/scents";

/** Karte, die zu einer Duft-Seite führt. */
export function ScentLink({ scent }: { scent: Scent }) {
  const price = refPriceFor(scent.fragrance, scent.ml);
  return (
    <Link href={`/duft/${scent.slug}`} className="flex flex-col gap-2 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-plum">
      <span className="text-xs tracking-[0.1em] text-ink-3 uppercase">{scent.fragrance.brand}</span>
      <span className="font-serif text-[28px] leading-tight">{scent.fragrance.name}</span>
      {price && <span className="mt-auto text-sm text-ink-2">Neupreis ca. {price.eur} € für {scent.ml} ml</span>}
    </Link>
  );
}
