import { ArrowUp, Check, Copy, Github, Linkedin, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { EMAIL, GITHUB, LINKEDIN } from "./shared";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy — select it manually");
    }
  };

  return (
    <footer className="border-t-[3px] border-ink bg-panel">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6">
        {/* gigantic name */}
        <h2 className="text-center text-[clamp(3rem,13vw,11.5rem)] font-bold uppercase leading-[0.92] tracking-tighter">
          Omkar<span className="text-transparent [-webkit-text-stroke:2.5px_#f5f5f5]"> Naik</span>
        </h2>

        {/* system metrics */}
        <div className="mt-14 grid grid-cols-1 border-[3px] border-ink bg-paper shadow-hard sm:grid-cols-3">
          <div className="border-b-[3px] border-ink p-5 sm:border-b-0 sm:border-r-[3px]">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              sys.arch
            </div>
            <div className="mt-2 font-mono text-sm font-bold uppercase tracking-wide">
              web / x86_64
            </div>
          </div>
          <div className="border-b-[3px] border-ink p-5 sm:border-b-0 sm:border-r-[3px]">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              availability
            </div>
            <div className="mt-2 font-mono text-sm font-bold uppercase tracking-wide text-neo-green">
              ● open — q4 2026
            </div>
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="group flex items-center justify-between gap-3 p-5 text-left press-hard-sm"
          >
            <span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                quick copy · email
              </span>
              <span className="mt-2 block font-mono text-sm font-bold uppercase tracking-wide">
                {EMAIL}
              </span>
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border-[3px] border-ink bg-panel shadow-hard-xs">
              {copied ? (
                <Check className="h-4 w-4 text-neo-green" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </span>
          </button>
        </div>

        {/* bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t-2 border-ink/15 pt-6 sm:flex-row">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">
            © 2026 omkar naik · built &amp; shipped from bengaluru
          </p>
          <div className="flex items-center gap-3">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center border-[3px] border-ink bg-panel shadow-hard-xs press-hard-sm"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center border-[3px] border-ink bg-panel shadow-hard-xs press-hard-sm"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center border-[3px] border-ink bg-panel shadow-hard-xs press-hard-sm"
            >
              <Mail className="h-4 w-4" />
            </a>
            <Link
              to="/dashboard"
              className="ml-2 inline-flex items-center gap-2 border-[3px] border-ink bg-neo-yellow px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm"
            >
              <Lock className="h-3.5 w-3.5" /> command center
            </Link>
            <a
              href="#home"
              className="inline-flex items-center gap-2 border-[3px] border-ink bg-panel px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm"
            >
              Top <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}