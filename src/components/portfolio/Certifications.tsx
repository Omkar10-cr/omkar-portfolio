import { Award } from "lucide-react";
import { Reveal, SectionTag } from "./shared";

const CERTS = [
  { issuer: "IBM", domain: "Cybersecurity", color: "bg-neo-yellow" },
  { issuer: "CISCO", domain: "Networking", color: "bg-neo-blue" },
  { issuer: "JPM", domain: "Software Eng.", color: "bg-neo-red" },
  { issuer: "MC", domain: "Cybersecurity", color: "bg-neo-green" },
  { issuer: "NVIDIA", domain: "Applied AI / ML", color: "bg-neo-purple" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-20 border-t-[3px] border-ink/10 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="05" label="Certifications" />
            <h2 className="mt-6 text-[clamp(1.9rem,4vw,3rem)] font-bold uppercase leading-[1.02] tracking-tight">
              Proof Of Learning
            </h2>
          </div>
          <p className="max-w-sm font-mono text-[11px] uppercase tracking-[0.16em] leading-relaxed text-ink/60">
            Cybersecurity, networking and applied AI/ML programmes — technical
            breadth beyond core web development.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {CERTS.map((cert, i) => (
            <Reveal key={cert.issuer} delay={i * 0.06}>
              <div className="group border-[3px] border-ink bg-white shadow-hard transition-all duration-150 hover:-translate-y-1 hover:shadow-hard">
                <div
                  className={`flex aspect-[4/3] flex-col items-center justify-center gap-2 border-b-[3px] border-ink ${cert.color}`}
                >
                  <Award className="h-6 w-6 text-ink" strokeWidth={2.5} />
                  <span className="font-mono text-xl font-bold uppercase tracking-tight">
                    {cert.issuer}
                  </span>
                </div>
                <div className="px-3 py-3 text-center font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/70">
                  {cert.domain}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}