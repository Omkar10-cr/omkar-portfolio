import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, X } from "lucide-react";
import { Reveal, SectionHeader } from "./shared";

type Credential = {
  course: string;
  provider: string;
  recipient: string;
  completed: string;
  summary: string;
};

type Cert = {
  issuer: string;
  domain: string;
  tile: string;
  credential?: Credential;
};

const CERTS: Cert[] = [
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
    credential: {
      course: "AWS Cloud Practitioner Essentials",
      provider: "AWS Training & Certification",
      recipient: "Omkar Naik",
      completed: "29 November 2026",
      summary:
        "Completed the AWS Cloud Practitioner Essentials course covering cloud concepts, core AWS services, security, architecture and pricing.",
    },
  },
];

const GOLD = "#d9c89f";

function CertTile({ cert }: { cert: Cert }) {
  const card = (
    <>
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
      {cert.credential && (
        <span className="mt-auto pt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-blue-soft opacity-80 transition-opacity duration-300 group-hover:opacity-100">
          View certificate
        </span>
      )}
    </>
  );

  if (!cert.credential) {
    return (
      <div className="glass flex h-full flex-col rounded-xl p-5 text-center">
        {card}
      </div>
    );
  }

  return (
    <CertificateDialog cert={cert}>
      {card}
    </CertificateDialog>
  );
}

function CertificateDialog({
  cert,
  children,
}: {
  cert: Cert;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const credential = cert.credential!;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`View the ${credential.course} certificate`}
        className="glass group flex h-full w-full cursor-pointer flex-col rounded-xl p-5 text-center transition-colors duration-300 hover:border-white/25 focus-visible:border-white/40 focus-visible:outline-none"
      >
        {children}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-title"
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.985 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/12 bg-panel p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close certificate"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-lg text-mist transition-colors hover:bg-white/8 hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>

              <div
                className="rounded-xl border px-5 py-8 text-center sm:px-9 sm:py-10"
                style={{
                  borderColor: `${GOLD}59`,
                  background: `radial-gradient(120% 90% at 50% 0%, ${GOLD}1f 0%, rgba(18,22,31,0) 62%)`,
                }}
              >
                <p
                  className="font-mono text-[9.5px] uppercase tracking-[0.34em]"
                  style={{ color: GOLD }}
                >
                  {credential.provider}
                </p>

                <Award
                  className="mx-auto mt-5 h-7 w-7"
                  strokeWidth={1.5}
                  style={{ color: GOLD }}
                  aria-hidden="true"
                />

                <p className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.26em] text-mist">
                  Certificate of completion
                </p>
                <h3
                  id="certificate-title"
                  className="mx-auto mt-2 max-w-sm font-serif text-2xl leading-tight text-ink sm:text-[1.75rem]"
                >
                  {credential.course}
                </h3>

                <div className="mx-auto mt-6 h-px w-16" style={{ background: `${GOLD}66` }} />

                <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-mist">
                  Awarded to
                </p>
                <p className="mt-1 font-serif text-2xl text-ink">
                  {credential.recipient}
                </p>

                <p className="mx-auto mt-5 max-w-sm text-[13px] leading-relaxed text-mist">
                  {credential.summary}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-left">
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-mist">
                      Completed
                    </dt>
                    <dd className="mt-1 text-[13px] text-ink">
                      {credential.completed}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-mist">
                      Issued by
                    </dt>
                    <dd className="mt-1 text-[13px] text-ink">
                      {credential.provider}
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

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
              <CertTile cert={cert} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
