import * as THREE from "three";

/** Normalized pointer position (-1..1) and per-frame velocity, updated from window events. */
export const pointerTarget = new THREE.Vector2();
export const pointerVelocity = new THREE.Vector2();

const last = new THREE.Vector2();

if (typeof window !== "undefined") {
  window.addEventListener("pointermove", (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    pointerVelocity.set(x - last.x, y - last.y);
    pointerTarget.set(x, y);
    last.set(x, y);
  });
  window.addEventListener("pointerleave", () => {
    pointerVelocity.set(0, 0);
  });
}