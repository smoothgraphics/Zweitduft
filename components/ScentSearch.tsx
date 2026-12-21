"use client";
import { Command } from "cmdk";
import { Search, X } from "lucide-react";
import { useState } from "react";
import { FRAGRANCES, type Fragrance } from "@/lib/fragrances";

/** Duft-Suche: findet Marke und Duft zusammen. Freitext bleibt möglich. */
export function ScentSearch({ value, onChange }: { value: Fragrance | null; onChange: (f: Fragrance | null) => void }) {
  const [q, setQ] = useState("");

  if (value) {
    return (
      <div className="flex min-h-13 items-center justify-between gap-3 rounded-xl border-[1.5px] border-plum bg-plum-soft px-4">
        <span>
          <span className="font-serif text-xl">{value.name || "Eigener Eintrag"}</span>
          {value.brand && <span className="ml-2 text-xs tracking-[0.08em] text-ink-3 uppercase">{value.brand}</span>}
        </span>
        <button type="button" onClick={() => { onChange(null); setQ(""); }} className="flex size-11 items-center justify-center rounded-full hover:bg-white" aria-label="Auswahl ändern">
          <X className="size-4" />
        </button>
      </div>
    );
  }

  return (
    <Command label="Duft suchen" className="relative" filter={(v, s) => (v.toLowerCase().includes(s.toLowerCase()) ? 1 : 0)}>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-3" aria-hidden />
        <Command.Input
          value={q}
          onValueChange={setQ}
          placeholder="z. B. Aventus oder Baccarat Rouge"
          className="min-h-13 w-full rounded-xl border-[1.5px] border-field bg-white pr-4 pl-11 text-base outline-none placeholder:text-ink-3 focus:border-plum"
        />
      </div>
      {q.trim().length > 0 && (
        <Command.List className="absolute inset-x-0 top-[calc(100%+6px)] z-20 max-h-80 overflow-auto rounded-xl border border-line bg-white p-1.5 shadow-[0_12px_32px_rgba(23,21,31,0.10)]">
          {FRAGRANCES.map((f) => (
            <Command.Item
              key={f.brand + f.name}
              value={`${f.name} ${f.brand}`}
              onSelect={() => onChange(f)}
              className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 data-[selected=true]:bg-plum-soft"
            >
              <span className="font-serif text-xl">{f.name}</span>
              <span className="text-xs tracking-[0.08em] text-ink-3 uppercase">{f.brand}</span>
            </Command.Item>
          ))}
          <Command.Item
            value={`__frei__ ${q}`}
            forceMount
            onSelect={() => onChange({ brand: "", name: q.trim() })}
            className="mt-1 flex min-h-11 cursor-pointer items-center rounded-lg border-t border-line px-3 py-2 text-sm text-ink-2 data-[selected=true]:bg-plum-soft"
          >
            Nicht dabei? „{q.trim()}“ trotzdem eintragen
          </Command.Item>
        </Command.List>
      )}
    </Command>
  );
}
