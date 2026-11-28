import { ArrowUp, Check, Copy, Github, Linkedin, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { EMAIL, GITHUB, LINKEDIN, Reveal } from "./shared";
import { LEGAL_LINKS, SITE } from "@/data/site";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email address copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy automatically. Select the address manually.");
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-gradient text-[clamp(1.8rem,4.5vw,3rem)] font-bold uppercase leading-[1.08] tracking-tight">
            Available for full-stack work
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/75">
            Send a short description of what you are building and I will reply
            with how I would approach it. Typical reply time is under 24 hours.
          </p>
        </Reveal>

        <div className="mt-8">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-3 rounded-lg border border-white/15 px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.06em] text-ink transition-colors hover:border-neon/60 hover:text-neon"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Copy email address: {EMAIL}</span>
            {copied ? (
              <Check className="h-4 w-4 text-neon" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-mist" aria-hidden="true" />
            )}
          </button>
          <p aria-live="polite" className="sr-only">
            {copied ? "Email address copied to clipboard" : ""}
          </p>
        </div>

        {/* operator details */}
        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="glass rounded-lg p-5">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
              Operated by
            </dt>
            <dd className="mt-2 text-sm font-semibold text-ink">
              {SITE.operator}
            </dd>
          </div>
          <div className="glass rounded-lg p-5">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
              Availability
            </dt>
            <dd className="mt-2 text-sm font-semibold text-neon">
              Open to new work
            </dd>
          </div>
          <div className="glass rounded-lg p-5">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
              Based in
            </dt>
            <dd className="mt-2 text-sm font-semibold text-ink">
              {SITE.location}
            </dd>
          </div>
        </dl>

        {/* legal */}
        <nav aria-label="Legal" className="mt-10 border-t border-white/10 pt-7">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
            Legal
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {LEGAL_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-[13px] text-ink/80 underline decoration-white/25 underline-offset-4 transition-colors hover:text-neon hover:decoration-neon/60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 pb-10 sm:flex-row">
          <p className="font-mono text-[11px] text-mist">
            &copy; 2026 {SITE.operator}. Built in Bengaluru, India.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-mist transition-colors hover:border-neon/60 hover:text-neon"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-mist transition-colors hover:border-neon/60 hover:text-neon"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Send an email"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-mist transition-colors hover:border-neon/60 hover:text-neon"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:border-neon/60 hover:text-neon"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Command center
            </Link>
            <a
              href="#home"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-mist transition-colors hover:border-neon/60 hover:text-neon"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
