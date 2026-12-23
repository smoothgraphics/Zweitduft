import type { Metadata } from "next";
import { Footer, Header } from "@/components/Layout";
import { LEGAL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutz", robots: { index: false } };

// Fristen müssen zu app/api/cleanup/route.ts passen, Dienstleister zu den eingerichteten Konten.
export default function Datenschutz() {
  return (
    <>
      <Header />
      <main className="py-20">
        <div className="mx-auto max-w-3xl px-6 [&_h1]:text-5xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-3xl [&_li]:leading-relaxed [&_li]:text-ink-2 [&_p]:mb-3 [&_p]:leading-relaxed [&_p]:text-ink-2 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-6">
          <h1>Datenschutzerklärung</h1>
          <p className="mt-4">Stand: Dezember 2026</p>

          <h2>1. Verantwortlicher</h2>
          <p>{LEGAL.name}, {LEGAL.street}, {LEGAL.city}<br />E-Mail: {LEGAL.email}</p>

          <h2>2. Aufruf der Website</h2>
          <p>Beim Aufruf der Website verarbeitet unser Hosting-Anbieter technische Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem. Ohne diese Daten können wir die Website nicht ausliefern und nicht schützen. Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren Website (Art. 6 Abs. 1 lit. f DSGVO).</p>

          <h2>3. Formulare für Verkäufer und Käufer</h2>
          <p>Wenn du dich einträgst, speichern wir diese Daten:</p>
          <ul>
            <li>deine E-Mail-Adresse,</li>
            <li>als Verkäufer: Duft, Größe, Füllstand, Zustand und Wunschpreis,</li>
            <li>als Käufer: Marken oder Duft und Budget,</li>
            <li>den Zeitpunkt deines Eintrags und deiner Bestätigung,</li>
            <li>die Herkunft deines Besuchs, zum Beispiel „Google-Anzeige“, die Einstiegsseite und die verweisende Website.</li>
          </ul>
          <p>Wir nutzen diese Daten, um dir eine kurze Umfrage und Hinweise zum Start oder zu passenden Flakons zu schicken. Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Neuigkeiten schicken wir dir nur, wenn du das zusätzlich ankreuzt.</p>
          <p>Die Herkunft deines Besuchs speichern wir, um den Erfolg unserer Werbung zu messen. Rechtsgrundlage dafür ist unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).</p>
          <p>Du bestätigst deinen Eintrag über einen Link in einer E-Mail (Double Opt-in). Damit weisen wir deine Einwilligung nach. Du kannst deine Einwilligung jederzeit widerrufen: über den Abmelde-Link in unseren E-Mails oder mit einer Nachricht an {LEGAL.email}. Der Widerruf gilt für die Zukunft.</p>
          <p>Die Angabe deiner Daten ist freiwillig. Ohne E-Mail-Adresse können wir deinen Eintrag nicht annehmen.</p>

          <h2>4. Messung ohne Cookies</h2>
          <p>{SITE_NAME} zählt Seitenaufrufe und Formularschritte. Wir setzen dafür keine Cookies und speichern nichts auf deinem Gerät. Dein Browser erzeugt beim Laden der Seite eine zufällige Nummer. Wir speichern sie nur als Hash. Wenn du die Seite neu lädst, entsteht eine neue Nummer. Rechtsgrundlage ist unser berechtigtes Interesse, die Website zu verbessern (Art. 6 Abs. 1 lit. f DSGVO).</p>

          <h2>5. Schutz vor Spam</h2>
          <p>Unsere Formulare nutzen Cloudflare Turnstile. Der Dienst prüft, ob ein Mensch das Formular ausfüllt. Dabei verarbeitet Cloudflare deine IP-Adresse und technische Merkmale deines Browsers. Rechtsgrundlage ist unser berechtigtes Interesse am Schutz vor Missbrauch (Art. 6 Abs. 1 lit. f DSGVO).</p>

          <h2>6. Empfänger der Daten</h2>
          <p>Diese Dienstleister verarbeiten Daten in unserem Auftrag:</p>
          <ul>
            <li>Vercel Inc., USA: Hosting der Website</li>
            <li>Databricks, Inc. (Neon), USA: Datenbank, Speicherort Frankfurt am Main</li>
            <li>Resend (Plus Five Five, Inc.), USA: Versand der Bestätigungs-E-Mail</li>
            <li>Brevo GmbH, Berlin: Umfrage und Neuigkeiten</li>
            <li>Cloudflare, Inc., USA: Schutz vor Spam</li>
          </ul>
          <p>Bei Dienstleistern in den USA können Daten in die USA gelangen. Grundlage dafür ist der Angemessenheitsbeschluss zum EU-US Data Privacy Framework, soweit der Anbieter zertifiziert ist. Sonst gelten die Standardvertragsklauseln der EU-Kommission.</p>
          <p>Wir verkaufen deine Daten nicht.</p>

          <h2>7. Speicherdauer</h2>
          <ul>
            <li>Nicht bestätigte Einträge löschen wir nach 30 Tagen.</li>
            <li>Bestätigte Einträge löschen wir, wenn du deine Einwilligung widerrufst, spätestens nach 24 Monaten.</li>
            <li>Messdaten löschen wir nach 12 Monaten.</li>
          </ul>

          <h2>8. Deine Rechte</h2>
          <p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit (Art. 15 bis 20 DSGVO). Schreib uns dazu an {LEGAL.email}.</p>
          <p><strong>Widerspruch:</strong> Du kannst der Verarbeitung widersprechen, die wir auf unser berechtigtes Interesse stützen (Art. 21 DSGVO). Werbung kannst du jederzeit ohne Angabe von Gründen widersprechen.</p>
          <p>Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel an deinem Wohnort.</p>
          <p>Wir treffen keine automatisierten Entscheidungen über dich und erstellen keine Profile nach Art. 22 DSGVO.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
