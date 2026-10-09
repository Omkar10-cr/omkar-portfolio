import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Scene3D } from "./Scene3D";
import { pointerTarget, pointerVelocity } from "./pointer";

type Kind = "sphere" | "box" | "torus" | "icosa";

type PrimitiveConfig = {
  kind: Kind;
  position: [number, number, number];
  scale: number;
  color: string;
  emissive: string;
  emissiveIntensity: number;
  metalness: number;
  roughness: number;
  phase: number;
  speed: number;
  floatAmp: number;
  spin: number;
};

const PRIMITIVES: PrimitiveConfig[] = [
  {
    kind: "sphere", position: [1.75, 0.3, 0], scale: 0.62, color: "#1d2433", emissive: "#000000",
    emissiveIntensity: 0, metalness: 0.92, roughness: 0.18, phase: 0, speed: 0.9, floatAmp: 0.2, spin: 0.35,
  },
  {
    kind: "torus", position: [1.75, 0.3, 0], scale: 0.82, color: "#39ff14", emissive: "#39ff14",
    emissiveIntensity: 1.6, metalness: 0.6, roughness: 0.3, phase: 0.5, speed: 1.1, floatAmp: 0.24, spin: 0.9,
  },
  {
    kind: "box", position: [-1.95, -0.55, -0.6], scale: 0.55, color: "#252e42", emissive: "#4d8dff",
    emissiveIntensity: 0.12, metalness: 0.88, roughness: 0.22, phase: 1.2, speed: 0.8, floatAmp: 0.16, spin: 0.4,
  },
  {
    kind: "icosa", position: [-0.55, 1.4, -0.4], scale: 0.42, color: "#4d8dff", emissive: "#4d8dff",
    emissiveIntensity: 0.5, metalness: 0.5, roughness: 0.35, phase: 2.1, speed: 1.0, floatAmp: 0.22, spin: 0.55,
  },
  {
    kind: "sphere", position: [0.45, -1.35, -0.9], scale: 0.5, color: "#1a2130", emissive: "#000000",
    emissiveIntensity: 0, metalness: 0.9, roughness: 0.2, phase: 3.0, speed: 0.7, floatAmp: 0.15, spin: 0.3,
  },
  {
    kind: "torus", position: [-1.6, 1.0, 0.2], scale: 0.36, color: "#4d8dff", emissive: "#4d8dff",
    emissiveIntensity: 1.0, metalness: 0.65, roughness: 0.3, phase: 1.7, speed: 1.3, floatAmp: 0.26, spin: 1.1,
  },
];

function FloatMesh({ config }: { config: PrimitiveConfig }) {
  const group = useRef<THREE.Group>(null);
  const base = useMemo(
    () => new THREE.Vector3(...config.position),
    [config],
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    // Idle sine-wave float
    g.position.y = base.y + Math.sin(t * config.speed + config.phase) * config.floatAmp;
    g.position.x = base.x + Math.sin(t * config.speed * 0.55 + config.phase * 2.3) * 0.14;
    g.position.z = base.z + Math.sin(t * config.speed * 0.4 + config.phase) * 0.1;

    // Cursor parallax + velocity repel (spring-damped by lerp)
    const targetX = pointerTarget.x * 0.4 + pointerVelocity.x * 0.55;
    const targetY = -pointerTarget.y * 0.3 + -pointerVelocity.y * 0.45;
    g.position.x += targetX;
    g.position.y += targetY;

    // Spin
    g.rotation.y += delta * config.spin;
    g.rotation.x += (Math.sin(t * 0.5 + config.phase) * 0.14 - g.rotation.x) * 0.08;
  });

  return (
    <group ref={group} position={config.position} scale={config.scale}>
      {config.kind === "sphere" && (
        <mesh>
          <sphereGeometry args={[1, 48, 48]} />
          <meshStandardMaterial
            color={config.color}
            metalness={config.metalness}
            roughness={config.roughness}
            emissive={config.emissive}
            emissiveIntensity={config.emissiveIntensity}
          />
        </mesh>
      )}
      {config.kind === "box" && (
        <mesh>
          <boxGeometry args={[1.25, 1.25, 1.25]} />
          <meshStandardMaterial
            color={config.color}
            metalness={config.metalness}
            roughness={config.roughness}
            emissive={config.emissive}
            emissiveIntensity={config.emissiveIntensity}
          />
        </mesh>
      )}
      {config.kind === "torus" && (
        <mesh rotation={[Math.PI / 2.4, 0, Math.PI / 5]}>
          <torusGeometry args={[1, 0.09, 32, 96]} />
          <meshStandardMaterial
            color={config.color}
            metalness={config.metalness}
            roughness={config.roughness}
            emissive={config.emissive}
            emissiveIntensity={config.emissiveIntensity}
          />
        </mesh>
      )}
      {config.kind === "icosa" && (
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={config.color}
            metalness={config.metalness}
            roughness={config.roughness}
            emissive={config.emissive}
            emissiveIntensity={config.emissiveIntensity}
            flatShading
          />
        </mesh>
      )}
    </group>
  );
}

