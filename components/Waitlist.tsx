"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Turnstile, TURNSTILE_ON, TURNSTILE_WAIT } from "@/components/Turnstile";
import { Button } from "@/components/ui/button";
import { Check, Input, Label } from "@/components/ui/field";
import { ToggleChip, ToggleGroup } from "@/components/ui/toggle-group";
import { BRANDS, BUDGETS } from "@/lib/site";
import { submitLead, track } from "@/lib/track";

/** scent: Wunschliste für einen einzelnen Duft (Duft-Seite). Die Markenauswahl entfällt dann. */
export function Waitlist({ scent }: { scent?: { brand: string; name: string } }) {
  const [email, setEmail] = useState("");
  const [brands, setBrands] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const touch = () => {
    if (!started.current) {
      started.current = true;
      track("form_start");
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (TURNSTILE_ON && !token) return setError(TURNSTILE_WAIT);
    setError("");
    setBusy(true);
    const r = await submitLead({ kind: "buyer", email, consent, page: location.pathname, data: { brands, budget, scent: scent ? `${scent.brand} ${scent.name}` : "" }, website, turnstile: token });
    setBusy(false);
    if (r.ok) setDone(true);
    else {
      setError(r.error);
      // Ein Turnstile-Token gilt nur einmal: für den nächsten Versuch neu prüfen.
      setToken("");
      setAttempt((n) => n + 1);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-white p-8">
        <h3 className="text-3xl">Danke.</h3>
        <p className="mt-3 text-ink-2">Wir haben dir eine E-Mail an {email} geschickt. Bitte klicke dort auf „Jetzt bestätigen“, dann melden wir uns bei passenden Flakons.</p>
      </div>
    );
  }

  const n = brands.length;
  return (
    <form onSubmit={submit} onFocusCapture={touch} noValidate className="flex flex-col gap-6 rounded-2xl bg-white p-6 sm:p-8">
      {!scent && <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-serif text-[32px] leading-tight">Welche Häuser liebst du?</legend>
        <ToggleGroup type="multiple" value={brands} onValueChange={(v) => { touch(); setBrands(v); }} aria-label="Lieblingsmarken">
          {BRANDS.map((b) => <ToggleChip key={b} value={b}>{b}</ToggleChip>)}
        </ToggleGroup>
      </fieldset>}
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-[15px] font-semibold">Budget pro Flakon</legend>
        <ToggleGroup type="single" value={budget} onValueChange={(v) => { touch(); setBudget(v); }} aria-label="Budget pro Flakon">
          {BUDGETS.map((b) => <ToggleChip key={b} value={b}>{b}</ToggleChip>)}
        </ToggleGroup>
      </fieldset>
      <Label>E-Mail<Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@beispiel.de" autoComplete="email" /></Label>
      <label className="absolute -left-[9999px]" aria-hidden>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
      <p className="text-sm leading-relaxed text-ink-2">Mit dem Absenden willigst du ein, dass wir dir per E-Mail eine kurze Umfrage und Hinweise zu passenden Flakons schicken. Du bestätigst das über einen Link in der ersten E-Mail. Abmelden kannst du dich jederzeit. Mehr in der <Link href="/datenschutz" className="text-plum underline">Datenschutzerklärung</Link>.</p>
      <Check checked={consent} onChange={(e) => setConsent(e.target.checked)} className="text-[13px] text-ink-2">Ich möchte zusätzlich Neuigkeiten per E-Mail. Freiwillig, Abmeldung jederzeit.</Check>
      <Turnstile key={attempt} onToken={setToken} />
      {error && <p role="alert" className="text-sm font-semibold text-[#A1263A]">{error}</p>}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <span className="text-sm text-ink-2">{scent ? `Wir melden uns, sobald ein geprüfter Flakon von ${scent.name} da ist.` : n === 0 ? "Wähle Marken oder lass dich überraschen." : `Wir melden uns bei neuen Flakons von ${n === 1 ? "1 Haus" : `${n} Häusern`}.`}</span>
        <Button type="submit" disabled={busy}>{busy ? "Wird gesendet …" : "Benachrichtige mich"}</Button>
      </div>
    </form>
  );
}
