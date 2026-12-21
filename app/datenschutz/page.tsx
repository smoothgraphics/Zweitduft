import type { Metadata } from "next";
import { Footer, Header } from "@/components/Layout";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutz", robots: { index: false } };

// Entwurf. Vor dem Livegang rechtlich prüfen lassen und Verantwortlichen eintragen.
export default function Datenschutz() {
  return (
    <>
      <Header />
      <main className="py-20">
        <div className="mx-auto max-w-3xl px-6 [&_h1]:text-5xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-3xl [&_p]:leading-relaxed [&_p]:text-ink-2">
          <h1 className="text-5xl">Datenschutzerklärung</h1>
          <p><strong>Entwurf, vor dem Livegang prüfen.</strong></p>
          <h2>Verantwortlicher</h2>
          <p>[Name, Anschrift, E-Mail wie im Impressum]</p>
          <h2>Was wir speichern</h2>
          <p>Wenn du dich einträgst, speichern wir deine E-Mail-Adresse, deine Angaben im Formular und die Herkunft deines Besuchs (zum Beispiel „Google-Anzeige“). Rechtsgrundlage ist deine Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Für freiwillige Neuigkeiten ist es deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).</p>
          <p>Wir bestätigen jede Anmeldung per E-Mail (Double Opt-in). Nicht bestätigte Einträge löschen wir nach 30 Tagen.</p>
          <h2>Dienstleister</h2>
          <p>Hosting: Vercel Inc. Datenbank: Neon (Server in der EU). E-Mail-Versand: Resend. Umfrage und Newsletter: Brevo (Sendinblue GmbH, Berlin). Spam-Schutz: Cloudflare Turnstile. Mit allen Anbietern bestehen Verträge zur Auftragsverarbeitung.</p>
          <h2>Messung</h2>
          <p>{SITE_NAME} zählt Seitenaufrufe und Formularschritte ohne Cookies. Wir speichern dafür nur eine zufällige, gehashte Sitzungs-ID.</p>
          <h2>Deine Rechte</h2>
          <p>Du kannst jederzeit Auskunft, Berichtigung und Löschung verlangen. Schreib uns dazu eine E-Mail. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
