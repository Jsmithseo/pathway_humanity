export const choices = {
  "interests": [
    "Sports and fitness",
    "Music and recording",
    "Gaming and technology",
    "Fashion and sneakers",
    "Art, photography, and creativity",
    "Cooking and food",
    "Traveling and new experiences",
    "Making money and starting a business",
    "College and education",
    "Career and job opportunities",
    "Community activities and volunteering",
    "Other"
  ],
  "goals": [
    "Improve my confidence",
    "Get better grades",
    "Graduate from high school",
    "Go to college or trade school",
    "Get a job",
    "Learn new skills",
    "Become more independent",
    "Meet positive people and make connections",
    "Explore new opportunities",
    "Other"
  ],
  "source": [
    "Friend or family member",
    "School",
    "Flyer or QR code",
    "Social media",
    "Community organization",
    "Probation or youth services",
    "Other"
  ],
  "grade": [
    "7th",
    "8th",
    "9th",
    "10th",
    "11th",
    "12th",
    "College/Trade School",
    "Other"
  ],
  "contact": [
    "Text message",
    "Phone call",
    "Email"
  ],
  "interestInWork": [
    "Yes",
    "Maybe",
    "Not right now"
  ],
  "yesNo": [
    "Yes",
    "No"
  ]
};

export const inbox = "mentorship@pathwayhumanity.com";
export const funding = "This service is provided with Opioid Settlement Funds through a contract between Contra Costa Health – Behavioral Health Services and Pathway Humanity.";

export function ageOn(date, today) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const birth = new Date(date);
  if (!Number.isFinite(birth.getTime()) || birth.toISOString().slice(0, 10) !== date) return null;
  const years = Number(today.slice(0, 4)) - Number(date.slice(0, 4));
  return years - Number(today.slice(5) < date.slice(5));
}

export function localDate() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Los_Angeles" }).format(new Date());
}

export function phoneNumber(value) {
  const digits = value.replace(/[\s().-]/g, "");
  return /^(?:\+?1)?[2-9]\d{2}[2-9]\d{6}$/.test(digits) ? "+1" + digits.slice(-10) : "";
}

export function validateApplication(input) {
  if (!input || typeof input !== "object") return null;
  const data = {};
  const field = (key, required = true, limit = 120) => {
    const value = input[key] ?? "";
    if (typeof value !== "string" || value.length > limit || (required && !value.trim())) return false;
    if (key !== "notes" && /[\r\n]/.test(value)) return false;
    data[key] = value.trim();
    return true;
  };
  const option = (key, list) => field(key) && choices[list].includes(data[key]);
  const email = (key, required) => field(key, required, 254) &&
    (!data[key] || /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(data[key]));
  const phone = key => field(key) && (data[key] = phoneNumber(data[key]));
  if (!field("firstName") || !field("lastName") || !field("birthDate") ||
      !phone("phone") || !option("contact", "contact") || !email("email", data.contact === "Email") ||
      !field("city") || !field("zip") || !/^\d{5}$/.test(data.zip) ||
      !option("school", "yesNo") || !option("working", "yesNo") ||
      !option("interestInWork", "interestInWork") || !option("source", "source") ||
      !field("notes", false, 1000) || input.acknowledgment !== true) return null;
  const age = ageOn(data.birthDate, localDate());
  if (age < 13 || age > 19) return null;
  data.acknowledgment = true;
  data.sms = input.sms === true;
  if (data.contact === "Text message" && !data.sms) return null;
  if (data.school === "Yes" && (!field("schoolName") || !option("grade", "grade"))) return null;
  if (data.working === "Yes" && !field("workplace", false)) return null;
  for (const key of ["interests", "goals"]) {
    const selected = input[key];
    if (!Array.isArray(selected) || !selected.length || !selected.every(item => choices[key].includes(item))) return null;
    data[key] = [...new Set(selected)];
  }
  for (const key of ["interests", "goals", "source"]) {
    if (data[key].includes("Other") && !field(key + "Other")) return null;
  }
  if (age < 18) {
    if (!field("guardianName") || !field("relationship") || !phone("guardianPhone") ||
        !email("guardianEmail", false) || input.guardianAcknowledgment !== true) return null;
    data.guardianAcknowledgment = true;
    data.guardianSms = input.guardianSms === true;
  }
  return data;
}
