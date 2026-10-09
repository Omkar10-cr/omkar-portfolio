import { ArrowRight, ArrowUpRight, FolderGit2, Play } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router";
import { PROJECTS } from "@/data/projects";
import { ProjectPreview, type PreviewVariant } from "@/components/three/ProjectPreview";
import { GITHUB, SectionHeader } from "./shared";

const PREVIEW_VARIANTS: Record<string, PreviewVariant> = {
  "ai-resume-analyzer": "knot",
  "women-safety-analytics": "distorted",
  "portfolio-engine": "orbit",
  "ai-document-search": "rings",
  "ai-code-review-bot": "chip",
  "ai-agent-memory": "stack",
};

function ProjectCard({
  slug,
  index,
  title,
  tagline,
  tags,
  year,
  code,
  live,
  demo = false,
}: {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  tags: string[];
  year: string;
  code: string;
  live: string;
  demo?: boolean;
}) {
  const { ref, inView } = useInView({
    threshold: 0.55,
    rootMargin: "-8% 0px",
  });

  return (
    <article
      ref={ref}
      className="glass-strong group relative w-[88vw] max-w-[560px] shrink-0 snap-center overflow-hidden rounded-xl transition-colors duration-300 hover:border-white/20"
    >
      <div className="grid gap-0 sm:grid-cols-2">
        {/* Left: project info */}
        <div className="flex flex-col p-7">
          <div className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em]">
            <span className="text-neon">{index}</span>
            <span className="h-px w-8 bg-white/15" />
            <span className="text-mist">{year}</span>
          </div>

          <h3 className="mt-5 text-2xl font-bold uppercase leading-tight tracking-tight text-ink">
            {title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">{tagline}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {demo && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-neon/40 bg-neon/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-neon">
                <span className="h-1.5 w-1.5 rounded-full bg-neon" aria-hidden="true" />
                interactive demo
              </span>
            )}
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/80"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
            <Link
              to={`/projects/${slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-neon px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b0d13] transition-colors hover:bg-[#5cff45]"
            >
              Read the case study
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source code for ${title} (opens in a new tab)`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-mist transition-colors hover:border-neon/60 hover:text-neon"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            </a>
            {demo ? (
              <Link
                to={`/projects/${slug}#demo`}
                aria-label={`Open the ${title} demo`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon/40 bg-neon/10 text-neon transition-colors hover:bg-neon/20"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={live}
                target={live.startsWith("http") ? "_blank" : undefined}
                rel={live.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={`Live site for ${title} (opens in a new tab)`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-mist transition-colors hover:border-blue-soft/70 hover:text-blue-soft"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Right: inline 3D preview */}
        <div className="relative m-3 overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#0e1120] to-[#141926] sm:m-4">
          <ProjectPreview variant={PREVIEW_VARIANTS[slug] ?? "knot"} active={inView} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d13]/40 to-transparent" />
          <span className="absolute bottom-3 left-4 font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-ink/80">
            3D preview
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05"
          label="Projects"
          title="Engineering Projects"
          subtitle="Six projects with the problem, the approach and the architecture written out. Each one links to its source, and the interactive demos run in the page."
        />
      </div>

      <div className="relative mt-14">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0b0d13] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0b0d13] to-transparent sm:w-32" />

        <div className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-[max(1.5rem,calc((100vw-72rem)/2))] pb-8 pt-2">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              index={project.index}
              title={project.title}
              tagline={project.tagline}
              tags={project.tags}
              year={project.year}
              code={project.code}
              live={project.live}
              demo={project.demo}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-neon/60 hover:text-neon"
        >
          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
          Browse all repositories
        </a>
      </div>
    </section>
  );
}