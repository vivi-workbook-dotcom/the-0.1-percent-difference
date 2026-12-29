// Vercel function: emails a "Partner with us" enquiry to the team inbox through Resend.
// Needs RESEND_API_KEY and PARTNER_INBOX in the Vercel project's environment variables.
// PARTNER_FROM is optional: a sender on a domain verified in Resend.
const FIELDS = [
  ["interest", "Interested in", 40, true],
  ["name", "Name", 100, true],
  ["email", "Work email", 200, true],
  ["company", "Company", 150, true],
  ["role", "Role", 100, true],
  ["phone", "Phone / WhatsApp", 40, false],
  ["timeline", "Timeline", 40, false],
  ["budget", "Sponsorship budget", 40, false],
  ["message", "What they have in mind", 3000, true],
];
const INTERESTS = ["Host an event", "Sponsor an event", "Both"];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  // Hidden field that people never see; only bots fill it in.
  if (body.website) return res.status(200).json({ ok: true });

  const values = {};
  for (const [key, label, max, required] of FIELDS) {
    const value = typeof body[key] === "string" ? body[key].trim() : "";
    if ((required && !value) || value.length > max) {
      return res.status(400).json({ error: `Please check "${label}".` });
    }
    values[key] = value;
  }
  if (!INTERESTS.includes(values.interest) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return res.status(400).json({ error: "Please check your interest and email." });
  }

  const { RESEND_API_KEY, PARTNER_INBOX, PARTNER_FROM } = process.env;
  if (!RESEND_API_KEY || !PARTNER_INBOX) {
    console.error("Partner form: RESEND_API_KEY or PARTNER_INBOX is not set");
    return res.status(503).json({ error: "The form is not set up yet." });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: PARTNER_FROM || "The Product Street <onboarding@resend.dev>",
        to: [PARTNER_INBOX],
        reply_to: values.email,
        subject: `Partner enquiry: ${values.interest} – ${values.company}`.replace(/\s+/g, " "),
        text: FIELDS.filter(([key]) => values[key])
          .map(([key, label]) => `${label}: ${values[key]}`)
          .join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Resend: ${response.status} ${await response.text()}`);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "We could not send your enquiry." });
  }
}
