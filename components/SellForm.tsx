"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { SIZES } from "@/lib/site";
import { submitLead, track } from "@/lib/track";
import { Bottle } from "./Bottle";
import { Turnstile } from "./Turnstile";

type Data = { brand: string; scent: string; size: string; year: string; fill: number; box: boolean; boughtInEu: boolean; wishPrice: string };

export function SellForm() {
  const [step, setStep] = useState(1);
  const [d, setD] = useState<Data>({ brand: "", scent: "", size: "100 ml", year: "", fill: 70, box: false, boughtInEu: false, wishPrice: "" });
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const started = useRef(false);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    if (!started.current) {
      started.current = true;
      track("form_start");
    }
    setD((x) => ({ ...x, [k]: v }));
  };

  const next = () => {
    setError("");
    if (step === 1 && (!d.brand.trim() || !d.scent.trim())) return setError("Bitte gib Marke und Duft an.");
    if (step === 2 && !d.boughtInEu) return setError("Wir nehmen nur Flakons an, die im Handel in der EU gekauft wurden.");
    const s = step + 1;
    track(s === 2 ? "form_step_2" : "form_step_3");
    setStep(s);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) return next();
    setError("");
    setBusy(true);
    const r = await submitLead({ kind: "seller", email, consent, data: d, website, turnstile: token });
    setBusy(false);
    if (r.ok) setDone(true);
    else setError(r.error);
  };

  if (done) {
    return (
      <div className="formbox">
        <p className="success">Fast geschafft. Wir haben dir eine E-Mail an {email} geschickt. Bitte klicke dort auf „Jetzt bestätigen“.</p>
      </div>
    );
  }

  return (
    <form className="formbox" onSubmit={submit} noValidate>
      <div className="progress" aria-hidden="true">{[1, 2, 3].map((i) => <span key={i} className={i <= step ? "on" : ""} />)}</div>
      <span className="small" style={{ color: "var(--ink-3)" }} aria-live="polite">Schritt {step} von 3</span>

      {step === 1 && (
        <div className="grid-fields">
          <label className="field">Marke<input className="input" value={d.brand} onChange={(e) => set("brand", e.target.value)} placeholder="z. B. Creed" autoComplete="off" required /></label>
          <label className="field">Duft<input className="input" value={d.scent} onChange={(e) => set("scent", e.target.value)} placeholder="z. B. Aventus" autoComplete="off" required /></label>
          <label className="field">Größe
            <select className="input" value={d.size} onChange={(e) => set("size", e.target.value)}>{SIZES.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <label className="field">Kaufjahr<input className="input" value={d.year} onChange={(e) => set("year", e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="z. B. 2024" inputMode="numeric" /></label>
        </div>
      )}

      {step === 2 && (
        <div className="row" style={{ gap: 24, alignItems: "center" }}>
          <Bottle fill={d.fill} width={96} label="Flakon-Vorschau" />
          <div className="stack-s" style={{ flex: "1 1 260px" }}>
            <label className="field" htmlFor="fill">Füllstand: {d.fill} %</label>
            <input id="fill" type="range" min={10} max={100} step={5} value={d.fill} onChange={(e) => set("fill", Number(e.target.value))} />
            <span className="small muted">Eine Schätzung reicht. Wir messen bei der Prüfung nach.</span>
            <label className="check"><input type="checkbox" checked={d.box} onChange={(e) => set("box", e.target.checked)} />Originalkarton vorhanden</label>
            <label className="check"><input type="checkbox" checked={d.boughtInEu} onChange={(e) => set("boughtInEu", e.target.checked)} />Im Handel in der EU gekauft</label>
            <label className="field">Wunschpreis in € (optional)<input className="input" value={d.wishPrice} onChange={(e) => set("wishPrice", e.target.value.replace(/[^\d]/g, "").slice(0, 5))} placeholder="z. B. 120" inputMode="numeric" /></label>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="stack-s">
          <label className="field">E-Mail<input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@beispiel.de" autoComplete="email" required /></label>
          <label className="hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
          <p className="small muted">Du bekommst eine E-Mail zur Bestätigung. Danach senden wir dir eine kurze Umfrage und melden uns zum Start mit einem Preisvorschlag. Mehr in der <Link href="/datenschutz">Datenschutzerklärung</Link>.</p>
          <label className="check check--small"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />Ich möchte zusätzlich Neuigkeiten per E-Mail. Freiwillig, Abmeldung jederzeit.</label>
          <Turnstile onToken={setToken} />
        </div>
      )}

      {error && <p className="error" role="alert">{error}</p>}

      <div className="row" style={{ justifyContent: "space-between" }}>
        {step > 1 ? <button type="button" className="btn btn--secondary" onClick={() => { setError(""); setStep(step - 1); }}>Zurück</button> : <span />}
        <button type="submit" className="btn btn--primary" disabled={busy}>{step === 3 ? (busy ? "Wird gesendet …" : "Eintrag absenden") : "Weiter"}</button>
      </div>
    </form>
  );
}
