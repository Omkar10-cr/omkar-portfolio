import { Brain, Database, Mic, Send, Trash2 } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { DemoShell } from "./DemoShell";

type MemoryEntry = {
  id: string;
  key: string;
  value: string;
  ts: number;
};

type ChatMessage = { role: "user" | "agent"; text: string };

const MEMORY_KEY = "omkar-agent-memory-v1";

const PATTERNS: { match: RegExp; key: string }[] = [
  { match: /my name is (.+)/i, key: "name" },
  { match: /i (?:work|am working) at (.+)/i, key: "work" },
  { match: /my email is (.+)/i, key: "email" },
  { match: /i (?:like|love|prefer) (.+)/i, key: "preference" },
  { match: /i'?m (?:from|based in) (.+)/i, key: "location" },
  { match: /my (?:favourite|favorite) (?:color|language) is (.+)/i, key: "favourite" },
];

function extractMemory(text: string): { key: string; value: string } | null {
  for (const p of PATTERNS) {
    const m = text.match(p.match);
    if (m?.[1]) return { key: p.key, value: m[1].trim() };
  }
  return null;
}

function loadMemory(): MemoryEntry[] {
  try {
    const raw = localStorage.getItem(MEMORY_KEY);
    return raw ? (JSON.parse(raw) as MemoryEntry[]) : [];
  } catch {
    return [];
  }
}

export default function AgentMemoryDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [memory, setMemory] = useState<MemoryEntry[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [listening, setListening] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMemory(loadMemory());
  }, []);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const persist = (next: MemoryEntry[]) => {
    setMemory(next);
    localStorage.setItem(MEMORY_KEY, JSON.stringify(next));
  };

  const send = (text: string) => {
    const content = text.trim();
    if (!content || thinking) return;
    setMessages((m) => [...m, { role: "user", text: content }]);
    setInput("");
    setThinking(true);

    window.setTimeout(() => {
      const fact = extractMemory(content);
      if (fact) {
        const entry: MemoryEntry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          key: fact.key,
          value: fact.value,
          ts: Date.now(),
        };
        persist([entry, ...memory]);
        setMessages((m) => [
          ...m,
          {
            role: "agent",
            text: `Stored — ${fact.key}: "${fact.value}" (chroma upsert ✓). I'll remember that across every session.`,
          },
        ]);
      } else {
        setMessages((m) => [
          ...m,
          {
            role: "agent",
            text: `Noted. ${memory.length > 0 ? `${memory.length} memory trace${memory.length === 1 ? "" : "s"} active — ask me what I remember about you.` : "Tell me something about yourself (\"my name is…\", \"I work at…\") and I'll write it to long-term memory."}`,
          },
        ]);
      }
      setThinking(false);
    }, 750);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send(input);
  };

  const startVoice = () => {
    if (listening) return;
    setListening(true);
    // simulated Whisper transcription
    window.setTimeout(() => {
      setListening(false);
      setInput("hi, my name is Omkar and I work at Zetheta");
    }, 1600);
  };

  return (
    <DemoShell title="agent.online — whisper · redis · chromadb" status="long-term memory: active">
      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* chat */}
        <div className="flex h-[460px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0e1120]">
          <div ref={chatRef} className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.length === 0 && !thinking && (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-soft/40 bg-violet-soft/10">
                  <Brain className="h-6 w-6 text-violet-soft" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                    Memory-enabled assistant
                  </p>
                  <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-mist">
                    Type or speak. Facts get written to long-term memory and
                    persist across sessions.
                  </p>
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "agent" && (
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-violet-soft/40 bg-violet-soft/10">
                    <Brain className="h-3.5 w-3.5 text-violet-soft" />
                  </span>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-sm bg-violet-soft text-white"
                      : "rounded-bl-sm border border-white/10 bg-white/[0.04] text-ink/90"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {thinking && (
              <div className="flex gap-3">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-violet-soft/40 bg-violet-soft/10">
                  <Brain className="h-3.5 w-3.5 text-violet-soft" />
                </span>
                <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-mist">
                  <span className="inline-flex items-center gap-2">
                    <Database className="h-3.5 w-3.5 animate-pulse text-violet-soft" />
                    recalling context…
                  </span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-white/10 p-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={startVoice}
                aria-label="Voice input"
                className={`flex h-10 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  listening
                    ? "border-neon/60 bg-neon/10 text-neon"
                    : "border-white/12 bg-white/[0.04] text-mist hover:border-violet-soft/60 hover:text-violet-soft"
                }`}
              >
                {listening ? (
                  <span className="flex h-4 items-end gap-0.5">
                    {[0, 1, 2, 3].map((b) => (
                      <span
                        key={b}
                        className="w-0.5 animate-pulse rounded-full bg-neon"
                        style={{ height: `${[6, 12, 9, 14][b]}px`, animationDelay: `${b * 110}ms` }}
                      />
                    ))}
                  </span>
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={listening ? "transcribing…" : "Try: my name is Omkar"}
                className="flex-1 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 font-mono text-sm text-ink outline-none transition-all placeholder:text-mist/50 focus:border-violet-soft/60 focus:ring-1 focus:ring-violet-soft/30"
              />
              <button
                type="submit"
                disabled={thinking || !input.trim()}
                className="flex h-10 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-soft text-white transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] disabled:opacity-40"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-mist/70">
              <span>whisper: streaming transcription</span>
              <span className="text-violet-soft">redis: context window 8</span>
            </div>
          </form>
        </div>

        {/* memory panel */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0e1120]">
          <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
            <Database className="h-4 w-4 text-violet-soft" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
              long-term memory · chromadb
            </span>
            <span className="ml-auto rounded-full border border-violet-soft/40 bg-violet-soft/10 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-soft">
              {memory.length}
            </span>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {memory.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                <Database className="h-8 w-8 text-mist/30" />
                <p className="max-w-[220px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-mist/50">
                  no memory traces yet — tell the agent something about yourself
                </p>
              </div>
            ) : (
              memory.map((entry) => (
                <div
                  key={entry.id}
                  className="group rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-neon">
                      {entry.key}
                    </span>
                    <button
                      type="button"
                      aria-label="Forget"
                      onClick={() => persist(memory.filter((m) => m.id !== entry.id))}
                      className="text-mist/50 opacity-60 transition-opacity hover:text-[#ff4d4d] group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-sm leading-snug text-ink/90">{entry.value}</p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-mist/50">
                    trace · {new Date(entry.ts).toLocaleTimeString()}
                  </p>
                </div>
              ))
            )}
          </div>
          <div className="border-t border-white/10 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-mist/60">
            memory persists across sessions · vector: 768-d
          </div>
        </div>
      </div>
    </DemoShell>
  );
}