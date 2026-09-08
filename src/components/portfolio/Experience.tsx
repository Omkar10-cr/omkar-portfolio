import { Briefcase } from "lucide-react";
import { Reveal, SectionHeader } from "./shared";

const EXPERIENCE = [
  {
    company: "Zetheta Algorithms Pvt. Ltd.",
    role: "Full-Stack Engineer Intern",
    location: "Remote",
    period: "Aug 2026 – Present",
    bullets: [
      "Delivered 3+ client-facing web tool features in the first month using React.js and Python/Flask, shipping directly into a live production codebase.",
      "Designed REST API endpoints for web and mobile clients, consolidating fragmented calls and reducing average data-fetch round trips.",
      "Improved render performance by refactoring state management, removing unnecessary re-renders across key UI views.",
      "Shipped features in daily sprint cycles alongside senior engineers, keeping a steady delivery cadence in a fast-moving startup.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 py-28 bg-[#0b0d13]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          label="Experience"
          title="Where I've Been Shipping"
          subtitle="One production role so far — and the one that taught me how to move fast without breaking the build."
        />

        <div className="mt-14 space-y-6">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.role} delay={i * 0.1}>
              <article className="glass rounded-3xl p-7 md:p-9">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-violet-soft/20 to-violet-soft/5 text-violet-soft">
                      <Briefcase className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-mist">
                        {job.period}
                      </p>
                      <h3 className="text-xl font-semibold uppercase tracking-tight text-ink">
                        {job.role}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-neon">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-mist">
                    {job.location}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-sm leading-relaxed text-mist"
                    >
                      <span className="mt-0.5 shrink-0 h-1.5 w-1.5 rounded-full bg-neon/80" />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
