import { ArrowRight, ArrowUpRight, FolderGit2, FolderOpen } from "lucide-react";
import { Link } from "react-router";
import { PROJECTS } from "@/data/projects";
import { GITHUB, Reveal, SectionTag } from "./shared";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t-[3px] border-ink/15 bg-cream/60 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="04" label="Featured Work" />
            <h2 className="mt-6 text-[clamp(1.9rem,4vw,3rem)] font-bold uppercase leading-[1.02] tracking-tight">
              Featured Engineering
              <br />
              Projects
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/60">
              Open any dossier for the full breakdown — problem, solution and
              architecture — and leave a comment on the way out.
            </p>
          </div>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-panel px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm"
          >
            <FolderGit2 className="h-4 w-4" /> all repos
          </a>
        </Reveal>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.index} delay={i * 0.08}>
              <article className="flex h-full flex-col border-[3px] border-ink bg-panel shadow-hard transition-transform duration-150 hover:-translate-y-1">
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
                  <Link to={`/projects/${project.slug}`} className="group">
                    <h3 className="text-xl font-bold uppercase leading-tight tracking-tight transition-colors group-hover:text-neo-red">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">
                      {project.tagline}
                    </p>
                  </Link>

                  <div className="mt-4 border-l-[3px] border-ink bg-cream px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                    ▲ {project.stats}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border-2 border-ink bg-panel px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider shadow-hard-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t-2 border-ink/15 pt-5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className={`inline-flex items-center justify-center gap-2 border-[3px] border-ink px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] shadow-hard-xs press-hard-sm ${project.color}`}
                    >
                      Open Dossier <FolderOpen className="h-3.5 w-3.5" />
                    </Link>
                    <div className="flex gap-3">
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
                        className="inline-flex flex-1 items-center justify-center gap-1.5 border-[3px] border-ink bg-panel px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] shadow-hard-xs press-hard-sm"
                      >
                        Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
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