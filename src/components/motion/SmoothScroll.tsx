"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";

interface LenisController {
  stop: () => void;
  start: () => void;
  resize: () => void;
  raf: (time: number) => void;
}

const LenisContext = createContext<LenisController>({
  stop: () => {},
  start: () => {},
  resize: () => {},
  raf: () => {},
});

export function useLenis() {
  return useContext(LenisContext);
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<InstanceType<typeof import("lenis")["default"]> | null>(null);
  const initializedRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const stallTimerRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  const controller = useMemo<LenisController>(
    () => ({
      stop: () => lenisRef.current?.stop(),
      start: () => lenisRef.current?.start(),
      resize: () => lenisRef.current?.resize(),
      raf: (time: number) => lenisRef.current?.raf(time),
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

        const lenis = new Lenis({
          duration: 0.5,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1,
          syncTouch: false,
          allowNestedScroll: false,
          autoRaf: false,
        });
        lenisRef.current = lenis;

        const tick = (time: number) => {
          if (disposed) return;
          const delta = time - (lastTimeRef.current || time);
          lastTimeRef.current = time;
          lenis.raf(time);
          rafIdRef.current = requestAnimationFrame(tick);
        };
        rafIdRef.current = requestAnimationFrame(tick);

        const checkStall = () => {
          if (disposed) return;
          const l = lenisRef.current as any;
          if (l && l.isScrolling === "smooth" && !l.isStopped && !l.isLocked) {
            l.reset();
          }
          stallTimerRef.current = setTimeout(checkStall, 1000);
        };
        stallTimerRef.current = setTimeout(checkStall, 1000);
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
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const l = lenisRef.current;
    if (!l) return;
    l.resize();
  }, [pathname]);

  return (
    <LenisContext.Provider value={controller}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}