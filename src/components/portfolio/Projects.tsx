import { ArrowRight, ArrowUpRight, FolderGit2 } from "lucide-react";
import { GITHUB, Reveal, SectionTag } from "./shared";

const PROJECTS = [
  {
    index: "PROJECT 01",
    file: "ai-resume-analyzer.ts",
    color: "bg-neo-yellow",
    title: "AI Resume Analyzer",
    problem: "Recruiters drown in unstructured resumes; candidates get no signal.",
    solution:
      "An end-to-end AI utility that parses uploaded resumes and returns structured, actionable feedback via the OpenAI API — Flask handles upload, extraction and prompt-chained responses while React delivers results with sub-2s perceived load.",
    stats: "500+ successful analyses since launch",
    tags: ["React", "Python", "Flask", "OpenAI API"],
    code: `${GITHUB}/ai-resume-analyzer`,
    live: `${GITHUB}/ai-resume-analyzer`,
  },
  {
    index: "PROJECT 02",
    file: "safety-analytics.tsx",
    color: "bg-neo-blue",
    title: "Women Safety Analytics System",
    problem: "Safety response teams lack real-time, location-aware visibility.",
    solution:
      "A 3-surface platform — Next.js web dashboard, React Native mobile app and a Flask/MySQL backend — with real-time geolocation-aware lookup services, event-driven data pipelines and indexed MySQL queries that cut average API response time on hot read paths.",
    stats: "3 surfaces · active real-world users",
    tags: ["Next.js", "React Native", "Flask", "MySQL"],
    code: `${GITHUB}/women-safety-analytics`,
    live: `${GITHUB}/women-safety-analytics`,
  },
  {
    index: "PROJECT 03",
    file: "portfolio-engine.tsx",
    color: "bg-neo-red",
    title: "Portfolio Engine",
    problem: "A resume is static; an engineering showcase should feel alive.",
    solution:
      "This site, built as an engineering artifact: React + Vite + Tailwind, scroll-linked motion, live contact payload preview and a print-ready resume route. A study in shipping a fast, utility-first product.",
    stats: "shipped in a day · zero page weight bloat",
    tags: ["React", "Vite", "Tailwind", "Framer Motion"],
    code: `${GITHUB}/omkar-portfolio`,
    live: "#home",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t-[3px] border-ink/10 bg-cream/60 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="04" label="Featured Work" />
            <h2 className="mt-6 text-[clamp(1.9rem,4vw,3rem)] font-bold uppercase leading-[1.02] tracking-tight">
              Featured Engineering
              <br />
              Projects
            </h2>
          </div>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-white px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm"
          >
            <FolderGit2 className="h-4 w-4" /> all repos
          </a>
        </Reveal>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.index} delay={i * 0.08}>
              <article className="flex h-full flex-col border-[3px] border-ink bg-white shadow-hard transition-transform duration-150 hover:-translate-y-1">
                {/* dossier header */}
                <div
                  className={`flex items-center justify-between border-b-[3px] border-ink px-4 py-2.5 ${project.color}`}
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                    // {project.index}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-ink/70">
                    {project.file}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold uppercase leading-tight tracking-tight">
                    {project.title}
                  </h3>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed">
                    <p>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-neo-red">
                        problem /
                      </span>{" "}
                      <span className="text-ink/70">{project.problem}</span>
                    </p>
                    <p>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-neo-green">
                        solution /
                      </span>{" "}
                      <span className="text-ink/70">{project.solution}</span>
                    </p>
                  </div>

                  <div className="mt-4 border-l-[3px] border-ink bg-cream px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                    ▲ {project.stats}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider shadow-hard-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-3 border-t-2 border-ink/15 pt-5">
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 border-[3px] border-ink bg-ink px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper shadow-hard-xs press-hard-sm"
                    >
                      Code <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.live}
                      target={project.live.startsWith("http") ? "_blank" : undefined}
                      rel={project.live.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 border-[3px] border-ink bg-neo-yellow px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] shadow-hard-xs press-hard-sm"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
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