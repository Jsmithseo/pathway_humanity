# Pathway VIP application

The printed QR destination remains `/mentorship-program#youth-mentorship-application`.
The single application link opens `/youth-mentorship-application`.
Vercel previews and local development simulate the confirmation in the browser.
Use fictional details. The preview API refuses submissions, even if credentials
are present. The website does not store applications in a separate database.

## Before publishing

1. Confirm the team can receive applications at `mentorship@pathwayhumanity.com`.
   Set the server variables `RESEND_API_KEY` and `MENTORSHIP_FROM` with a verified
   sender. Test delivery and replies to the staff inbox with authorized test
   contacts. Email provider acceptance alone does not establish inbox delivery.
2. Confirm the active eVoice line, two-way messaging, automated sending,
   opt-out processing and who will monitor replies. An active number in the
   eVoice app alone is insufficient for website automation.
3. Configure the approved integration below and rebuild, since the form
   receives availability flags at build time. Keep credentials server-side.
   Confirm that bot protection works on the hosted site.
4. Test an adult application and an under-18 application with separate opt-ins.
   Check the staff inbox, each requested confirmation, replies and STOP/HELP.
   Confirm that a failed staff delivery prevents all automated follow-ups.
   Confirm that a failed confirmation alerts staff without asking for another
   application. Check the QR destination on a phone before launch.

Staff review county eligibility. For applicants under 18, the acknowledgment
records awareness. Staff still need to obtain signed consent before enrollment.

## SMS integration

The optional relay is a contract for a team-approved integration. Support for
this contract by eVoice has not been established. Only configure it after
confirming provider support, privacy controls and the reply workflow.

* `EVOICE_SMS_NUMBER` is the confirmed public US texting number.
* `MENTORSHIP_SMS_WEBHOOK_URL` is the HTTPS relay endpoint.
* `MENTORSHIP_SMS_WEBHOOK_TOKEN` is the server's bearer credential.

The website POSTs JSON with only `from`, `to` and `body`, with a separate
`Idempotency-Key` for each message. The relay must honor the key on retries,
enforce opt-outs, handle HELP, route replies to staff and report later delivery
failures. Respond with a 2xx status and `{"accepted":true}` after acceptance.
No credentials, full application, or private contact lists belong in the URL.

The existing separate Twilio integration remains inactive without its own
credentials. Setting any relay variable disables fallback to Twilio. Do not
configure a second provider for the eVoice line.
