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
