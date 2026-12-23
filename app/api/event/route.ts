import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { hasDb, sql } from "@/lib/db";

const ALLOWED = new Set(["page_view", "form_start", "form_step_2", "form_step_3", "cta_click"]);
const s = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : null);

/** Cookielose Trichter-Messung. Die Session-ID lebt nur im Arbeitsspeicher des Browsers und wird gehasht gespeichert. */
export async function POST(req: Request) {
  if (!hasDb()) return new NextResponse(null, { status: 204 });
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const name = s(b.name, 40);
  if (!name || !ALLOWED.has(name)) return new NextResponse(null, { status: 400 });
  const sid = s(b.sid, 64);
  const hashed = sid ? createHash("sha256").update(`${process.env.EVENT_SALT ?? ""}:${sid}`).digest("hex").slice(0, 32) : null;
  await sql()`insert into events (name, page, session_id, utm_source, utm_campaign)
              values (${name}, ${s(b.page, 200)}, ${hashed}, ${s(b.utm_source, 100)}, ${s(b.utm_campaign, 150)})`;
  return new NextResponse(null, { status: 204 });
}
