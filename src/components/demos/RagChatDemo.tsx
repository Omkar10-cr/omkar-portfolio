import { Bot, FileText, Send, User } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { DemoShell } from "./DemoShell";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  citations?: number[];
};

const SUGGESTIONS = [
  "How does extraction work?",
  "What stack powers it?",
  "Where are analysis criteria defined?",
  "How fast is retrieval?",
];

const DOC_SECTIONS = [
  { ref: 1, title: "§2 · Ingestion pipeline", body: "Uploads land in Flask's multipart handler. Text is extracted with PyMuPDF, normalised, then chunked at ~800 tokens with a 100-token overlap before embedding." },
  { ref: 2, title: "§2 · Ingestion pipeline", body: "Each chunk keeps its source page and heading metadata, so retrieved context can be traced back to the exact page it came from." },
  { ref: 3, title: "§3 · Retrieval", body: "Chunks are embedded with OpenAI text-embedding-3-small and indexed in FAISS. The index (~2.4k chunks) is rebuilt nightly and queried with cosine similarity." },
  { ref: 4, title: "§4 · Prompt layer", body: "Analysis criteria live in a modular prompt registry. Criteria are swapped per use-case without touching the API layer." },
  { ref: 5, title: "§5 · Request path", body: "The critical path is one embedding query against the vector index followed by one completion call to the model." },
];

const ANSWERS: { match: RegExp; text: string; citations: number[] }[] = [
  {
    match: /extract/i,
    text: "Uploads land in Flask's multipart handler, where text is pulled with PyMuPDF and normalised. The document is then chunked at ~800 tokens with a 100-token overlap, and every chunk keeps its source page and heading metadata so answers can be traced back.",
    citations: [1, 2],
  },
  {
    match: /stack|tech|backend|frontend/i,
    text: "React powers the streaming frontend, FastAPI serves the ingestion and chat endpoints, OpenAI embeddings index into a FAISS vector store, and LangChain wires retrieval into the completion call.",
    citations: [3],
  },
  {
    match: /criteri|prompt/i,
    text: "Analysis criteria live in a modular prompt registry. Each use-case swaps its criteria block without touching the API layer - the prompt architecture is fully swappable.",
    citations: [4],
  },
  {
    match: /fast|speed|latency|retriev/i,
    text: "Retrieval runs a single cosine-similarity query against the vector index, and the retrieved chunks are passed to the model as context for one completion call.",
    citations: [3, 5],
  },
];

const FALLBACK =
  "The document covers ingestion, retrieval and the prompt layer - ask me about extraction, the stack, analysis criteria or retrieval latency and I'll pull the exact sections.";

function answerFor(q: string) {
  const hit = ANSWERS.find((a) => a.match.test(q));
  return hit ?? { text: FALLBACK, citations: [] as number[] };
}

export default function RagChatDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [streamed, setStreamed] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, streamed]);

  const send = (q: string) => {
    const question = q.trim();
    if (!question || typing) return;
    const { text, citations } = answerFor(question);
    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setTyping(true);
    setStreamed("");

    // simulate retrieval + token streaming
    window.setTimeout(() => {
      setTyping(false);
      let i = 0;
      const timer = window.setInterval(() => {
        i += 1;
        setStreamed(text.slice(0, i));
        if (i >= text.length) {
          window.clearInterval(timer);
          setMessages((m) => [
            ...m,
            { role: "assistant", text, citations },
          ]);
          setStreamed("");
        }
      }, 16);
    }, 700);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send(input);
  };

  return (
    <DemoShell title="RAG · Chat with your PDF" status="index: 2,431 chunks · faiss">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr]">
        {/* fake PDF panel */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0e1120]">
          <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
            <FileText className="h-4 w-4 text-violet-soft" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
              ai-resume-analyzer.architecture.pdf
            </span>
            <span className="ml-auto font-mono text-[10px] text-mist">6 pages</span>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-neon">
                §1 · Overview
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-mist">
                The AI Resume Analyzer ingests candidate resumes, extracts
                structured signal and returns actionable feedback. 500+ analyses
                served since launch with sub-2s perceived load.
              </p>
            </div>
            {DOC_SECTIONS.map((s) => (
              <div key={s.ref} className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-soft">
                  {s.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-mist">{s.body}</p>
              </div>
            ))}
            <span className="inline-block rounded-md border border-neon/30 bg-neon/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-neon">
              chunk 014 · embedded ✓
            </span>
          </div>
        </div>

        {/* chat panel */}
        <div className="flex h-[560px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0e1120]">
          <div
            ref={chatRef}
            className="flex-1 space-y-4 overflow-y-auto p-5"
          >
            {messages.length === 0 && !typing && (
              <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-neon/30 bg-neon/10">
                  <Bot className="h-6 w-6 text-neon" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                    Ask the document anything
                  </p>
                  <p className="mt-2 text-xs text-mist">
                    Answers are drawn from the indexed PDF. Try one of the questions below.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-mist transition-colors hover:border-neon/60 hover:text-neon"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "assistant" && (
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-neon/30 bg-neon/10">
                    <Bot className="h-3.5 w-3.5 text-neon" />
                  </span>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-sm bg-neon text-[#0b0d13]"
                      : "rounded-bl-sm border border-white/10 bg-white/[0.04] text-ink/90"
                  }`}
                >
                  {m.text}
                  {m.citations && m.citations.length > 0 && (
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      {m.citations.map((c) => (
                        <span
                          key={c}
                          className="inline-flex items-center gap-1 rounded-md border border-violet-soft/40 bg-violet-soft/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-violet-soft"
                        >
                          <FileText className="h-3 w-3" /> §{c}
                        </span>
                      ))}
                    </span>
                  )}
                </div>
                {m.role === "user" && (
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5">
                    <User className="h-3.5 w-3.5 text-mist" />
                  </span>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex gap-3">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-neon/30 bg-neon/10">
                  <Bot className="h-3.5 w-3.5 text-neon" />
                </span>
                <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span className="flex gap-1.5">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist/60 [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist/60 [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist/60 [animation-delay:240ms]" />
                  </span>
                </div>
              </div>
            )}

            {streamed && (
              <div className="flex gap-3">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-neon/30 bg-neon/10">
                  <Bot className="h-3.5 w-3.5 text-neon" />
                </span>
                <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-ink/90">
                  {streamed}
                  <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-neon align-middle" />
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-white/10 p-3">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask the document…"
                className="flex-1 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 font-mono text-sm text-ink outline-none transition-all placeholder:text-mist/80 focus-visible:border-neon/70 focus-visible:ring-2 focus-visible:ring-neon/40"
              />
              <button
                type="submit"
                disabled={typing || !input.trim()}
                className="flex h-10 w-12 shrink-0 items-center justify-center rounded-xl bg-neon text-[#0b0d13] transition-all hover:shadow-[0_0_20px_rgba(57,255,20,0.4)] disabled:opacity-40"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-mist/70">
              <span>model: gpt-4o · embeddings: text-embedding-3-small</span>
              <span className="text-neon">top-k: 5</span>
            </div>
          </form>
        </div>
      </div>
    </DemoShell>
  );
}