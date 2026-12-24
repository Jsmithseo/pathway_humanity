import twilio from "twilio";
import { inbox } from "../../lib/mentorship";
import { sendEmail } from "../../lib/mentorshipMessages";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { TWILIO_AUTH_TOKEN, TWILIO_MESSAGING_SERVICE_SID } = process.env;
  const url = "https://www.pathwayhumanity.com/api/mentorship-replies";
  const signature = req.headers["x-twilio-signature"];
  if (!TWILIO_AUTH_TOKEN || !TWILIO_MESSAGING_SERVICE_SID || !signature || !req.body ||
      !twilio.validateRequest(TWILIO_AUTH_TOKEN, signature, url, req.body) ||
      req.body.MessagingServiceSid !== TWILIO_MESSAGING_SERVICE_SID) {
    return res.status(403).end();
  }
  const { From, Body, MessageSid, OptOutType } = req.body;
  try {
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
