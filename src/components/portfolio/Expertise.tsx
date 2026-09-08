import { Code2, Rocket, Server } from "lucide-react";
import { Reveal, SectionHeader } from "./shared";

const EXPERTISE = [
  {
    index: "EXP-01",
    icon: Code2,
    tile: "from-violet-soft/30 to-violet-soft/5 text-violet-soft",
    title: "Frontend Engineering",
    body: "Component-driven React & Next.js UIs with Tailwind. SPA architecture, async state management and render-performance passes that strip out wasted re-renders.",
    tags: ["React", "Next.js", "Tailwind"],
  },
  {
    index: "EXP-02",
    icon: Server,
    tile: "from-blue-soft/30 to-blue-soft/5 text-blue-soft",
    title: "Backend & APIs",
    body: "Python, Flask, Node.js and REST API design serving web and mobile clients — indexed lookups, consolidated data-fetch round trips and query optimisation on hot paths.",
    tags: ["Python", "Node.js", "MySQL"],
  },
  {
    index: "EXP-03",
    icon: Rocket,
    tile: "from-neon/25 to-neon/5 text-neon",
    title: "Ship & Scale",
    body: "Daily sprint delivery in production codebases at Zetheta Algorithms. Third-party API integration, real-time event pipelines and utility-first products shipped fast.",
    tags: ["Git", "Vercel", "CI-ready"],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="relative scroll-mt-24 py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02"
          label="Expertise"
          title="What I Bring To The Build"
          subtitle="Three layers of delivery — from pixel-perfect UI to optimised data paths, shipped on a daily cadence."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {EXPERTISE.map((exp, i) => (
            <Reveal key={exp.index} delay={i * 0.08}>
              <article className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-soft/10 blur-3xl transition-colors group-hover:bg-violet-soft/20" />
                <div
                  className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${exp.tile}`}
                >
                  <exp.icon className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <div className="relative mt-6 flex items-center justify-between">
                  <h3 className="text-lg font-semibold uppercase tracking-tight text-ink">
                    {exp.title}
                  </h3>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-mist">
                    {exp.index}
                  </span>
                </div>
                <p className="relative mt-4 text-sm leading-relaxed text-mist">
                  {exp.body}
                </p>
                <div className="relative mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-mist"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}