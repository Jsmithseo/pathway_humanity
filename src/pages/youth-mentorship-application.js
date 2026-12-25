import Head from "next/head";
import { useRef, useState } from "react";
import { BotIdClient } from "botid/client";
import MainNavBar from "../components/MainNavBar";
import Footer from "../components/Footer";
import { ageOn, choices, funding, inbox, localDate, phoneNumber, validateApplication } from "../lib/mentorship";
import { deliveryOptions } from "../lib/mentorshipDelivery";
import styles from "../styles/Mentorship.module.css";

export function getStaticProps() {
  return { props: deliveryOptions() };
}

const protectedRoutes = [
  { path: "/api/youth-mentorship", method: "POST", advancedOptions: { checkLevel: "basic" } },
];

function Field({ name, label, options, required = true, type = "text", ...props }) {
  const control = { id: name, name, required, ...props };
  return (
    <label className={styles.field} htmlFor={name}>
      {label}{!required && <span> (optional)</span>}
      {options ? (
        <select {...control}>
          <option value="">Choose one</option>
          {options.map(value => <option key={value}>{value}</option>)}
        </select>
      ) : <input type={type} maxLength={120} {...control} />}
    </label>
  );
}

function Check({ name, children, required = false }) {
  return (
    <label className={styles.check}>
      <input type="checkbox" name={name} required={required} />
      <span>{children}</span>
    </label>
  );
}

function MultipleChoice({ name, question }) {
  const [selected, setSelected] = useState([]);
  return (
    <fieldset>
      <legend>{question} <span>Choose at least one.</span></legend>
      <div className={styles.grid}>
        {choices[name].map(value => (
          <label key={value} className={styles.check}>
            <input type="checkbox" name={name} value={value} required={!selected.length}
              onChange={event => setSelected(event.target.checked
                ? [...selected, value] : selected.filter(item => item !== value))} />
            {value}
          </label>
        ))}
        {selected.includes("Other") && <Field name={name + "Other"} label="Please describe" />}
      </div>
    </fieldset>
  );
}

function TextConsent({ guardian, required }) {
  return (
    <Check name={guardian ? "guardianSms" : "sms"} required={required}>
      {guardian && <strong>For the parent or guardian to complete </strong>}
      {!required && <strong>(optional) </strong>}
      I agree to receive automated Pathway VIP application and enrollment texts from Pathway Humanity
      at {guardian ? "the parent or guardian phone number above" : "my number"}. Message frequency varies.
      Message and data rates may apply. Reply STOP to unsubscribe or HELP for help.
      Consent is optional for participation. <a href="/privacy" target="_blank" rel="noreferrer">Privacy</a>
      {" · "}<a href="/terms-of-use" target="_blank" rel="noreferrer">Terms</a>
    </Check>
  );
}

function Confirmation({ minor, preview }) {
  return (
    <section className={styles.success}>
      <h1 tabIndex={-1} ref={element => element?.focus()}>
        {preview && "Sample confirmation • "}Application Received—You’re on the List!
      </h1>
      <p>Thanks for applying to Pathway VIP with Pathway Humanity. Our mentorship team has your application and is already reviewing your interests and goals.</p>
      <h2>What happens next?</h2>
      <p>Expect to hear from us within 1–2 business days via the contact method you chose (text, call, or email).</p>
      {minor && <p>We’ll also reach out to your parent or guardian to confirm consent so we can get you officially enrolled.</p>}
      <p>Ready to start earning? Once you’re enrolled, you’ll kick off with 100 welcome points toward real-world experiences and rewards.</p>
      <p>In the meantime, follow us on Instagram <a href="https://www.instagram.com/pathwayhumanity/">@pathwayhumanity</a> to see what’s coming up.</p>
      <a href="/">Back to pathwayhumanity.com</a>
    </section>
  );
}

