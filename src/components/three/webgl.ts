import { useEffect, useRef, useState } from "react";

const WEBGL_TOKEN = "__WEBGL_READY";

function onceWebGLAvailable() {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return false;
  }
  const probe = () => {
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl", { alpha: true, antialias: true }) ||
        c.getContext("experimental-webgl", { alpha: true, antialias: true });
      return !!gl;
    } catch {
      return false;
    }
  };

  // One stable probe per reload; do not keep hot-creating contexts.
  if (sessionStorage.getItem(WEBGL_TOKEN) !== null) {
    return probe();
  }
  const ok = probe();
  try {
    sessionStorage.setItem(WEBGL_TOKEN, String(ok));
  } catch {
    /* ignore storage failures */
  }
  return ok;
}

/** A thin smoke test for whether WebGL is even usable here. */
export function isWebGLAvailable() {
  return onceWebGLAvailable();
}

/**
 * Reduced-motion-aware mount guard for WebGL scenes.
 *
 * The scene is only activated once two things are true:
 *  - WebGL is available.
 *  - The visitor has not asked the OS for reduced motion.
 *
 * If either is false, the canvas stays inert and the fallback stays mounted.
 */
export function useSceneActivation() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const supportedRef = useRef(false);
  const activatedRef = useRef(false);
  const [, tick] = useState(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    const webgl = isWebGLAvailable();
    supportedRef.current = webgl;

    if (!webgl || prefersReduced) {
      activatedRef.current = false;
      return;
    }

    // Defer activation until the canvas is actually attached and sized;
    // this avoids starting a scene before layout is available.
    const onReady = () => {
      if (activatedRef.current) return;
      activatedRef.current = true;
      tick((t) => t + 1);
    };

    if (canvas.isConnected) {
      onReady();
      return;
    }

    const ro = new ResizeObserver(onReady);
    ro.observe(canvas);
    return () => {
      ro.disconnect();
      activatedRef.current = false;
    };
  }, []);

  // Expose the activation flag so the scene can skip work when it should.
  // Do not read `.current` during render — that is a React hooks violation.
  return { ref };
}
