import { ArrowLeft } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import { LEGAL_LINKS, SITE } from "@/data/site";

/** One numbered section of a legal document. */
export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="text-lg font-semibold tracking-tight text-ink">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/80">
        {children}
      </div>
    </section>
  );
}

/** Shared shell for the four legal pages: plain typography, no animation. */
export default function LegalLayout({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  useEffect(() => {
    document.title = `${title} | ${SITE.brand}`;
  }, [title]);

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <a
        href="#legal-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-neon focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:text-[#0b0d13]"
      >
        Skip to content
      </a>

      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-5 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-[0.18em]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neon font-mono text-sm font-bold text-[#0b0d13]">
              O
            </span>
            <span>
              Omkar<span className="text-neon">.</span>
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-mist transition-colors hover:border-neon/70 hover:text-neon"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to site
          </Link>
        </div>
      </header>

      <main id="legal-content" className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-mist">
          Legal
        </p>
        <h1 className="mt-4 text-[clamp(1.8rem,4.5vw,2.6rem)] font-bold uppercase leading-tight tracking-tight">
          {title}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{intro}</p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
          Last updated: {SITE.legalUpdated}
        </p>

        <div className="mt-12">{children}</div>

        <nav
          aria-label="Legal documents"
          className="mt-16 border-t border-white/10 pt-6"
        >
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-mist">
            All legal documents
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-ink/85 underline decoration-white/25 underline-offset-4 transition-colors hover:text-neon hover:decoration-neon/60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className="mt-12 border-t border-white/10 pt-6">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-mist">
            Operator details
          </h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-mist">Operated by:</dt>
              <dd>{SITE.operator}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-mist">Place of business:</dt>
              <dd>{SITE.location}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-mist">Contact:</dt>
              <dd>
                <a
                  href={`mailto:${SITE.email}`}
                  className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-neon hover:decoration-neon/60"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-[13px] leading-relaxed text-mist">
            These pages describe how this website operates and are written to be
            read, not to replace professional legal advice. If you need advice
            about your own situation, consult a qualified lawyer.
          </p>
        </section>
      </main>
    </div>
  );
}
