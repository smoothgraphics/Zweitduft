"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { BRANDS, BUDGETS } from "@/lib/site";
import { submitLead, track } from "@/lib/track";
import { Turnstile } from "./Turnstile";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [brands, setBrands] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState("");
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
  const toggle = (b: string) => { touch(); setBrands((x) => (x.includes(b) ? x.filter((y) => y !== b) : [...x, b])); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const r = await submitLead({ kind: "buyer", email, consent, data: { brands, budget }, website, turnstile: token });
    setBusy(false);
    if (r.ok) setDone(true);
    else setError(r.error);
  };

  if (done) return <p className="success">Danke. Wir haben dir eine E-Mail an {email} geschickt. Bitte klicke dort auf „Jetzt bestätigen“, dann bist du auf der Liste.</p>;

  return (
    <form className="stack-s" style={{ gap: 18 }} onSubmit={submit} noValidate>
      <label className="field">E-Mail<input className="input" type="email" value={email} onFocus={touch} onChange={(e) => setEmail(e.target.value)} placeholder="name@beispiel.de" autoComplete="email" required /></label>
      <label className="hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack-s">
        <legend className="field" style={{ marginBottom: 8 }}>Lieblingsmarken</legend>
        <div className="chips">{BRANDS.map((b) => <button type="button" key={b} className="chip" aria-pressed={brands.includes(b)} onClick={() => toggle(b)}>{b}</button>)}</div>
      </fieldset>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack-s">
        <legend className="field" style={{ marginBottom: 8 }}>Budget pro Flakon</legend>
        <div className="chips">{BUDGETS.map((b) => <button type="button" key={b} className="chip" aria-pressed={budget === b} onClick={() => { touch(); setBudget(b); }}>{b}</button>)}</div>
      </fieldset>
      <p className="small muted">Du bekommst eine E-Mail zur Bestätigung. Danach senden wir dir eine kurze Umfrage und melden uns zum Start. Mehr in der <Link href="/datenschutz">Datenschutzerklärung</Link>.</p>
      <label className="check check--small"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />Ich möchte zusätzlich Neuigkeiten per E-Mail. Freiwillig, Abmeldung jederzeit.</label>
      <Turnstile onToken={setToken} />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="btn btn--primary" disabled={busy}>{busy ? "Wird gesendet …" : "Auf die Warteliste"}</button>
    </form>
  );
}
