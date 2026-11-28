import { Code2, Rocket, Server } from "lucide-react";
import { Reveal, SectionHeader } from "./shared";

const EXPERTISE = [
  {
    index: "EXP-01",
    icon: Code2,
    tile: "from-violet-soft/20 to-violet-soft/5 text-violet-soft",
    title: "Frontend Engineering",
    body: "Component-driven React and Next.js interfaces with Tailwind. Single-page application structure, async state management, and refactors that remove unnecessary re-renders.",
    tags: ["React", "Next.js", "Tailwind"],
  },
  {
    index: "EXP-02",
    icon: Server,
    tile: "from-blue-soft/20 to-blue-soft/5 text-blue-soft",
    title: "Backend & APIs",
    body: "Python, Flask, Node.js and REST API design serving both web and mobile clients, including indexed MySQL lookups and consolidated data-fetch calls.",
    tags: ["Python", "Node.js", "MySQL"],
  },
  {
    index: "EXP-03",
    icon: Rocket,
    tile: "from-neon/20 to-neon/5 text-neon",
    title: "Delivery",
    body: "Worked in a production codebase at Zetheta Algorithms, integrating third-party APIs and shipping features in daily sprint cycles alongside senior engineers.",
    tags: ["Git", "GitHub", "Vercel"],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="relative scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02"
          label="Expertise"
          title="What I Work On"
          subtitle="Three areas of the stack I work in, from the interface layer through to the database queries behind it."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {EXPERTISE.map((exp, i) => (
            <Reveal key={exp.index} delay={i * 0.08}>
              <article className="glass group relative h-full overflow-hidden rounded-xl p-7 transition-colors duration-300 hover:border-white/20">
                <div
                  className={`relative flex h-14 w-14 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br ${exp.tile}`}
                >
                  <exp.icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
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
                      className="rounded-md border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/80"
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