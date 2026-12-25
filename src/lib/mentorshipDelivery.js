import { phoneNumber } from "./mentorship";

// Only expose the confirmed public number and availability flags to the browser.
export function deliveryOptions() {
  const { RESEND_API_KEY, MENTORSHIP_FROM, TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN,
    TWILIO_MESSAGING_SERVICE_SID, EVOICE_SMS_NUMBER, MENTORSHIP_SMS_WEBHOOK_URL,
    MENTORSHIP_SMS_WEBHOOK_TOKEN } = process.env;
  const textNumber = phoneNumber(EVOICE_SMS_NUMBER || "");
  const relay = URL.canParse(MENTORSHIP_SMS_WEBHOOK_URL) ? new URL(MENTORSHIP_SMS_WEBHOOK_URL) : null;
  // A phone number alone doesn't establish support for automated texts.
  // Never route a partially configured integration through a different service.
  const useRelay = EVOICE_SMS_NUMBER || MENTORSHIP_SMS_WEBHOOK_URL || MENTORSHIP_SMS_WEBHOOK_TOKEN;
  const texting = useRelay
    ? Boolean(textNumber && relay?.protocol === "https:" && !relay.username && !relay.password &&
      MENTORSHIP_SMS_WEBHOOK_TOKEN?.trim())
    : Boolean(TWILIO_AUTH_TOKEN && /^AC[a-f0-9]{32}$/i.test(TWILIO_ACCOUNT_SID) &&
      /^MG[a-f0-9]{32}$/i.test(TWILIO_MESSAGING_SERVICE_SID));
  return {
    preview: process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development",
    email: Boolean(RESEND_API_KEY && MENTORSHIP_FROM),
    texting,
    textNumber: texting ? textNumber : "",
  };
}
