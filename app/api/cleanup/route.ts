import { NextResponse } from "next/server";
import { hasDb, sql } from "@/lib/db";

/**
 * Löscht Daten nach den Fristen aus der Datenschutzerklärung. Vercel ruft die Route täglich auf (vercel.json)
 * und schickt dabei CRON_SECRET mit. Wer die Fristen hier ändert, muss auch app/datenschutz/page.tsx ändern.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return new NextResponse(null, { status: 401 });
  if (!hasDb()) return new NextResponse(null, { status: 503 });
  const db = sql();
  const unconfirmed = await db`delete from leads where confirmed_at is null and created_at < now() - interval '30 days' returning id`;
  const old = await db`delete from leads where confirmed_at < now() - interval '24 months' returning id`;
  const events = await db`delete from events where created_at < now() - interval '12 months' returning id`;
  return NextResponse.json({ unconfirmed: unconfirmed.length, old: old.length, events: events.length });
}
