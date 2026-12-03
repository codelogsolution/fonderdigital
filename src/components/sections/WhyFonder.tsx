"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Flame,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import Tilt3D from "@/components/motion/Tilt3D";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const CARDS: {
  num: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  accent?: string;
}[] = [
  {
    num: "01",
    title: "Live client dashboard",
    copy: "Watch milestones, budget, and weekly tasks update in real time — no status-call theater, no email ping-pong.",
    icon: Activity,
    accent: "from-primary/20 to-transparent",
  },
  {
    num: "02",
    title: "1 year of post-launch support",
    copy: "Defects in what we ship are covered for 12 months. Most agencies vanish at launch. We don't.",
    icon: ShieldCheck,
    accent: "from-emerald-500/15 to-transparent",
  },
  {
    num: "03",
    title: "AI-first studio",
    copy: "Intelligent systems designed in from day one — not bolted onto old processes. Automation is core to how we build.",
    icon: Flame,
    accent: "from-accent-2/15 to-transparent",
  },
];

const MILESTONES = [
  { label: "Discovery", state: "done" },
  { label: "Design", state: "done" },
  { label: "Build", state: "current" },
  { label: "Launch", state: "upcoming" },
] as const;

const TASKS = [
  {
    label: "Checkout redesign",
    status: "Shipped · Tue",
    state: "completed",
  },
  {
    label: "Speed optimization",
    status: "Shipped · Thu",
    state: "completed",
  },
  {
    label: "API integration",
    status: "In review",
    state: "delayed",
  },
] as const;

function DashboardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotionSafe();

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-[0_28px_70px_-36px_var(--primary-glow-strong)]"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"
      />

      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-foreground">
            Your project dashboard
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <span className="font-mono text-[9px] font-semibold uppercase tracking-widest text-muted">
            Preview
          </span>
        </div>
      </div>

      {/* Milestones timeline */}
      <div className="border-b border-border-subtle px-5 py-3.5">
        <div className="flex items-center justify-between">
          {MILESTONES.map((m, i) => (
            <div
              key={m.label}
              className="flex flex-1 flex-col items-center gap-1.5 sm:flex-1"
            >
              <div className="flex w-full items-center">
                <span
                  className={cn(
                    "h-0.5 flex-1 rounded-full",
                    i === 0
                      ? "bg-transparent"
                      : m.state === "done"
                        ? "bg-primary"
                        : "bg-border-subtle",
                  )}
                />
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[8px] font-bold",
                    m.state === "done"
                      ? "border-primary bg-primary text-primary-foreground"
                      : m.state === "current"
                        ? "border-primary bg-background text-primary ring-2 ring-primary/20"
                        : "border-border-subtle bg-background text-muted",
                  )}
                >
                  {m.state === "done" ? "✓" : i + 1}
                </span>
                <span
                  className={cn(
                    "h-0.5 flex-1 rounded-full",
                    i === MILESTONES.length - 1
                      ? "bg-transparent"
                      : m.state === "done"
                        ? "bg-primary"
                        : "bg-border-subtle",
                  )}
                />
              </div>
              <span
                className={cn(
                  "text-[8px] font-bold uppercase tracking-widest sm:text-[9px]",
                  m.state === "current" ? "text-primary" : "text-muted",
                )}
              >
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Stat tiles: progress, budget, tasks */}
      <div className="grid grid-cols-3 gap-3 border-b border-border-subtle px-5 py-4">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35, delay: 0.15, ease: EASE }}
          className="rounded-xl border border-border-subtle bg-background/50 p-3"
        >
          <p className="text-[8px] font-bold uppercase tracking-widest text-muted">
            Progress
          </p>
          <p className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-foreground">
            68%
          </p>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-foreground/10">
            <motion.div
              className="h-full rounded-full bg-linear-to-r from-primary to-accent-2"
              initial={reduced ? false : { width: 0 }}
              animate={inView ? { width: "68%" } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            />
          </div>
          <p className="mt-1 text-[8px] text-muted">On schedule</p>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35, delay: 0.25, ease: EASE }}
          className="rounded-xl border border-border-subtle bg-background/50 p-3"
        >
          <p className="text-[8px] font-bold uppercase tracking-widest text-muted">
            Budget left
          </p>
          <p className="mt-0.5 font-mono text-lg font-extrabold tabular-nums text-foreground">
            $68k
          </p>
          <div className="mt-1.5 flex h-1 overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full w-[62%] rounded-l-full bg-primary" />
            <div className="h-full flex-1 bg-accent-2/40" />
          </div>
          <p className="mt-1 text-[8px] text-muted">of $180k total</p>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35, delay: 0.35, ease: EASE }}
          className="rounded-xl border border-border-subtle bg-background/50 p-3"
        >
          <p className="text-[8px] font-bold uppercase tracking-widest text-muted">
            Tasks this week
          </p>
          <div className="mt-0.5 flex items-baseline gap-1.5">
            <p className="font-mono text-lg font-extrabold tabular-nums text-foreground">
              5
            </p>
            <p className="font-mono text-[10px] font-bold text-muted">
              of 7 done
            </p>
          </div>
          <div
            className="relative mx-auto mt-1 h-7 w-7"
            role="img"
            aria-label="5 of 7 tasks complete"
          >
            <svg viewBox="0 0 28 28" className="h-7 w-7 -rotate-90">
              <circle
                cx="14"
                cy="14"
                r="11"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="3"
              />
              <motion.circle
                cx="14"
                cy="14"
                r="11"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="69.1"
                initial={reduced ? undefined : { strokeDashoffset: 69.1 }}
                animate={inView ? { strokeDashoffset: 69.1 * 0.2857 } : {}}
                transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Last week's tasks */}
      <div className="border-b border-border-subtle px-5 py-4">
        <div className="mb-2.5 flex items-center justify-between">
          <p className="text-[9px] font-bold uppercase tracking-widest text-muted">
            Last week
          </p>
          <p className="font-mono text-[9px] font-semibold text-muted">
            3 of 3 closed
          </p>
        </div>
        <ul className="space-y-1.5">
          {TASKS.map((task, i) => (
            <motion.li
              key={task.label}
              initial={reduced ? false : { opacity: 0, x: 6 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.25, delay: 0.4 + i * 0.06, ease: EASE }}
              className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-background/40 px-3 py-2"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[8px] font-bold",
                    task.state === "completed"
                      ? "bg-emerald-500/15 text-emerald-600"
                      : "bg-amber-500/15 text-amber-600",
                  )}
                  aria-hidden
                >
                  {task.state === "completed" ? "✓" : "…"}
                </span>
                <span className="truncate text-xs font-medium text-foreground/90">
                  {task.label}
                </span>
              </span>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold",
                  task.state === "completed"
                    ? "bg-emerald-500/12 text-emerald-600"
                    : "bg-amber-500/12 text-amber-600",
                )}
              >
                {task.status}
              </span>
            </motion.li>
          ))}
        </ul>
        {/* Real delay reason */}
        <div className="mt-2.5 flex items-start gap-2.5 rounded-lg border border-amber-500/25 bg-amber-500/8 px-3 py-2.5">
          <span
            className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
            aria-hidden
          />
          <p className="text-[11px] leading-relaxed text-foreground/80">
            <span className="font-semibold text-foreground">
              1-day delay on API integration
            </span>{" "}
            — time went to payment-provider sandbox QA. Logged, explained, and
            tracked here.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3">
        <p className="text-center text-[10px] text-muted">
          You see your real project like this — daily, without asking.
        </p>
        <p className="mt-2.5 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 rounded-full px-3 py-1.5"
          >
            View your dashboard
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </p>
      </div>
    </div>
  );
}

