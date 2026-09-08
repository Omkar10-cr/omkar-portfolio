import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const EMAIL = "naikomkar1001@gmail.com";
export const GITHUB = "https://github.com/Omkar10-cr";
export const LINKEDIN = "https://linkedin.com/in/naikomkar1001";

/** Mono section badge like "// 01 SYSTEM PROFILE" */
export function SectionTag({
  index,
  label,
  className = "",
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 border-[3px] border-ink bg-panel px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] shadow-hard-xs ${className}`}
    >
      <span className="text-neo-red">//</span>
      <span className="text-ink">{index}</span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}

/** Scroll-triggered fade/slide reveal */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Flat color tech badge with hard shadow and hover lift */
export function TechPill({
  label,
  className = "bg-white",
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 border-2 border-ink px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide shadow-hard-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-hard ${className}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 bg-ink/60" />
      {label}
    </span>
  );
}

/** Neo pill button (anchor) with press-down interaction */
export function NeoPillButton({
  href,
  children,
  color = "bg-panel",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  color?: string;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 border-[3px] border-ink px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] shadow-hard-xs press-hard-sm ${color} ${className}`}
    >
      {children}
    </a>
  );
}