"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import { MotionConfig } from "framer-motion";
import "lenis/dist/lenis.css";

interface LenisController {
  stop: () => void;
  start: () => void;
}

const LenisContext = createContext<LenisController>({
  stop: () => {},
  start: () => {},
});

export function useLenis() {
  return useContext(LenisContext);
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<InstanceType<typeof import("lenis")["default"]> | null>(null);
  const initializedRef = useRef(false);

  const controller = useMemo<LenisController>(
    () => ({
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    }),
    [],
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (initializedRef.current) return;
    initializedRef.current = true;

    let disposed = false;

    const init = async () => {
      try {
        const { default: Lenis } = await import("lenis");
        if (disposed) return;
        lenisRef.current = new Lenis({
          duration: 0.5,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1,
          syncTouch: false,
          allowNestedScroll: false,
          autoRaf: true,
        });
      } catch {
        // Native scroll stays active if Lenis fails to load.
      }
    };

    if (document.readyState === "complete") {
      init();
    } else {
      window.addEventListener("load", init, { once: true });
    }

    return () => {
      disposed = true;
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <LenisContext.Provider value={controller}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