export default function WhyFonder() {
  return (
    <section
      id="why-fonder"
      aria-labelledby="why-fonder-heading"
      className="relative isolate overflow-hidden py-10 sm:py-14 lg:py-18"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dots opacity-[0.06] mask-[radial-gradient(ellipse_at_center,black,transparent_72%)]" />
        <div className="absolute -left-16 top-1/4 h-40 w-40 rounded-full bg-primary/8 blur-[70px]" />
        <div className="absolute -right-12 bottom-0 h-32 w-32 rounded-full bg-accent-2/10 blur-[60px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header — tagline + heading left, paragraph + CTA right */}
        <div className="grid grid-cols-1 gap-6 border-border-subtle pb-2 lg:grid-cols-2 lg:items-end lg:gap-x-16">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden className="h-px w-7 bg-primary/55" />
                Why Fonder Digital
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="why-fonder-heading"
                className="mt-4 text-balance text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl"
              >
                No black boxes.
                <span className="block bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text pb-1 text-transparent">
                  No disappearing acts.
                </span>
              </h2>
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                Most agencies send you a link at launch and fade out. We keep
                you in the loop from day one — a live dashboard where you can
                track progress, budget, and every task, week by week. When
                something slips, you see the real reason and where the time
                went.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <a
                href="/work"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
              >
                Explore our work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>
        </div>

        {/* Three highlighted value cards — stacked vertical editorial rows */}
        <div className="relative z-10 mt-10 overflow-hidden rounded-3xl border border-border-subtle bg-surface">
          {CARDS.map(({ num, title, copy, icon: Icon }, i) => (
            <Reveal key={num} delay={0.1 + i * 0.08}>
              <article
                className={cn(
                  "group relative flex flex-col gap-5 p-6 transition-colors duration-300 hover:bg-primary/[0.04] sm:flex-row sm:items-center sm:gap-8 sm:p-8",
                  i > 0 && "border-t border-border-subtle",
                )}
              >
                {/* Left rail: number + icon */}
                <div className="flex shrink-0 items-center gap-5 sm:w-44 sm:flex-col sm:items-start sm:gap-4">
                  <span className="font-mono text-4xl font-black leading-none tracking-tight text-primary/20 transition-colors duration-300 group-hover:text-primary sm:text-5xl">
                    {num}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/15 bg-primary/5 text-primary transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                </div>

                {/* Middle: title + copy */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                    {copy}
                  </p>
                </div>

                {/* Right: hover arrow */}
                <span
                  aria-hidden
                  className="hidden h-10 w-10 shrink-0 -translate-x-2 items-center justify-center rounded-full border border-border-subtle text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:border-primary/40 group-hover:text-primary group-hover:opacity-100 sm:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Dashboard — below the cards, with its own heading */}
        <Reveal delay={0.2}>
          <div className="relative mt-12">
            {/* Tilted ghost wordmark — sits in the gap between the cards
                and the dashboard, peeks out behind the sparse top area
                as a faint background layer */}
            <p
              aria-hidden
              className="top-4 pointer-events-none absolute left-1/2 z-0 -translate-x-1/2 rotate-[-10deg] select-none whitespace-nowrap text-4xl font-black uppercase leading-none tracking-[0.16em] text-transparent sm:text-5xl lg:text-7xl"
              style={{ WebkitTextStroke: "1px var(--border-subtle)" }}
            >
              Why Fonder Digital?
            </p>

            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <h3 className="text-balance text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Your work, tracked{" "}
                <span className="text-primary">in the open</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Progress, budget, and last week&apos;s tasks — with real reasons
                when something slips. No meetings required.
              </p>
            </div>
            <div className="relative z-10 mx-auto mt-7 w-full max-w-175">
              <Tilt3D max={2} rounded="rounded-2xl" className="w-full">
                <DashboardPreview />
              </Tilt3D>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
