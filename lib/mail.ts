import { SITE_NAME, SITE_URL } from "./site";

type Kind = "seller" | "buyer";

export async function sendConfirmMail(to: string, token: string, kind: Kind) {
  const key = process.env.RESEND_API_KEY;
  const link = `${SITE_URL}/bestaetigen?token=${encodeURIComponent(token)}`;
  if (!key) {
    console.log(`[mail] RESEND_API_KEY fehlt. Bestätigungslink für ${to}: ${link}`);
    return;
  }
  const what = kind === "seller" ? "deinen Flakon-Eintrag" : "deinen Platz auf der Warteliste";
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#17151F;max-width:520px">
      <p>Hallo,</p>
      <p>bitte bestätige ${what} bei ${SITE_NAME}. Erst danach speichern wir deinen Eintrag dauerhaft.</p>
      <p><a href="${link}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#5B2A86;color:#fff;text-decoration:none;font-weight:bold">Jetzt bestätigen</a></p>
      <p style="font-size:13px;color:#4A4757">Du hast dich nicht eingetragen? Dann ignoriere diese E-Mail. Wir löschen den Eintrag nach 30 Tagen.</p>
    </div>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM || `${SITE_NAME} <onboarding@resend.dev>`,
      to,
      subject: `Bitte bestätige ${what}`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
