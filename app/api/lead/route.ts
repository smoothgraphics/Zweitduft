import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { hasDb, sql } from "@/lib/db";
import { sendConfirmMail } from "@/lib/mail";
import { verifyTurnstile } from "@/lib/turnstile";
import { cleanAttribution, parseLead } from "@/lib/validate";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  // Honeypot: Bots füllen das versteckte Feld aus.
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(typeof body.turnstile === "string" ? body.turnstile : undefined, ip))) {
    return NextResponse.json({ error: "Die Spam-Prüfung ist fehlgeschlagen. Bitte lade die Seite neu." }, { status: 400 });
  }

  const parsed = parseLead(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const { lead } = parsed;
  const a = cleanAttribution(body.attribution);
  const page = typeof body.page === "string" && /^\/duft\/[a-z0-9-]{1,100}$/.test(body.page) ? body.page : lead.kind === "seller" ? "/verkaufen" : "/kaufen";
  const token = randomBytes(24).toString("base64url");

  if (hasDb()) {
    const db = sql();
    await db`
      insert into leads (kind, email, data, marketing_consent, utm_source, utm_medium, utm_campaign, utm_content, utm_term, landing_page, referrer, token)
      values (${lead.kind}, ${lead.email}, ${JSON.stringify(lead.data)}::jsonb, ${lead.consent}, ${a.utm_source ?? null}, ${a.utm_medium ?? null},
              ${a.utm_campaign ?? null}, ${a.utm_content ?? null}, ${a.utm_term ?? null}, ${a.landing_page ?? null}, ${a.referrer ?? null}, ${token})`;
    await db`insert into events (name, page, utm_source, utm_campaign) values ('form_submit', ${page}, ${a.utm_source ?? null}, ${a.utm_campaign ?? null})`;
  } else {
    console.log("[lead] DATABASE_URL fehlt, Lead nicht gespeichert:", lead);
  }

  try {
    await sendConfirmMail(lead.email, token, lead.kind);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Die Bestätigungs-Mail konnte nicht gesendet werden. Bitte versuche es später noch einmal." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
