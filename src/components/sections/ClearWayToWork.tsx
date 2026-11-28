"use client";

import Reveal from "@/components/motion/Reveal";
import { ScrollJourney, phases } from "@/components/sections/StickyProcess";

export default function ClearWayToWork() {
  return (
    <section
      id="clear-way-to-work"
      aria-labelledby="clear-way-heading"
      className="relative isolate overflow-x-clip border-y border-border-subtle py-6 sm:py-8 lg:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-mesh opacity-80" />
        <div className="absolute -left-48 top-1/3 h-120 w-120 rounded-full bg-primary/8 blur-[100px]" />
        <div className="absolute -right-48 bottom-0 h-104 w-104 rounded-full bg-primary/[0.07] blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 border-border-subtle pb-1 sm:flex-row sm:items-end sm:justify-between sm:pb-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
                A clear way to work
              </span>
              <h2
                id="clear-way-heading"
                className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
              >
                From first brief to&nbsp;
                <span className="text-gradient">a better launch.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
              From discovery and approved scope through iterative delivery,
              quality checks, and launch handoff, each phase has clear
              checkpoints and reviewable outcomes.
            </p>
          </div>
        </Reveal>

        <div className="mt-4 sm:mt-5 lg:mt-7">
          <ScrollJourney />

          <div className="process-flow space-y-4 lg:hidden motion-reduce:block">
            {phases.map((phase: typeof phases[0], index: number) => (
              <Reveal key={phase.name} delay={index * 0.04}>
                <article className="rounded-2xl border border-border-subtle bg-surface/70 p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <phase.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                        Step 0{index + 1}
                      </p>
                      <h3 className="text-sm font-bold text-foreground">
                        {phase.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 font-semibold text-foreground">
                    {phase.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {phase.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-7 hidden flex-wrap items-center justify-between gap-x-8 gap-y-3 border-border-subtle pt-5 sm:flex">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Strategy <span className="px-2 text-primary">→</span> Design &
              build <span className="px-2 text-primary">→</span> Launch &
              learn
            </p>
            <p className="text-xs text-muted">
              Clear checkpoints. Thoughtful delivery. No mystery handoffs.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}