import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { SectionHeader } from "./shared";

const SKILLS = [
  "JavaScript (ES6+)",
  "React.js",
  "Next.js",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
  "Python",
  "Flask",
  "Node.js",
  "REST APIs",
  "MySQL",
  "Git",
  "GitHub",
  "Vercel",
  "Postman",
  "VS Code",
  "Machine Learning",
  "Computer Vision",
  "Generative AI",
  "AWS",
  "Bootstrap",
  "Express.js",
];

/** Fixed physics timestep (matter uses milliseconds). */
const STEP = 1000 / 60;

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  // The physics sandbox needs room to read. Below the md breakpoint the same
  // technologies are shown as a plain wrapped list instead: a 350px-wide box
  // piles the tiles on top of each other and its labels.
  const [simulate, setSimulate] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setSimulate(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!simulate) return;
    const container = containerRef.current;
    if (!container || container.clientWidth === 0) return;

    // Visitors who have asked for reduced motion get a plain static list of
    // technologies instead of a physics simulation.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      container.dataset.sandbox = "static";
      for (const el of container.querySelectorAll<HTMLElement>("[data-pill]")) {
        el.style.opacity = "1";
      }
      return;
    }

    const {
      Engine,
      World,
      Bodies,
      Body,
      Mouse,
      MouseConstraint,
      Query,
      Sleeping,
    } = Matter;

    // Sleeping lets settled tiles stop being simulated, which is the single
    // win for this section's CPU cost.
    const engine = Engine.create({ enableSleeping: true });
    const world = engine.world;

    const w = container.clientWidth;
    const h = container.clientHeight;

    // Static boundary walls + floor
    const wallOpts: Matter.IChamferableBodyDefinition = {
      isStatic: true,
      friction: 0.9,
      restitution: 0.35,
    };
    const floor = Bodies.rectangle(w / 2, h + 40, w + 400, 80, wallOpts);
    const leftWall = Bodies.rectangle(-40, h / 2, 80, h * 2, wallOpts);
    const rightWall = Bodies.rectangle(w + 40, h / 2, 80, h * 2, wallOpts);
    World.add(world, [floor, leftWall, rightWall]);

    // Bodies for each pill, spawned above the container so they drop in.
    // Tile dimensions are measured here once and cached. Reading offsetWidth
    // inside the animation loop forced a layout on every frame.
    const pills = Array.from(
      container.querySelectorAll<HTMLElement>("[data-pill]"),
    ).map((el, i) => {
      const bw = el.offsetWidth;
      const bh = el.offsetHeight;
      const x = 48 + Math.random() * Math.max(60, w - 160);
      const y = -48 - Math.random() * 320 - (i % 4) * 60;
      const body = Bodies.rectangle(x, y, bw, bh, {
        restitution: 0.55,
        friction: 0.6,
        frictionAir: 0.012,
        density: 0.0016,
        angle: (Math.random() - 0.5) * 0.35,
        // Drop out of simulation sooner once a pill settles.
        sleepThreshold: 45,
      });
      World.add(world, body);
      return {
        el,
        body,
        hw: bw / 2,
        hh: bh / 2,
        // last written values, so we skip redundant style writes
        x: NaN,
        y: NaN,
        a: NaN,
      };
    });

    // Drag / toss interaction
    const mouse = Mouse.create(container);
    mouse.pixelRatio = 1;
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.08, damping: 0.12 },
    });
    World.add(world, mouseConstraint);

    // --- Custom loop: runs only while something is moving and in view ---
    let raf = 0;
    let running = false;
    let inView = false;
    let fullSync = true;
    let last = 0;
    let acc = 0;

    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const start = () => {
      if (running || !inView) return;
      running = true;
      fullSync = true;
      last = performance.now();
      acc = 0;
      raf = requestAnimationFrame(frame);
    };

    const frame = (now: number) => {
      if (!running) return;

      acc += Math.min(now - last, 48);
      last = now;
      let steps = 0;
      while (acc >= STEP && steps < 4) {
        Engine.update(engine, STEP);
        acc -= STEP;
        steps += 1;
      }
      if (acc > STEP * 4) acc = 0;

      let awake = false;
      for (const p of pills) {
        if (!p.body.isSleeping) awake = true;
      }

      const syncAll = fullSync;
      for (const p of pills) {
        if (p.body.isSleeping && !syncAll) continue;
        const x = p.body.position.x - p.hw;
        const y = p.body.position.y - p.hh;
        const a = p.body.angle;
        if (syncAll || x !== p.x || y !== p.y || a !== p.a) {
          p.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(
            2,
          )}px, 0) rotate(${a.toFixed(4)}rad)`;
          p.el.style.opacity = "1";
          p.x = x;
          p.y = y;
          p.a = a;
        }
      }
      fullSync = false;

      if (awake) {
        raf = requestAnimationFrame(frame);
      } else {
        // Everything is at rest, so idle until the user touches a tile.
        stop();
      }
    };

    // Wake only the pills under the cursor so grabbing a sleeping pill works
    // without making the whole settled pile twitch. Collisions wake neighbours
    // on their own via Matter's sleeping pass.
    const pillBodies = pills.map((p) => p.body);
    const wakeAt = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const hits = Query.point(pillBodies, {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      if (hits.length === 0) return;
      for (const body of hits) Sleeping.set(body, false);
      start();
    };
    const onPointerDown = (e: PointerEvent) => wakeAt(e);
    const onPointerMove = (e: PointerEvent) => {
      if (e.buttons !== 0) wakeAt(e);
    };
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);

    // Only simulate while the sandbox is on screen, so no wasted frames up top.
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else stop();
      },
      { rootMargin: "160px" },
    );
    io.observe(container);

    const onResize = () => {
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      Body.setPosition(floor, { x: nw / 2, y: nh + 40 });
      Body.setPosition(leftWall, { x: -40, y: nh / 2 });
      Body.setPosition(rightWall, { x: nw + 40, y: nh / 2 });
      for (const p of pills) Sleeping.set(p.body, false);
      start();
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      Mouse.clearSourceEvents(mouse);
      World.clear(world, false);
      Engine.clear(engine);
    };
  }, [simulate]);

  return (
    <section id="skills" className="relative scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="04"
          label="Technologies"
          title="Technologies I Work With"
          subtitle="The languages, frameworks and tools I use every week. On a desktop the tiles are draggable."
        />

        {/* Small screens: a plain list, no simulation, nothing to overflow. */}
        <ul className="mt-10 flex flex-wrap gap-2 md:hidden">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-white/12 bg-white/[0.04] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink/85"
            >
              {skill}
            </li>
          ))}
        </ul>

        <div
          ref={containerRef}
          className="bg-aurora relative mt-10 hidden h-[420px] overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] md:block md:h-[460px]"
        >
          {/* HUD labels */}
          <div className="pointer-events-none absolute left-5 top-5 z-30 flex items-center gap-2 rounded-md border border-white/10 bg-[#0b0d13] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" aria-hidden="true" />
            Interactive demo
          </div>
          <div className="pointer-events-none absolute bottom-5 right-5 z-30 rounded-md border border-white/10 bg-[#0b0d13] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">
            Click and drag a tile to move it
          </div>

          {SKILLS.map((skill) => (
            <span
              key={skill}
              data-pill
              className="absolute left-0 top-0 z-10 rounded-md border border-white/12 bg-[#12161f] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink opacity-0"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
