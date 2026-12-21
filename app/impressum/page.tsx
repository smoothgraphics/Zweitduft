import type { Metadata } from "next";
import { Footer, Header } from "@/components/Header";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

// TODO vor dem Livegang: echte Angaben nach § 5 DDG eintragen.
export default function Impressum() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="wrap prose">
          <h1>Impressum</h1>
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
