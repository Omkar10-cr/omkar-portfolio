import { Award } from "lucide-react";
import { Reveal, SectionHeader } from "./shared";

const CERTS = [
  { issuer: "IBM", domain: "Cybersecurity", tile: "from-violet-soft/30 to-violet-soft/5 text-violet-soft" },
  { issuer: "CISCO", domain: "Networking", tile: "from-blue-soft/30 to-blue-soft/5 text-blue-soft" },
  { issuer: "JPM", domain: "Software Eng.", tile: "from-neon/25 to-neon/5 text-neon" },
  { issuer: "MC", domain: "Cybersecurity", tile: "from-blue-soft/25 to-blue-soft/5 text-blue-soft" },
  { issuer: "NVIDIA", domain: "Applied AI / ML", tile: "from-violet-soft/25 to-violet-soft/5 text-violet-soft" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05"
          label="Certifications"
          title="Proof Of Learning"
          subtitle="Cybersecurity, networking and applied AI/ML programmes — technical breadth beyond core web development."
        />

        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {CERTS.map((cert, i) => (
            <Reveal key={cert.issuer} delay={i * 0.06}>
              <div className="glass group rounded-3xl p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                <div
                  className={`mx-auto flex aspect-square w-full items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${cert.tile}`}
                >
                  <div className="text-center">
                    <Award className="mx-auto h-5 w-5" strokeWidth={1.8} />
                    <span className="mt-2 block font-mono text-lg font-bold tracking-tight text-ink">
                      {cert.issuer}
                    </span>
                  </div>
                </div>
                <div className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-mist">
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