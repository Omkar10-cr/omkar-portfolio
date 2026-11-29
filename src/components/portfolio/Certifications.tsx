import { Award } from "lucide-react";
import { Reveal, SectionHeader } from "./shared";

const CERTS = [
  {
    issuer: "IBM",
    domain: "Cybersecurity",
    tile: "from-violet-soft/20 to-violet-soft/5 text-violet-soft",
  },
  {
    issuer: "CISCO",
    domain: "Networking",
    tile: "from-blue-soft/20 to-blue-soft/5 text-blue-soft",
  },
  {
    issuer: "JPM",
    domain: "Software Eng.",
    tile: "from-neon/20 to-neon/5 text-neon",
  },
  {
    issuer: "MC",
    domain: "Cybersecurity",
    tile: "from-blue-soft/20 to-blue-soft/5 text-blue-soft",
  },
  {
    issuer: "NVIDIA",
    domain: "Applied AI / ML",
    tile: "from-violet-soft/20 to-violet-soft/5 text-violet-soft",
  },
  {
    issuer: "AWS",
    domain: "Cloud Practitioner",
    tile: "from-blue-soft/20 to-blue-soft/5 text-blue-soft",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="07"
          label="Certifications"
          title="Certification Programmes"
          subtitle="Cybersecurity, networking, cloud and applied AI/ML courses completed via the providers below. Course certificates are held by the named issuer and can be verified with them."
        />

        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {CERTS.map((cert, i) => (
            <Reveal key={cert.issuer} delay={i * 0.06}>
              <div className="glass group rounded-xl p-5 text-center transition-colors duration-300 hover:border-white/20">
                <div
                  className={`mx-auto flex aspect-square w-full items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br ${cert.tile}`}
                >
                  <div className="text-center">
                    <Award
                      className="mx-auto h-5 w-5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <span className="mt-2 block font-mono text-lg font-bold tracking-tight text-ink">
                      {cert.issuer}
                    </span>
                  </div>
                </div>
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/80">
                  {cert.domain}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}