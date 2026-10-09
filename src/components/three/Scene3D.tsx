import { Component, useState, type ReactNode } from "react";
import { isWebGLAvailable, useSceneActivation } from "./webgl";

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("[Scene3D] WebGL scene failed, rendering CSS fallback:", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Renders the WebGL scene only when a context can be created.
 * Any environment without WebGL (or a crashed context) gets the CSS fallback instead.
 */
export function Scene3D({
  fallback,
  children,
}: {
  fallback: ReactNode;
  children: ReactNode;
}) {
  const supported = typeof window === "undefined" || window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches || !isWebGLAvailable();

  if (supported) return <>{fallback}</>;

  return <SceneErrorBoundary fallback={fallback}>{children}</SceneErrorBoundary>;
}