function CameraRig() {
  useFrame((state) => {
    const cam = state.camera;
    cam.position.x += (pointerTarget.x * 0.3 - cam.position.x) * 0.04;
    cam.position.y += (-pointerTarget.y * 0.2 - cam.position.y) * 0.04;
    cam.lookAt(0, 0, 0);
  });
  return null;
}

/** Premium CSS stand-in for the WebGL rig when a context can't be created. */
function HeroRigFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute left-[63%] top-[36%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-neon/60"
        style={{ boxShadow: "0 0 44px rgba(57,255,20,0.35), inset 0 0 44px rgba(57,255,20,0.15)" }}
      />
      <div className="absolute left-[63%] top-[36%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-blob-drift rounded-full bg-gradient-to-br from-violet-soft/70 to-violet-soft/10 blur-[2px]" />
      <div className="absolute left-[28%] top-[28%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border-2 border-blue-soft/50"
        style={{ animationDirection: "reverse", animationDuration: "9s", boxShadow: "0 0 32px rgba(77,141,255,0.3)" }}
      />
      <div className="absolute left-[42%] top-[66%] h-3 w-3 rounded-full bg-neon" style={{ boxShadow: "0 0 18px rgba(57,255,20,0.85)" }} />
      <div className="absolute left-[76%] top-[58%] h-2 w-2 rounded-full bg-violet-soft" style={{ boxShadow: "0 0 14px rgba(139,92,246,0.9)" }} />
      <div className="absolute left-[70%] top-[70%] h-1.5 w-1.5 rounded-full bg-blue-soft" style={{ boxShadow: "0 0 12px rgba(77,141,255,0.9)" }} />
    </div>
  );
}

function FloatingRigCanvas() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="pointer-events-none"
    >
      <ambientLight intensity={0.55} color="#aab4cc" />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[3, -2, 3]} intensity={26} color="#39ff14" />
      <pointLight position={[-4, 2, -2]} intensity={18} color="#4d8dff" />
      <pointLight position={[0, 0, 4]} intensity={8} color="#4d8dff" />
      <CameraRig />
      {PRIMITIVES.map((p, i) => (
        <FloatMesh key={i} config={p} />
      ))}
    </Canvas>
  );
}

export function FloatingRig() {
  return (
    <Scene3D fallback={<HeroRigFallback />}>
      <FloatRigWithActivation />
    </Scene3D>
  );
}

function FloatRigWithActivation() {
  const ref = useRef<HTMLDivElement | null>(null);

  return (
    <>
      <FloatingRigCanvas />
      {typeof document !== "undefined" && typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches && (
          <div
            ref={ref}
            className="w-full h-full pointer-events-none"
            aria-hidden
          />
        )
      }
    </>
  );
}