import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FloatingRig } from "@/components/three/FloatingRig";
import { EASE, NeoPillButton } from "./shared";

const ROLES = ["FULL-STACK ENGINEER", "CREATIVE DEVELOPER", "SYSTEMS BUILDER"];

const PORTRAIT_SRC = "/omkar.jpg";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [photoFailed, setPhotoFailed] = useState(false);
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
  const rigOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.25]);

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
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      {/* ambient aurora mesh */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-[28rem] w-[28rem] animate-blob-drift rounded-full bg-violet-soft/15 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-blue-soft/12 blur-3xl" />
      </div>

      {/* 3D floating rig */}
      <motion.div
        style={{ opacity: rigOpacity }}
        className="absolute inset-0"
      >
        <FloatingRig />
      </motion.div>

      {/* content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pb-24 pt-28 text-center sm:px-6">
        {/* centerpiece portrait — drop your photo at public/omkar.jpg */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative mb-9"
        >
          {/* warm radial spotlight glow */}
          <div className="absolute -inset-8 rounded-full bg-neon/15 blur-3xl" aria-hidden />
          {/* rotating dashed orbit ring */}
          <div
            className="absolute -inset-3 animate-spin-slow rounded-full border border-dashed border-neon/40"
            style={{ animationDuration: "16s" }}
            aria-hidden
          />
          {/* portrait frame */}
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-white/15 bg-gradient-to-br from-violet-soft/30 to-blue-soft/20 shadow-[0_0_40px_rgba(57,255,20,0.18)]">
            {photoFailed ? (
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-gradient text-4xl font-extrabold tracking-tight">ON</span>
              </div>
            ) : (
              <img
                src={PORTRAIT_SRC}
                alt="Omkar Naik"
                onError={() => setPhotoFailed(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </motion.div>

        {/* header pill row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-mist backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-violet-soft" />
            Creative Developer / 3D Generalist
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-neon">
            <span className="h-2 w-2 animate-pulse-neon rounded-full bg-neon" />
            Available for Q3
          </span>
        </motion.div>

        {/* display headline */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity, scale: titleScale }}
          className="mt-10"
        >
          <h1 className="text-gradient text-[clamp(2.9rem,8.5vw,7.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
            Crafting Digital
            <br />
            Experiences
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

          <p className="mx-auto mt-8 max-w-xl text-[15px] leading-relaxed text-mist">
            I engineer production web apps end-to-end — React &amp; Next.js
            frontends, Python/Node backends, and the data layer in between.
            Scalable architecture. Interfaces that feel instant.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <NeoPillButton href="#projects" variant="solid">
              View My Work <ArrowRight className="h-4 w-4" />
            </NeoPillButton>
            <NeoPillButton href="#contact">Contact Me</NeoPillButton>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity: hintOpacity }}
        className="relative z-10 flex items-center justify-center gap-3 pb-10 font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-mist"
      >
        <ArrowDown className="h-4 w-4 animate-scroll-bounce text-neon" />
        scroll
      </motion.div>
    </section>
  );
}