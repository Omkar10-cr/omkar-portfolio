import { AlertTriangle, CheckCircle2, GitPullRequest, XCircle } from "lucide-react";
import { useState } from "react";
import { DemoShell } from "./DemoShell";

type Severity = "BLOCKING" | "WARNING" | "NIT";
type ReviewLine = {
  n: number;
  text: string;
  type: "add" | "del" | "ctx";
  comment?: { severity: Severity; text: string };
};

type ReviewFile = {
  name: string;
  additions: number;
  deletions: number;
  lines: ReviewLine[];
};

const FILES: ReviewFile[] = [
  {
    name: "app/services/reviewer.py",
    additions: 24,
    deletions: 4,
    lines: [
      { n: 10, text: "def run_review(payload: dict) -> str:", type: "ctx" },
      { n: 11, text: '    "Execute a review prompt against the model service."', type: "ctx" },
      { n: 12, text: "    prompt = payload[\"prompt\"]", type: "ctx" },
      { n: 13, text: '    return eval(prompt)', type: "add", comment: { severity: "BLOCKING", text: "eval() on an untrusted payload is remote code execution. Parse the payload as data — never execute it. Use a structured schema and pass it to the model service." } },
      { n: 14, text: "", type: "ctx" },
      { n: 15, text: "def classify(severity: str) -> int:", type: "ctx" },
      { n: 16, text: "    mapping = {\"blocking\": 0, \"warning\": 1}", type: "add" },
      { n: 17, text: "    return mapping.get(severity.lower(), 2)", type: "add", comment: { severity: "NIT", text: "Consider raising on unknown severities instead of silently defaulting — a typo would mislabel a blocking finding as a nit." } },
      { n: 18, text: "", type: "ctx" },
    ],
  },
  {
    name: "app/main.py",
    additions: 18,
    deletions: 2,
    lines: [
      { n: 38, text: '@app.post("/review")', type: "ctx" },
      { n: 39, text: "def review():", type: "ctx" },
      { n: 40, text: "    payload = request.json", type: "add", comment: { severity: "WARNING", text: "No schema validation before use — malformed requests will 500. Add a Pydantic model for the payload." } },
      { n: 41, text: "    result = run_review(payload)", type: "add" },
      { n: 42, text: "    return {\"result\": result}", type: "add" },
      { n: 43, text: "", type: "ctx" },
      { n: 44, text: "def embed(chunk: str):", type: "ctx" },
      { n: 45, text: "    return client.embeddings.create(model=EMBED_MODEL, input=chunk)", type: "ctx" },
      { n: 46, text: "", type: "ctx" },
      { n: 47, text: "    # rate-limit retry", type: "add", comment: { severity: "WARNING", text: "Embedding call has no retry or backoff — under load this returns 500s. Wrap in tenacity with exponential backoff." } },
    ],
  },
  {
    name: "tests/test_reviewer.py",
    additions: 31,
    deletions: 0,
    lines: [
      { n: 1, text: "def test_classify_known_severity():", type: "add" },
      { n: 2, text: "    assert classify(\"blocking\") == 0", type: "add" },
      { n: 3, text: "    assert classify(\"warning\") == 1", type: "add" },
      { n: 4, text: "", type: "ctx" },
      { n: 5, text: "def test_run_review_rejects_malformed():", type: "add" },
      { n: 6, text: "    with pytest.raises(ValueError):", type: "add" },
      { n: 7, text: "        run_review({\"prompt\": None})", type: "add" },
      { n: 8, text: "", type: "ctx" },
      { n: 9, text: "# NOTE: test added for the eval path — must fail once eval is removed", type: "add", comment: { severity: "NIT", text: "This test only passes because eval() raises on None. Once the blocking issue is fixed, update the assertion to check the parsed result." } },
    ],
  },
];

const SEVERITY_STYLE: Record<Severity, string> = {
  BLOCKING: "border-[#ff4d4d]/40 bg-[#ff4d4d]/10 text-[#ff6b6b]",
  WARNING: "border-amber-400/40 bg-amber-400/10 text-amber-300",
  NIT: "border-blue-soft/40 bg-blue-soft/10 text-blue-soft",
};

