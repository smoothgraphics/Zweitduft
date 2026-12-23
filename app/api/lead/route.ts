import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { hasDb, sql } from "@/lib/db";
import { sendConfirmMail } from "@/lib/mail";
import { IS_LIVE } from "@/lib/site";
import { verifyTurnstile } from "@/lib/turnstile";
import { cleanAttribution, parseLead } from "@/lib/validate";

const MAX_MAILS_PER_HOUR = 3;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Ungültige Anfrage.", 400);
  }
  if (!body || typeof body !== "object") return fail("Ungültige Anfrage.", 400);

  // Honeypot: Bots füllen das versteckte Feld aus.
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });

  // Erst die Eingaben prüfen: Ein Turnstile-Token gilt nur einmal.
  const parsed = parseLead(body);
  if (!parsed.ok) return fail(parsed.error, 400);
  const { lead } = parsed;

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(typeof body.turnstile === "string" ? body.turnstile : undefined, ip))) {
    return fail("Die Spam-Prüfung ist fehlgeschlagen. Bitte versuche es noch einmal.", 400);
  }

  const a = cleanAttribution(body.attribution);
  const page = typeof body.page === "string" && /^\/duft\/[a-z0-9-]{1,100}$/.test(body.page) ? body.page : lead.kind === "seller" ? "/verkaufen" : "/kaufen";
  const token = randomBytes(24).toString("base64url");

  if (!hasDb()) {
    if (IS_LIVE) {
      console.error("[lead] DATABASE_URL fehlt, Eintrag abgelehnt");
      return fail("Einträge sind gerade nicht möglich. Bitte versuche es später noch einmal.", 503);
    }
    console.log("[lead] DATABASE_URL fehlt, Lead nicht gespeichert:", lead);
    await sendConfirmMail(lead.email, token, lead.kind);
    return NextResponse.json({ ok: true });
  }

  const db = sql();
  try {
    // Schutz vor Mail-Bomben: Niemand soll fremde Postfächer mit Bestätigungs-Mails füllen.
    const [{ n }] = (await db`select count(*)::int as n from leads where lower(email) = ${lead.email} and created_at > now() - interval '1 hour'`) as { n: number }[];
    if (n >= MAX_MAILS_PER_HOUR) return fail("Für diese E-Mail-Adresse gab es gerade mehrere Einträge. Bitte versuche es in einer Stunde noch einmal.", 429);

    await db`
      insert into leads (kind, email, data, marketing_consent, utm_source, utm_medium, utm_campaign, utm_content, utm_term, landing_page, referrer, token)
      values (${lead.kind}, ${lead.email}, ${JSON.stringify(lead.data)}::jsonb, ${lead.consent}, ${a.utm_source ?? null}, ${a.utm_medium ?? null},
              ${a.utm_campaign ?? null}, ${a.utm_content ?? null}, ${a.utm_term ?? null}, ${a.landing_page ?? null}, ${a.referrer ?? null}, ${token})`;
  } catch (e) {
    console.error("[lead] Speichern fehlgeschlagen", e);
    return fail("Dein Eintrag konnte nicht gespeichert werden. Bitte versuche es später noch einmal.", 502);
  }

  try {
    await sendConfirmMail(lead.email, token, lead.kind);
  } catch (e) {
    console.error("[mail]", e);
    // Ohne Mail kann niemand bestätigen: Eintrag entfernen, damit ein neuer Versuch sauber startet.
    await db`delete from leads where token = ${token}`.catch(console.error);
    return fail("Die Bestätigungs-Mail konnte nicht gesendet werden. Bitte versuche es später noch einmal.", 502);
  }

  await db`insert into events (name, page, utm_source, utm_campaign) values ('form_submit', ${page}, ${a.utm_source ?? null}, ${a.utm_campaign ?? null})`.catch(console.error);
  return NextResponse.json({ ok: true });
}
