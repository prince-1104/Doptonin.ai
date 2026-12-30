"use client";

import { Canvas } from "@react-three/fiber";
import { Component, type ReactNode, Suspense, useEffect, useState } from "react";
import { Device } from "./Device";

/** Without WebGL the page keeps the still light painted by `.room` in globals.css. */
class WebGLGuard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

export function DeviceScene() {
  const reduced = useReducedMotion();
  const compact = window.innerWidth < 768;

  return (
    <div aria-hidden="true" className="arrive pointer-events-none fixed inset-0 z-[1]">
      <WebGLGuard>
        <Canvas
          dpr={[1, compact ? 2 : 1.5]}
          camera={{ position: [0, 0, 22], fov: 24, near: 1, far: 60 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <Device reduced={reduced} />
          </Suspense>
        </Canvas>
      </WebGLGuard>
    </div>
  );
}
