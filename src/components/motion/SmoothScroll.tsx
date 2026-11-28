"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useRef } from "react";
import { MotionConfig } from "framer-motion";

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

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
  const lenisRef = useRef<{ raf: (time: number) => void; destroy: () => void } | null>(null);
  const activeRef = useRef(true);
  const frameRef = useRef(0);
  const idleHandleRef = useRef<number | undefined>(undefined);
  const timeoutHandleRef = useRef<number | undefined>(undefined);

  const stop = () => {
    activeRef.current = false;
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
  };

  const start = () => {
    if (!lenisRef.current || activeRef.current) return;
    activeRef.current = true;
    const raf = (time: number) => {
      if (!activeRef.current || !lenisRef.current) return;
      lenisRef.current.raf(time);
      frameRef.current = window.requestAnimationFrame(raf);
    };
    frameRef.current = window.requestAnimationFrame(raf);
  };

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const idleWindow = window as IdleWindow;
    activeRef.current = true;

    const initialize = async () => {
      try {
        const { default: Lenis } = await import("lenis");
        if (!activeRef.current) return;

        lenisRef.current = new Lenis({
          duration: 0.75,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1,
          syncTouch: false,
          allowNestedScroll: true,
        });

        const raf = (time: number) => {
          if (!activeRef.current || !lenisRef.current) return;
          lenisRef.current.raf(time);
          frameRef.current = window.requestAnimationFrame(raf);
        };
        frameRef.current = window.requestAnimationFrame(raf);
      } catch {
        lenisRef.current = null;
      }
    };

    const scheduleInitialization = () => {
      if (idleWindow.requestIdleCallback) {
        idleHandleRef.current = idleWindow.requestIdleCallback(
          () => void initialize(),
          { timeout: 1200 },
        );
      } else {
        timeoutHandleRef.current = window.setTimeout(() => void initialize(), 150);
      }
    };

    if (document.readyState === "complete") {
      scheduleInitialization();
    } else {
      window.addEventListener("load", scheduleInitialization, { once: true });
    }

    return () => {
      activeRef.current = false;
      window.removeEventListener("load", scheduleInitialization);
      if (idleHandleRef.current !== undefined) idleWindow.cancelIdleCallback?.(idleHandleRef.current);
      if (timeoutHandleRef.current !== undefined) window.clearTimeout(timeoutHandleRef.current);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      lenisRef.current?.destroy();
    };
  }, []);

  const controller: LenisController = { stop, start };

  return (
    <LenisContext.Provider value={controller}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}