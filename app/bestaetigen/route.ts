import { NextResponse } from "next/server";
import { addToBrevo } from "@/lib/brevo";
import { hasDb, sql } from "@/lib/db";
import { SITE_URL } from "@/lib/site";

type Row = { email: string; kind: "seller" | "buyer"; data: Record<string, unknown>; utm_source: string | null; marketing_consent: boolean };

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token") ?? "";
  if (!hasDb() || token.length < 20) return NextResponse.redirect(`${SITE_URL}/danke?status=fehler`);

  const rows = (await sql()`
    update leads set confirmed_at = coalesce(confirmed_at, now())
    where token = ${token} and created_at > now() - interval '30 days'
    returning email, kind, data, utm_source, marketing_consent`) as Row[];
  const lead = rows[0];
  if (!lead) return NextResponse.redirect(`${SITE_URL}/danke?status=fehler`);

  const attrs: Record<string, string | number | boolean> = { LEAD_TYP: lead.kind, QUELLE: lead.utm_source ?? "direkt", NEWSLETTER: lead.marketing_consent };
  if (lead.kind === "seller") {
    attrs.MARKE = String(lead.data.brand ?? "");
    attrs.DUFT = String(lead.data.scent ?? "");
    attrs.WUNSCHPREIS = Number(lead.data.wishPrice ?? 0);
  } else {
    attrs.BUDGET = String(lead.data.budget ?? "");
    if (lead.data.scent) attrs.DUFT = String(lead.data.scent);
  }
  await addToBrevo(lead.email, lead.kind, attrs);

  return NextResponse.redirect(`${SITE_URL}/danke?status=ok&typ=${lead.kind}`);
}
