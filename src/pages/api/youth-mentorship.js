import twilio from "twilio";
import { checkBotId } from "botid/server";
import { inbox, validateApplication } from "../../lib/mentorship";
import { deliveryOptions } from "../../lib/mentorshipDelivery";
import { messages, sendEmail, staffMessage } from "../../lib/mentorshipMessages";

export const config = { api: { bodyParser: { sizeLimit: "16kb" } } };

// For an approved relay that handles retries, STOP/HELP and delivery to the
// confirmed line. Never forward the application or email addresses to it.
async function sendThroughRelay(from, { to, body }, key) {
  const response = await fetch(process.env.MENTORSHIP_SMS_WEBHOOK_URL, {
    method: "POST",
    redirect: "error",
    headers: {
      Authorization: "Bearer " + process.env.MENTORSHIP_SMS_WEBHOOK_TOKEN,
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify({ from, to, body }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok || (await response.json()).accepted !== true) {
    throw new Error("Text was not acknowledged");
  }
}

async function sendText(client, text, requestId) {
  const messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID;
  // A browser can retry after Twilio accepted a text but before it received our response.
  const recent = await client.messages.list({ to: text.to, limit: 10 });
  const duplicate = recent.some(message =>
    message.messagingServiceSid === messagingServiceSid &&
    message.body === text.body &&
    message.dateCreated > Date.now() - 10 * 60 * 1000 &&
    !["failed", "undelivered", "canceled"].includes(message.status)
  );
  if (duplicate) return;
  await client.messages.create({
    ...text,
    messagingServiceSid,
    statusCallback: "https://www.pathwayhumanity.com/api/mentorship-replies?application=" + requestId,
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  if (!req.headers["content-type"]?.startsWith("application/json")) return res.status(415).end();

  const { requestId, data } = req.body || {};
  const application = validateApplication(data);
  if (!application || typeof requestId !== "string" || !/^[a-f0-9-]{36}$/.test(requestId)) {
    return res.status(400).end();
  }
  const { preview, email, texting, textNumber } = deliveryOptions();
  if (preview || !email || !texting) {
    return res.status(503).end();
  }

  try {
    const verification = await checkBotId({
      advancedOptions: { headers: req.headers, checkLevel: "basic" },
    });
    if (verification.isBot) return res.status(403).end();
    await sendEmail({
      to: inbox,
      subject: "New Pathway VIP application " + requestId,
      text: staffMessage(application),
    }, "application-" + requestId);
  } catch {
    return res.status(503).end();
  }

  // A failed confirmation should never cause an applicant to submit twice.
  const { emails, texts } = messages(application);
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN } = process.env;
  const client = texts.length && !textNumber ? twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, { timeout: 8000 }) : null;
  const results = await Promise.allSettled([
    ...emails.map((email, index) => sendEmail(email, "confirmation-" + requestId + "-" + index)),
    ...texts.map((text, index) => textNumber
      ? sendThroughRelay(textNumber, text, "sms-" + requestId + "-" + index)
      : sendText(client, text, requestId)),
  ]);
  if (results.some(result => result.status === "rejected")) {
    const failed = results.flatMap((result, i) => {
      if (result.status === "fulfilled") return [];
      if (i < emails.length) return ["Check email delivery to " + emails[i].to];
      return ["Check text delivery and opt-out status for " + texts[i - emails.length].to];
    });
    await sendEmail({
      to: inbox,
      subject: "Follow-up needed for Pathway VIP application " + requestId,
      text: ["We couldn't confirm delivery. Check before sending another message.", ...failed].join("\n"),
    }, "follow-up-" + requestId).catch(() => console.error("Mentorship follow-up notification failed"));
  }
  return res.status(201).json({ received: true });
}
