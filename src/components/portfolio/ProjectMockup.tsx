/**
 * Per-project interface previews.
 *
 * These are front-end renderings built in the page, not screenshots: each one
 * mirrors the layout language of the product it belongs to, so a case study
 * still shows an interface when no live deployment or capture is available.
 */

import type { ReactElement, ReactNode } from "react";

type MockupProps = { slug: string };

function Frame({
  url,
  accent,
  children,
}: {
  url: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/12 bg-[#0b0d13]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
        </span>
        <span className="ml-2 truncate rounded-md border border-white/10 bg-[#0b0d13]/70 px-2.5 py-1 font-mono text-[10px] tracking-wide text-mist">
          {url}
        </span>
        <span
          className="ml-auto font-mono text-[9px] font-bold uppercase tracking-[0.18em]"
          style={{ color: accent }}
        >
          interface
        </span>
      </div>
      <div className="aspect-[16/10] w-full overflow-hidden">{children}</div>
    </div>
  );
}

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-mist">
        <span>{label}</span>
        <span className="text-ink/80">{value}%</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}

function VeloraMock() {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#faf7f2] px-6 text-center text-[#2a2622]">
      <span className="font-mono text-[8px] uppercase tracking-[0.32em] text-[#a08b6a]">
        Sure fashion · Kalamkari · Hand-painted in India
      </span>
      <p className="mt-3 font-serif text-2xl leading-tight sm:text-3xl">
        Wearable art, painted by hand.
      </p>
      <p className="mt-2 max-w-[34ch] text-[10px] leading-relaxed text-[#6b6259]">
        Hand-painted sarees, Kalamkari and handcrafted dupattas — each piece
        drawn by an artist&apos;s hand and made in editions of one.
      </p>
      <div className="mt-4 flex gap-2">
        <span className="bg-[#1b1815] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-[#f4efe7]">
          Explore the collections
        </span>
        <span className="border border-[#1b1815]/30 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.18em]">
          Our story
        </span>
      </div>
    </div>
  );
}

