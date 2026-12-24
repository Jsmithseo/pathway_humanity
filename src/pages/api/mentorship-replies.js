import twilio from "twilio";
import { inbox } from "../../lib/mentorship";
import { deliveryOptions } from "../../lib/mentorshipDelivery";
import { sendEmail } from "../../lib/mentorshipMessages";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  if (deliveryOptions().preview) return res.status(503).end();
  const { TWILIO_AUTH_TOKEN, TWILIO_MESSAGING_SERVICE_SID } = process.env;
  const application = req.query?.application;
  if (application !== undefined && (typeof application !== "string" || !/^[a-f0-9-]{36}$/.test(application))) {
    return res.status(400).end();
  }
  const url = "https://www.pathwayhumanity.com/api/mentorship-replies" +
    (application ? "?application=" + application : "");
  const signature = req.headers["x-twilio-signature"];
  if (!TWILIO_AUTH_TOKEN || !TWILIO_MESSAGING_SERVICE_SID || !signature || !req.body ||
      !twilio.validateRequest(TWILIO_AUTH_TOKEN, signature, url, req.body) ||
      (!application && req.body.MessagingServiceSid !== TWILIO_MESSAGING_SERVICE_SID)) {
    return res.status(403).end();
  }
  const { From, Body, MessageSid, OptOutType, MessageStatus } = req.body;
  try {
    if (application) {
      if (["failed", "undelivered"].includes(MessageStatus)) {
        await sendEmail({
          to: inbox,
          subject: "Text delivery failed for Pathway VIP application " + application,
          text: "A text could not be delivered. Please follow up by phone or email. Twilio reference " + MessageSid,
        }, "delivery-failure-" + MessageSid);
      }
      return res.status(204).end();
    }
    await sendEmail({
      to: inbox,
      subject: "Pathway VIP text reply" + (OptOutType ? " — " + OptOutType : ""),
      text: "From: " + From + "\n" + Body,
    }, "reply-" + MessageSid);
  } catch {
    return res.status(503).end();
  }
  // Twilio Advanced Opt-Out handles STOP, START and HELP responses.
  return res.type("text/xml").send("<Response/>");
}
