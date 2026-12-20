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

    const idleWindow = window as typeof window & {
      requestIdleCallback?: (callback: () => void) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    let idleHandle: number | null = null;
    const scheduleInit = () => {
      idleHandle = idleWindow.requestIdleCallback
        ? idleWindow.requestIdleCallback(init)
        : window.setTimeout(init, 1);
    };

    if (document.readyState === "complete") {
      scheduleInit();
    } else {
      window.addEventListener("load", scheduleInit, { once: true });
    }

    return () => {
      disposed = true;
      window.removeEventListener("load", scheduleInit);
      if (idleHandle !== null) {
        if (idleWindow.cancelIdleCallback) {
          idleWindow.cancelIdleCallback(idleHandle);
        } else {
          window.clearTimeout(idleHandle);
        }
      }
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
