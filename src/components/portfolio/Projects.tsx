import { ArrowRight, ArrowUpRight, FolderGit2, Play } from "lucide-react";
import { Link } from "react-router";
import { PROJECTS } from "@/data/projects";
import { GITHUB, SectionHeader } from "./shared";

function ProjectCard({
  slug,
  index,
  title,
  tagline,
  tags,
  year,
  code,
  live,
  screenshot,
  screenshotAlt,
  demo = false,
}: {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  tags: string[];
  year: string;
  code?: string;
  live: string;
  screenshot?: string;
  screenshotAlt?: string;
  demo?: boolean;
}) {
  return (
    <article className="glass-strong group relative flex w-[86vw] max-w-[430px] shrink-0 snap-center flex-col overflow-hidden rounded-xl transition-colors duration-300 hover:border-white/20">
      {/* The running product, full card width */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#0e1120]">
        {screenshot ? (
          <img
            src={screenshot}
            alt={screenshotAlt ?? `${title} interface`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#101625] to-[#0b0d13]" aria-hidden="true" />
        )}
        <span className="absolute bottom-2 left-2 rounded bg-[#0b0d13]/85 px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-ink/85">
          live interface
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em]">
            <span className="text-neon">{index}</span>
            <span className="h-px w-8 bg-white/15" />
            <span className="text-mist">{year}</span>
          </div>

          <h3 className="mt-4 text-2xl font-bold uppercase leading-tight tracking-tight text-ink">
            {title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">{tagline}</p>

          <div className="mt-4 flex flex-wrap gap-2">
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

          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
            <Link
              to={`/projects/${slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-neon px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b0d13] transition-colors hover:bg-[#5cff45]"
            >
              Read the case study
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            {code && (
              <a
                href={code}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source code for ${title} (opens in a new tab)`}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-mist transition-colors hover:border-neon/60 hover:text-neon"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {demo && (
              <Link
                to={`/projects/${slug}#demo`}
                aria-label={`Open the ${title} demo`}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-neon/40 bg-neon/10 text-neon transition-colors hover:bg-neon/20"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <a
              href={live}
              target={live.startsWith("http") ? "_blank" : undefined}
              rel={live.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={`Live front end for ${title} (opens in a new tab)`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-mist transition-colors hover:border-blue-soft/70 hover:text-blue-soft"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05"
          label="Projects"
          title="Engineering Projects"
          subtitle="Nine projects with the problem, the approach and the architecture written out, including client work. Every card shows the running interface, and each one links to its live front end."
        />
      </div>

      <div className="relative mt-10">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0b0d13] to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0b0d13] to-transparent sm:w-20" />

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
              screenshot={project.screenshot}
              screenshotAlt={project.screenshotAlt}
              demo={project.demo}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-2 max-w-6xl px-4 sm:px-6">
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-neon/60 hover:text-neon"
        >
          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
          Browse all repositories
        </a>
      </div>
    </section>
  );
}
