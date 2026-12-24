// Send only these availability flags to the browser. Credentials stay on the server.
export function deliveryOptions() {
  const { RESEND_API_KEY, MENTORSHIP_FROM, TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN,
    TWILIO_MESSAGING_SERVICE_SID } = process.env;
  return {
    preview: process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development",
    email: Boolean(RESEND_API_KEY && MENTORSHIP_FROM),
    texting: Boolean(TWILIO_AUTH_TOKEN && /^AC[a-f0-9]{32}$/i.test(TWILIO_ACCOUNT_SID) &&
      /^MG[a-f0-9]{32}$/i.test(TWILIO_MESSAGING_SERVICE_SID)),
  };
}
