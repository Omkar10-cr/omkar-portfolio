import { Github, Linkedin, Mail } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN, Reveal, SectionTag, TechPill } from "./shared";

const METRICS = [
  { label: "Full-Stack Architecture", color: "bg-neo-yellow" },
  { label: "React & Node Core Tech", color: "bg-neo-blue" },
  { label: "Available 2026", color: "bg-neo-green" },
];

const STATS = [
  { value: "500+", label: "AI analyses shipped" },
  { value: "3+", label: "client features in month one" },
  { value: "3", label: "surfaces, one platform" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t-[3px] border-ink/10 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionTag index="01" label="System Profile" />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left — profile card */}
          <Reveal className="lg:col-span-4" delay={0.05}>
            <div className="border-[3px] border-ink bg-panel shadow-hard">
              <div className="relative flex aspect-square items-center justify-center border-b-[3px] border-ink bg-neo-blue">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
                <span className="select-none font-mono text-[8rem] font-bold text-white">
                  ON
                </span>
                <div className="absolute bottom-3 left-3 border-2 border-ink bg-panel px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest shadow-hard-xs">
                  id: omkar.naik
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 animate-pulse-glow rounded-full bg-neo-green" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
                    Open to opportunities
                  </span>
                </div>
                <dl className="mt-5 space-y-3 border-t-2 border-ink/15 pt-5 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">role</dt>
                    <dd className="font-bold">Full-Stack Engineer</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">base</dt>
                    <dd className="font-bold">Bengaluru, IN</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">core</dt>
                    <dd className="font-bold">React · Node · Python</dd>
                  </div>
                </dl>
                <div className="mt-6 flex gap-3">
                  <a
                    href={GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-11 flex-1 items-center justify-center border-[3px] border-ink bg-panel shadow-hard-xs press-hard-sm"
                  >
                    <Github className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-11 flex-1 items-center justify-center border-[3px] border-ink bg-panel shadow-hard-xs press-hard-sm"
                  >
                    <Linkedin className="h-4.5 w-4.5" />
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    aria-label="Email"
                    className="flex h-11 flex-1 items-center justify-center border-[3px] border-ink bg-panel shadow-hard-xs press-hard-sm"
                  >
                    <Mail className="h-4.5 w-4.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — bio */}
          <Reveal className="lg:col-span-8" delay={0.12}>
            <div className="flex h-full flex-col justify-center">
              <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-bold uppercase leading-[1.02] tracking-tight">
                Hello, I&apos;m Omkar<span className="text-neo-red">.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75">
                Full-stack developer with production experience in React,
                Next.js, Python/Flask and REST APIs. I focus on{" "}
                <strong className="font-bold text-ink">
                  scalable web architecture
                </strong>{" "}
                and{" "}
                <strong className="font-bold text-ink">
                  intuitive user experiences
                </strong>{" "}
                — clean component-driven UIs, third-party API integration, and
                data paths tuned until everything feels instant.
              </p>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/75">
                Currently building client-facing tools at Zetheta Algorithms and
                shipping utility-first products where speed and quality matter
                equally.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {METRICS.map((m) => (
                  <TechPill key={m.label} label={m.label} className={m.color} />
                ))}
              </div>

              <div className="mt-10 grid grid-cols-1 gap-0 border-[3px] border-ink bg-panel shadow-hard sm:grid-cols-3">
                {STATS.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`px-5 py-4 ${
                      i > 0 ? "border-t-[3px] border-ink sm:border-l-[3px] sm:border-t-0" : ""
                    }`}
                  >
                    <div className="font-mono text-2xl font-bold">{stat.value}</div>
                    <div className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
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