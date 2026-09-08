import { Code2, Rocket, Server } from "lucide-react";
import { Reveal, SectionTag } from "./shared";

const EXPERTISE = [
  {
    index: "EXP-01",
    icon: Code2,
    color: "bg-neo-yellow",
    title: "Frontend Engineering",
    body: "Component-driven React & Next.js UIs with Tailwind. SPA architecture, async state management and render-performance passes that strip out wasted re-renders.",
    tags: ["React", "Next.js", "Tailwind"],
  },
  {
    index: "EXP-02",
    icon: Server,
    color: "bg-neo-blue",
    title: "Backend & APIs",
    body: "Python, Flask, Node.js and REST API design serving web and mobile clients — indexed lookups, consolidated data-fetch round trips and query optimisation on hot paths.",
    tags: ["Python", "Node.js", "MySQL"],
  },
  {
    index: "EXP-03",
    icon: Rocket,
    color: "bg-neo-red",
    title: "Ship & Scale",
    body: "Daily sprint delivery in production codebases at Zetheta Algorithms. Third-party API integration, real-time event pipelines and utility-first products shipped fast.",
    tags: ["Git", "Vercel", "CI-ready"],
  },
];

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="scroll-mt-20 border-t-[3px] border-ink/10 bg-cream/60 py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="02" label="Expertise" />
            <h2 className="mt-6 text-[clamp(1.9rem,4vw,3rem)] font-bold uppercase leading-[1.02] tracking-tight">
              What I Bring
              <br />
              To The Build
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] uppercase tracking-[0.16em] leading-relaxed text-ink/60">
            Three layers of delivery — from pixel-perfect UI to optimised data
            paths, shipped on a daily cadence.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {EXPERTISE.map((exp, i) => (
            <Reveal key={exp.index} delay={i * 0.08}>
              <article className="flex h-full flex-col border-[3px] border-ink bg-panel shadow-hard transition-transform duration-150 hover:-translate-y-1">
                <div
                  className={`flex items-center justify-between border-b-[3px] border-ink px-5 py-3 ${exp.color}`}
                >
                  <exp.icon className="h-6 w-6 text-ink" strokeWidth={2.5} />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/70">
                    {exp.index}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-mono text-sm font-bold uppercase tracking-[0.14em]">
                    {exp.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/70">
                    {exp.body}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 border-t-2 border-ink/15 pt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}