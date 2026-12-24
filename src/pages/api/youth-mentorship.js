import twilio from "twilio";
import { inbox, validateApplication } from "../../lib/mentorship";
import { messages, sendEmail } from "../../lib/mentorshipMessages";

export const config = { api: { bodyParser: { sizeLimit: "16kb" } } };

async function verifyCaptcha(token) {
  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: process.env.MENTORSHIP_RECAPTCHA_SECRET, response: token }),
    signal: AbortSignal.timeout(5000),
  });
  const result = await response.json();
  return result.success && ["pathwayhumanity.com", "www.pathwayhumanity.com"].includes(result.hostname);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  if (!req.headers["content-type"]?.startsWith("application/json")) return res.status(415).end();

  const { requestId, token, data } = req.body || {};
  const application = validateApplication(data);
  if (!application || typeof requestId !== "string" || !/^[a-f0-9-]{36}$/.test(requestId)) {
    return res.status(400).end();
  }
  const { RESEND_API_KEY, MENTORSHIP_FROM, MENTORSHIP_RECAPTCHA_SECRET,
    TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_MESSAGING_SERVICE_SID } = process.env;
  if (!RESEND_API_KEY || !MENTORSHIP_FROM || !MENTORSHIP_RECAPTCHA_SECRET ||
      !/^AC[a-f0-9]{32}$/i.test(TWILIO_ACCOUNT_SID) || !TWILIO_AUTH_TOKEN ||
      !/^MG[a-f0-9]{32}$/i.test(TWILIO_MESSAGING_SERVICE_SID)) {
    return res.status(503).end();
  }

  try {
    if (!token || !await verifyCaptcha(token)) return res.status(403).end();
    await sendEmail({
      to: inbox,
      subject: "New Pathway VIP application " + requestId,
      text: Object.entries(application).map(([key, value]) => key + ": " + value).join("\n") +
        "\nSubmitted: " + new Date().toISOString(),
    }, "application-" + requestId);
  } catch {
    return res.status(503).end();
  }

  // A failed confirmation should never cause an applicant to submit twice.
  const { emails, texts } = messages(application);
  const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, { timeout: 8000 });
  const results = await Promise.allSettled([
    ...emails.map((email, index) => sendEmail(email, "confirmation-" + requestId + "-" + index)),
    ...texts.map(text => client.messages.create({ ...text, messagingServiceSid: TWILIO_MESSAGING_SERVICE_SID })),
  ]);
  if (results.some(result => result.status === "rejected")) {
    await sendEmail({
      to: inbox,
      subject: "Follow-up needed for Pathway VIP application " + requestId,
      text: "A confirmation could not be sent. Check the application and follow up using the contact preferences provided.",
    }, "follow-up-" + requestId).catch(() => console.error("Mentorship follow-up notification failed"));
  }
  return res.status(201).json({ received: true });
}
