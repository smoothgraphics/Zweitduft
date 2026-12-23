"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bottle } from "@/components/Brand";
import { ScentSearch } from "@/components/ScentSearch";
import { Turnstile } from "@/components/Turnstile";
import { Button } from "@/components/ui/button";
import { Check, Input, Label, Select } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { ToggleChip, ToggleGroup } from "@/components/ui/toggle-group";
import { estimate } from "@/lib/estimate";
import { findBySlug, refPrice, type Fragrance } from "@/lib/fragrances";
import { SIZES } from "@/lib/site";
import { submitLead, track } from "@/lib/track";
import { cn } from "@/lib/utils";

export function SellFlow() {
  const [step, setStep] = useState(1);
  const [scent, setScent] = useState<Fragrance | null>(null);
  const [brand, setBrand] = useState("");
  const [size, setSize] = useState("100 ml");
  const [fill, setFill] = useState(75);
  const [typedPrice, setTypedPrice] = useState<string | null>(null);
  const [box, setBox] = useState(false);
  const [eu, setEu] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const started = useRef(false);

  // Duft-Seiten verlinken mit ?duft=creed-aventus&ml=100: Duft und Größe sind dann schon gewählt.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const f = findBySlug(p.get("duft") ?? "");
    if (!f) return;
    setScent(f);
    const s = `${p.get("ml")} ml`;
    if (SIZES.includes(s)) setSize(s);
  }, []);

  const touch = () => {
    if (!started.current) {
      started.current = true;
      track("form_start");
    }
  };
  // Richtpreis aus der Liste, bis der Verkäufer selbst einen Preis eintippt.
  const guide = refPrice(scent, size);
  const newPrice = typedPrice ?? (guide ? String(guide) : "");
  const est = useMemo(() => estimate(Number(newPrice), fill), [newPrice, fill]);
  const brandName = scent?.brand || brand.trim();

  const next = () => {
    setError("");
    if (step === 1 && (!scent?.name || !brandName)) return setError("Bitte wähle deinen Duft und gib die Marke an.");
    if (step === 2 && !eu) return setError("Wir nehmen nur Flakons an, die im Handel in der EU gekauft wurden.");
    track(step === 1 ? "form_step_2" : "form_step_3");
    setStep(step + 1);
    document.getElementById("formular")?.scrollIntoView({ block: "start" });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) return next();
    setError("");
    setBusy(true);
    const r = await submitLead({
      kind: "seller", email, consent, website, turnstile: token,
      data: { brand: brandName, scent: scent?.name ?? "", size, fill, box, boughtInEu: eu, newPrice, wishPrice: "" },
    });
    setBusy(false);
    if (r.ok) setDone(true);
    else setError(r.error);
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-white p-8">
        <h3 className="text-3xl">Fast geschafft.</h3>
        <p className="mt-3 text-ink-2">Wir haben dir eine E-Mail an {email} geschickt. Bitte klicke dort auf „Jetzt bestätigen“.</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-start gap-6">
        <form onSubmit={submit} noValidate className="flex min-w-0 flex-[999_1_520px] flex-col gap-6 rounded-2xl bg-white p-6 sm:p-8">
          <div className="flex gap-2" aria-hidden>{[1, 2, 3].map((i) => <span key={i} className={cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-plum" : "bg-line")} />)}</div>
          <span className="font-mono text-xs text-ink-3" aria-live="polite">SCHRITT {step} VON 3</span>

          {step === 1 && (
            <div className="flex flex-col gap-5" onFocusCapture={touch}>
              <div className="flex flex-col gap-1.5">
                <span className="text-[15px] font-semibold">Welcher Duft?</span>
                <ScentSearch value={scent} onChange={(f) => { setScent(f); setTypedPrice(null); }} />
              </div>
              {scent && !scent.brand && <Label>Marke<Input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="z. B. Creed" /></Label>}
              <Label>Größe<Select value={size} onChange={(e) => setSize(e.target.value)}>{SIZES.map((s) => <option key={s}>{s}</option>)}</Select></Label>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-6">
                <Bottle fill={fill} width={92} label="Flakon-Vorschau" />
                <div className="flex min-w-[240px] flex-1 flex-col gap-3">
                  <span className="text-[15px] font-semibold">Füllstand <span className="ml-1 font-serif text-3xl font-normal">{fill} %</span></span>
                  <Slider min={10} max={100} step={5} value={[fill]} onValueChange={([v]) => setFill(v)} />
                  <ToggleGroup type="single" value={String(fill)} onValueChange={(v) => v && setFill(Number(v))} aria-label="Füllstand schnell wählen">
                    {[25, 50, 75, 100].map((v) => <ToggleChip key={v} value={String(v)} className="min-w-16">{v} %</ToggleChip>)}
                  </ToggleGroup>
                  <span className="text-[13px] text-ink-3">Eine Schätzung reicht. Wir messen bei der Prüfung nach.</span>
                </div>
              </div>
              <Label>
                Was hat der Flakon neu gekostet? (ca. €)
                <Input value={newPrice} onChange={(e) => setTypedPrice(e.target.value.replace(/\D/g, "").slice(0, 5))} inputMode="numeric" placeholder="z. B. 280" />
                {guide && typedPrice === null && <span className="text-[13px] font-normal text-ink-3">Richtpreis im Handel für {size}. Du kannst den Wert ändern.</span>}
              </Label>
              <div className="flex flex-col gap-3">
                <Check checked={box} onChange={(e) => setBox(e.target.checked)}>Originalkarton vorhanden</Check>
                <Check checked={eu} onChange={(e) => setEu(e.target.checked)}>Im Handel in der EU gekauft</Check>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4">
              <Label>E-Mail<Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@beispiel.de" autoComplete="email" /></Label>
              <label className="absolute -left-[9999px]" aria-hidden>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
              <p className="text-sm leading-relaxed text-ink-2">Du bekommst eine E-Mail zur Bestätigung. Danach senden wir dir eine kurze Umfrage und zum Start einen Preisvorschlag. Mehr in der <Link href="/datenschutz" className="text-plum underline">Datenschutzerklärung</Link>.</p>
              <Check checked={consent} onChange={(e) => setConsent(e.target.checked)} className="text-[13px] text-ink-2">Ich möchte zusätzlich Neuigkeiten per E-Mail. Freiwillig, Abmeldung jederzeit.</Check>
              <Turnstile onToken={setToken} />
            </div>
          )}

          {error && <p role="alert" className="text-sm font-semibold text-[#A1263A]">{error}</p>}

          <div className="flex justify-between gap-3">
            {step > 1 ? <Button type="button" variant="secondary" onClick={() => { setError(""); setStep(step - 1); }}>Zurück</Button> : <span />}
            <Button type="submit" disabled={busy}>{step === 3 ? (busy ? "Wird gesendet …" : "Eintrag absenden") : "Weiter"}</Button>
          </div>
        </form>

        <aside className="hidden flex-[1_1_300px] flex-col gap-4 rounded-2xl bg-night p-7 text-white lg:sticky lg:top-24 lg:flex" aria-live="polite">
          <span className="text-xs font-semibold tracking-[0.14em] text-lilac uppercase">Deine Schätzung</span>
          <p className="text-sm text-[#E5D6F2]">{scent ? `${scent.name}${brandName ? ` · ${brandName}` : ""} · ${size} · ${fill} %` : "Wähle zuerst deinen Duft."}</p>
          <p className="font-serif text-[52px] leading-none">{est ? `${est.low} – ${est.high} €` : "– €"}</p>
          <div className="h-2 rounded-full bg-white/15"><div className="h-full rounded-full bg-lilac transition-all" style={{ width: `${fill}%` }} /></div>
          <p className="text-[13px] leading-relaxed text-[#E5D6F2]">
            {est ? `Unverbindlich. Ankauf-Dienste zahlen dafür ca. ${est.ankauf} €.` : (scent ? "Für diesen Duft haben wir noch keinen Richtpreis. Gib in Schritt 2 den Neupreis an." : "Die Schätzung erscheint, sobald du einen Duft wählst.")}
          </p>
        </aside>
      </div>

      <MobileBar label={est ? `${est.low} – ${est.high} €` : "Kostenlos eintragen"} sub={est ? "deine Schätzung" : "unverbindlich"} />
    </>
  );
}

/** Feste Leiste unten, nur mobil. */
function MobileBar({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="fixed inset-x-3 bottom-3 z-30 flex items-center gap-3 rounded-2xl bg-white p-3 pl-4 shadow-[0_-6px_24px_rgba(23,21,31,0.14)] lg:hidden">
      <div className="flex flex-1 flex-col">
        <strong className="font-serif text-[22px] leading-tight font-normal">{label}</strong>
        <span className="text-xs text-ink-3">{sub}</span>
      </div>
      <a href="#formular" className="inline-flex min-h-11 items-center rounded-full bg-plum px-5 text-sm font-semibold text-white">Zum Formular</a>
    </div>
  );
}
