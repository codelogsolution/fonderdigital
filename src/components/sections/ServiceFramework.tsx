"use client";

import Image from "next/image";
import {
  Wrench,
  Check,
  Compass,
  Palette,
  Code2,
  Cloud,
  Search,
  Boxes,
  Gauge,
  Rocket,
  Target,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { getServiceFramework, type ServiceFramework } from "@/config/site";
import Reveal from "@/components/motion/Reveal";

const lensIcons: Record<string, LucideIcon> = {
  compass: Compass,
  palette: Palette,
  code: Code2,
  cloud: Cloud,
};

const stepIcons: Record<string, LucideIcon> = {
  "1": Search,
  "2": Boxes,
  "3": Code2,
  "4": Gauge,
  "5": Rocket,
};

function TechStackStrip({ framework }: { framework: ServiceFramework }) {
  return (
    <section aria-label="Technology stack" className="relative py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-background/70 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:gap-6 sm:p-6">
            <div className="flex shrink-0 items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <Wrench className="h-5 w-5" aria-hidden />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                The stack we reach for
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {framework.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border-subtle bg-surface/80 px-3 py-1.5 text-xs font-semibold text-foreground/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FrameworkLenses({ framework }: { framework: ServiceFramework }) {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-30 mask-[linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -right-48 top-16 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden className="h-px w-7 bg-primary/55" />
            {framework.eyebrow}
          </span>
          <h2 className="mt-4 max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            {framework.heading}{" "}
            <span className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-transparent">
              {framework.headingAccent}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {framework.lede}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-3 lg:gap-8">
          {framework.lenses.map((lens, index) => {
            const Icon = lensIcons[lens.icon] ?? Wrench;
            return (
              <Reveal key={lens.title} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface/70 p-7 transition-all duration-300 hover:border-primary/40 hover:shadow-2xl sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/70">
                      {lens.label}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-transform group-hover:-translate-y-1">
                      <span className="h-5 w-5" aria-hidden>
                        <Icon />
                      </span>
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-tight">
                    {lens.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {lens.description}
                  </p>
                  <ol className="mt-8 space-y-2.5">
                    {lens.items.map((item, itemIndex) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background/50 px-4 py-3 text-sm font-semibold text-foreground/85 transition-colors group-hover:border-primary/20"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                          {String(itemIndex + 1).padStart(2, "0")}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DeliveryFlow({ framework }: { framework: ServiceFramework }) {
  const steps = framework.flow;
  const count = steps.length;
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % count);
    }, 2400);
    return () => clearInterval(interval);
  }, [count]);

  // A step is "done" once the cycle has moved past it.
  const isDone = (index: number) => index < activeStep;
  // Fill fraction of the connector line: completed segments + the in-progress one.
  const progress = activeStep / count;

  const StepIcon = (id: string) => stepIcons[id] ?? Target;

  return (
    <section className="relative isolate overflow-hidden border-y border-border-subtle bg-surface/40 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/8 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              How it moves
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Our delivery flow
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-md text-base leading-relaxed text-muted">
              A connected delivery cycle from first discovery to production
              release — modeled after the highest agency standards.
            </p>
          </Reveal>
        </div>

        <div className="relative">
          {/* Connector line: base track + an animated fill that grows step by step */}
          <div className="absolute left-0 top-7 hidden h-0.5 w-full overflow-hidden rounded bg-border-subtle lg:block">
            <motion.div
              className="h-full w-full bg-linear-to-r from-primary to-accent-2"
              initial={false}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          </div>

          <div
            className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5"
            style={{
              gridTemplateColumns: `repeat(${Math.min(count, 5)}, minmax(0, 1fr))`,
            }}
          >
            {steps.map((step, index) => {
              const Icon = StepIcon(step.id);
              const active = activeStep === index;
              const done = isDone(index);

              return (
                <Reveal
                  key={step.label}
                  delay={index * 0.12}
                  className="h-full"
                >
                  <div className="group relative flex flex-col items-center text-center">
                    {/* Node marker that sits on the connector line */}
                    <motion.div
                      initial={false}
                      animate={{
                        scale: active ? 1.08 : 1,
                      }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border-2 bg-background shadow-lg transition-colors duration-500 ${
                        active
                          ? "border-primary shadow-[0_0_0_6px_var(--primary-glow)]"
                          : done
                            ? "border-primary/50 shadow-[0_0_0_4px_var(--primary-glow)]"
                            : "border-border-subtle"
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        {done ? (
                          <motion.div
                            key="check"
                            initial={{ scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.4, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Check
                              className="h-6 w-6 text-primary"
                              strokeWidth={3}
                            />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="icon"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{
                              scale: 1,
                              opacity: active ? 1 : 0.75,
                            }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Icon
                              className={`h-6 w-6 ${active ? "text-primary" : "text-muted"}`}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>

                    {/* Card body */}
                    <div className="mt-6 w-full">
                      <div
                        className={`mx-auto max-w-60 rounded-2xl border p-5 transition-all duration-500 ${
                          active
                            ? "border-primary/40 bg-surface shadow-[0_18px_40px_-18px_var(--primary-glow)] -translate-y-0.5"
                            : "border-border-subtle bg-surface/60"
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <span
                            className={`text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                              active ? "text-primary" : "text-primary/50"
                            }`}
                          >
                            {step.label}
                          </span>
                          {done && (
                            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
                              done
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 text-base font-bold leading-snug text-foreground">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted/80">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Live status readout */}
          <div className="mt-14 flex justify-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-border-subtle bg-surface/80 px-5 py-2.5 text-sm backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full ${
                    activeStep > 0
                      ? "animate-ping bg-primary/60"
                      : "bg-primary/40"
                  }`}
                />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
              </span>
              <span className="font-semibold text-foreground">
                Step {activeStep + 1} of {count}
              </span>
              <span className="text-muted">
                · {steps[activeStep].label} in progress
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StrategyNotes({ framework }: { framework: ServiceFramework }) {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-48 top-1/3 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden className="h-px w-7 bg-primary/55" />
            Working principles
          </span>
          <h2 className="mt-4 max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            The principles behind{" "}
            <span className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-transparent">
              the work.
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-6">
          {framework.notes.map((note, index) => (
            <Reveal key={note.title} delay={index * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface/70 transition-colors duration-300 hover:border-primary/40">
                <div className="relative aspect-video overflow-hidden sm:aspect-21/9">
                  <Image
                    src={note.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md sm:left-5 sm:top-5">
                    {note.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {note.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServiceFramework({ slug }: { slug: string }) {
  const framework = getServiceFramework(slug);
  if (!framework) return null;

  return (
    <>
      <FrameworkLenses framework={framework} />
      <TechStackStrip framework={framework} />
      <DeliveryFlow framework={framework} />
      <StrategyNotes framework={framework} />
    </>
  );
}
