import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageSquareText, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router";
import { toast } from "sonner";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import { Reveal, SectionTag } from "@/components/portfolio/shared";
import { getProject } from "@/data/projects";

function DossierMeta({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-[3px] border-ink bg-panel p-4 shadow-hard-xs">
      <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1.5 font-mono text-xs font-bold uppercase tracking-wide">{value}</div>
    </div>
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
        <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
          <div className="border-[3px] border-ink bg-panel px-6 py-4 font-mono text-sm font-bold uppercase tracking-[0.2em] shadow-hard">
            404 — dossier not found
          </div>
          <Link
            to="/#projects"
            className="mt-8 inline-flex items-center gap-2 border-[3px] border-ink bg-neo-yellow px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm"
          >
            <ArrowLeft className="h-4 w-4" /> back to projects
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
      className="min-h-screen bg-paper font-sans text-ink"
    >
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-14 sm:px-6">
        <Reveal>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-panel px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm"
          >
            <ArrowLeft className="h-4 w-4" /> index
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <SectionTag index={project.index} label="Dossier" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">
              {project.file}
            </span>
          </div>

          <h1 className="mt-6 text-[clamp(2.4rem,6vw,4.2rem)] font-bold uppercase leading-[0.95] tracking-tight">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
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
        <Reveal delay={0.1}>
          <div className="mt-10 border-[3px] border-ink bg-panel p-6 shadow-hard sm:p-8">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-neo-yellow">
              // overview
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/80">
              {project.overview}
            </p>
          </div>
        </Reveal>

        {/* problem / solution */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="border-[3px] border-ink bg-panel p-6 shadow-hard">
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-neo-red">
                // problem
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">{project.problem}</p>
            </div>
            <div className="border-[3px] border-ink bg-panel p-6 shadow-hard">
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-neo-green">
                // solution
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">{project.solution}</p>
            </div>
          </div>
        </Reveal>

        {/* architecture */}
        <Reveal delay={0.1}>
          <div className="mt-8 border-[3px] border-ink bg-panel p-6 shadow-hard sm:p-8">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-neo-blue">
              // architecture
            </h2>
            <ul className="mt-5 space-y-4">
              {project.architecture.map((point, i) => (
                <li key={i} className="flex gap-4 text-sm leading-relaxed text-ink/75">
                  <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold text-neo-yellow">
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
          <div className="mt-8 flex flex-col gap-6 border-[3px] border-ink bg-panel p-6 shadow-hard sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-2 border-ink bg-cream px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow-hard-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border-[3px] border-ink bg-ink px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper shadow-hard-xs press-hard-sm"
              >
                Code <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={project.live}
                target={project.live.startsWith("http") ? "_blank" : undefined}
                rel={project.live.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-1.5 border-[3px] border-ink bg-neo-yellow px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] shadow-hard-xs press-hard-sm"
              >
                Live <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* comments channel */}
        <Reveal delay={0.1}>
          <div className="mt-16">
            <div className="flex items-center gap-3">
              <SectionTag index={project.index} label="Comms Channel" />
              <MessageSquareText className="h-4 w-4 text-ink/50" />
            </div>

            <form
              onSubmit={handleComment}
              className="mt-8 border-[3px] border-ink bg-panel p-6 shadow-hard sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-[1fr_2fr]">
                <div>
                  <label
                    htmlFor="commentName"
                    className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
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
                    className="w-full border-[3px] border-ink bg-paper px-4 py-3 font-mono text-sm shadow-hard-xs outline-none transition-colors placeholder:text-ink/35 focus:bg-panel-2"
                  />
                </div>
                <div>
                  <label
                    htmlFor="commentMessage"
                    className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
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
                      placeholder="Leave a thought on this build…"
                      className="w-full border-[3px] border-ink bg-paper px-4 py-3 font-mono text-sm shadow-hard-xs outline-none transition-colors placeholder:text-ink/35 focus:bg-panel-2"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center gap-2 border-[3px] border-ink bg-neo-yellow px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] shadow-hard-xs press-hard-sm"
                    >
                      Post <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </form>

            <div className="mt-6 space-y-4">
              {comments === undefined ? (
                <div className="border-[3px] border-ink bg-panel p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-ink/50 shadow-hard-xs">
                  loading channel…
                </div>
              ) : comments.length === 0 ? (
                <div className="border-[3px] border-ink bg-panel p-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-ink/50 shadow-hard-xs">
                  // no transmissions yet — be the first to log a note
                </div>
              ) : (
                comments.map((c) => (
                  <div
                    key={c._id}
                    className="border-[3px] border-ink bg-panel p-5 shadow-hard-xs"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.16em]">
                        ▸ {c.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink/40">
                        {new Date(c.createdAt).toLocaleString(undefined, {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink/75">{c.message}</p>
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