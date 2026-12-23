import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Layout";

export const metadata: Metadata = { title: "Bestätigt", robots: { index: false } };

export default async function Danke({ searchParams }: { searchParams: Promise<{ status?: string; typ?: string }> }) {
  const { status, typ } = await searchParams;
  const ok = status === "ok";
  return (
    <>
      <Header />
      <main className="py-20">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6">
          {ok ? (
            <>
              <h1 className="text-5xl">Danke, du bist dabei.</h1>
              <p className="text-lg leading-relaxed text-ink-2">
                {typ === "seller"
                  ? "Dein Flakon ist vorgemerkt. Wir schicken dir gleich eine kurze Umfrage und melden uns, sobald du deinen Flakon anbieten kannst."
                  : "Deine Wunschliste ist gespeichert. Wir schicken dir gleich eine kurze Umfrage und melden uns, sobald die ersten Flakons online sind."}
              </p>
            </>
          ) : (
            <>
              <h1 className="text-5xl">Der Link funktioniert nicht.</h1>
              <p className="text-lg leading-relaxed text-ink-2">Der Bestätigungslink ist abgelaufen oder ungültig. Bitte trag dich noch einmal ein.</p>
            </>
          )}
          <Link href="/" className="inline-flex min-h-13 items-center self-start rounded-full border border-ink px-7 font-semibold">Zur Startseite</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
