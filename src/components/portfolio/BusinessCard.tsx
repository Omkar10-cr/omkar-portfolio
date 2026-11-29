import { ArrowUpRight } from "lucide-react";
import { FREELANCE } from "@/data/site";
import { PixelCodeLogo } from "./PixelCodeMark";

const CARD_SERVICES = [
  "Website design & development",
  "Landing pages",
  "Full-stack web apps",
  "E-commerce",
  "Business websites",
  "Redesign & optimisation",
];

/**
 * The printed business card, rebuilt for the web: front carries the services,
 * back carries the two QR codes. Both QR images are generated from the live
 * portfolio URL and the LinkedIn profile.
 */
export function BusinessCard() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {/* FRONT */}
      <div className="relative overflow-hidden rounded-xl border border-[#c9a86a]/35 bg-[linear-gradient(150deg,#141c2e_0%,#0d1320_55%,#0a0f18_100%)] p-6 text-[#f4efe4] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
        <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#c9a86a]/10 blur-2xl" />
        <div className="flex items-start justify-between gap-3">
          <img
            src="/pixel-code-logo.png"
            alt="Pixel Code"
            width={68}
            height={68}
            className="block h-[68px] w-[68px] object-contain"
          />
          <span className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.3em] text-[#c9a86a]/80">
            Pixel Code
          </span>
        </div>

        <p className="mt-5 font-serif text-[1.55rem] leading-none tracking-tight">
          Omkar Naik
        </p>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#c9a86a]">
          Full-stack developer · Website designer
        </p>
        <p className="mt-3 max-w-[30ch] font-serif text-[12.5px] leading-relaxed text-[#f4efe4]/70">
          Helping businesses build, grow and thrive online.
        </p>

        <div className="mt-4">
          <p className="font-mono text-[8px] uppercase tracking-[0.28em] text-[#c9a86a]/70">
            What I do
          </p>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
            {CARD_SERVICES.map((s) => (
              <li key={s} className="text-[10.5px] leading-snug text-[#f4efe4]/80">
                <span className="mr-1 text-[#c9a86a]">·</span>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 border-t border-[#c9a86a]/25 pt-3 font-mono text-[9px] leading-relaxed tracking-[0.06em] text-[#f4efe4]/75">
          <div>{FREELANCE.phoneDisplay} · {FREELANCE.email}</div>
          <a
            href={FREELANCE.studio}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 break-all text-[#c9a86a] underline decoration-[#c9a86a]/40 underline-offset-4 hover:text-[#e3c78f]"
          >
            {FREELANCE.studioDisplay}
            <ArrowUpRight className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
          </a>
          <div className="mt-1 text-[#c9a86a] uppercase tracking-[0.2em]">Available for freelance</div>
        </div>
      </div>

      {/* BACK */}
      <div className="relative overflow-hidden rounded-xl border border-[#c9a86a]/35 bg-[linear-gradient(150deg,#141c2e_0%,#0d1320_55%,#0a0f18_100%)] p-6 text-[#f4efe4] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
        <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-[#c9a86a]/70">
          Let&apos;s grow your business online
        </p>

        <div className="mt-4 flex items-start gap-4">
          <div className="rounded-md bg-[#f4efe4] p-1.5">
            <img src="/qr-portfolio.svg" alt="QR code opening the live portfolio" width={74} height={74} className="block h-[74px] w-[74px]" />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#c9a86a]">Portfolio</p>
            <p className="mt-1 break-all font-mono text-[9px] leading-relaxed text-[#f4efe4]/70">
              {FREELANCE.portfolio.replace("https://", "")}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-4">
          <div className="rounded-md bg-[#f4efe4] p-1.5">
            <img src="/qr-studio.svg" alt="QR code opening the Pixel Code studio site" width={74} height={74} className="block h-[74px] w-[74px]" />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#c9a86a]">Studio site</p>
            <p className="mt-1 break-all font-mono text-[9px] leading-relaxed text-[#f4efe4]/70">
              {FREELANCE.studioDisplay}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-4">
          <div className="rounded-md bg-[#f4efe4] p-1.5">
            <img src="/qr-linkedin.svg" alt="QR code opening the LinkedIn profile" width={74} height={74} className="block h-[74px] w-[74px]" />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#c9a86a]">LinkedIn</p>
            <p className="mt-1 break-all font-mono text-[9px] leading-relaxed text-[#f4efe4]/70">
              linkedin.com/in/naikomkar1001
            </p>
          </div>
        </div>

        <div className="mt-5 border-t border-[#c9a86a]/25 pt-3">
          <p className="font-serif text-[12.5px] leading-relaxed">Have a project in mind? Let&apos;s connect.</p>
          <a
            href={FREELANCE.gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#c9a86a] underline decoration-[#c9a86a]/40 underline-offset-4 hover:text-[#e3c78f]"
          >
            Email the studio
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
