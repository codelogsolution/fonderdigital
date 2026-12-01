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

// Threshold (ms): if no scroll input detected within this window, auto-restart Lenis.
// This fixes the rare "stuck mid-page" freeze where Lenis RAF loop desyncs from
// the native scrollbar on slow-wheel / touch-pinch / nested-scroll edge cases.
const STALL_TIMEOUT_MS = 4000;
// How many consecutive stalls before forcing a reset (prevent infinite loops on broken input).
const MAX_STALLS = 3;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<{ stop: () => void; start: () => void; destroy: () => void; scrollTo: (target: number, opts?: Record<string, unknown>) => void } | null>(null);
  const idleHandleRef = useRef<number | undefined>(undefined);
  const timeoutHandleRef = useRef<number | undefined>(undefined);
  // Tracks last scroll input time to detect stalls.
  const lastInputRef = useRef<number>(Date.now());
  const stallCountRef = useRef(0);
  const stallTimerRef = useRef<number | undefined>(undefined);
  const isActiveRef = useRef(true);

  const scheduleRestartCheck = () => {
    clearTimeout(stallTimerRef.current);
    stallTimerRef.current = window.setTimeout(() => {
      if (!isActiveRef.current) return;
      const age = Date.now() - lastInputRef.current;
      if (age > STALL_TIMEOUT_MS) {
        stallCountRef.current += 1;
        if (stallCountRef.current <= MAX_STALLS) {
          // Gentle nudge: jump to current scroll position without animation
          // so Lenis re-hatches its RAF loop with fresh target state.
          const lenis = lenisRef.current;
          if (lenis) {
            try {
              const y = window.scrollY || document.documentElement.scrollTop || 0;
              lenis.scrollTo(y, { duration: 0 });
            } catch {
              // ignore — Lenis may already be torn down or destroyed
            }
          }
          stallCountRef.current = 0;
        }
      }
    }, STALL_TIMEOUT_MS + 50);
  };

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

    const onScrollActivity = () => {
      lastInputRef.current = Date.now();
      stallCountRef.current = 0;
      clearTimeout(stallTimerRef.current);
      // Re-arm the stall check after each scroll input so it monitors again.
      stallTimerRef.current = window.setTimeout(() => {
        const age = Date.now() - lastInputRef.current;
        if (age > STALL_TIMEOUT_MS && lenisRef.current) {
          stallCountRef.current += 1;
          if (stallCountRef.current <= MAX_STALLS) {
            try {
              const y = window.scrollY || document.documentElement.scrollTop || 0;
              lenisRef.current?.scrollTo(y, { duration: 0 });
            } catch {}
            stallCountRef.current = 0;
          }
        }
      }, STALL_TIMEOUT_MS + 50);
    };

    const initialize = async () => {
      try {
        const { default: Lenis } = await import("lenis");
        if (disposed) return;

        // `syncTouch: false` keeps native touch scroll fast/responsive.
        // `smoothWheel: true` + `duration: 0.75` gives desktop smooth feel.
        // `allowNestedScroll: false` prevents the nav/modal inner-scroll hijack.
        lenisRef.current = new Lenis({
          duration: 0.75,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 0.8,
          syncTouch: false,
          allowNestedScroll: false,
          autoRaf: true,
        }) as unknown as { stop: () => void; start: () => void; destroy: () => void; scrollTo: (target: number, opts?: Record<string, unknown>) => void };

        // Listen for ANY scroll activity so we can catch stalls early.
        window.addEventListener("scroll", onScrollActivity, { passive: true });
        window.addEventListener("wheel", onScrollActivity, { passive: true });
        window.addEventListener("touchmove", onScrollActivity, { passive: true });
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
      isActiveRef.current = false;
      window.removeEventListener("load", scheduleInitialization);
      window.removeEventListener("scroll", onScrollActivity);
      window.removeEventListener("wheel", onScrollActivity);
      window.removeEventListener("touchmove", onScrollActivity);
      if (idleHandleRef.current !== undefined) idleWindow.cancelIdleCallback?.(idleHandleRef.current);
      if (timeoutHandleRef.current !== undefined) window.clearTimeout(timeoutHandleRef.current);
      clearTimeout(stallTimerRef.current);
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