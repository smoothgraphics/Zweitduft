"use client";
import type { Attribution } from "./validate";

const KEY = "attr";

function sid(): string {
  let id = sessionStorage.getItem("sid");
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem("sid", id);
  }
  return id;
}

/** Speichert UTM-Parameter und Einstiegsseite beim ersten Seitenaufruf der Sitzung (sessionStorage, kein Cookie). */
export function captureAttribution() {
  if (sessionStorage.getItem(KEY)) return;
  const p = new URLSearchParams(location.search);
  const a: Attribution = {
    utm_source: p.get("utm_source") ?? undefined,
    utm_medium: p.get("utm_medium") ?? undefined,
    utm_campaign: p.get("utm_campaign") ?? undefined,
    utm_content: p.get("utm_content") ?? undefined,
    utm_term: p.get("utm_term") ?? undefined,
    landing_page: location.pathname,
    referrer: document.referrer ? new URL(document.referrer).hostname : undefined,
  };
  if (!a.utm_source && p.get("gclid")) a.utm_source = "google";
  if (!a.utm_source && p.get("fbclid")) a.utm_source = "meta";
  if (!a.utm_source && p.get("ttclid")) a.utm_source = "tiktok";
  sessionStorage.setItem(KEY, JSON.stringify(a));
}

export function getAttribution(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function track(name: "page_view" | "form_start" | "form_step_2" | "form_step_3" | "cta_click") {
  try {
    const a = getAttribution();
    const body = JSON.stringify({ name, page: location.pathname, sid: sid(), utm_source: a.utm_source, utm_campaign: a.utm_campaign });
    navigator.sendBeacon?.("/api/event", new Blob([body], { type: "application/json" })) ||
      fetch("/api/event", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true });
  } catch {
    /* Messung darf nie die Seite stören */
  }
}

export async function submitLead(payload: Record<string, unknown>): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, attribution: getAttribution() }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, error: data.error ?? "Etwas ist schiefgelaufen. Bitte versuche es noch einmal." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Keine Verbindung. Bitte versuche es noch einmal." };
  }
}
