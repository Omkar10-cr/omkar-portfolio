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
  /** Omitted for client work with no public repository. */
  code?: string;
  live: string;
  /** Path to a product screenshot rendered on the case study page. */
  screenshot?: string;
  screenshotAlt?: string;
  stats: string;
  demo?: boolean;
};

export const GITHUB_BASE = "https://github.com/Omkar10-cr";

/** Live, interactive front ends for each project (production host). */
export const DEMOS_BASE =
  "https://omkar-labs-live-project-demos-xwgyuf.freebuff.site";

/**
 * Project copy describes what each system does and how it is built. It
 * deliberately contains no traffic numbers, user counts or speed claims, since
 * those cannot be verified from this repository.
 */
export const PROJECTS: Project[] = [
  {
    slug: "velora-luxe",
    index: "PROJECT 01",
    file: "velora_luxe.tsx",
    color: "bg-neo-red",
    title: "Velora Luxe",
    year: "2026",
    role: "Freelance design engineer · client project",
    tagline:
      "A hand-painted saree studio's storefront, built for a client — slow luxury told in scroll.",
    overview:
      "A paid client project: a single-page site for Velora Luxe, a studio selling hand-painted sarees in editions of one. Built with React, Vite, Tailwind CSS and Framer Motion, it presents the featured collections — Kalamkari, Heritage Florals and botanical studies — as image-led editorial sections, opens each piece into its own detail view, and routes every enquiry to the studio's WhatsApp instead of a cart that cannot represent one-off work.",
    problem:
      "The studio had no online presence that showed the craft behind a saree. Marketplace grids flatten hand-painted work into thumbnails, and a checkout flow implies repeatable stock when every piece is drawn exactly once.",
    solution:
      "Build the site around the craft rather than a catalogue: collections, motifs and the hands behind them, with a direct enquiry channel to the studio in place of a checkout.",
    architecture: [
      "React with Vite and Tailwind CSS, with Framer Motion driving the scroll reveals and section transitions.",
      "Featured collections — Kalamkari, Heritage Florals and botanical studies — each open into per-piece detail views.",
      "Every enquiry opens the studio's WhatsApp with a prefilled message, so one-of-one pieces need no order state or payment flow.",
      "Process sections document block carving, hand painting and natural dyeing alongside the finished pieces.",
      "Studio metadata and a 1200×630 social card are set so the client's own links preview correctly.",
    ],
    tags: ["React", "Vite", "Tailwind", "Framer Motion"],
    live: "https://site-9dbd427a036b43f4981eef3dca68eb88.freebuff.page",
    screenshot: "/velora-luxe-hero.jpg",
    screenshotAlt:
      "Velora Luxe home screen as the client sees it: a cream serif hero reading Wearable art, painted by hand, with collection and story calls to action.",
    stats: "Client work · live",
  },
  {
    slug: "pdf-intel-chat",
    index: "PROJECT 02",
    file: "pdf_intel_chat.tsx",
    color: "bg-neo-yellow",
    title: "PDF Intel Chat",
    year: "2026",
    role: "Full-stack engineer",
    tagline:
      "Upload PDFs, ask questions, and get answers cited to the exact page.",
    overview:
      "A document intelligence workspace built with React 19 and Convex. PDFs are extracted page by page in the browser, split into overlapping passages, and indexed per user. Questions are answered only from the retrieved passages, and every response carries source cards with the document name, page number, excerpt and match score.",
    problem:
      "The answer to a question is buried in a long PDF, and a general model asked about a document it has not seen will invent detail instead of citing it.",
    solution:
      "Index every page, retrieve only the passages that matter, and compose each answer from that context with its sources attached — or state clearly that the documents do not contain the answer.",
    architecture: [
      "pdfjs-dist extracts text page by page in the browser before anything is stored.",
      "Passages are chunked at 1,000 characters with 150-character overlap and kept with their document, page and chunk identifiers.",
      "Convex stores documents, chunks, conversations and messages, with every query scoped to the signed-in user through Convex Auth.",
      "Token-overlap retrieval ranks passages across the selected documents and passes the six best into the answer step.",
      "Answers return with source cards and confidence scores; the retrieval module is the seam for swapping in embedding search later.",
    ],
    tags: ["React", "TypeScript", "Convex", "pdfjs-dist", "Tailwind"],
    code: `${GITHUB_BASE}/pdf-intel-chat`,
    live: "https://omkar10-cr.github.io/pdf-intel-chat/",
    screenshot: "/projects/pdf-intel-chat.jpg",
    screenshotAlt:
      "PDF Intel Chat: a source document with page breaks beside the conversation panel, showing the indexed page count.",
    stats: "React · Convex · pdfjs-dist",
  },
  {
    slug: "ai-resume-analyzer",
    index: "PROJECT 03",
    file: "ai-resume-analyzer.ts",
    color: "bg-neo-yellow",
    title: "AI Resume Analyzer",
    year: "2026",
    role: "Full-stack engineer",
    tagline:
      "A web utility that turns an uploaded resume into structured, actionable feedback.",
    overview:
      "A Flask and React application that accepts an uploaded resume, extracts its text, and returns structured feedback generated through the OpenAI API. The analysis runs as a single request pipeline, and the criteria are defined in prompts rather than hard-coded in the API layer.",
    problem:
      "Resume feedback is slow, subjective and expensive to get. Most tools either return a generic score or require a human reviewer.",
    solution:
      "One upload, one pass, one structured response. The tool extracts the candidate profile, scores it against modular criteria, and returns feedback the user can act on.",
    architecture: [
      "Flask handles multipart file upload, text extraction and the OpenAI request.",
      "Prompt-chained pipeline separates extraction, scoring and feedback generation.",
      "Analysis criteria live in modular prompts, so they can be changed without touching the API layer.",
      "React front end posts the file and renders the structured response.",
    ],
    tags: ["React", "Python", "Flask", "OpenAI API"],
    code: `${GITHUB_BASE}/ai-resume-analyzer`,
    live: `${DEMOS_BASE}/ai-resume-analyzer/`,
    screenshot: "/projects/ai-resume-analyzer.jpg",
    screenshotAlt:
      "AI Resume Analyzer: the upload screen with resume paste area and the run analysis control.",
    stats: "React · Flask · OpenAI API",
  },
  {
    slug: "women-safety-analytics",
    index: "PROJECT 04",
    file: "safety-analytics.tsx",
    color: "bg-neo-blue",
    title: "Women Safety Analytics System",
    year: "2026",
    role: "Full-stack engineer",
    tagline:
      "A three-surface platform for location-aware safety reporting and response.",
    overview:
      "A platform built across three surfaces: a Next.js web dashboard, a React Native mobile app, and a Flask/MySQL backend. Geolocation-aware lookups are served from indexed MySQL reads, and event-driven pipelines keep the surfaces updated. Full API documentation was written alongside the build.",
    problem:
      "Safety response teams work across disconnected systems, which makes it hard to see a shared operational picture and slows down lookups when speed matters.",
    solution:
      "One coordinated platform across web, mobile and API, with indexed lookup services and event-driven updates so every surface reflects the same state.",
    architecture: [
      "Next.js web dashboard for monitoring and case management.",
      "React Native mobile app for field reporting, built against the same REST API.",
      "Flask/MySQL backend with indexed lookup services and query optimisation on the read paths.",
      "Event-driven pipelines push location and incident updates to each surface.",
      "Full API documentation shipped alongside the platform.",
    ],
    tags: ["Next.js", "React Native", "Flask", "MySQL"],
    code: `${GITHUB_BASE}/women-safety-analytics`,
    live: `${DEMOS_BASE}/women-safety-analytics/`,
    screenshot: "/projects/women-safety-analytics.jpg",
    screenshotAlt:
      "Women Safety Analytics dashboard: a protection score ring reading 94 percent beside a live incident feed filtered by zone.",
    stats: "Web · mobile · API",
  },
  {
    slug: "portfolio-engine",
    index: "PROJECT 05",
    file: "portfolio-engine.tsx",
    color: "bg-neo-red",
    title: "This Portfolio",
    year: "2026",
    role: "Design engineer",
    tagline:
      "The site you are reading now, built as a React and Vite application.",
    overview:
      "This site is a single-page React application with a 3D preview layer, per-project pages, and a small Convex backend that stores contact messages and project comments. It also exposes a print-ready resume route.",
    problem:
      "A static resume cannot show how a developer actually works, and most portfolio templates hide the interesting engineering behind a screenshot.",
    solution:
      "Build the portfolio as a real application: React and Vite for the front end, a 3D layer for project previews, and a backend for messages and comments.",
    architecture: [
      "React with Vite and Tailwind CSS for the front end.",
      "Three.js previews render project visuals in the browser.",
      "Contact messages and project comments are stored in Convex and update reactively.",
      "A print-ready resume route renders a clean PDF through the browser.",
      "Privacy, terms, cookie and refund pages are part of the same codebase.",
    ],
    tags: ["React", "Vite", "Tailwind", "Three.js", "Convex"],
    code: `${GITHUB_BASE}/omkar-portfolio`,
    live: "#home",
    screenshot: "/projects/portfolio-engine.jpg",
    screenshotAlt:
      "This portfolio's hero: the display headline over the ambient 3D scene, with the availability pill and call-to-action buttons.",
    stats: "React · Vite · Convex",
  },
  {
    slug: "ai-document-search",
    index: "PROJECT 06",
    file: "rag_chatbot.tsx",
    color: "bg-neon/20",
    title: "AI Document Search",
    year: "2026",
    role: "AI engineer",
    demo: true,
    tagline:
      "A retrieval-augmented chatbot that answers questions from your own PDFs with cited sources.",
    overview:
      "A retrieval-augmented generation system that ingests PDFs, chunks and embeds them, then answers questions in plain language. Answers are generated from retrieved passages and cite the chunks they came from, which keeps responses grounded in the document rather than in the model's memory.",
    problem:
      "Long documents hide the answer to a single question, and a language model asked about content it has not seen will invent an answer.",
    solution:
      "Ingest once, retrieve always. Documents are chunked, embedded and indexed, and every answer is composed from retrieved context with citations attached.",
    architecture: [
      "FastAPI serves the ingestion and chat endpoints.",
      "Uploads are chunked with overlap before embedding.",
      "OpenAI embeddings are stored in a FAISS or Pinecone vector index for cosine-similarity retrieval.",
      "LangChain assembles retrieved chunks into the model prompt and returns the source passages.",
      "React front end streams the answer and renders citation chips that link to the source section.",
    ],
    tags: ["React", "FastAPI", "OpenAI", "LangChain", "FAISS"],
    code: `${GITHUB_BASE}/ai-document-search`,
    live: `${DEMOS_BASE}/ai-document-search/`,
    screenshot: "/projects/ai-document-search.jpg",
    screenshotAlt:
      "AI Document Search: the query panel with citation chips for the passages each answer came from.",
    stats: "Answers with cited sources",
  },
  {
    slug: "ai-code-review-bot",
    index: "PROJECT 07",
    file: "review_bot.py",
    color: "bg-blue-soft/20",
    title: "AI Code Review Bot",
    year: "2026",
    role: "AI engineer",
    demo: true,
    tagline:
      "A bot that reviews pull requests automatically and posts severity-tagged comments inline.",
    overview:
      "An automated reviewer that runs on pull requests through GitHub Actions. It diffs the changeset, sends the change through a language model with static-analysis context, and posts severity-tagged inline comments back onto the pull request.",
    problem:
      "Review bandwidth is the bottleneck on most teams, and feedback that arrives late is expensive to act on.",
    solution:
      "Review at the speed of CI. Each change is scored for correctness, security and style, and findings are posted on the exact lines they concern.",
    architecture: [
      "GitHub Actions workflow triggers on pull_request and passes the diff to the review service.",
      "FastAPI normalises the diff into line-scoped context for the model.",
      "A severity classifier routes findings to blocking, warning or nit before posting.",
      "Findings are posted as inline comments through the GitHub API.",
      "Comment history and pass rates are stored for tuning the prompt and thresholds.",
    ],
    tags: ["FastAPI", "GPT-4", "GitHub Actions"],
    code: `${GITHUB_BASE}/ai-code-review-bot`,
    live: `${DEMOS_BASE}/ai-code-review-bot/`,
    screenshot: "/projects/ai-code-review-bot.jpg",
    screenshotAlt:
      "AI Code Review Bot: a pasted diff beside the review findings, tagged blocking, warning and nit.",
    stats: "Runs on every pull request",
  },
  {
    slug: "ai-agent-memory",
    index: "PROJECT 08",
    file: "agent_memory.py",
    color: "bg-violet-soft/20",
    title: "AI Agent with Long-Term Memory",
    year: "2026",
    role: "AI engineer",
    demo: true,
    tagline:
      "A voice and text assistant that stores what it learns and recalls it in later sessions.",
    overview:
      "A conversational agent with persistent memory. Voice input is transcribed, short-term conversation state is kept in Redis, and durable facts are embedded and stored in a vector database so the agent can recall them in a later session.",
    problem:
      "Chatbots start from zero every time, so the user re-explains their context to a model that forgets it as soon as the tab closes.",
    solution:
      "Treat memory as a first-class part of the system. Facts are extracted from the conversation, written to a vector store, and retrieved as context on future turns.",
    architecture: [
      "Speech-to-text transcription feeds the same text conversation as typed input.",
      "A LangChain agent loop with Redis-backed short-term state keeps multi-turn coherence.",
      "Facts are extracted, embedded and upserted into a ChromaDB long-term memory store.",
      "Each reply retrieves relevant memories and passes them to the model as context.",
      "A memory panel shows the traces currently stored.",
    ],
    tags: ["LangChain", "Whisper", "Redis", "ChromaDB"],
    code: `${GITHUB_BASE}/ai-agent-memory`,
    live: `${DEMOS_BASE}/ai-agent-memory/`,
    screenshot: "/projects/ai-agent-memory.jpg",
    screenshotAlt:
      "AI Agent with Memory: the conversation panel next to the stored memory traces it recalls in later turns.",
    stats: "Voice and text, with persistent memory",
  },
  {
    slug: "resume-relevance-checker",
    index: "PROJECT 09",
    file: "relevance_checker.py",
    color: "bg-violet-soft/20",
    title: "Resume Relevance Checker",
    year: "2025",
    role: "Python developer",
    tagline:
      "Scores a resume against a job description and shows exactly which requirements it misses.",
    overview:
      "A screening tool for recruiters and candidates. It parses a resume and a job description into structured sections, runs a hard keyword match alongside a semantic match, and returns a weighted relevance score with a per-category breakdown, gap analysis and improvement suggestions.",
    problem:
      "Screening resumes against a job description by hand is slow, and two reviewers rarely score the same candidate the same way.",
    solution:
      "Parse both documents, score hard and semantic overlap against explicit weights, and return the score together with the missing skills and certifications behind it.",
    architecture: [
      "Streamlit interface for uploading a job description and one or more resumes.",
      "PyMuPDF, pdfplumber and docx2txt extract text from PDF and DOCX files, and the parser isolates skills, experience, education and projects.",
      "Hard matching compares direct keywords and a skill database; spaCy and NLTK provide the semantic match.",
      "A weighted scorer combines skills, experience, education, projects and certifications into a 0–100 score.",
      "FAISS stores skill embeddings for similarity lookup, and the dashboard exposes the breakdown, verdict and gaps.",
    ],
    tags: ["Python", "Streamlit", "FastAPI", "spaCy", "FAISS"],
    code: `${GITHUB_BASE}/resume-relevance-checker`,
    live: `${DEMOS_BASE}/resume-relevance-checker/`,
    screenshot: "/projects/resume-relevance-checker.jpg",
    screenshotAlt:
      "Resume Relevance Checker: a job description and resume side by side with the weighted relevance score and gap list.",
    stats: "Python · spaCy · FAISS",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
