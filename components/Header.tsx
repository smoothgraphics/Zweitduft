import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function Header({ cta }: { cta?: { href: string; label: string } }) {
  return (
    <header className="header">
      <div className="wrap header__in">
        <Link href="/" className="logo">{SITE_NAME}</Link>
        <nav className="nav" aria-label="Hauptnavigation">
          <Link href="/verkaufen">Verkaufen</Link>
          <Link href="/kaufen">Kaufen</Link>
          <Link href="/so-pruefen-wir">So prüfen wir</Link>
          {cta && <Link href={cta.href} className="btn btn--primary btn--small">{cta.label}</Link>}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <span>© {new Date().getFullYear()} {SITE_NAME}</span>
        <div className="row" style={{ gap: 24 }}>
          <Link href="/verkaufen">Verkaufen</Link>
          <Link href="/kaufen">Kaufen</Link>
          <Link href="/so-pruefen-wir">So prüfen wir</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </div>
      </div>
    </footer>
  );
}
