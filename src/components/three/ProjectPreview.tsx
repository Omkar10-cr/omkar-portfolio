import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Scene3D } from "./Scene3D";

export type PreviewVariant = "knot" | "distorted" | "orbit" | "rings" | "chip" | "stack";

const VARIANT_COLOR: Record<PreviewVariant, string> = {
  knot: "#39ff14",
  distorted: "#4d8dff",
  orbit: "#4d8dff",
  rings: "#39ff14",
  chip: "#4d8dff",
  stack: "#4d8dff",
};

function PreviewObject({ variant, active }: { variant: PreviewVariant; active: boolean }) {
  const mesh = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const g = mesh.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    // Smoothly ramp rotation speed when the card becomes the active snap target
    const targetSpeed = active ? 1.6 : 0.25;
    g.rotation.y += delta * targetSpeed;
    g.rotation.x = Math.sin(t * 0.4) * 0.25;
    g.position.y = Math.sin(t * 0.9) * 0.08;
    const targetScale = active ? 1 : 0.82;
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, 0.06));
  });

  return (
    <group ref={mesh}>
      {variant === "knot" && (
        <mesh>
          <torusKnotGeometry args={[0.78, 0.24, 160, 28]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={0.85}
            metalness={0.5}
            roughness={0.28}
          />
        </mesh>
      )}
      {variant === "distorted" && (
        <mesh>
          <sphereGeometry args={[0.9, 64, 64]} />
          <meshStandardMaterial
            color="#4d8dff"
            emissive="#4d8dff"
            emissiveIntensity={0.4}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      )}
      {variant === "orbit" && (
        <>
          <mesh>
            <boxGeometry args={[0.85, 0.85, 0.85]} />
            <meshStandardMaterial
              color="#4d8dff"
              emissive="#4d8dff"
              emissiveIntensity={0.5}
              metalness={0.75}
              roughness={0.22}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0, Math.PI / 4]}>
            <torusGeometry args={[1.15, 0.045, 24, 96]} />
            <meshStandardMaterial
              color="#f5f7fa"
              emissive="#f5f7fa"
              emissiveIntensity={0.55}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        </>
      )}
      {variant === "rings" && (
        <>
          <mesh rotation={[Math.PI / 2.4, 0, 0]}>
            <torusGeometry args={[0.95, 0.07, 28, 96]} />
            <meshStandardMaterial
              color="#39ff14"
              emissive="#39ff14"
              emissiveIntensity={0.9}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
          <mesh rotation={[0.6, 0.9, 0]}>
            <torusGeometry args={[0.95, 0.05, 28, 96]} />
            <meshStandardMaterial
              color="#4d8dff"
              emissive="#4d8dff"
              emissiveIntensity={0.9}
              metalness={0.65}
              roughness={0.25}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial
              color="#f5f7fa"
              emissive="#f5f7fa"
              emissiveIntensity={0.5}
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>
        </>
      )}
      {variant === "chip" && (
        <>
          <mesh>
            <boxGeometry args={[1.1, 0.75, 0.28]} />
            <meshStandardMaterial
              color="#4d8dff"
              emissive="#4d8dff"
              emissiveIntensity={0.55}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
          <mesh scale={1.06}>
            <boxGeometry args={[1.1, 0.75, 0.28]} />
            <meshBasicMaterial color="#0b0d13" wireframe />
          </mesh>
          <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.85, 0.035, 20, 72]} />
            <meshStandardMaterial
              color="#39ff14"
              emissive="#39ff14"
              emissiveIntensity={0.8}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
        </>
      )}
      {variant === "stack" && (
        <>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, (i - 1) * 0.52, 0]}>
              <boxGeometry args={[1.15 - i * 0.18, 0.34, 0.34]} />
              <meshStandardMaterial
                color={i === 1 ? "#4d8dff" : "#1d2433"}
                emissive="#4d8dff"
                emissiveIntensity={i === 1 ? 0.7 : 0.12}
                metalness={0.75}
                roughness={0.25}
              />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
}

/** Animated CSS stand-in when WebGL isn't available in this environment. */
function PreviewFallback({ variant }: { variant: PreviewVariant }) {
  const color = VARIANT_COLOR[variant];
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden>
      <div
        className="absolute h-24 w-24 animate-spin-slow rounded-full border-2"
        style={{ borderColor: `${color}66`, boxShadow: `0 0 36px ${color}40, inset 0 0 36px ${color}30` }}
      />
      <div
        className="absolute h-14 w-14 animate-blob-drift rounded-full bg-gradient-to-br"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${color}cc, ${color}22 70%)`,
          boxShadow: `0 0 28px ${color}55`,
        }}
      />
      <div className="absolute h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 12px ${color}` }} />
    </div>
  );
}

function ProjectPreviewCanvas({
  variant,
  active = false,
  live = false,
}: {
  variant: PreviewVariant;
  active?: boolean;
  live?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 3.6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      // Only the card in view animates. Everything else holds its last frame,
      // so nine previews no longer burn GPU time while scrolling.
      frameloop={live ? "always" : "demand"}
      className="pointer-events-none"
    >
      <ambientLight intensity={0.6} color="#aab4cc" />
      <directionalLight position={[3, 4, 4]} intensity={1.7} color="#ffffff" />
      <pointLight position={[2, -1, 2]} intensity={24} color="#39ff14" />
      <pointLight position={[-3, 1, -2]} intensity={16} color="#4d8dff" />
      <PreviewObject variant={variant} active={active} />
    </Canvas>
  );
}

export function ProjectPreview({
  variant,
  active = false,
  live = false,
}: {
  variant: PreviewVariant;
  active?: boolean;
  live?: boolean;
}) {
  return (
    <Scene3D fallback={<PreviewFallback variant={variant} />}>
      <ProjectPreviewCanvas variant={variant} active={active} live={live} />
    </Scene3D>
  );
}