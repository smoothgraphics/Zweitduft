# Parfum-Marktplatz: Landingpages (Fake-Door-Test)

Next.js-App für den 3-Wochen-Validierungstest. Akquise nur über Anzeigen (Google, Meta, TikTok) und SEO.

## Seiten

| Pfad | Ziel | Messpunkt |
|---|---|---|
| `/` | Besucher auf Kaufen oder Verkaufen lenken | Klick auf Einstieg |
| `/verkaufen` | Flakon-Angaben sammeln (3 Schritte) | Formular abgeschickt + bestätigt |
| `/kaufen` | Käufer-Warteliste (keine Reservierung) | Opt-in bestätigt |
| `/so-pruefen-wir` | Vertrauen | Weiterklick |
| `/impressum`, `/datenschutz` | Pflicht | – |

Anzeigen zeigen direkt auf `/verkaufen` oder `/kaufen`, immer mit UTM-Parametern
(z. B. `?utm_source=meta&utm_campaign=verkaufen-test1`).

## Ablauf eines Leads

1. Formular → `POST /api/lead` (Honeypot + Turnstile) → Zeile in `leads` (Neon) mit UTM-Quelle.
2. Resend schickt die Double-Opt-in-Mail mit Link `/bestaetigen?token=…`.
3. Klick → `confirmed_at` wird gesetzt → Kontakt geht in die Brevo-Liste (Verkäufer oder Käufer).
4. Brevo-Automation schickt die Umfrage (in Brevo einrichten: Trigger „zur Liste hinzugefügt“).

Trichter-Ereignisse (`page_view`, `form_start`, `form_step_2`, `form_step_3`, `form_submit`) landen
cookielos in `events`. Die View `funnel_by_source` zeigt den Trichter je Kanal.

## Lokal starten

```bash
npm install
cp .env.example .env.local   # Werte eintragen; ohne Werte läuft alles, Mails landen im Log
npm run dev
```

## Live schalten (Vercel)

1. Repo in Vercel importieren.
2. Neon über Vercel Marketplace verbinden (setzt `DATABASE_URL`), dann `db/schema.sql` einmal ausführen.
3. Resend: Domain verifizieren, `RESEND_API_KEY` und `MAIL_FROM` setzen.
4. Cloudflare Turnstile: Site anlegen, beide Keys setzen.
5. Brevo: zwei Listen anlegen, IDs + API-Key setzen, Umfrage-Automation bauen.
6. `NEXT_PUBLIC_SITE_NAME` und `NEXT_PUBLIC_SITE_URL` setzen, Domain verbinden.

## Offen vor dem Livegang

- Name bestätigen (Vorschlag: Zweitduft), dann `NEXT_PUBLIC_SITE_NAME` setzen.
- Impressum und Datenschutz mit echten Angaben füllen und prüfen lassen.
- Meta-/TikTok-/Google-Pixel: noch nicht eingebaut. Braucht ein Cookie-Banner (Consent). Ohne Pixel
  messen wir Conversions über UTM + `leads`-Tabelle.
- Zielpreise sind Vorschlag (`lib/site.ts`, `PRICING`).
