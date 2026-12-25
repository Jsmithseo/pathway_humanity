import { funding, inbox } from "./mentorship";

const contact = inbox + " | (888) 710-7760 ext. 2";
const signature = `The Pathway Humanity Mentorship Team
${contact}
pathwayhumanity.com

${funding}`;

export function staffMessage(application) {
  const lines = ["Pathway VIP Youth Mentorship Application", ""];
  for (const [key, value] of Object.entries(application)) {
    const label = key[0].toUpperCase() + key.slice(1).replace(/[A-Z]/g, " $&");
    const answer = Array.isArray(value) ? value.join(", ") : String(value);
    lines.push(label + ": " + answer.replace(/\r?\n/g, "\n  "));
  }
  if (application.guardianName) {
    lines.push("", "Guardian follow-up required. Obtain signed consent before enrollment.");
  }
  return lines.join("\n");
}

export function messages(data) {
  const { firstName, guardianName, guardianEmail, email, sms, guardianSms } = data;
  const emails = [];
  const texts = [];
  if (sms) {
    texts.push({
      to: data.phone,
      body: `Pathway Humanity: Hey ${firstName}, we got your Pathway VIP Mentorship application! Our team will reach out within 1-2 business days with your next steps${guardianName ? " (and we'll connect with your parent/guardian too)" : ""}. Questions? Reply here or call (888) 710-7760 ext. 2. Reply STOP to opt out.`,
    });
  }
  if (email) {
    emails.push({
      to: email,
      subject: "We got your Pathway VIP application!",
      preview: "Here's what happens next with Pathway Humanity.",
      text: `Hey ${firstName},

Thanks for applying to the Pathway VIP Youth Mentorship Program! We're excited to learn more about you and help you work toward your goals.

What happens next?

1. Quick Review: Our mentorship team is looking over your interests and goals to get a feel for what you're excited about.
2. We'll Reach Out: Expect ${data.contact === "Email" ? "an email" : "a " + data.contact.toLowerCase()} within 1–2 business days with your next steps.
${guardianName ? "3. Parent/Guardian Check-In: We'll also contact your parent or guardian to confirm program consent.\n4" : "3"}. Start Stacking Points: Once you're officially enrolled, you'll start with 100 welcome points you can put toward real-world experiences and rewards.

Have a question before we reach out? Just reply to this email or call us at (888) 710-7760 ext. 2.

Follow us on Instagram @pathwayhumanity.

Talk soon,
${signature}`,
    });
  }
  if (guardianSms) {
    texts.push({
      to: data.guardianPhone,
      body: `Pathway Humanity: Hi ${guardianName}, ${firstName} recently applied for our free Pathway VIP Youth Mentorship Program for Contra Costa County teens (ages 13-19). Because ${firstName} is under 18, we'd love to connect briefly to share program details and confirm your consent. Reply here with a good time to chat, or call us at (888) 710-7760 ext. 2. Reply STOP to opt out.`,
    });
  }
  if (guardianEmail) {
    emails.push({
      to: guardianEmail,
      subject: `${firstName}'s application to Pathway Humanity's Youth Mentorship Program`,
      preview: "Quick program overview and parent/guardian consent next steps.",
      text: `Hi ${guardianName},

${firstName} recently submitted an application to join Pathway VIP, Pathway Humanity's free Youth Mentorship Program for Contra Costa County youth ages 13–19. Because ${firstName} is under 18, we are reaching out to introduce ourselves, share what the program is all about, and confirm your consent before moving forward.

What is Pathway VIP?

Pathway VIP is a voluntary, 90-day mentorship program designed to help young people build confidence, strengthen life skills, explore college and career paths, and work toward their personal goals alongside positive, supportive mentors. Participants earn points for showing up and hitting milestones, starting with 100 welcome points upon enrollment, which can be redeemed for real-world experiences and rewards.

Key details at a glance

• Free for eligible Contra Costa County youth ages 13–19
• Participation is 100% voluntary
• The next step is a quick 5-minute check-in with our team and a signed parent/guardian consent form.

How to get started

Simply reply to this email with a good time for a brief phone call, or reach out to us directly at (888) 710-7760 ext. 2. We're happy to answer any questions you have about the schedule, activities, or mentorship team.

Thank you for your time, and we look forward to connecting with you!

Warmly,
${signature}`,
    });
  }
  return { emails, texts };
}

export async function sendEmail(message, key) {
  const { preview, ...email } = message;
  if (preview) {
    const text = email.text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    email.html = `<div style="display:none;max-height:0;overflow:hidden">${preview}</div>` +
      `<div style="font:16px/1.5 Arial,sans-serif">${text.replaceAll("\n", "<br>")}</div>`;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + process.env.RESEND_API_KEY,
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify({ from: process.env.MENTORSHIP_FROM, reply_to: inbox, ...email }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Email delivery failed");
}
