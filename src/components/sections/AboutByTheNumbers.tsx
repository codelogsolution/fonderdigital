"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll } from "framer-motion";
import { Globe, Users, Clock, Building2, TrendingUp } from "lucide-react";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

const stats = [
  {
    value: "50+",
    label: "Projects delivered",
    icon: TrendingUp,
    accent: "primary",
  },
  {
    value: "4",
    label: "Countries served — India, USA, UK, Canada",
    icon: Globe,
    accent: "primary",
  },
  {
    value: "10",
    label: "Senior designers & engineers",
    icon: Users,
    accent: "primary",
  },
  {
    value: "12",
    label: "Months of post-launch support",
    icon: Clock,
    accent: "primary",
  },
  {
    value: "2024",
    label: "Founded in Noida",
    icon: Building2,
    accent: "primary",
  },
];

const STICK_BASE = 72;
const STICK_STEP = 44;

function StatCardMobile({
  stat,
  index,
}: {
  stat: (typeof stats)[number];
  index: number;
}) {
  const Icon = stat.icon;
  return (
    <div
      style={{
        position: "sticky",
        top: STICK_BASE + index * STICK_STEP,
        zIndex: 50 + index,
      }}
      className="group relative overflow-hidden rounded-3xl border border-border-subtle bg-surface p-5 shadow-[0_24px_60px_-30px_rgba(23,19,15,0.35)] transition-colors duration-500 hover:border-primary/40 min-h-38"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-primary via-accent-2 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1 -top-4 select-none font-display text-6xl font-black leading-none text-foreground/4 transition-colors duration-500 group-hover:text-primary/15"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="relative flex h-full items-center gap-5">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-accent-2 text-primary-foreground shadow-[0_10px_24px_-10px_var(--primary-glow-strong)] transition-transform duration-500 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p className="text-4xl font-extrabold tracking-tight text-foreground">
            {stat.value}
          </p>
          <p className="mt-1 text-xs font-medium leading-snug text-muted/80">
            {stat.label}
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCardDesktop({
  stat,
  index,
  reduced,
}: {
  stat: (typeof stats)[number];
  index: number;
  reduced: boolean;
}) {
  const Icon = stat.icon;

  // Staggered grid positions for masonry feel
  const positions = [
    { row: 0, col: 0, rotate: -2, delay: 0.0 },
    { row: 0, col: 1, rotate: 1, delay: 0.1 },
    { row: 1, col: 0, rotate: 1.5, delay: 0.2 },
    { row: 1, col: 1, rotate: -1, delay: 0.3 },
    { row: 2, col: 0, rotate: 0.5, delay: 0.4 },
  ];
  const pos = positions[index];

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 40, rotate: pos.rotate * 3 }}
      animate={
        reduced
          ? { opacity: 1, y: 0, rotate: 0 }
          : { opacity: 1, y: 0, rotate: pos.rotate }
      }
      transition={{
        duration: 0.8,
        delay: pos.delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="group relative overflow-visible rounded-3xl border border-border-subtle bg-surface p-7 shadow-[0_24px_60px_-30px_rgba(23,19,15,0.35)] transition-all duration-500 hover:border-primary/40 hover:shadow-[0_32px_80px_-40px_var(--primary-glow-strong)]"
      style={{
        // Masonry: odd cards slightly offset vertically
        marginTop: index % 2 === 1 ? "64px" : "0",
        marginBottom: index % 2 === 1 ? "-64px" : "0",
      }}
      whileHover={
        reduced
          ? undefined
          : {
              y: -12,
              rotate: 0,
              scale: 1.03,
              boxShadow:
                "0 40px 100px -40px var(--primary-glow-strong), 0 0 0 1px var(--primary-line)",
              transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] },
            }
      }
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-primary via-accent-2 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-7xl font-black leading-none text-foreground/3 transition-colors duration-500 group-hover:text-primary/15"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative z-10 flex flex-col items-start gap-6 h-full">
        {/* Icon + Number - horizontal layout */}
        <div className="flex items-baseline gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-accent-2 text-primary-foreground shadow-[0_12px_32px_-12px_var(--primary-glow-strong)] transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3">
            <Icon className="h-7 w-7" />
          </span>
          <div>
            <motion.span className="text-5xl font-extrabold tracking-tight text-foreground">
              {stat.value}
            </motion.span>
          </div>
        </div>

        {/* Label */}
        <p className="text-sm font-medium leading-snug text-muted/80 max-w-70">
          {stat.label}
        </p>

        {/* Bottom accent bar - animates on hover */}
        <motion.div
          className="absolute bottom-0 left-7 right-7 h-0.5 bg-border-subtle overflow-hidden"
          initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          whileHover={reduced ? undefined : { scaleX: [1, 1] }}
          transition={{
            duration: 0.6,
            delay: pos.delay + 0.2,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
        >
          <motion.div
            className="h-full bg-linear-to-r from-primary to-accent-2 origin-left"
            initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 0.8,
              delay: pos.delay + 0.2,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function AboutByTheNumbers() {
  const reduced = useReducedMotionSafe();
  const mobileViewportRef = useRef<HTMLDivElement>(null);

  useScroll({
    target: mobileViewportRef,
    offset: ["start 0.9", "end 0.35"],
  });

  return (
    <section className="relative py-14 sm:py-20">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80"
          alt="Team working on digital products"
          fill
          className="object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-linear-to-b from-surface/70 via-background/80 to-background" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-primary/12 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-accent-2/12 blur-[100px]"
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-72px" }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mx-auto inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
            Fonder by the Numbers
          </p>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
            Small enough to care. Sharp enough to ship.
          </h2>
          <p className="mt-4 text-sm text-muted/70 sm:text-base hidden lg:block">
            Hover each stat — they respond with depth and motion.
          </p>
          <p className="mt-4 text-sm text-muted/70 sm:text-base lg:hidden">
            Keep scrolling — the numbers stack up as you go.
          </p>
        </motion.div>

        {/* MOBILE: Vertical sticky stacking deck */}
        <div ref={mobileViewportRef} className="md:hidden">
          <div className="mx-auto mt-12 max-w-2xl">
            <div className="space-y-0">
              {stats.map((stat, i) => (
                <StatCardMobile key={stat.value} stat={stat} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP: Staggered masonry grid (2-col lg, 1-col md) */}
        <div className="hidden lg:block">
          <div className="mx-auto mt-12 max-w-4xl">
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <StatCardDesktop
                  key={stat.value}
                  stat={stat}
                  index={i}
                  reduced={reduced}
                />
              ))}
            </div>
          </div>
        </div>

        {/* TABLET (md-lg): Single column centered - uses masonry cards */}
        <div className="hidden md:block lg:hidden">
          <div className="mx-auto mt-12 max-w-sm space-y-6">
            {stats.map((stat, i) => (
              <StatCardDesktop
                key={stat.value}
                stat={stat}
                index={i}
                reduced={reduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