export default function CodeReviewDemo() {
  const [fileIndex, setFileIndex] = useState(0);
  const file = FILES[fileIndex];

  const blocking = 1;
  const warnings = 2;
  const nits = 2;

  return (
    <DemoShell title="AI Code Review Bot · PR #142" status="review complete · 42s">
      {/* summary strip */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04]">
            <GitPullRequest className="h-5 w-5 text-neon" />
          </span>
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
              feat: add AI review endpoint to CI pipeline
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-mist">
              feature/ai-review → main · 3 files · +73 −6
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-neon/40 bg-neon/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-neon">
            <CheckCircle2 className="h-3.5 w-3.5" /> approved with changes
          </span>
        </div>
      </div>

      {/* severity counts */}
      <div className="mb-5 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#ff4d4d]/30 bg-[#ff4d4d]/8 px-4 py-3 text-center">
          <div className="font-mono text-xl font-bold text-[#ff6b6b]">{blocking}</div>
          <div className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-mist">
            blocking
          </div>
        </div>
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/8 px-4 py-3 text-center">
          <div className="font-mono text-xl font-bold text-amber-300">{warnings}</div>
          <div className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-mist">
            warnings
          </div>
        </div>
        <div className="rounded-xl border border-blue-soft/30 bg-blue-soft/8 px-4 py-3 text-center">
          <div className="font-mono text-xl font-bold text-blue-soft">{nits}</div>
          <div className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-mist">
            nits
          </div>
        </div>
      </div>

      {/* file tabs */}
      <div className="mb-3 flex flex-wrap gap-2">
        {FILES.map((f, i) => (
          <button
            key={f.name}
            type="button"
            onClick={() => setFileIndex(i)}
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              i === fileIndex
                ? "border-neon/60 bg-neon/10 text-neon"
                : "border-white/12 bg-white/[0.03] text-mist hover:border-white/25"
            }`}
          >
            {f.name.split("/").pop()}
            <span className="text-neon">+{f.additions}</span>
            <span className="text-[#ff6b6b]">−{f.deletions}</span>
          </button>
        ))}
      </div>

      {/* diff */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0e1120]">
        <div className="border-b border-white/10 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-mist">
          {file.name}
        </div>
        <div className="max-h-[380px] overflow-y-auto py-2 font-mono text-[12px] leading-6">
          {file.lines.map((line, i) => (
            <div key={i}>
              <div
                className={`flex px-4 ${
                  line.type === "add"
                    ? "bg-neon/[0.06] text-ink"
                    : line.type === "del"
                      ? "bg-[#ff4d4d]/[0.06] text-[#ff8a8a]"
                      : "text-mist/70"
                }`}
              >
                <span className="w-10 shrink-0 select-none text-right text-mist/40">
                  {line.n}
                </span>
                <span className="w-6 shrink-0 select-none text-center">
                  {line.type === "add" ? "+" : line.type === "del" ? "−" : " "}
                </span>
                <span className="whitespace-pre">{line.text || " "}</span>
              </div>
              {line.comment && (
                <div className="my-1.5 ml-14 mr-4 rounded-xl border px-4 py-3 backdrop-blur">
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-widest ${SEVERITY_STYLE[line.comment.severity]}`}
                  >
                    {line.comment.severity === "BLOCKING" ? (
                      <XCircle className="h-3 w-3" />
                    ) : line.comment.severity === "WARNING" ? (
                      <AlertTriangle className="h-3 w-3" />
                    ) : (
                      <GitPullRequest className="h-3 w-3" />
                    )}
                    {line.comment.severity}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-mist">
                    <span className="font-semibold text-ink">review-bot:</span>{" "}
                    {line.comment.text}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-mist/70">
        simulated run · model: gpt-4o · runs on every push via github actions
      </p>
    </DemoShell>
  );
}