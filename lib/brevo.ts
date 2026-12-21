/** Trägt einen bestätigten Lead in die passende Brevo-Liste ein. Brevo schickt dann die Umfrage. */
export async function addToBrevo(email: string, kind: "seller" | "buyer", attributes: Record<string, string | number | boolean>) {
  const key = process.env.BREVO_API_KEY;
  const list = kind === "seller" ? process.env.BREVO_LIST_SELLERS : process.env.BREVO_LIST_BUYERS;
  if (!key || !list) return;
  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": key, "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify({ email, listIds: [Number(list)], updateEnabled: true, attributes }),
  });
  if (!res.ok && res.status !== 204) console.error(`[brevo] ${res.status}: ${await res.text()}`);
}
