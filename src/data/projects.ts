export type Project = {
  slug: string;
  index: string;
  file: string;
  color: string;
  title: string;
  year: string;
  role: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  tags: string[];
  code: string;
  live: string;
  stats: string;
};

export const GITHUB_BASE = "https://github.com/Omkar10-cr";

export const PROJECTS: Project[] = [
  {
    slug: "ai-resume-analyzer",
    index: "PROJECT 01",
    file: "ai-resume-analyzer.ts",
    color: "bg-neo-yellow",
    title: "AI Resume Analyzer",
    year: "2026",
    role: "Full-stack engineer",
    tagline: "An end-to-end AI utility that turns unstructured resumes into structured, actionable feedback.",
    overview:
      "A production utility that parses an uploaded resume and returns structured feedback through the OpenAI API. The Flask backend handles file upload, text extraction and prompt-chained responses; the React frontend surfaces results with sub-2s perceived load time. More than 500 analyses have shipped since launch.",
    problem:
      "Recruiters and job-seekers drown in unstructured resumes. Feedback loops are slow, subjective and expensive — and nobody has time to wait days for a second opinion.",
    solution:
      "One upload, one pass, instant signal. The tool extracts the candidate's profile, scores it against modular analysis criteria and returns clear, structured feedback — all in a single request pipeline.",
    architecture: [
      "Flask backend handles multipart file upload, text extraction and a prompt-chained OpenAI pipeline.",
      "Modular prompt architecture lets analysis criteria be swapped without touching the API layer.",
      "React frontend streams results back with optimistic rendering and a sub-2s perceived load time.",
      "Stateless API surface keeps the utility cheap to run and trivial to extend.",
    ],
    tags: ["React", "Python", "Flask", "OpenAI API"],
    code: `${GITHUB_BASE}/ai-resume-analyzer`,
    live: `${GITHUB_BASE}/ai-resume-analyzer`,
    stats: "500+ successful analyses since launch",
  },
  {
    slug: "women-safety-analytics",
    index: "PROJECT 02",
    file: "safety-analytics.tsx",
    color: "bg-neo-blue",
    title: "Women Safety Analytics System",
    year: "2026",
    role: "Full-stack engineer",
    tagline: "A three-surface platform for real-time, location-aware safety operations.",
    overview:
      "A three-surface platform — Next.js web dashboard, React Native mobile app and a Flask/MySQL backend — delivered with full API documentation and active real-world users. It powers real-time geolocation-aware lookup services and event-driven data pipelines for safety response teams.",
    problem:
      "Safety response teams lack real-time, location-aware visibility. Disparate systems, slow lookups and no shared operational picture make response times dangerously long.",
    solution:
      "One coordinated platform across web, mobile and API. Geolocation-aware lookups run against indexed MySQL reads, and event-driven pipelines keep every surface in sync in real time.",
    architecture: [
      "Next.js web dashboard for command-side monitoring and case management.",
      "React Native mobile app for field agents, built against the same REST API.",
      "Flask/MySQL backend with indexed lookup services — average response time cut via query optimisation on hot read paths.",
      "Event-driven data pipelines push location and incident updates to every surface in near real time.",
      "Full API documentation shipped alongside, so the platform is consumable beyond the three surfaces.",
    ],
    tags: ["Next.js", "React Native", "Flask", "MySQL"],
    code: `${GITHUB_BASE}/women-safety-analytics`,
    live: `${GITHUB_BASE}/women-safety-analytics`,
    stats: "3 surfaces · active real-world users",
  },
  {
    slug: "portfolio-engine",
    index: "PROJECT 03",
    file: "portfolio-engine.tsx",
    color: "bg-neo-red",
    title: "Portfolio Engine",
    year: "2026",
    role: "Design engineer",
    tagline: "This site, built as an engineering artifact — not a template.",
    overview:
      "This portfolio is itself a shipped product: a fast, utility-first web app with scroll-linked motion, a live payload preview in the dispatch node, visitor comments on every dossier, and a print-ready resume route. Built to prove that speed and craft can live in the same codebase.",
    problem:
      "A resume is static. An engineering showcase should behave like the work it displays — alive, fast and inspectable.",
    solution:
      "Built from scratch as a small, component-driven system: every section is a module, every interaction has a reason, and the whole thing ships with zero framework bloat.",
    architecture: [
      "React + Vite + Tailwind with Framer Motion for scroll-linked hero motion.",
      "Live dispatch node mirrors form input into a JSON payload preview in real time.",
      "Visitor comments persist to Convex and re-render reactively across sessions.",
      "Print-ready resume route — one keystroke from a clean PDF.",
    ],
    tags: ["React", "Vite", "Tailwind", "Framer Motion", "Convex"],
    code: `${GITHUB_BASE}/omkar-portfolio`,
    live: "#home",
    stats: "shipped fast · zero page-weight bloat",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}