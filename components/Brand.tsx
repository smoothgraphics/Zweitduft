import { ShieldCheck, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Flakon-Grafik mit Füllstand (10–100 %). */
export function Bottle({ fill, width = 110, tone = "light", label }: { fill: number; width?: number; tone?: "light" | "dark"; label?: string }) {
  const h = Math.round((140 * fill) / 100);
  const dark = tone === "dark";
  return (
    <svg width={width} height={Math.round((width * 190) / 110)} viewBox="0 0 110 190" role="img" aria-label={label ?? `Flakon zu ${fill} Prozent gefüllt`}>
      <rect x="42" y="6" width="26" height="22" rx="3" fill={dark ? "#E5D6F2" : "#17151F"} />
      <rect x="48" y="28" width="14" height="12" fill={dark ? "#9C7DBA" : "#B9B3C6"} />
      <rect x="12" y="40" width="86" height="144" rx="14" fill={dark ? "none" : "#FFFFFF"} stroke={dark ? "#D9C4EE" : "#B9B3C6"} strokeWidth={dark ? 1.5 : 2} />
      <rect x="14" y={182 - h} width="82" height={h} rx="12" fill={dark ? "#9C7DBA" : "#C9A6E4"} style={{ transition: "y .25s, height .25s" }} />
    </svg>
  );
}

export function Seal({ className }: { className?: string }) {
  return (
    <Badge variant="check" className={cn("self-start px-3.5 py-2 text-sm", className)}>
      <ShieldCheck aria-hidden className="size-[18px]" /> Flakon und Duftbild geprüft
    </Badge>
  );
}

const ROWS: [string, string][] = [
  ["Batch-Code", "✓ plausibel"],
  ["Flakon, Etikett", "✓ original"],
  ["Sprühkopf", "✓ original"],
  ["Duftbild", "✓ Referenz"],
  ["Füllstand", "72 %"],
];

/** Beispiel eines Prüfprotokolls. Mono-Schrift und Prüfgrün nur für Prüf-Inhalte. */
export function ProtocolCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-sm border border-ink bg-white p-5 font-mono text-[13px]", className)}>
      <div className="flex items-center justify-between gap-3">
        <strong>PRÜFPROTOKOLL Nr. 0047</strong>
        <span className="bg-check px-2 py-0.5 text-[11px] font-semibold text-white">BESTANDEN</span>
      </div>
      <p className="mt-1 text-xs text-ink-3">Beispiel</p>
      <dl className="mt-3">
        {ROWS.map(([k, v]) => (
          <div key={k} className="flex justify-between border-t border-dashed border-field py-2.5">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function OfferCard({ brand, name, meta, fill, notes, saving }: { brand: string; name: string; meta: string; fill: number; notes: string[]; saving?: string }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative flex h-60 items-end justify-center bg-plum-soft pb-4">
        <Badge variant="checkSolid" className="absolute top-3 left-3">✓ Geprüft</Badge>
        <Badge variant="dark" className="absolute top-3 right-3">{saving ?? "Beispiel"}</Badge>
        <Bottle fill={fill} width={100} />
      </div>
      <div className="flex flex-col gap-2 p-5">
        <span className="text-xs tracking-[0.1em] text-ink-3 uppercase">{brand}</span>
        <h3 className="text-[30px] leading-none">{name}</h3>
        <span className="text-[13px] text-ink-2">{meta}</span>
        <div className="flex flex-wrap gap-1.5">{notes.map((n) => <Badge key={n} variant="chip">{n}</Badge>)}</div>
        <div className="mt-1 flex items-baseline justify-between border-t border-line pt-3">
          <span className="font-serif text-[26px]">Preis folgt</span>
        </div>
      </div>
    </article>
  );
}

/** Icon in einer Pflaumen-Kachel. Ein Stil für alle Seiten. */
export function IconTile({ icon: Icon, tone = "soft", className }: { icon: LucideIcon; tone?: "soft" | "check" | "dark"; className?: string }) {
  const tones = { soft: "bg-plum-soft text-plum", check: "bg-check-soft text-check", dark: "bg-white/10 text-lilac" };
  return <span aria-hidden className={cn("flex size-12 shrink-0 items-center justify-center rounded-xl", tones[tone], className)}><Icon className="size-6" strokeWidth={1.75} /></span>;
}

export function Steps({ items }: { items: { title: string; text: string; icon?: LucideIcon }[] }) {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-3 border-t border-ink pt-5">
          <div className="flex items-center justify-between">
            {s.icon ? <IconTile icon={s.icon} /> : <span />}
            <span className="font-mono text-xs text-ink-3">0{i + 1}</span>
          </div>
          <h3 className="text-[26px] leading-tight">{s.title}</h3>
          <p className="text-[15px] leading-relaxed text-ink-2">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
