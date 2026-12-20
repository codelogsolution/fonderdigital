"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import type { CSSProperties, ReactElement } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const CARDS = [
  {
    num: "01",
    title: "Live client dashboard",
    copy: "Watch milestones, budget, and weekly tasks update in real time — no status-call theater, no email ping-pong.",
    bgImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    bgAlt: "Real-time analytics and tracking dashboard",
  },
  {
    num: "02",
    title: "1 year of post-launch support",
    copy: "Defects in what we ship are covered for 12 months. Most agencies vanish at launch. We don't.",
    bgImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    bgAlt: "Enterprise server infrastructure and monitoring room",
  },
  {
    num: "03",
    title: "AI-first studio",
    copy: "Intelligent systems designed in from day one — not bolted onto old processes. Automation is core to how we build.",
    bgImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    bgAlt: "Advanced AI and neural network visualization",
  },
] as const;

function DashboardVisual() {
  const tasks = [
    { label: "Checkout redesign", status: "Shipped · Tue", done: true },
    { label: "Speed optimization", status: "Shipped · Thu", done: true },
    { label: "API integration", status: "In review", done: false },
  ];

  return (
    <div className="w-full h-full p-4 sm:p-7 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
          Sprint 14 · Q3
        </span>
        <span className="flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-primary">
            Live
          </span>
        </span>
      </div>

      <div className="space-y-2 py-2">
        {tasks.map((t) => (
          <div
            key={t.label}
            className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-background/90 px-3 py-2.5 backdrop-blur-md shadow-xs"
          >
            <span className="min-w-0 truncate text-[11px] font-medium text-muted-accessible">
              {t.label}
            </span>
            <span
              className={cn(
                "shrink-0 rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider",
                t.done
                  ? "bg-primary/10 text-primary"
                  : "bg-accent-2/15 text-accent-2",
              )}
            >
              {t.status}
            </span>
          </div>
        ))}
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[9px] font-bold uppercase tracking-widest text-muted">
            Week 5 of 8
          </span>
          <span className="font-mono text-[11px] font-extrabold text-primary">
            68%
          </span>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full",
                i < 4
                  ? "bg-primary"
                  : i === 4
                    ? "bg-primary/60"
                    : "bg-foreground/10",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SupportVisual() {
  const stops = [
    { mark: "Day 0", label: "Launch" },
    { mark: "+3 mo", label: "Stability" },
    { mark: "+6 mo", label: "Audit" },
    { mark: "+12 mo", label: "Support" },
  ];

  return (
    <div className="w-full h-full p-5 sm:p-7 flex flex-col items-center justify-center gap-6">
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-4xl font-black tracking-tight text-foreground sm:text-5xl">
          12
          <span className="ml-1 font-sans text-base font-bold text-primary">
            months
          </span>
        </span>
        <span className="h-px w-8 bg-border-subtle" />
        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
          Included. Free.
        </span>
      </div>

      <div className="w-full max-w-xs">
        <div className="relative mb-3 h-1.5 rounded-full bg-foreground/10">
          <div className="absolute inset-y-0 left-0 w-3/4 rounded-full bg-linear-to-r from-primary to-accent-2" />
          <span className="absolute left-[75%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-surface" />
        </div>
        <div className="flex justify-between">
          {stops.map((s) => (
            <div key={s.mark} className="flex flex-col items-center gap-0.5">
              <span className="font-mono text-[9px] font-bold text-muted">
                {s.mark}
              </span>
              <span className="text-[8px] text-muted/70">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
          <svg
            className="h-3 w-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </span>
        <p className="text-[11px] text-muted">
          <span className="font-semibold text-foreground">
            Defects fixed. Free.
          </span>{" "}
          For a full year after launch.
        </p>
      </div>
    </div>
  );
}

function AIVisual() {
  const steps = [
    { label: "Brief", done: true },
    { label: "Build", done: true },
    { label: "Ship", done: false },
  ];

  return (
    <div className="w-full h-full p-5 sm:p-7 flex flex-col items-center justify-center gap-6">
      <div className="relative w-full max-w-60">
        <div
          aria-hidden
          className="absolute left-[16.5%] right-[16.5%] top-4.5 h-0.5 rounded-full bg-linear-to-r from-primary/30 via-accent-2/50 to-primary/30"
        />
        <div className="flex items-center justify-between">
          {steps.map((s) => (
            <div
              key={s.label}
              className="relative z-10 flex flex-1 flex-col items-center"
            >
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border text-[9px] font-bold shadow-[0_6px_14px_-6px_rgba(0,0,0,0.25)]",
                  s.done
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-dashed border-accent-2 bg-surface text-accent-2",
                )}
              >
                {s.done ? (
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  "wait..."
                )}
              </span>
              <span className="mt-1.5 text-[8px] font-bold uppercase tracking-widest text-muted">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-mono text-xl font-extrabold text-foreground">
          38%
        </span>
        <p className="text-[10px] leading-tight text-muted">
          average delivery speed-up on
          <br />
          <span className="font-semibold text-foreground">
            AI-assisted builds
          </span>
        </p>
      </div>
    </div>
  );
}

const VISUALS: Record<string, () => ReactElement> = {
  "01": DashboardVisual,
  "02": SupportVisual,
  "03": AIVisual,
};

const CARD_ACCENT: Record<string, string> = {
  "01": "from-primary via-accent-2 to-transparent",
  "02": "from-transparent via-accent-2 to-primary",
  "03": "from-accent-2 via-primary to-transparent",
};

const STICK_BASE = 72;
const STICK_STEP = 44;

function ValueCard({
  num,
  title,
  copy,
  bgImage,
  bgAlt,
  Visual,
}: {
  num: string;
  title: string;
  copy: string;
  bgImage: string;
  bgAlt: string;
  Visual: () => ReactElement;
}) {
  return (
    <motion.div
      className="group flex h-full flex-col transition-transform duration-300 hover:-translate-y-1"
      whileHover={{ y: -4 }}
      whileTap={{ y: 0 }}
    >
      <div className="relative flex h-full flex-col rounded-3xl bg-surface overflow-hidden transition-all duration-300 group-hover:shadow-[0_30px_70px_-28px_var(--primary-glow-strong)]">
        <span
          aria-hidden
          className={`absolute inset-x-0 top-0 z-40 h-0.5 bg-linear-to-r lg:hidden ${CARD_ACCENT[num]}`}
        />
        <div
          className="whyfonder-visual-scope relative z-30 -mb-1 h-[40%] min-h-50 sm:min-h-60 overflow-hidden shrink-0 bg-(--card-visual-bg)"
          style={{ color: "var(--card-visual-ink)" }}
        >
          <div
            aria-hidden
            className="absolute inset-0 z-0 bg-linear-to-br from-(--card-visual-bg) to-(--card-visual-chip)/20"
          />
          <div className="absolute inset-0 z-10">
            <Visual />
          </div>
          <div className="absolute inset-0 z-0 overflow-hidden">
            <Image
              src={bgImage}
              alt={bgAlt}
              fill
              sizes="(min-width:1024px) 33vw, 100vw"
              loading="eager"
              quality={70}
              className="object-cover scale-105 opacity-10 group-hover:opacity-30 group-hover:scale-100 transition-all duration-700 ease-[0.16,1,0.3,1]"
            />
            <div className="absolute inset-0 bg-(--card-visual-bg)/80 group-hover:opacity-60 transition-opacity duration-500" />
          </div>
        </div>

        <div className="relative flex-1 flex flex-col p-6 sm:p-8 lg:p-8 lg:min-h-75">
          <span
            aria-hidden
            className="whyfonder-running-border pointer-events-none absolute inset-0 z-20 hidden rounded-b-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"
          />
          <span
            aria-hidden
            className="absolute inset-0 z-20 rounded-b-3xl border-x border-b border-primary/40 lg:hidden"
          />

          <div className="flex items-center justify-between">
            <span className="font-mono text-3xl font-black leading-none text-primary/10 transition-colors duration-300 group-hover:text-primary-glow">
              {num}
            </span>
            <div className="w-10 h-px bg-linear-to-r from-primary/30 via-primary to-transparent rounded-full" />
          </div>
          <h3 className="mt-5 text-xl sm:text-2xl font-extrabold tracking-tight text-foreground leading-tight">
            {title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted flex-1">
            {copy}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function WhyFonder() {
  return (
    <section
      id="why-fonder"
      aria-labelledby="why-fonder-heading"
      className="relative isolate py-9 sm:py-20 lg:py-12.5"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-dots opacity-[0.06] mask-[radial-gradient(ellipse_at_center,black,transparent_72%)]" />
        <div className="absolute -left-16 top-1/4 h-40 w-40 rounded-full bg-primary/8 blur-[70px]" />
        <div className="absolute -right-12 bottom-0 h-32 w-32 rounded-full bg-accent-2/10 blur-[60px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                <span className="format-none block bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text pb-1 text-transparent">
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
          </div>
        </div>

        <div className="relative mx-auto mt-12 max-w-5xl">
          <p
            aria-hidden
            className="-top-11 sm:-top-13 lg:-top-29 pointer-events-none absolute left-1/2 z-0 -translate-x-1/2 rotate-[-8deg] select-none whitespace-nowrap text-2xl font-black uppercase leading-none tracking-[0.16em] text-transparent sm:text-5xl lg:text-7xl"
            style={{ WebkitTextStroke: "1.5px var(--border-subtle)" }}
          >
            Why Fonder Digital?
          </p>
          <div className="relative z-10 space-y-6 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {CARDS.map((card, i) => (
              <Reveal
                key={card.num}
                delay={0.1 + i * 0.1}
                className="whyfonder-stack-card"
                style={
                  {
                    "--sticker-top": `${STICK_BASE + i * STICK_STEP}px`,
                    "--sticker-z": 50 + i,
                  } as CSSProperties
                }
              >
                <ValueCard
                  num={card.num}
                  title={card.title}
                  copy={card.copy}
                  bgImage={card.bgImage}
                  bgAlt={card.bgAlt}
                  Visual={VISUALS[card.num as keyof typeof VISUALS]}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
