/**
 * Operator / business details used by every legal page, the footer and the
 * contact form consent notice.
 *
 * IMPORTANT: these are the details that make a privacy notice and a set of
 * terms legally meaningful, so keep them accurate. Anything marked TODO must be
 * confirmed by the site owner before launch. If you register a company, add a
 * GST number or need a full postal address, update it here in one place.
 */
export const SITE = {
  /** The person or entity that operates the site (data fiduciary). */
  operator: "Omkar Naik",
  /** How the site is branded. */
  brand: "Omkar Naik Portfolio",
  /** What the operator does. Used to describe the site honestly. */
  role: "Independent software developer",
  /** Public contact address for questions, requests and grievances. */
  email: "naikomkar1001@gmail.com",
  /** City and country of the place of business. No street address is published
   *  to avoid exposing a residential address; add one if a registered business
   *  address is required. TODO: confirm with the owner. */
  location: "Bengaluru, Karnataka, India",
  /** Courts that hear disputes, per the Terms. */
  jurisdiction: "Bengaluru, Karnataka, India",
  /** Date the legal pages below were last revised. */
  legalUpdated: "9 October 2026",
  /** How long contact messages are kept before deletion. */
  messageRetentionMonths: 24,
  /** Days within which a privacy or grievance request is answered. */
  responseDays: 30,
  github: "https://github.com/Omkar10-cr",
  linkedin: "https://linkedin.com/in/naikomkar1001",
} as const;

/**
 * The freelancing studio. Client inquiries go to the studio inbox, and the
 * email action opens Gmail with the message already written.
 */
const INQUIRY_SUBJECT = "New project inquiry — Pixel Code";
const INQUIRY_BODY = `Hi Pixel Code,

I would like to discuss a project.

• What I need:
• Timeline:
• Budget range:
• Links / references:

A little about me:

Thanks,
`;

const FREELANCE_EMAIL = "heypixel.code@gmail.com";
const FREELANCE_PHONE = "9324136861";

export const FREELANCE = {
  company: "Pixel Code",
  pitch:
    "Pixel Code is my studio for client work: website design and development, landing pages, full-stack web applications, e-commerce and complete websites — built end to end and handed over cleanly. Small enough that you talk to the person writing the code.",
  email: FREELANCE_EMAIL,
  phone: FREELANCE_PHONE,
  phoneDisplay: "93241 36861",
  /** Opens Gmail's compose window with the subject and body prefilled. */
  gmailCompose: `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${encodeURIComponent(
    FREELANCE_EMAIL,
  )}&su=${encodeURIComponent(INQUIRY_SUBJECT)}&body=${encodeURIComponent(INQUIRY_BODY)}`,
  /** Fallback for anyone without a Google session: their default mail app. */
  mailto: `mailto:${FREELANCE_EMAIL}?subject=${encodeURIComponent(
    INQUIRY_SUBJECT,
  )}&body=${encodeURIComponent(INQUIRY_BODY)}`,
  tel: `tel:+91${FREELANCE_PHONE}`,
  /** Direct message thread on LinkedIn. */
  linkedin: "https://www.linkedin.com/in/naikomkar1001/",
  whatsapp: `https://wa.me/91${FREELANCE_PHONE}?text=${encodeURIComponent(
    "Hi Pixel Code, I would like to discuss a project.",
  )}`,
  /** Canonical public URL, printed on the business card QR. */
  portfolio: "https://omkar-portfolio-public.vercel.app",
  /** The Pixel Code studio site. Linked from the studio section and the card. */
  studio: "https://pixel-code-studio-sage.vercel.app",
  studioDisplay: "pixel-code-studio-sage.vercel.app",
  availability: "Open for 2 projects",
  responseTime: "Replies within 24h",
  timezone: "IST · UTC+5:30",
} as const;

/** The four legal documents, linked from the footer and from each other. */
export const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Cookie Policy", to: "/cookies" },
  { label: "Refund & Cancellation", to: "/refund-policy" },
] as const;

/** Third parties that can receive data or see a visitor's IP address. */
export const PROCESSORS = [
  {
    name: "Convex",
    role: "Database and backend hosting for contact messages and project comments.",
    data: "Form fields you submit, comment content, and the request metadata needed to serve the request.",
  },
  {
    name: "Freebuff / Vly",
    role: "Application hosting and delivery of this website, plus runtime error reporting.",
    data: "The page URL and any JavaScript error message or stack trace raised while the page runs.",
  },
  {
    name: "Google Fonts",
    role: "Serves the Inter and JetBrains Mono web fonts used by this site.",
    data: "Your IP address and browser user agent, as with any font or asset request.",
  },
  {
    name: "GitHub",
    role: "Serves the profile image shown in the About section.",
    data: "Your IP address and browser user agent when the image is requested.",
  },
] as const;
