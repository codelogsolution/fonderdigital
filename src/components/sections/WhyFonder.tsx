"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Tilt3D from "@/components/motion/Tilt3D";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

const EASE = [0.16, 1, 0.3, 1] as const;

const CARDS: {
  num: string;
  title: string;
  copy: string;
  icon: LucideIcon;
}[] = [
  {
    num: "01",
    title: "Live Client Dashboard",
    copy: "Watch progress in real time. Track milestones, daily or weekly updates, and exactly where your project stands — no email ping-pong, no guesswork.",
    icon: Activity,
  },
  {
    num: "02",
    title: "1 Year of Post-Launch Support",
    copy: "We stick around after launch. Defects in the work we delivered are covered for 12 months. Most agencies are gone by the time you need fixes.",
    icon: ShieldCheck,
  },
  {
    num: "03",
    title: "AI-First Studio",
    copy: "Built for the AI era. We design intelligent systems from the start — not bolted onto old processes. Generative AI and automation are core to how we build.",
    icon: Sparkles,
  },
];

const TILES = [
  { label: "Updates today", value: "4", detail: "latest 12:40" },
  { label: "Billing left", value: "$68k", detail: "of $180k" },
  { label: "Progress", value: "68%", detail: "on schedule" },
];

const FEED = [
  "Design & systems — completed",
  "Build & integration — in progress",
];

function DashboardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotionSafe();

  return (
    <div
      ref={ref}
      className="relative flex h-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-[0_20px_48px_-28px_var(--primary-glow-strong)]"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent"
      />

      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border-subtle px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
            Project Dashboard
          </p>
          <p className="truncate text-sm font-bold text-foreground">
            Your project, live
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5">
          <span className="relative h-2 w-2 rounded-full bg-primary/40" aria-hidden>
            <span
              className={`absolute inset-0 rounded-full bg-primary/30 ${reduced ? "" : "animate-ping"}`}
            />
          </span>
          <span className="font-mono text-[10px] font-bold tracking-widest text-primary">
            Real-time
          </span>
        </span>
      </header>

      {/* Progress */}
      <div className="border-b border-border-subtle px-4 py-3">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
            Overall progress
          </span>
          <span className="font-mono text-sm font-extrabold tabular-nums text-foreground">
            68%
          </span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-foreground/10"
          role="progressbar"
          aria-valuenow={68}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <motion.div
            className="h-full rounded-full bg-linear-to-r from-primary to-accent-2"
            initial={reduced ? false : { width: 0 }}
            animate={inView ? { width: "68%" } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          />
        </div>
      </div>

      {/* Tiles */}
      <div className="grid grid-cols-3 gap-2 px-4 py-3">
        {TILES.map((t, i) => (
          <motion.div
            key={t.label}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.15 + i * 0.06, ease: EASE }}
            className="rounded-lg border border-border-subtle bg-background/50 p-2.5"
          >
            <p className="text-[9px] font-bold uppercase tracking-widest text-muted">
              {t.label}
            </p>
            <p className="mt-0.5 truncate text-sm font-extrabold text-foreground">
              {t.value}
            </p>
            <p className="text-[10px] text-muted">{t.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* Day-by-day feed */}
      <div className="flex-1 space-y-2 px-4 pb-4">
        {FEED.map((line, i) => (
          <motion.div
            key={line}
            initial={reduced ? false : { opacity: 0, x: 6 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.25, delay: 0.35 + i * 0.06, ease: EASE }}
            className="flex items-center gap-2 rounded-lg border border-border-subtle bg-background/40 px-3 py-2"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
              aria-hidden
            />
            <p className="truncate text-xs text-foreground/85">{line}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function WhyFonder() {
  return (
    <section
      id="why-fonder"
      aria-labelledby="why-fonder-heading"
      className="relative isolate overflow-hidden py-16 sm:py-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dots opacity-[0.06] mask-[radial-gradient(ellipse_at_center,black,transparent_72%)]" />
        <div className="absolute -left-16 top-1/4 h-40 w-40 rounded-full bg-primary/8 blur-[70px]" />
        <div className="absolute -right-12 bottom-0 h-32 w-32 rounded-full bg-accent-2/10 blur-[60px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-x-14">
          {/* LEFT — tagline + heading + 3 cards */}
          <div className="flex flex-col">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                <span aria-hidden className="h-px w-4 bg-primary/50" />
                Why Fonder Digital
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h2
                id="why-fonder-heading"
                className="mt-4 max-w-xl text-balance text-3xl font-extrabold leading-[1.15] tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl"
              >
                No black boxes.
                <span className="block bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text pb-1.5 text-transparent">
                  No disappearing acts.
                </span>
              </h2>
            </Reveal>

            <div className="mt-7 flex flex-1 flex-col gap-3">
              {CARDS.map(({ num, title, copy, icon: Icon }, i) => (
                <Reveal key={num} delay={0.1 + i * 0.05} className="flex-1">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_12px_30px_-18px_var(--primary-glow)]">
                    <span
                      aria-hidden
                      className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-linear-to-b from-primary to-accent-2 transition-transform duration-300 group-hover:scale-y-100"
                    />
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <h3 className="text-sm font-bold text-foreground">
                            {title}
                          </h3>
                          <span
                            aria-hidden
                            className="shrink-0 font-mono text-[10px] font-bold tracking-widest text-primary/40"
                          >
                            {num}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {copy}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* RIGHT — paragraph, then dashboard directly below it */}
          <div className="flex flex-col">
            <Reveal delay={0.1}>
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Most agencies send you a link at launch and fade out. We keep
                you in the loop from day one with a live client dashboard —
                track milestones, budgets, and daily or weekly updates in real
                time. And when we ship, we stay: every project includes one
                full year of post-launch support for defects in the work we
                delivered.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-6 flex flex-1">
              <div className="h-full w-full">
                <Tilt3D max={2} rounded="rounded-xl" className="h-full">
                  <DashboardPreview />
                </Tilt3D>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