function PdfIntelMock() {
  return (
    <div className="grid h-full grid-cols-[34%_1fr] text-ink">
      <div className="border-r border-white/10 bg-white/[0.03] p-3">
        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-mist">
          Documents
        </p>
        {["Q3 Report.pdf", "Policy.pdf", "Spec Sheet.pdf"].map((d, i) => (
          <div
            key={d}
            className={`mt-2 rounded-md px-2 py-1.5 font-mono text-[9px] ${
              i === 0 ? "bg-neon/15 text-neon" : "text-mist"
            }`}
          >
            {d}
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 p-3">
        <div className="ml-auto max-w-[80%] rounded-lg rounded-br-sm bg-neon/20 px-2.5 py-1.5 text-[9px] text-ink">
          What changed in the Q3 forecast?
        </div>
        <div className="max-w-[88%] rounded-lg rounded-bl-sm border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[9px] leading-relaxed text-ink/85">
          Revenue guidance was revised down 4% on longer sales cycles.
        </div>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {["Q3 Report.pdf · p.7", "Q3 Report.pdf · p.11"].map((c) => (
            <span
              key={c}
              className="rounded border border-neon/40 bg-neon/10 px-1.5 py-0.5 font-mono text-[8px] text-neon"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResumeAnalyzerMock() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 p-4 text-ink">
      <div className="flex flex-col justify-center gap-2 rounded-lg border border-dashed border-white/20 bg-white/[0.03] p-3 text-center">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
          Drop resume
        </p>
        <p className="font-mono text-[8px] text-mist">PDF · DOCX</p>
      </div>
      <div className="flex flex-col justify-center gap-2.5">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-neon">82</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
            / 100 match
          </span>
        </div>
        <Bar label="Skills" value={88} color="#39ff14" />
        <Bar label="Experience" value={74} color="#4d8dff" />
        <Bar label="Projects" value={80} color="#a78bfa" />
      </div>
    </div>
  );
}

function SafetyMock() {
  return (
    <div className="relative h-full bg-[#080b12] p-4 text-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_200px_at_80%_20%,rgba(77,141,255,0.16),transparent_70%)]" />
      <div className="relative">
        <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-blue-soft">
          AI Safety Intelligence
        </span>
        <p className="mt-2 text-[26px] font-semibold leading-[0.95] tracking-tight text-ink">
          Safety
          <br />
          <span className="text-mist">reimagined.</span>
        </p>
        <div className="mt-3 rounded-lg border border-white/12 bg-white/[0.04] p-3">
          <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-mist">
            <span>System online</span>
            <span className="text-[#3ddc84]">●</span>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-xl font-semibold text-ink">98</span>
            <span className="text-[10px] text-mist">%</span>
          </div>
          <div className="mt-2 flex justify-between font-mono text-[8px] text-mist">
            <span>Monitoring</span>
            <span className="text-[#3ddc84]">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioMock() {
  return (
    <div className="flex h-full flex-col justify-center gap-2 bg-[#0b0d13] p-5">
      <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-neon">
        01 / System Profile
      </span>
      <p className="text-lg font-bold uppercase leading-tight tracking-tight text-ink">
        I build and ship
        <br />
        production web apps
      </p>
      <div className="mt-2 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-10 flex-1 rounded-md border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent"
          />
        ))}
      </div>
    </div>
  );
}

function DocumentSearchMock() {
  return (
    <div className="grid h-full grid-cols-[1fr_32%] text-ink">
      <div className="flex flex-col gap-2 p-3">
        <div className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1.5 font-mono text-[9px] text-mist">
          Ask your documents...
        </div>
        <div className="rounded-md border border-white/10 bg-white/[0.03] p-2 text-[9px] leading-relaxed text-ink/85">
          The vendor clause requires 30 days notice before termination.
          <span className="mt-1.5 flex gap-1">
            {["[1]", "[2]"].map((c) => (
              <span key={c} className="font-mono text-[8px] text-blue-soft">
                {c}
              </span>
            ))}
          </span>
        </div>
      </div>
      <div className="border-l border-white/10 bg-white/[0.03] p-2.5">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-mist">
          Sources
        </p>
        {["contract.pdf", "annex-b.pdf"].map((s) => (
          <p key={s} className="mt-1.5 truncate font-mono text-[8px] text-mist/80">
            {s}
          </p>
        ))}
      </div>
    </div>
  );
}

function CodeReviewMock() {
  return (
    <div className="h-full p-3 font-mono text-[9px] text-ink">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="text-mist">PR #128 · auth refactor</span>
        <span className="rounded bg-[#ff5f57]/15 px-1.5 py-0.5 text-[8px] uppercase text-[#ff8f8f]">
          blocking
        </span>
      </div>
      <div className="mt-2 space-y-1">
        <p className="rounded bg-[#ff5f57]/10 px-2 py-1 text-[#ffb3b3]">
          - const user = db.find(id)
        </p>
        <p className="rounded bg-[#28c840]/10 px-2 py-1 text-[#9be89b]">
          + const user = await db.find(id)
        </p>
      </div>
      <p className="mt-2 leading-relaxed text-mist">
        Awaiting the query returns a promise that is never resolved here, so
        every downstream check runs against undefined.
      </p>
    </div>
  );
}

function AgentMemoryMock() {
  return (
    <div className="grid h-full grid-cols-[1fr_36%] text-ink">
      <div className="flex flex-col gap-1.5 p-3">
        <div className="max-w-[85%] rounded-lg rounded-bl-sm bg-white/[0.06] px-2 py-1.5 text-[9px] text-ink/85">
          Remember I prefer email updates.
        </div>
        <div className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-neon/20 px-2 py-1.5 text-[9px]">
          Noted — I&apos;ll keep to email.
        </div>
        <div className="mt-auto flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-neon" />
          <span className="font-mono text-[8px] text-mist">voice input ready</span>
        </div>
      </div>
      <div className="border-l border-white/10 bg-white/[0.03] p-2.5">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-mist">
          Memory
        </p>
        {["prefers email", "timezone IST", "project: atlas"].map((m) => (
          <p key={m} className="mt-1.5 truncate font-mono text-[8px] text-mist/80">
            {m}
          </p>
        ))}
      </div>
    </div>
  );
}

function RelevanceCheckerMock() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 p-4 text-ink">
      <div className="flex flex-col justify-center">
        <span className="text-3xl font-bold text-violet-soft">76</span>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
          relevance score
        </span>
        <div className="mt-3 space-y-2">
          <Bar label="Skills" value={81} color="#a78bfa" />
          <Bar label="Experience" value={68} color="#4d8dff" />
        </div>
      </div>
      <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-mist">
          Gaps
        </p>
        {["Kubernetes", "GraphQL", "AWS certification"].map((g) => (
          <p key={g} className="mt-1.5 font-mono text-[8px] text-[#ffb3b3]">
            · {g}
          </p>
        ))}
      </div>
    </div>
  );
}

const MOCKS: Record<string, () => ReactElement> = {
  "velora-luxe": VeloraMock,
  "pdf-intel-chat": PdfIntelMock,
  "ai-resume-analyzer": ResumeAnalyzerMock,
  "women-safety-analytics": SafetyMock,
  "portfolio-engine": PortfolioMock,
  "ai-document-search": DocumentSearchMock,
  "ai-code-review-bot": CodeReviewMock,
  "ai-agent-memory": AgentMemoryMock,
  "resume-relevance-checker": RelevanceCheckerMock,
};

const ACCENTS: Record<string, string> = {
  "velora-luxe": "#a08b6a",
  "pdf-intel-chat": "#39ff14",
  "ai-resume-analyzer": "#39ff14",
  "women-safety-analytics": "#4d8dff",
  "portfolio-engine": "#39ff14",
  "ai-document-search": "#4d8dff",
  "ai-code-review-bot": "#ff8f8f",
  "ai-agent-memory": "#a78bfa",
  "resume-relevance-checker": "#a78bfa",
};

export function ProjectMockup({ slug }: MockupProps) {
  const Mock = MOCKS[slug];
  if (!Mock) return null;

  return (
    <Frame url={slug} accent={ACCENTS[slug] ?? "#39ff14"}>
      <Mock />
    </Frame>
  );
}
