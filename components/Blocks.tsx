import Link from "next/link";
import { PRICING, SITE_NAME } from "@/lib/site";
import { Bottle } from "./Bottle";
import { CheckIcon, LockIcon, ShieldIcon, TruckIcon } from "./Icons";

export function Seal() {
  return (
    <span className="seal"><ShieldIcon /> Flakon und Duftbild geprüft</span>
  );
}

export function TrustBar() {
  const items = [
    { icon: <CheckIcon />, title: "Jeder Flakon geprüft", text: "Prüfung in Deutschland vor dem Versand" },
    { icon: <LockIcon />, title: "Geld erst nach Prüfung", text: "Über einen lizenzierten Zahlungsanbieter" },
    { icon: <TruckIcon />, title: "Versand mit unserem Label", text: "Sicher und gefahrgut-gerecht verpackt" },
  ];
  return (
    <div className="trust">
      {items.map((i) => (
        <div className="trust__item" key={i.title}>
          <span className="trust__icon">{i.icon}</span>
          <div>
            <strong>{i.title}</strong>
            <p className="small muted">{i.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PriceCompare() {
  return (
    <div className="compare">
      <div className="card"><span className="card__label">Ankauf-Dienste</span><span className="card__value">25–35 %</span><span className="small muted">vom Neupreis</span></div>
      <div className="card"><span className="card__label">Vinted, Kleinanzeigen</span><span className="card__value">Unsicher</span><span className="small muted">Käufer fürchten Fakes</span></div>
      <div className="card card--plum"><span className="card__label">{SITE_NAME}</span><span className="card__value">ca. {PRICING.sellerSharePercent} %</span><span className="small">vom anteiligen Neupreis</span></div>
    </div>
  );
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="steps">
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="steps__n">{i + 1}</span>
          <h3>{s.title}</h3>
          <p className="small muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export type QA = { q: string; a: string };

export function Faq({ items }: { items: QA[] }) {
  return (
    <div className="faq">
      {items.map((i) => (
        <details key={i.q}>
          <summary>{i.q}</summary>
          <p>{i.a}</p>
        </details>
      ))}
    </div>
  );
}

/** FAQ als strukturierte Daten für Google. */
export function FaqJsonLd({ items }: { items: QA[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function BottleCard({ brand, name, meta, fill }: { brand: string; name: string; meta: string; fill: number }) {
  return (
    <article className="bottle-card">
      <div className="bottle-card__img">
        <span className="bottle-card__tag">Beispiel</span>
        <Bottle fill={fill} />
      </div>
      <div className="bottle-card__body">
        <span className="small" style={{ color: "var(--ink-3)" }}>{brand}</span>
        <strong style={{ fontSize: 17 }}>{name}</strong>
        <span className="small muted">{meta}</span>
        <div className="bottle-card__foot"><span className="small muted">Preis folgt</span><span className="ok">✓ Geprüft</span></div>
      </div>
    </article>
  );
}

export function CtaLink({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "secondary" }) {
  return <Link href={href} className={`btn btn--${variant}`}>{children}</Link>;
}
