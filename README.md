# Parfum-Marktplatz: Landingpages (Fake-Door-Test)

Next.js-App für den 3-Wochen-Validierungstest. Look: Richtung B „Editorial Luxus“ (Nachtpflaume, Newsreader für Titel, Inter für Text, IBM Plex Mono für Prüf-Inhalte). UI: Tailwind CSS 4 + shadcn/ui-Bausteine auf Radix (`components/ui`), Tokens in `app/globals.css`. Akquise nur über Anzeigen (Google, Meta, TikTok) und SEO.

## Seiten

| Pfad | Ziel | Messpunkt |
|---|---|---|
| `/` | Besucher auf Kaufen oder Verkaufen lenken | Klick auf Einstieg |
| `/verkaufen` | Duft-Suche, Füllstand, Sofort-Schätzung, E-Mail (3 Schritte) | Formular abgeschickt + bestätigt |
| `/kaufen` | Wunschliste mit Marken und Budget (keine Reservierung) | Opt-in bestätigt |
| `/so-pruefen-wir` | Vertrauen | Weiterklick |
| `/duft`, `/duft/[slug]` | SEO: 16 Duft-Seiten mit anteiligem Neupreis je Füllstand, Duftnoten, Batch-Code | Klick auf „Diesen Duft verkaufen“, Wunschliste je Duft |
| `/ratgeber`, `/ratgeber/[slug]` | SEO und KI-Antworten: 4 Ratgeber mit Kurzantwort und Quellen | Klick auf „Flakon eintragen“ |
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

## Neue shadcn-Bausteine

`npx shadcn@latest add <name>` legt sie in `components/ui` ab (`components.json` ist eingerichtet). Danach Farben auf die Tokens umstellen.

Die Duft-Liste für die Suche liegt in `lib/fragrances.ts`.

## Neue Duft-Seite anlegen

1. Duft mit Richtpreis in `lib/fragrances.ts` eintragen (`ref`, weitere Größen in `more`).
2. Texte in `lib/scents.ts` (`RAW`) ergänzen. Für eine neue Marke auch `BATCH` ergänzen.

Seite, Übersicht und Sitemap entstehen beim Build. Die Preistabelle zeigt nur den anteiligen Neupreis.
Den Verkaufspreis bestimmt der Verkäufer. Provision und Prüfgebühr kommen aus `PRICING` in `lib/site.ts`.
Neupreise stehen zusätzlich im Text (`lead`, `faq`): bei einer Preisänderung beides anpassen.
Die Seiten haben bewusst kein `Product`-Markup, solange es keine echten Angebote gibt.

## Neuen Ratgeber anlegen

Eintrag in `lib/guides.ts` ergänzen. Seite, Übersicht und Sitemap entstehen beim Build.
`short` beantwortet die Frage in 2 bis 4 Sätzen, denn Suchmaschinen und KI-Dienste zitieren solche Absätze.
Jede Aussage über Regeln anderer Anbieter braucht eine Quelle. Bei Änderungen das Datum aktualisieren.

## Nach dem Livegang: Google und KI-Dienste

1. Domain in der Google Search Console anmelden und `/sitemap.xml` einreichen.
2. In der Search Console prüfen, ob die Seite für generative KI-Funktionen der Suche freigegeben ist.
3. Domain in den Bing Webmaster Tools anmelden und die Sitemap einreichen.
4. Prüfen, ob die Firewall des Hostings `OAI-SearchBot`, `PerplexityBot` und `Claude-SearchBot` durchlässt. `robots.txt` erlaubt sie.
