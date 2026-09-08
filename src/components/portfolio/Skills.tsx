import { Reveal, SectionTag, TechPill } from "./shared";

const MARQUEE = [
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "AWS",
  "Python",
  "REST APIs",
  "Git",
  "Next.js",
  "Machine Learning",
  "Computer Vision",
  "Generative AI",
];

const GROUPS = [
  {
    label: "frontend",
    color: "bg-neo-yellow",
    items: ["JavaScript (ES6+)", "React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    label: "backend & data",
    color: "bg-neo-blue",
    items: ["Python", "Flask", "Node.js", "REST API design", "MySQL"],
  },
  {
    label: "tools & workflow",
    color: "bg-neo-red",
    items: ["Git", "GitHub", "Vercel", "Postman", "VS Code"],
  },
  {
    label: "concepts",
    color: "bg-neo-green",
    items: [
      "Component-driven UI",
      "SPA Architecture",
      "API Integration",
      "Async State Mgmt",
      "Performance Opt.",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t-[3px] border-ink/10 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <SectionTag index="03" label="Technical Stack" />
          <h2 className="mx-auto mt-6 max-w-3xl text-[clamp(1.9rem,4vw,3rem)] font-bold uppercase leading-[1.02] tracking-tight">
            Technologies I Work With
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink/70">
            Tools I reach for daily — from pixel to pipeline. Wide enough to
            move across the stack, deep enough to ship production features.
          </p>
        </Reveal>
      </div>

      {/* marquee */}
      <Reveal delay={0.1} className="marquee-mask relative mt-12 overflow-hidden border-y-[3px] border-ink bg-white py-5">
        <div className="animate-marquee flex w-max gap-4 pr-4">
          {[...MARQUEE, ...MARQUEE].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="inline-flex shrink-0 items-center gap-2 border-2 border-ink bg-paper px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] shadow-hard-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-neo-yellow hover:shadow-hard"
            >
              <span className="text-neo-red">▸</span>
              {tech}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-paper to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-paper to-transparent" />
      </Reveal>

      {/* grouped grid */}
      <div className="mx-auto mt-14 grid max-w-6xl gap-7 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {GROUPS.map((group, gi) => (
          <Reveal key={group.label} delay={gi * 0.07}>
            <div className="flex h-full flex-col border-[3px] border-ink bg-white shadow-hard transition-transform duration-150 hover:-translate-y-1">
              <div
                className={`flex items-center justify-between border-b-[3px] border-ink px-4 py-2.5 ${group.color}`}
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                  {group.label}
                </span>
                <span className="font-mono text-[10px] font-bold text-ink/60">
                  {group.items.length}×
                </span>
              </div>
              <div className="flex flex-wrap gap-2 p-4">
                {group.items.map((item) => (
                  <TechPill key={item} label={item} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}