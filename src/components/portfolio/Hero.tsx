import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin, Radio } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EASE, NeoPillButton } from "./shared";

const TITLES = [
  { text: "CREATIVE DEVELOPER", angle: -4 },
  { text: "FULL STACK DEV", angle: 3 },
  { text: "SCALABLE SYSTEMS", angle: -2.5 },
  { text: "REACT & NODE ENGINEER", angle: 4 },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 9]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((v) => (v + 1) % TITLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative scroll-mt-16 overflow-hidden"
    >
      {/* ambient background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-16 h-80 w-80 animate-blob-drift rounded-full bg-neo-yellow/40 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-neo-red/25 blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-20">
        {/* Left — identity */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] shadow-hard-xs"
          >
            <Radio className="h-3.5 w-3.5 animate-pulse text-neo-green" />
            <span>// identity profile</span>
            <span className="text-muted-foreground">· online</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="mt-7 font-mono text-sm font-bold uppercase tracking-[0.3em] text-ink/70"
          >
            Hi, I&apos;m Omkar
          </motion.p>

          {/* Rotating role title */}
          <div className="mt-2 [perspective:900px]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={index}
                initial={{ y: 48, rotateX: 60, opacity: 0 }}
                animate={{ y: 0, rotateX: 0, opacity: 1 }}
                exit={{ y: -48, rotateX: -60, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="text-[clamp(2.5rem,6.4vw,4.9rem)] font-bold uppercase leading-[0.95] tracking-tight"
              >
                {TITLES[index].text}
              </motion.h1>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/70"
          >
            I engineer production web apps end-to-end — React &amp; Next.js
            frontends, Python/Node backends, and the data layer in between.
            Scalable architecture. Interfaces that feel instant.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <NeoPillButton href="#projects" color="bg-neo-yellow">
              View My Work <ArrowRight className="h-4 w-4" />
            </NeoPillButton>
            <NeoPillButton href="#contact">Contact Me</NeoPillButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-10 hidden items-center gap-6 border-t-2 border-ink/15 pt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55 lg:flex"
          >
            <span>stack: react · node · python</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Bengaluru, IN
            </span>
            <span className="text-neo-green">● available 2026</span>
          </motion.div>
        </div>

        {/* Right — portrait with spotlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="relative order-1 mx-auto w-full max-w-md lg:order-2"
          style={{ rotate: scrollRotate }}
        >
          {/* warm radial spotlight */}
          <div className="pointer-events-none absolute -inset-8 -z-10">
            <div className="absolute left-1/2 top-1/2 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 animate-blob-drift rounded-full bg-neo-yellow/60 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neo-red/25 blur-3xl" />
          </div>

          {/* angle-switch on title change */}
          <motion.div
            animate={{ rotate: TITLES[index].angle }}
            transition={{ type: "spring", stiffness: 70, damping: 13 }}
            className="relative"
          >
            <div className="relative border-[3px] border-ink bg-neo-yellow shadow-hard">
              <div className="bg-dots pointer-events-none absolute inset-0 opacity-70" />
              <div className="relative flex aspect-square items-center justify-center">
                <div className="absolute left-3 top-3 border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest shadow-hard-xs">
                  omkar_naik.jpg
                </div>
                <div className="absolute right-3 top-3 border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest shadow-hard-xs">
                  1080²
                </div>
                <span className="select-none font-mono text-[9rem] font-bold leading-none tracking-tighter text-ink sm:text-[11rem]">
                  ON
                </span>
              </div>
              {/* camera footer bar */}
              <div className="relative flex items-center justify-between border-t-[3px] border-ink bg-white px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                <span className="flex items-center gap-1.5 text-neo-red">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-neo-red" />
                  REC
                </span>
                <span className="text-ink/60">res 1080×1080</span>
                <span className="text-ink/60">f/1.8</span>
              </div>
            </div>

            {/* floating status chips */}
            <div className="absolute -bottom-5 -left-3 border-[3px] border-ink bg-neo-green px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-ink shadow-hard-xs sm:-left-6">
              ● open to opportunities
            </div>
            <div className="absolute -right-2 -top-4 hidden border-[3px] border-ink bg-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest shadow-hard-xs sm:block">
              bengaluru, in
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="flex items-center justify-center gap-3 pb-10 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-ink/55"
      >
        <ArrowDown className="h-4 w-4 animate-scroll-bounce" />
        scroll to scrub timeline
      </motion.div>
    </section>
  );
}