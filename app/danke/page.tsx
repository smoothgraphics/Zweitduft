import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Header";

export const metadata: Metadata = { title: "Bestätigt", robots: { index: false } };

export default async function Danke({ searchParams }: { searchParams: Promise<{ status?: string; typ?: string }> }) {
  const { status, typ } = await searchParams;
  const ok = status === "ok";
  return (
    <>
      <Header />
      <main className="section">
        <div className="wrap stack" style={{ maxWidth: 720 }}>
          {ok ? (
            <>
              <h1>Danke, du bist dabei.</h1>
              <p className="lead">
                {typ === "seller"
                  ? "Dein Flakon ist vorgemerkt. Wir schicken dir gleich eine kurze Umfrage und melden uns zum Start mit einem Preisvorschlag."
                  : "Du bist auf der Warteliste. Wir schicken dir gleich eine kurze Umfrage und melden uns, sobald die ersten Flakons online sind."}
              </p>
            </>
          ) : (
            <>
              <h1>Der Link funktioniert nicht.</h1>
              <p className="lead">Der Bestätigungslink ist abgelaufen oder ungültig. Bitte trag dich noch einmal ein.</p>
            </>
          )}
          <Link href="/" className="btn btn--secondary" style={{ alignSelf: "flex-start" }}>Zur Startseite</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
