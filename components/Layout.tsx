import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header({ cta, dark }: { cta?: { href: string; label: string }; dark?: boolean }) {
  return (
    <header className={cn("sticky top-0 z-30 border-b backdrop-blur", dark ? "border-white/10 bg-night/95 text-white" : "border-line bg-white/95")}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
        <Link href="/" className="font-serif text-[28px] leading-none no-underline">{SITE_NAME}</Link>
        <nav aria-label="Hauptnavigation" className="flex items-center gap-6 text-[15px]">
          <Link href="/verkaufen" className="hidden hover:underline sm:inline">Verkaufen</Link>
          <Link href="/kaufen" className="hidden hover:underline sm:inline">Kaufen</Link>
          <Link href="/duft" className="hidden hover:underline sm:inline">Düfte</Link>
          <Link href="/so-pruefen-wir" className="hidden hover:underline md:inline">So prüfen wir</Link>
          {cta && (
            <Link href={cta.href} className={cn("inline-flex min-h-11 items-center rounded-full px-5 font-semibold", dark ? "bg-white text-night" : "bg-plum text-white hover:bg-plum-dark")}>
              {cta.label}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-[14px] text-[#D9D6E2]">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6 px-6 py-10">
        <span className="font-serif text-2xl text-white">{SITE_NAME}</span>
        <nav aria-label="Fußzeile" className="flex flex-wrap gap-6">
          <Link href="/verkaufen">Verkaufen</Link>
          <Link href="/kaufen">Kaufen</Link>
          <Link href="/duft">Düfte</Link>
          <Link href="/ratgeber">Ratgeber</Link>
          <Link href="/so-pruefen-wir">So prüfen wir</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </nav>
      </div>
    </footer>
  );
}

export function Section({ className, inner, children, id }: { className?: string; inner?: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", className)}>
      <div className={cn("mx-auto max-w-6xl px-6", inner)}>{children}</div>
    </section>
  );
}

/** Hero auf Nachtpflaume, mit großem Serifentitel. */
export function Hero({ eyebrow, title, lead, children, side }: { eyebrow: string; title: React.ReactNode; lead: string; children?: React.ReactNode; side?: React.ReactNode }) {
  return (
    <section className="bg-night text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-6 py-20 sm:py-24">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
          <span className="text-xs font-semibold tracking-[0.14em] text-lilac uppercase">{eyebrow}</span>
          <h1 className="text-[clamp(44px,6.5vw,84px)] leading-[0.98]">{title}</h1>
          <p className="max-w-xl text-lg leading-relaxed text-[#E5D6F2]">{lead}</p>
          {children}
        </div>
        {side && <div className="flex flex-[1_1_300px] justify-center lg:flex-[0_1_400px]">{side}</div>}
      </div>
    </section>
  );
}

export function Arch({ children }: { children: React.ReactNode }) {
  return <div className="flex h-[380px] w-[300px] items-end justify-center rounded-t-[160px] rounded-b-2xl bg-night-2 pb-8">{children}</div>;
}

/** Illustration aus der Figma-Datei „Parfum-Marktplatz Grafiken“. */
export function Art({ name, alt, className }: { name: "hero-verkaufen" | "hero-kaufen"; alt: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/art/${name}.svg`} alt={alt} width={800} height={1000} fetchPriority="high" className={cn("h-auto w-full max-w-[280px] sm:max-w-[400px]", className)} />;
}

export function Reassure({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-1 text-sm", dark ? "text-[#E5D6F2]" : "text-ink-2")}>
      {items.map((t) => <li key={t} className="flex items-center gap-2"><span aria-hidden className={cn("size-1.5 rounded-full", dark ? "bg-lilac" : "bg-check")} />{t}</li>)}
    </ul>
  );
}
