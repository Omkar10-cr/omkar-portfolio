import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const EMAIL = "naikomkar1001@gmail.com";
export const GITHUB = "https://github.com/Omkar10-cr";
export const LINKEDIN = "https://linkedin.com/in/naikomkar1001";

/** Mono micro tag like "// 01 · SYSTEM PROFILE" with a rule line */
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
      className={`flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-mist ${className}`}
    >
      <span className="text-neon">{index}</span>
      <span className="h-px w-10 bg-white/15" />
      <span>{label}</span>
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
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Centered section header block */
export function SectionHeader({
  index,
  label,
  title,
  subtitle,
}: {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="text-center">
      <SectionTag index={index} label={label} className="justify-center" />
      <h2 className="text-gradient mx-auto mt-6 max-w-3xl text-[clamp(1.9rem,4.2vw,3.1rem)] font-bold uppercase leading-[1.04] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-mist">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

/** Pill action button — solid neon or frosted ghost */
export function NeoPillButton({
  href,
  children,
  variant = "ghost",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  className?: string;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-200";
  const styles =
    variant === "solid"
      ? "bg-neon text-[#0b0d13] hover:shadow-[0_0_28px_rgba(57,255,20,0.5)]"
      : "border border-white/15 text-ink hover:border-neon/70 hover:text-neon";
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

/** Frosted chip for tech tags */
export function TechPill({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] text-mist backdrop-blur transition-colors hover:border-neon/60 hover:text-ink ${className}`}
    >
      <span className="mr-2 h-1 w-1 rounded-full bg-neon/70" />
      {label}
    </span>
  );
}

/** Wrapper that magnetically pulls its child toward the cursor */
export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 14, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 14, mass: 0.4 });

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={onMouseMove}
      onMouseLeave={reset}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Photo candidate paths, tried in order. Drop your photo into the public/
 * folder under ANY of these names and every Portrait on the site picks it up.
 * The last entry is a hosted fallback, so a photo still shows before any local
 * file is added; the "ON" monogram only renders if every candidate fails.
 *
 * Preferred name: public/omkar.jpg
 */

/**
 * Paste a DIRECT image URL here (https://…/photo.jpg | .png | .webp) to use it
 * as the portrait everywhere on the site — hero avatar and About card both.
 *
 * It takes priority over the local file and the fallbacks below. Leave it empty
 * to fall back to public/omkar.jpg and then the hosted default.
 */
export const PORTRAIT_URL_OVERRIDE = "";

export const PORTRAIT_CANDIDATES = [
  // Local photo first — drop a square crop at public/omkar.jpg and it wins.
  "/omkar.jpg",
  "/omkar.jpeg",
  "/omkar.png",
  "/omkar.webp",
  "/profile.jpg",
  // Hosted fallback so a photo shows even before the file is added locally.
  "https://github.com/Omkar10-cr.png?size=460",
];

/**
 * Portrait photo that walks PORTRAIT_CANDIDATES and falls back to an "ON"
 * monogram only if every candidate fails to load.
 */
export function Portrait({
  src,
  alt = "Omkar Naik",
  className = "",
  monogramClass = "",
}: {
  src?: string;
  alt?: string;
  className?: string;
  monogramClass?: string;
}) {
  const candidates = src
    ? [src, ...PORTRAIT_CANDIDATES]
    : PORTRAIT_URL_OVERRIDE
      ? [PORTRAIT_URL_OVERRIDE, ...PORTRAIT_CANDIDATES]
      : PORTRAIT_CANDIDATES;
  const [index, setIndex] = useState(0);
  const current = candidates[index];

  if (!current) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center ${className}`}
      >
        <span
          className={`text-gradient text-4xl font-extrabold tracking-tight ${monogramClass}`}
        >
          ON
        </span>
      </div>
    );
  }

  return (
    <img
      key={current}
      src={current}
      alt={alt}
      onError={() => setIndex((i) => i + 1)}
      loading="eager"
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
      draggable={false}
    />
  );
}

/** Masked letter-by-letter upward reveal (0.03s stagger per glyph) */
export function LetterReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.03,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((ch, ci) => (
            <span
              key={ci}
              className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
            >
              <motion.span
                className="inline-block"
                initial={{ y: "115%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.7,
                  ease: EASE,
                  delay: delay + (wi * word.length + ci) * stagger,
                }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}