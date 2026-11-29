import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  CheckCircle2,
  Linkedin,
  Globe,
} from "lucide-react";
import { Reveal, SectionHeader } from "./shared";
import { BusinessCard } from "./BusinessCard";
import { PixelCodeLogo } from "./PixelCodeMark";
import { FREELANCE } from "@/data/site";

const SERVICES = [
  {
    title: "Website design & development",
    body: "Design and build together: layout, type, colour and motion designed in the browser, then shipped as clean, responsive front-end code.",
  },
  {
    title: "Landing pages",
    body: "Single-purpose pages built to convert — clear offer, fast load, mobile-first, and copy sections you can rearrange without a developer.",
  },
  {
    title: "Full-stack web applications",
    body: "React and Next.js products with a real backend — authentication, data models, dashboards, admin tools and documented APIs.",
  },
  {
    title: "E-commerce applications",
    body: "Catalogue, product pages, cart and checkout wired to a payment gateway, with order management the client can actually run day to day.",
  },
  {
    title: "Websites",
    body: "Business and portfolio sites that stay fast and easy to update: pages, content sections, contact flows and analytics on launch.",
  },
];

const PROCESS = [
  { step: "01", title: "Call", body: "A short call to understand the product, the users and the deadline." },
  { step: "02", title: "Scope", body: "A written scope with screens, timeline and a fixed quote — agreed before code." },
  { step: "03", title: "Build", body: "Weekly previews on a live link, so feedback lands while it is still cheap." },
  { step: "04", title: "Handover", body: "Deployed, documented and transferred — repository, accounts and credentials in your name." },
];

const TOOLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "Flask",
  "Tailwind CSS",
  "MySQL",
  "Convex",
  "REST APIs",
  "Git",
  "Vercel",
];

export default function Freelancing() {
  return (
    <section id="freelancing" className="relative scroll-mt-24 py-14 md:py-20">
      <div className="absolute inset-x-0 top-1/3 -z-10 h-72 bg-aurora opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="06"
          label="Freelancing"
          title="Pixel Code"
          subtitle="My studio for client work. Design and engineering for founders who need a product shipped, not a proposal."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Identity + process */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="glass-strong relative overflow-hidden rounded-xl p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-soft/15 blur-3xl" />

                <div className="flex items-center gap-4">
                  <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/12 bg-[#12161f] p-1 text-ink">
                    <PixelCodeLogo className="h-full w-full" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-gradient text-[1.35rem] font-bold uppercase tracking-[0.06em]">
                        Pixel
                      </span>
                      <span className="text-gradient text-[1.35rem] font-bold uppercase tracking-[0.06em]">
                        Code
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.26em] text-mist">
                      Design · Engineering
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-[15px] leading-relaxed text-ink/80">{FREELANCE.pitch}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-neon/40 bg-neon/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-neon">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse-neon" aria-hidden="true" />
                    {FREELANCE.availability}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/80">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {FREELANCE.responseTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/80">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {FREELANCE.timezone}
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={FREELANCE.studio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-between gap-3 rounded-lg border border-neon/50 bg-neon/[0.07] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-neon transition-colors hover:border-neon hover:bg-neon/15"
                  >
                    <span className="flex items-center gap-2.5">
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      Visit the studio site
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                  <p className="text-center font-mono text-[9px] uppercase tracking-[0.14em] text-mist">
                    {FREELANCE.studioDisplay}
                  </p>

                  <a
                    href={FREELANCE.gmailCompose}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-between gap-3 rounded-lg bg-neon px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b0d13] transition-colors hover:bg-[#5cff45]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email Pixel Code
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                  <p className="text-center font-mono text-[9px] uppercase tracking-[0.16em] text-mist">
                    Opens Gmail with your inquiry already written
                  </p>

                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <a
                      href={FREELANCE.tel}
                      aria-label={`Call Pixel Code on ${FREELANCE.phoneDisplay}`}
                      className="flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink/85 transition-colors hover:border-neon/60 hover:text-neon"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {FREELANCE.phoneDisplay}
                    </a>
                    <a
                      href={FREELANCE.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink/85 transition-colors hover:border-neon/60 hover:text-neon"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      WhatsApp
                    </a>
                    <a
                      href={FREELANCE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Message Pixel Code on LinkedIn (opens in a new tab)"
                      className="flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink/85 transition-colors hover:border-[#6f9dff]/70 hover:text-[#9dbaff]"
                    >
                      <Linkedin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      LinkedIn
                    </a>
                  </div>

                  <a
                    href={FREELANCE.mailto}
                    className="block pt-1 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-mist underline decoration-white/20 underline-offset-4 transition-colors hover:text-ink"
                  >
                    {FREELANCE.email} · open in your mail app instead
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="glass rounded-xl p-7">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-neon">
                  // how it runs
                </h3>
                <ol className="mt-5 space-y-3">
                  {PROCESS.map((p) => (
                    <li key={p.step} className="flex gap-3">
                      <span className="font-mono text-[11px] font-bold text-neon">{p.step}</span>
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-ink">{p.title}</p>
                        <p className="mt-1 text-[13px] leading-relaxed text-mist">{p.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          {/* Services + stack */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal delay={0.06}>
              <div className="glass h-full rounded-xl p-7">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-neon">
                  // what we build
                </h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <div key={s.title} className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neon" aria-hidden="true" />
                        <div>
                          <p className="text-sm font-semibold text-ink">{s.title}</p>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-mist">{s.body}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass rounded-xl p-7">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-neon">
                  // the stack
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-mist">
                  Chosen per project, not by habit — the shortest path between your idea and something
                  that runs in production.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {TOOLS.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-mist">
                  Fixed scope · fixed quote · weekly live previews · code and accounts handed over in your name
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-neon">
              // the card
            </h3>
            <div className="mt-4">
              <BusinessCard />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