export default function YouthMentorshipApplication({ preview, email, texting, textNumber }) {
  const [age, setAge] = useState(null);
  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState("");
  const requestId = useRef(null);
  const minor = age >= 13 && age < 18;
  const submitting = status === "sending";
  const canSubmit = preview || (email && texting);

  function change(event) {
    const { name, value } = event.target;
    requestId.current = null;
    if (name === "birthDate") {
      const years = ageOn(value, localDate());
      setAge(years);
      event.target.setCustomValidity(years === null || (years >= 13 && years <= 19)
        ? "" : "Pathway VIP is open to applicants ages 13–19.");
    }
    if (event.target.type === "tel") {
      event.target.setCustomValidity(phoneNumber(value) ? "" : "Enter a 10-digit US phone number.");
    }
    if (["contact", "school", "working", "source"].includes(name)) {
      setAnswers(previous => ({ ...previous, [name]: value }));
    }
  }

  async function submit(event) {
    event.preventDefault();
    if (submitting || !canSubmit) return;
    const form = new FormData(event.currentTarget);
    const data = Object.fromEntries(form);
    for (const key of ["interests", "goals"]) data[key] = form.getAll(key);
    for (const key of ["sms", "guardianSms", "acknowledgment", "guardianAcknowledgment"]) {
      data[key] = form.has(key);
    }
    if (!validateApplication(data)) {
      setStatus("Please check your answers and make sure required fields contain more than spaces.");
      return;
    }
    if (preview) {
      setStatus("received");
      return;
    }
    requestId.current ??= crypto.randomUUID();
    setStatus("sending");
    try {
      const response = await fetch("/api/youth-mentorship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, requestId: requestId.current }),
      });
      if (!response.ok || !(await response.json()).received) throw new Error();
      setStatus("received");
    } catch {
      setStatus("We couldn’t confirm your submission. Please try again or contact the mentorship team below.");
    }
  }

  return (
    <>
      <Head>
        <title>Youth Mentorship Application | Pathway Humanity</title>
        {preview && <meta name="robots" content="noindex" />}
        <meta name="description" content="Apply for Pathway VIP, a free mentorship program for Contra Costa County youth ages 13–19." />
      </Head>
      <MainNavBar />
      {!preview && canSubmit && <BotIdClient protect={protectedRoutes} />}
      <main className={styles.application}>
        {preview && (
          <p className={styles.notice}>
            <strong>Preview only.</strong> Use sample details to try the form. Nothing is submitted, emailed or texted.
          </p>
        )}
        {!canSubmit && <p role="alert">Online applications are temporarily unavailable. Please call <a href="tel:+18887107760">(888) 710-7760</a> ext. 2.</p>}
        {status === "received" ? <Confirmation minor={minor} preview={preview} /> : (
          <>
            <header>
              <h1>Youth Mentorship Application</h1>
              <p className={styles.subtitle}>Your Future. Your Opportunity. Your Path.</p>
              <p>Ready to level up? Pathway Humanity’s Pathway VIP mentorship program helps young people build confidence, develop life skills, explore career and college paths, and earn points toward real-world experiences and rewards. This quick application takes about 2 minutes—answer what fits you best.</p>
              <p><strong>Open to youth ages 13–19 living in Contra Costa County.</strong></p>
              <p>All fields are required unless marked optional.</p>
            </header>
            <form onChange={change} onSubmit={submit} inert={submitting || !canSubmit}
              method="post" action={preview ? "about:blank" : "/api/youth-mentorship"}>
              <fieldset disabled={submitting}>
                <legend>About You</legend>
                <div className={styles.grid}>
                  <Field name="firstName" label="First Name" autoComplete="given-name" />
                  <Field name="lastName" label="Last Name" autoComplete="family-name" />
                  <Field name="birthDate" type="date" label="Date of Birth" autoComplete="bday" />
                  <Field name="phone" type="tel" label="Phone Number" autoComplete="tel" />
                  <Field name="contact" label="Preferred Contact Method" options={choices.contact} />
                  <Field name="email" type="email" label="Email Address" autoComplete="email" maxLength={254} required={answers.contact === "Email"} />
                  <Field name="city" label="City" autoComplete="address-level2" />
                  <Field name="zip" label="ZIP Code" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} autoComplete="postal-code" />
                </div>
                <TextConsent required={answers.contact === "Text message"} />
              </fieldset>
              <fieldset disabled={submitting}>
                <legend>School &amp; Work</legend>
                <div className={styles.grid}>
                  <Field name="school" label="Are you currently attending school?" options={choices.yesNo} />
                  {answers.school === "Yes" && <>
                    <Field name="schoolName" label="School Name" />
                    <Field name="grade" label="Current Grade" options={choices.grade} />
                  </>}
                  <Field name="working" label="Are you currently working?" options={choices.yesNo} />
                  {answers.working === "Yes" && <Field name="workplace" label="Where do you work?" required={false} />}
                  <Field name="interestInWork" label="Are you interested in getting a job or exploring career opportunities?" options={choices.interestInWork} />
                </div>
              </fieldset>
              <section>
                <h2>Your Interests &amp; Goals</h2>
                <MultipleChoice name="interests" question="What are you into?" />
                <MultipleChoice name="goals" question="What do you want to accomplish this year?" />
                <label className={styles.field}>
                  Anything else you want us to know? (optional)
                  <textarea name="notes" rows={3} maxLength={1000} placeholder="Share a goal you're excited about, an experience you'd love to earn points toward, or what you're hoping for in a mentor." />
                </label>
              </section>
              <fieldset disabled={submitting}>
                <legend>How You Found Us</legend>
                <Field name="source" label="How did you hear about Pathway Humanity?" options={choices.source} />
                {answers.source === "Other" && <Field name="sourceOther" label="Please describe" />}
              </fieldset>
              {minor && (
                <fieldset disabled={submitting}>
                  <legend>Parent or Guardian Info</legend>
                  <div className={styles.grid}>
                    <Field name="guardianName" label="Parent/Guardian Full Name" autoComplete="section-guardian name" />
                    <Field name="relationship" label="Relationship to Applicant" />
                    <Field name="guardianPhone" type="tel" label="Parent/Guardian Phone Number" autoComplete="section-guardian tel" />
                    <Field name="guardianEmail" type="email" label="Parent/Guardian Email Address" autoComplete="section-guardian email" maxLength={254} required={false} />
                  </div>
                  <TextConsent guardian />
                </fieldset>
              )}
              <fieldset disabled={submitting}>
                <legend>Quick Acknowledgment</legend>
                <Check name="acknowledgment" required>I understand that this application is a request to join Pathway Humanity’s Youth Mentorship Program, participation is voluntary, and submitting this form does not guarantee enrollment.</Check>
                {minor && <Check name="guardianAcknowledgment" required>My parent or guardian is aware of this application and may be contacted regarding program participation and consent.</Check>}
              </fieldset>
              <section>
                <h2>What happens next?</h2>
                <p>Once you hit submit, our mentorship team will review your application and reach out using your preferred contact method with clear next steps to get you started.</p>
                {status && !submitting && <p role="alert">{status}</p>}
                <button type="submit" disabled={submitting || !canSubmit}>
                  {preview ? "Preview confirmation" : submitting ? "Submitting…" : "Submit Application"}
                </button>
              </section>
            </form>
          </>
        )}
        <footer>
          <p>Questions? Contact our mentorship team at <a href={"mailto:" + inbox}>{inbox}</a> or <a href="tel:+18887107760">(888) 710-7760</a> ext. 2.</p>
          {textNumber && !preview && <p><a href={"sms:" + textNumber}>Text the mentorship team</a></p>}
          <small>{funding}</small>
        </footer>
      </main>
      <Footer />
    </>
  );
}

YouthMentorshipApplication.privateForm = true;
