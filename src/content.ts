export const site = {
  name: "IGNITE Dental Vision",
  email: "ignite.dentalvision@gmail.com",
  whatsapp: "https://chat.whatsapp.com/GELz8Rt6DYA7Hpxz5QEqo1",
  communityName: "IGNITE Dental Vision — NDECC SJT Practice & Updates",
  url: "https://preetytuli83.github.io/Ignite-dental-vision-/",
  disclaimer:
    "IGNITE Dental Vision is an independent educational resource and is not affiliated with or endorsed by the National Dental Examining Board of Canada (NDEB). All course materials are proprietary and may not be shared or redistributed.",
} as const;

export const navLinks = [
  { href: "#courses", label: "Courses" },
  { href: "#about", label: "About Dr. Tuli" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#enrol", label: "How to Enrol" },
] as const;

export function enquiryMailto(topic: string): string {
  const subject = `Course enquiry — ${topic}`;
  const body = `Hello Dr. Tuli,\n\nI would like to enquire about ${topic}.\n\nName:\n`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const highlights = [
  {
    number: "01",
    title: "All 5 SJT competencies",
    text: "Concept discussion recordings cover strategies across all five competencies on the NDECC Situational Judgement exam.",
  },
  {
    number: "02",
    title: "A flexible 40-question test set",
    text: "Work through mini-mocks of 4 questions, full mocks of 10 questions, or a mix of both.",
  },
  {
    number: "03",
    title: "Personalized 1:1 feedback on every mock",
    text: "Every completed mock receives personalized, one-to-one feedback.",
  },
  {
    number: "04",
    title: "Small, exclusive batches",
    text: "Batches stay small so discussion and feedback can stay personal.",
  },
  {
    number: "05",
    title: "12+ successful batches",
    text: "Dr. Tuli has mentored 12+ successful SJT batches.",
  },
] as const;

export const weeklyRhythm = [
  { when: "Monday, Thursday, Friday", detail: "Test slots" },
  { when: "Saturday", detail: "Session or recording" },
  { when: "Sunday", detail: "Evaluation and feedback" },
] as const;

export const courses = [
  {
    id: "ndecc-sjt",
    eyebrow: "Course",
    title: "NDECC SJT Course",
    summary:
      "For internationally trained dentists preparing for the Situational Judgement component of the NDECC.",
    includes: [
      "Concept discussion recordings covering strategies across all 5 competencies",
      "A 40-question test set: mini-mocks of 4 questions, full mocks of 10 questions, or a mix",
      "Personalized 1:1 feedback on completed mocks",
    ],
    fee: "CAD 1,175",
    tax: "+ 13% HST",
    total: "CAD 1,327.25 total",
    showSchedule: true,
  },
  {
    id: "edge-batch",
    eyebrow: "Revision course",
    title: "Edge Batch — Revision Course",
    summary:
      "A revision course with guided discussion, mocks, a weekly Study Club, and personalized feedback.",
    includes: [
      "5 concept discussion sessions",
      "5 practice discussion sessions",
      "5 mini-mocks and 5 full mocks",
      "Weekly Study Club sessions",
      "Personalized mock feedback",
    ],
    fee: "CAD 1,175",
    tax: "+ applicable HST",
    total: null,
    showSchedule: false,
  },
] as const;

export const freeOffering = {
  eyebrow: "No fee",
  title: "Free SJT Practice & Community",
  summary:
    "A free place to practise and hear about sessions, alongside the paid courses.",
  includes: [
    "WhatsApp Community: “IGNITE Dental Vision — NDECC SJT Practice & Updates”",
    "Free monthly 45-minute SJT practice sessions on Zoom",
  ],
} as const;

export const credentials = [
  { label: "Degree", value: "BDS" },
  { label: "Postgraduate", value: "MDS (Oral Surgery)" },
  { label: "Certification", value: "NDEB Certified (2023)" },
  { label: "Registration", value: "RCDSO registered, Ontario" },
  { label: "Public health", value: "Clinical Dentist, City of Hamilton Public Health" },
  { label: "Practice", value: "Associate Dentist, private practice" },
  { label: "Experience", value: "14+ years, international and Canadian" },
  { label: "Teaching", value: "12+ successful SJT batches mentored" },
] as const;

export const enrolSteps = [
  {
    number: "01",
    title: "Email or join the community",
    text: "Write to ignite.dentalvision@gmail.com, or join the WhatsApp Community.",
  },
  {
    number: "02",
    title: "Choose your course",
    text: "Select the NDECC SJT Course or the Edge Batch, and a flexible test schedule.",
  },
  {
    number: "03",
    title: "Register and begin",
    text: "Complete registration and start preparing with your batch.",
  },
] as const;

/**
 * Student reviews
 * ---------------
 * Do not invent or paraphrase a student review.
 * VERIFIED_FACTS.md allows credit to "Dr. H" once an exact quotation is on file.
 * No exact quote is present in that file, so `quote` stays null and the page
 * must not render an attributed review.
 * When the verified wording is available, set `quote` to that text exactly
 * and set `credit` to "Dr. H".
 */
export const testimonial: {
  quote: string | null;
  credit: string | null;
} = {
  quote: null,
  credit: null,
};

export const trainingRecord = [
  {
    figure: "12+",
    label: "Successful SJT batches mentored by Dr. Tuli",
  },
  {
    figure: "1:1",
    label: "Personalized feedback on every completed mock",
  },
  {
    figure: "5",
    label: "SJT competencies covered in the teaching",
  },
] as const;

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      name: site.name,
      url: site.url,
      email: site.email,
      description:
        "Independent preparation for Canada's NDECC Situational Judgement exam, with all five competencies, small exclusive batches, and personalized 1:1 feedback on every mock.",
      areaServed: "Canada",
    },
    {
      "@type": "Course",
      name: "NDECC SJT Course",
      description:
        "Concept discussion recordings across all 5 competencies, a 40-question test set, and personalized 1:1 feedback on completed mocks.",
      provider: { "@type": "Organization", name: site.name, email: site.email },
      offers: {
        "@type": "Offer",
        price: "1175",
        priceCurrency: "CAD",
        description: "CAD 1,175 + 13% HST (CAD 1,327.25 total)",
      },
    },
    {
      "@type": "Course",
      name: "Edge Batch — Revision Course",
      description:
        "5 concept discussion sessions, 5 practice discussion sessions, 5 mini-mocks and 5 full mocks, weekly Study Club sessions, and personalized mock feedback.",
      provider: { "@type": "Organization", name: site.name, email: site.email },
      offers: {
        "@type": "Offer",
        price: "1175",
        priceCurrency: "CAD",
        description: "CAD 1,175 + applicable HST",
      },
    },
  ],
};
