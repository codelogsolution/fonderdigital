"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/sections/SectionHeader";
import { ScheduleMeetingModal } from "@/components/booking/ScheduleMeetingModal";

const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

function subscribeToDesktop(onChange: () => void) {
  const media = window.matchMedia(DESKTOP_MEDIA_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

function getServerDesktopSnapshot() {
  return false;
}

export default function CallToAction({
  secondaryLabel = "Get a free Quote",
  secondaryHref = "/contact",
  variant = "full",
}: {
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "full" | "boxed";
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const x = useSpring(pointerX, { stiffness: 140, damping: 22 });
  const y = useSpring(pointerY, { stiffness: 140, damping: 22 });

  const rotateX = useTransform(y, [0, 100], [7, -7]);
  const rotateY = useTransform(x, [0, 100], [-8, 8]);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${x}% ${y}%, var(--primary-line), transparent 62%)`;
  const beam = useMotionTemplate`${x}%`;

  const trackPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = panel.current?.getBoundingClientRect();
    if (!bounds) return;
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 100);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 100);
  };

  const resetPointer = () => {
    pointerX.set(50);
    pointerY.set(50);
  };

  const isBoxed = variant === "boxed";

  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot,
  );

  return (
    <>
      <section
        id="contact"
        className={`relative ${isBoxed ? "py-10 sm:py-20 lg:py-12.5" : "py-10 sm:py-16 lg:py-12.5"}`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={isDesktop ? { perspective: 1600 } : undefined}>
              <motion.div
                ref={panel}
                onPointerMove={trackPointer}
                onPointerLeave={resetPointer}
                style={
                  isDesktop
                    ? { rotateX, rotateY, transformStyle: "preserve-3d" }
                    : undefined
                }
                className={`relative isolate overflow-hidden rounded-4xl border border-border-subtle bg-surface px-6 py-16 text-center sm:px-16 sm:py-24 ${
                  isBoxed
                    ? "bg-linear-to-b from-primary/5 to-surface/50 border-primary/10"
                    : ""
                }`}
              >
                <div className="absolute inset-0 -z-10 bg-grid opacity-50" />
                <motion.div
                  aria-hidden
                  style={{ background: spotlight }}
                  className="absolute inset-0 -z-10"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
                />
                <motion.div
                  aria-hidden
                  style={{ left: beam }}
                  className="absolute inset-y-0 -z-10 w-px bg-linear-to-b from-transparent via-primary/25 to-transparent"
                />
                <motion.div
                  style={isDesktop ? { transform: "translateZ(70px)" } : undefined}
                  className="relative"
                >
                  <SectionHeader
                    align="center"
                    eyebrow="Ready When You Are"
                    title="Let's talk about what"
                    accent="you're building."
                    lede="Book a free 30-minute discovery call. Come with an idea, a half-built product, or a problem. Leave with a clear plan — and an honest answer on whether we're the right fit for it."
                  />
                  <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                    <Button
                      onClick={() => setIsModalOpen(true)}
                      size="lg"
                      className="w-full px-6 py-3.5 text-sm sm:w-auto sm:px-7 sm:text-base"
                    >
                      Talk to us <ArrowRight className="h-5 w-5" />
                    </Button>
                    <Button
                      href={secondaryHref}
                      variant="outline"
                      size="lg"
                      className="w-full px-6 py-3.5 text-sm sm:w-auto sm:px-7 sm:text-base"
                    >
                      {secondaryLabel}
                    </Button>
                  </div>
                  <p className="mt-7 text-sm text-muted/60">
                    No sales pressure. Just a clear conversation about what's
                    possible.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </section>

      <ScheduleMeetingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceName="Book a Call"
      />
    </>
  );
}
