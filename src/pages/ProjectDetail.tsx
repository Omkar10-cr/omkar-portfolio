import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageSquareText, Play, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import { toast } from "sonner";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import { ProjectDemo } from "@/components/demos";
import { ProjectMockup } from "@/components/portfolio/ProjectMockup";
import { Reveal, SectionTag } from "@/components/portfolio/shared";
import { getProject } from "@/data/projects";

const inputClass =
  "w-full rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 font-mono text-sm text-ink outline-none transition-colors placeholder:text-mist/80 focus-visible:border-neon/70 focus-visible:ring-2 focus-visible:ring-neon/40";

function DossierMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-strong rounded-2xl p-4">
      <div className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-mist">
        {label}
      </div>
      <div className="mt-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-ink">
        {value}
      </div>
    </div>
  );
}

/**
 * Product screenshot with a graceful fallback: if the capture is missing, the
 * project's own interface rendering is shown instead.
 */
function ScreenshotFigure({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;

  return (
    <figure className="overflow-hidden rounded-xl border border-white/12 bg-[#0b0d13]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="block w-full"
      />
      <figcaption className="border-t border-white/10 px-5 py-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-mist">
        {alt}
      </figcaption>
    </figure>
  );
}

export default function ProjectDetail() {
  const { slug = "" } = useParams();
  const project = getProject(slug);

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const addComment = useMutation(api.comments.addComment);
  const comments = useQuery(api.comments.listByProject, { projectSlug: slug });

  if (!project) {
    return (
      <div className="min-h-screen bg-paper text-ink">
        <Navbar />
        <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 pt-24 text-center">
          <div className="glass-strong rounded-2xl px-6 py-4 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-mist">
404: project not found
          </div>
          <Link
            to="/#projects"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-neon px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b0d13]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </Link>
        </div>
      </div>
    );
  }

  const handleComment = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    try {
      await addComment({
        projectSlug: project.slug,
        name: name.trim(),
        message: comment.trim(),
      });
      setName("");
      setComment("");
      toast.success("Comment posted");
    } catch (error) {
      console.error(error);
      toast.error("Could not post comment");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen font-sans text-ink"
    >
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pb-28 pt-28 sm:px-6">
        <Reveal>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/80 transition-colors hover:border-neon/60 hover:text-neon"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SectionTag index={project.index} label="Dossier" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-mist">
              {project.file}
            </span>
          </div>

          <h1 className="text-gradient mt-6 text-[clamp(2.4rem,6vw,4.2rem)] font-bold uppercase leading-[0.95] tracking-tight">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">
            {project.tagline}
          </p>
        </Reveal>

        {/* meta grid */}
        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <DossierMeta label="Year" value={project.year} />
            <DossierMeta label="Role" value={project.role} />
            <DossierMeta label="Surface" value="Web" />
          </div>
        </Reveal>

        {/* overview */}
        <Reveal delay={0.1}>            <div className="glass-strong mt-10 rounded-xl p-7 sm:p-9">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-neon">
              // overview
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{project.overview}</p>
          </div>
        </Reveal>

        {/* interface */}
        <Reveal delay={0.1}>
          <div className="mt-12">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-neon">
              // interface
            </h2>
            <div className="mt-4">
              {project.screenshot ? (
                <ScreenshotFigure
                  src={project.screenshot}
                  alt={project.screenshotAlt ?? `${project.title} screenshot`}
                  fallback={<ProjectMockup slug={project.slug} />}
                />
              ) : (
                <ProjectMockup slug={project.slug} />
              )}
            </div>
          </div>
        </Reveal>

        {/* problem / solution */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="glass-strong rounded-xl p-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#ff8f8f]">
                // problem
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-mist">{project.problem}</p>
            </div>
            <div className="glass-strong rounded-xl p-7">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-neon">
                // solution
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-mist">{project.solution}</p>
            </div>
          </div>
        </Reveal>

        {/* architecture */}
        <Reveal delay={0.1}>
          <div className="glass-strong mt-8 rounded-xl p-7 sm:p-9">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-blue-soft">
              // architecture
            </h2>
            <ul className="mt-5 space-y-4">
              {project.architecture.map((point, i) => (
                <li key={i} className="flex gap-4 text-sm leading-relaxed text-mist">
                  <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-neon">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* tags + actions */}
        <Reveal delay={0.1}>
          <div className="glass-strong mt-8 flex flex-col gap-6 rounded-xl p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/80"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {project.demo && (
                <a
                  href="#demo"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-neon px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b0d13] transition-colors hover:bg-[#5cff45]"
                >
                  Open the demo
                  <Play className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.code && (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-neon/60 hover:text-neon"
                >
                  Source code
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.live}
                target={project.live.startsWith("http") ? "_blank" : undefined}
                rel={project.live.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-blue-soft/70 hover:text-blue-soft"
              >
                Live site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* live demo */}
        {project.demo && (
          <Reveal delay={0.1}>
            <div id="demo" className="mt-16 scroll-mt-28">
              <SectionTag index={project.index} label="Live Demo" />
              <div className="mt-8">
                <ProjectDemo slug={project.slug} />
              </div>
            </div>
          </Reveal>
        )}

        {/* comments channel */}
        <Reveal delay={0.1}>
          <div className="mt-20">
            <div className="flex items-center gap-3">
              <SectionTag index={project.index} label="Comments" />
              <MessageSquareText className="h-4 w-4 text-mist" aria-hidden="true" />
            </div>

            <form
              onSubmit={handleComment}
              className="glass-strong mt-8 rounded-xl p-7 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-[1fr_2fr]">
                <div>
                  <label
                    htmlFor="commentName"
                    className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist"
                  >
                    Name
                  </label>
                  <input
                    id="commentName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="commentMessage"
                    className="mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist"
                  >
                    Comment
                  </label>
                  <div className="flex gap-3">
                    <input
                      id="commentMessage"
                      type="text"
                      required
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Leave a comment about this project"
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-neon px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0b0d13] transition-colors hover:bg-[#5cff45]"
                    >
                      Post comment
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-mist">
                Comments are public and are stored with the name you enter. Do
                not include personal information. See the{" "}
                <Link
                  to="/privacy"
                  className="underline decoration-white/30 underline-offset-4 hover:text-neon"
                >
                  Privacy Policy
                </Link>{" "}
                for how this data is handled, and the{" "}
                <Link
                  to="/terms"
                  className="underline decoration-white/30 underline-offset-4 hover:text-neon"
                >
                  Terms &amp; Conditions
                </Link>{" "}
                for the rules on posted content.
              </p>
            </form>

            <div className="mt-6 space-y-4">
              {comments === undefined ? (
                <div className="glass-strong rounded-2xl p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-mist">
                  Loading comments...
                </div>
              ) : comments.length === 0 ? (
                <div className="glass-strong rounded-2xl p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-mist">
                  No comments yet. Be the first to leave one.
                </div>
              ) : (
                comments.map((c) => (
                  <div key={c._id} className="glass-strong rounded-2xl p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink">
                        {c.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-mist">
                        {new Date(c.createdAt).toLocaleString(undefined, {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-mist">{c.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </motion.div>
  );
}