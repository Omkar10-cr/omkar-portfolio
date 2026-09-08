import { motion } from "framer-motion";
import { ArrowUp, Check, Copy, Github, Linkedin, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { EMAIL, GITHUB, LetterReveal, LINKEDIN, Magnetic } from "./shared";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [hover, setHover] = useState(false);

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
    <footer className="relative overflow-hidden border-t border-white/10 pt-28">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-violet-soft/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-48 w-96 rounded-full bg-blue-soft/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* massive CTA headline */}
        <h2 className="text-gradient text-center text-[clamp(2.4rem,8.5vw,7.5rem)] font-extrabold uppercase leading-[1.05] tracking-tight">
          <LetterReveal text="Let's Build Something Extraordinary" />
        </h2>

        {/* magnetic gooey email CTA */}
        <div className="mt-16 flex justify-center">
          <svg width="0" height="0" className="absolute">
            <defs>
              <filter id="goo-email">
                <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -11"
                  result="goo"
                />
                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
              </filter>
            </defs>
          </svg>

          <Magnetic strength={0.45}>
            <div
              className="relative"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              {/* gooey fill layer */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ filter: "url(#goo-email)" }}
              >
                <div className="absolute inset-0 rounded-full bg-white/10" />
                <motion.div
                  className="absolute inset-0 rounded-full bg-neon"
                  animate={{ scale: hover ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                />
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className={`relative z-10 flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 ${
                  hover ? "text-[#0b0d13]" : ""
                }`}
              >
                <Mail className="h-4.5 w-4.5" />
                {EMAIL}
                {copied ? (
                  <Check className="h-4.5 w-4.5 text-current" />
                ) : (
                  <Copy className="h-4.5 w-4.5 text-current" />
                )}
              </button>
            </div>
          </Magnetic>
        </div>

        {/* metrics */}
        <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="glass rounded-2xl p-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
              sys.arch
            </div>
            <div className="mt-2 font-mono text-sm font-semibold uppercase tracking-wide text-ink">
              web / x86_64
            </div>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
              availability
            </div>
            <div className="mt-2 font-mono text-sm font-semibold uppercase tracking-wide text-neon">
              <span className="mr-2 inline-block h-2 w-2 animate-pulse-neon rounded-full bg-neon align-middle" />
              open — q4 2026
            </div>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">
              location
            </div>
            <div className="mt-2 font-mono text-sm font-semibold uppercase tracking-wide text-ink">
              bengaluru, in
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 pb-10 sm:flex-row">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-mist">
            © 2026 omkar naik · built &amp; shipped from bengaluru
          </p>
          <div className="flex items-center gap-3">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-mist transition-all hover:border-neon/60 hover:text-neon"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-mist transition-all hover:border-violet-soft/70 hover:text-violet-soft"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-mist transition-all hover:border-blue-soft/70 hover:text-blue-soft"
            >
              <Mail className="h-4 w-4" />
            </a>
            <Link
              to="/dashboard"
              className="ml-2 inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-neon transition-all hover:bg-neon/20"
            >
              <Lock className="h-3.5 w-3.5" /> command center
            </Link>
            <a
              href="#home"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-mist transition-all hover:border-neon/60 hover:text-neon"
            >
              Top <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}