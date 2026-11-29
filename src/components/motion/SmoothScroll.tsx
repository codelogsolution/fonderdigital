"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";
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
  const lenisRef = useRef<{ stop: () => void; start: () => void; destroy: () => void } | null>(null);
  const idleHandleRef = useRef<number | undefined>(undefined);
  const timeoutHandleRef = useRef<number | undefined>(undefined);

  // Delegate to the real Lenis instance once it's ready. `stop()`/`start()`
  // run Lenis's own reset/resync, so the scroll state can't desync and leave
  // the page frozen. They no-op safely before the instance exists.
  const controller = useMemo<LenisController>(
    () => ({
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
    }),
    [],
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const idleWindow = window as IdleWindow;
    let disposed = false;

    const initialize = async () => {
      try {
        const { default: Lenis } = await import("lenis");
        if (disposed) return;

        // `autoRaf: true` lets Lenis drive its own self-rescheduling RAF loop,
        // which can never "die" the way a hand-rolled loop can. A dead loop is
        // the classic cause of wheel-scroll freezing mid-page while the native
        // scrollbar still works (it resyncs via Lenis's native-scroll handler).
        lenisRef.current = new Lenis({
          duration: 0.75,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1,
          syncTouch: false,
          allowNestedScroll: false,
          autoRaf: true,
        }) as unknown as { stop: () => void; start: () => void; destroy: () => void };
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
      disposed = true;
      window.removeEventListener("load", scheduleInitialization);
      if (idleHandleRef.current !== undefined) idleWindow.cancelIdleCallback?.(idleHandleRef.current);
      if (timeoutHandleRef.current !== undefined) window.clearTimeout(timeoutHandleRef.current);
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