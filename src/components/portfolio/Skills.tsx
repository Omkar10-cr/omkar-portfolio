import { useEffect, useRef } from "react";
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

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const {
      Engine,
      World,
      Bodies,
      Body,
      Mouse,
      MouseConstraint,
      Runner,
    } = Matter;

    const engine = Engine.create();
    const runner = Runner.create();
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

    // Bodies for each pill, spawned above the container so they drop in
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
      });
      World.add(world, body);
      return { el, body };
    });

    // Drag / toss interaction
    const mouse = Mouse.create(container);
    mouse.pixelRatio = 1;
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.08, damping: 0.12 },
    });
    World.add(world, mouseConstraint);

    Runner.run(runner, engine);

    // Sync physics bodies to DOM
    let raf = 0;
    const sync = () => {
      for (const { el, body } of pills) {
        el.style.transform = `translate(${body.position.x - el.offsetWidth / 2}px, ${
          body.position.y - el.offsetHeight / 2
        }px) rotate(${body.angle}rad)`;
        el.style.opacity = "1";
      }
      raf = requestAnimationFrame(sync);
    };
    sync();

    const onResize = () => {
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      Body.setPosition(floor, { x: nw / 2, y: nh + 40 });
      Body.setPosition(leftWall, { x: -40, y: nh / 2 });
      Body.setPosition(rightWall, { x: nw + 40, y: nh / 2 });
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      Runner.stop(runner);
      Mouse.clearSourceEvents(mouse);
      World.clear(world, false);
      Engine.clear(engine);
    };
  }, []);

  return (
    <section id="skills" className="relative scroll-mt-24 py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="03"
          label="Tech Physics"
          title="Technologies I Work With"
          subtitle="A live physics sandbox — grab a pill and toss it. Real gravity, real collisions, zero restraint."
        />

        <div
          ref={containerRef}
          className="bg-aurora relative mt-14 h-[520px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]"
        >
          {/* HUD labels */}
          <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0d13]/60 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
            live physics · matter.js
          </div>
          <div className="pointer-events-none absolute bottom-5 right-5 z-10 rounded-full border border-white/10 bg-[#0b0d13]/60 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mist backdrop-blur">
            click &amp; drag to toss →
          </div>

          {SKILLS.map((skill) => (
            <span
              key={skill}
              data-pill
              className="absolute left-0 top-0 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink opacity-0 backdrop-blur will-change-transform"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}