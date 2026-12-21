import type { Metadata } from "next";
import { Footer, Header } from "@/components/Layout";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

// TODO vor dem Livegang: echte Angaben nach § 5 DDG eintragen.
export default function Impressum() {
  return (
    <>
      <Header />
      <main className="py-20">
        <div className="mx-auto max-w-3xl px-6 [&_h1]:text-5xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-3xl [&_p]:leading-relaxed [&_p]:text-ink-2">
          <h1 className="text-5xl">Impressum</h1>
          <h2>Angaben gemäß § 5 DDG</h2>
          <p>[Vor- und Nachname / Firma]<br />[Straße und Hausnummer]<br />[PLZ Ort]</p>
          <h2>Kontakt</h2>
          <p>E-Mail: [E-Mail-Adresse]</p>
          <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>[Name, Anschrift]</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
