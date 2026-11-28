import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FloatingRig } from "@/components/three/FloatingRig";
import { EASE, NeoPillButton, Portrait } from "./shared";

const ROLES = [
  "FULL-STACK ENGINEER",
  "REACT & NEXT.JS DEVELOPER",
  "PYTHON & NODE BACKEND DEVELOPER",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scene 2: hero typography collapses (scale down + fade out) as you scroll
  const titleY = useTransform(scrollYProgress, [0, 0.7], [0, -60]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.94]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  // The ambient scene sits behind the display type, so it stays dim: at full
  // opacity its lit objects competed with the headline and broke legibility.
  const rigOpacity = useTransform(scrollYProgress, [0, 0.6], [0.34, 0.1]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((v) => (v + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[92svh] flex-col overflow-hidden"
    >
      {/* ambient aurora mesh */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-violet-soft/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-blue-soft/8 blur-3xl" />
      </div>

      {/* 3D floating rig */}
      <motion.div
        style={{ opacity: rigOpacity }}
        className="absolute inset-0"
      >
        <FloatingRig />
      </motion.div>

      {/* content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pb-16 pt-24 text-center sm:px-6">
        {/* portrait. Drop your photo at public/omkar.jpg */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative mb-9"
        >
          {/* portrait frame */}
          <div className="relative h-32 w-32 overflow-hidden rounded-lg border border-white/15 bg-panel">
            <Portrait />
          </div>
        </motion.div>

        {/* header pill row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-white/[0.04] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-mist">
            <Sparkles className="h-3.5 w-3.5 text-violet-soft" aria-hidden="true" />
            Full-stack web developer, Bengaluru
          </span>
          <span className="inline-flex items-center gap-2 rounded-md border border-neon/30 bg-neon/10 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-neon">
            <span className="h-2 w-2 rounded-full bg-neon" aria-hidden="true" />
            Open to new work
          </span>
        </motion.div>

        {/* display headline */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity, scale: titleScale }}
          className="mt-10"
        >
          <h1 className="text-gradient text-[clamp(2.4rem,6.6vw,5.6rem)] font-extrabold uppercase leading-[1] tracking-tight">
            I build and ship
            <br />
            production web apps
          </h1>

          {/* rotating role line */}
          <div className="mt-8 flex h-8 items-center justify-center overflow-hidden font-mono text-sm font-semibold uppercase tracking-[0.3em] text-neon">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ y: 26, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -26, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mx-auto mt-8 max-w-xl text-[15px] leading-relaxed text-ink/80">
            React and Next.js front ends, Python and Node back ends, and the
            MySQL data layer between them. Previously a full-stack engineer
            intern at Zetheta Algorithms, June to August 2026.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <NeoPillButton href="#projects" variant="solid">
              View projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </NeoPillButton>
            <NeoPillButton href="#contact">Contact me</NeoPillButton>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity: hintOpacity }}
        className="relative z-10 flex items-center justify-center gap-3 pb-10 font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-mist"
      >
        <ArrowDown className="h-4 w-4 text-neon" aria-hidden="true" />
        scroll
      </motion.div>
    </section>
  );
}