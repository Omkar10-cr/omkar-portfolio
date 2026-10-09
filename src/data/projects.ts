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
  demo?: boolean;
};

export const GITHUB_BASE = "https://github.com/Omkar10-cr";

/**
 * Project copy describes what each system does and how it is built. It
 * deliberately contains no traffic numbers, user counts or speed claims, since
 * those cannot be verified from this repository.
 */
export const PROJECTS: Project[] = [
  {
    slug: "ai-resume-analyzer",
    index: "PROJECT 01",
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
    live: `${GITHUB_BASE}/ai-resume-analyzer`,
    stats: "React · Flask · OpenAI API",
  },
  {
    slug: "women-safety-analytics",
    index: "PROJECT 02",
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
    live: `${GITHUB_BASE}/women-safety-analytics`,
    stats: "Web · mobile · API",
  },
  {
    slug: "portfolio-engine",
    index: "PROJECT 03",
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
    stats: "React · Vite · Convex",
  },
  {
    slug: "ai-document-search",
    index: "PROJECT 04",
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
    live: `${GITHUB_BASE}/ai-document-search`,
    stats: "Answers with cited sources",
  },
  {
    slug: "ai-code-review-bot",
    index: "PROJECT 05",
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
    live: `${GITHUB_BASE}/ai-code-review-bot`,
    stats: "Runs on every pull request",
  },
  {
    slug: "ai-agent-memory",
    index: "PROJECT 06",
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
    live: `${GITHUB_BASE}/ai-agent-memory`,
    stats: "Voice and text, with persistent memory",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
