import { ArrowLeft, Download, Printer } from "lucide-react";
import { Link } from "react-router";
import { EMAIL, GITHUB, LINKEDIN } from "@/components/portfolio/shared";

function ResumeSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h2 className="border-b-2 border-[#141414] pb-1.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#141414]">
        {label}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function Resume() {
  return (
    <div className="min-h-screen bg-paper p-4 font-sans sm:p-8">
      {/* toolbar */}
      <div className="mx-auto mb-6 flex max-w-3xl items-center justify-between print:hidden">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mist transition-all hover:border-neon/60 hover:text-neon"
        >
          <ArrowLeft className="h-4 w-4" /> Back to site
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full bg-neon px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0b0d13] transition-all hover:shadow-[0_0_24px_rgba(57,255,20,0.45)]"
        >
          <Download className="h-4 w-4" /> Save as PDF
        </button>
      </div>

      {/* resume document (light sheet for print) */}
      <article className="mx-auto max-w-3xl border-2 border-[#141414] bg-white p-6 text-[#141414] sm:p-10">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-[#141414] pb-6">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tight text-[#141414]">
              Omkar Naik
            </h1>
            <p className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#3d3d3d]">
              Full-Stack &amp; Frontend Developer
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6b6b6b]">
              React · Next.js · Python · Node.js
            </p>
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] leading-6 text-[#3d3d3d]">
            <div>{EMAIL}</div>
            <div>{LINKEDIN.replace("https://", "")}</div>
            <div>{GITHUB.replace("https://", "")}</div>
            <div>Bengaluru, India</div>
          </div>
        </header>

        <ResumeSection label="Professional Summary">
          <p className="text-sm leading-relaxed text-[#2b2b2b]">
            Full-stack developer with production experience in React, Next.js,
            Python/Flask, and REST APIs. Shipped two end-to-end portfolio
            projects — an AI-powered web utility and a multi-platform real-time
            analytics system — and currently building client-facing tools at
            Zetheta Algorithms. Comfortable moving fast across the stack,
            writing clean component-driven UIs, and integrating third-party
            APIs. Drawn to high-traffic, utility-first products where shipping
            speed and product quality both matter.
          </p>
        </ResumeSection>

        <ResumeSection label="Experience">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#141414]">
              Full-Stack Engineer Intern — Zetheta Algorithms Pvt. Ltd.
            </h3>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
              Aug 2026 – Present · Remote
            </span>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#2b2b2b]">
            <li>
              Built and shipped 3+ client-facing web tool features using
              React.js and Python/Flask within the first month, working directly
              in a production codebase.
            </li>
            <li>
              Designed REST API endpoints serving both web and mobile clients,
              consolidating fragmented calls and reducing average data-fetch
              round trips.
            </li>
            <li>
              Improved frontend component render performance by refactoring
              state management, eliminating unnecessary re-renders across key UI
              views.
            </li>
            <li>
              Shipped features in daily sprint cycles alongside senior
              engineers, maintaining a consistent delivery cadence in a
              fast-moving startup environment.
            </li>
          </ul>
        </ResumeSection>

        <ResumeSection label="Projects">
          <div className="space-y-5">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wide text-[#141414]">
                  AI Resume Analyzer
                </h3>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
                  React.js · Python · Flask · OpenAI API
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#2b2b2b]">
                <li>
                  Reached 500+ successful analyses since launch — an end-to-end
                  AI utility that parses uploaded resumes and returns structured
                  feedback via the OpenAI API.
                </li>
                <li>
                  Flask backend handles file upload, text extraction, and
                  prompt-chained AI responses; React frontend delivers results
                  with sub-2s perceived load time.
                </li>
                <li>
                  Modular prompt architecture lets analysis criteria be swapped
                  without touching the API layer.
                </li>
              </ul>
              <a
                href={`${GITHUB}/ai-resume-analyzer`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-mono text-[11px] font-bold text-[#2f6fed] underline underline-offset-4"
              >
                github.com/Omkar10-cr/ai-resume-analyzer
              </a>
            </div>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wide text-[#141414]">
                  Women Safety Analytics System
                </h3>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
                  Next.js · React Native · Python · Flask · MySQL
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#2b2b2b]">
                <li>
                  Delivered a 3-surface platform — Next.js web dashboard, React
                  Native mobile app, Flask/MySQL backend — with full API
                  documentation and active real-world users.
                </li>
                <li>
                  Built real-time geolocation-aware lookup services and
                  event-driven data pipelines.
                </li>
                <li>
                  Cut average API response time via indexed MySQL lookups and
                  query optimisation on high-frequency read paths.
                </li>
              </ul>
              <a
                href={`${GITHUB}/women-safety-analytics`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-mono text-[11px] font-bold text-[#2f6fed] underline underline-offset-4"
              >
                github.com/Omkar10-cr/women-safety-analytics
              </a>
            </div>
          </div>
        </ResumeSection>

        <ResumeSection label="Technical Skills">
          <div className="grid gap-3 text-sm leading-relaxed text-[#2b2b2b] sm:grid-cols-2">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
                frontend —{" "}
              </span>
              JavaScript (ES6+), React.js, Next.js, Tailwind CSS, HTML5, CSS3
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
                backend —{" "}
              </span>
              Python, Flask, Node.js, REST API design, MySQL
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
                tools —{" "}
              </span>
              Git, GitHub, Vercel, Postman, VS Code
            </div>
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
                concepts —{" "}
              </span>
              Component-driven UI, SPA architecture, API integration, async
              state management, performance optimisation
            </div>
          </div>
        </ResumeSection>

        <div className="grid gap-6 sm:grid-cols-2">
          <ResumeSection label="Education">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wide text-[#141414]">
                B.Sc. Computer Science
              </h3>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
                June 2026
              </span>
            </div>
            <p className="mt-1 text-sm text-[#3d3d3d]">
              Shree L.R. Tiwari Degree College of Science &amp; Commerce,
              Maharashtra, India
            </p>
          </ResumeSection>

          <ResumeSection label="Certifications">
            <p className="text-sm leading-relaxed text-[#2b2b2b]">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b6b6b]">
                IBM · Cisco · JPMorgan Chase · Mastercard · NVIDIA
              </span>
              <br />
              Cybersecurity, networking, and applied AI/ML programmes —
              demonstrating learning discipline and technical breadth beyond
              core web development.
            </p>
          </ResumeSection>
        </div>

        <footer className="mt-8 flex items-center justify-between border-t-2 border-[#141414] pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#6b6b6b]">
          <span>omkar.naik</span>
          <span className="hidden items-center gap-1.5 print:inline-flex">
            <Printer className="h-3.5 w-3.5" /> generated from
            omkar-portfolio
          </span>
        </footer>
      </article>
    </div>
  );
}