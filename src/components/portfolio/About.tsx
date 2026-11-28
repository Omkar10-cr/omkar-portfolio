import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, Portrait, Reveal, SectionTag, TechPill } from "./shared";

const METRICS = [
  "React",
  "Next.js",
  "Python / Flask",
  "Node.js",
  "MySQL",
  "REST APIs",
];

/** Verifiable facts only. No counters, no invented totals. */
const STATS = [
  { value: "B.Sc. CS", label: "degree completed 2026" },
  { value: "Zetheta", label: "internship completed Aug 2026" },
  { value: "Bengaluru", label: "based in India" },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTag index="01" label="System Profile" />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left: profile card */}
          <Reveal className="lg:col-span-4" delay={0.05}>
            <div className="glass-strong relative h-full overflow-hidden rounded-xl p-6">
              <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-violet-soft/15 blur-3xl" />

              <div className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#1a2133] via-[#12161f] to-[#0b0d13]">
                <div className="bg-aurora pointer-events-none absolute inset-0 z-10 opacity-60 mix-blend-screen" />
                <Portrait
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  monogramClass="font-mono text-[7rem] text-white/90"
                />
                <span className="absolute left-4 top-4 z-20 rounded-md border border-white/10 bg-[#0b0d13]/80 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                  Omkar Naik
                </span>
              </div>

              <div className="mt-6 flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 animate-pulse-neon rounded-full bg-neon" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-neon">
                  Open to opportunities
                </span>
              </div>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.14em]">
                <div className="flex justify-between gap-2">
                  <dt className="text-mist">role</dt>
                  <dd className="font-semibold">Full-Stack Engineer</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-mist">base</dt>
                  <dd className="font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-violet-soft" aria-hidden="true" /> Bengaluru, India
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-mist">core</dt>
                  <dd className="font-semibold">React · Node · Python</dd>
                </div>
              </dl>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] transition-colors hover:border-neon/60 hover:text-neon"
                >
                  <Github className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] transition-colors hover:border-violet-soft/70 hover:text-violet-soft"
                >
                  <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  aria-label="Email"
                  className="flex h-11 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] transition-colors hover:border-blue-soft/70 hover:text-blue-soft"
                >
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: bio */}
          <Reveal className="lg:col-span-8" delay={0.12}>
            <div className="flex h-full flex-col justify-center">
              <h2 className="text-gradient text-[clamp(2rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.04] tracking-tight">
                Hello, I&apos;m Omkar<span className="text-neon">.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75">
                I am a full-stack developer working in React, Next.js,
                Python/Flask and Node.js. Day to day I build{" "}
                <strong className="font-semibold text-ink">
                  component-driven user interfaces
                </strong>
                , model and query the relational data behind them, and connect
                third-party APIs.
              </p>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/75">
                From June to August 2026 I was a full-stack engineer intern at
                Zetheta Algorithms, working on client-facing web tools inside a
                production codebase.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {METRICS.map((m) => (
                  <TechPill key={m} label={m} />
                ))}
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-strong rounded-lg px-5 py-4 transition-colors hover:border-neon/40"
                  >
                    <div className="font-mono text-lg font-bold text-ink">
                      {stat.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-mist">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}