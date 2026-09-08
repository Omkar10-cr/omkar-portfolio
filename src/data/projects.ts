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
  {
    slug: "ai-document-search",
    index: "PROJECT 04",
    file: "rag_chatbot.tsx",
    color: "bg-neon/20",
    title: "AI Document Search",
    year: "2026",
    role: "AI engineer",
    demo: true,
    tagline: "A RAG chatbot that lets you chat with your PDFs — grounded answers with cited sources.",
    overview:
      "A retrieval-augmented generation system that ingests PDFs, chunks and embeds them, then lets users ask questions in plain language. Every answer cites the exact chunks it was built from, so the model can't drift from the document.",
    problem:
      "PDFs are where knowledge goes to die. People need answers from long documents but can't skim 200 pages to find one paragraph — and LLMs hallucinate when asked about unseen content.",
    solution:
      "Ingest once, retrieve always. Documents are chunked, embedded and indexed; each question is answered from retrieved context with inline citations, keeping responses grounded and verifiable.",
    architecture: [
      "FastAPI serves ingestion and chat endpoints; uploads are chunked at ~800 tokens with overlap before embedding.",
      "OpenAI embeddings + FAISS/Pinecone vector index for cosine-similarity retrieval over ~2.4k chunks.",
      "LangChain chains retrieval into the model prompt with source chunks attached for citation.",
      "React frontend streams token-by-token answers with citation chips that jump to the source section.",
    ],
    tags: ["React", "FastAPI", "OpenAI", "LangChain", "Pinecone/FAISS"],
    code: `${GITHUB_BASE}/ai-document-search`,
    live: `${GITHUB_BASE}/ai-document-search`,
    stats: "grounded answers · cited sources · sub-2s retrieval",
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
    tagline: "A bot that reviews every GitHub PR automatically — blocking bugs, warnings and nits, inline.",
    overview:
      "An automated reviewer that runs on every pull request via GitHub Actions. It diffs the changeset, runs the code through GPT-4/Claude with static-analysis context, and posts severity-tagged inline comments straight onto the PR.",
    problem:
      "Review bandwidth is the bottleneck in every team. Junior bugs slip into main because senior reviewers are busy — and review feedback arrives too late to be cheap to fix.",
    solution:
      "Review at the speed of CI. The bot scores each change for security, correctness and style, posts blocking/warning/nit comments inline on the diff, and approves only when the surface is clean.",
    architecture: [
      "GitHub Actions workflow triggers on pull_request and passes the diff + changed files to the review service.",
      "FastAPI service normalises the diff into line-scoped context for the LLM (GPT-4/Claude).",
      "Severity classifier routes findings to blocking / warning / nit before posting via the GitHub API.",
      "Comment history and pass-rate telemetry persist for tuning the prompt and thresholds.",
    ],
    tags: ["FastAPI", "GPT-4", "Claude", "GitHub Actions"],
    code: `${GITHUB_BASE}/ai-code-review-bot`,
    live: `${GITHUB_BASE}/ai-code-review-bot`,
    stats: "every PR reviewed · inline severity tags · CI-speed",
  },
  {
    slug: "ai-agent-memory",
    index: "PROJECT 06",
    file: "agent_memory.py",
    color: "bg-violet-soft/20",
    title: "Custom AI Agent with Memory",
    year: "2026",
    role: "AI engineer",
    demo: true,
    tagline: "A voice/text assistant with long-term memory — it remembers you across every session.",
    overview:
      "A conversational agent with persistent long-term memory. Voice input is transcribed with Whisper, Redis keeps short-term conversation state, and ChromaDB stores durable memory traces so the agent recognises you next time you talk to it.",
    problem:
      "Chatbots are amnesiacs. Every conversation starts from zero — the user re-explains their name, context and preferences to a model that forgets them the moment the tab closes.",
    solution:
      "Memory as a first-class primitive. Facts extracted from conversation are written to a vector memory store, retrieved as context on future turns, and surfaced in a visible memory panel.",
    architecture: [
      "Whisper transcription pipeline for voice input, streaming into the same text conversation.",
      "LangChain agent loop with Redis-backed short-term state for multi-turn coherence.",
      "ChromaDB long-term memory: facts are extracted, embedded and upserted as memory traces.",
      "Memory panel renders live traces; every reply retrieves relevant memories as context.",
    ],
    tags: ["LangChain", "Whisper", "Redis", "ChromaDB"],
    code: `${GITHUB_BASE}/ai-agent-memory`,
    live: `${GITHUB_BASE}/ai-agent-memory`,
    stats: "remembers across sessions · voice + text · live memory panel",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}