"use client";

import Reveal from "@/components/motion/Reveal";
import { technologyDeepDives } from "@/config/site";
import TechIcon from "@/components/ui/TechIcon";

export default function TechnologyDeepDive() {
  return (
    <section
      aria-labelledby="deep-dive-heading"
      className="relative isolate overflow-hidden py-9 sm:py-9 lg:py-12.5"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-25 mask-[linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -right-48 top-1/4 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden className="h-px w-7 bg-primary/55" />
            Inside the stack
          </span>
          <h2
            id="deep-dive-heading"
            className="mt-4 max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            How each of these earns its{" "}
            <span className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-transparent">
              place in our work.
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Not a logo wall — a working note on how we actually use each piece
            of the stack, from the first sketch to the system your team runs.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-6">
          {technologyDeepDives.map((tech, index) => {
            const reverse = index % 2 === 1;
            return (
              <Reveal
                key={tech.name}
                delay={(index % 2) * 0.08}
                className="h-full"
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface/70 transition-[border-color,background-color] duration-300 hover:border-primary/40 hover:bg-surface sm:p-7 ${
                    index % 4 === 1 || index % 4 === 2
                      ? "sm:-translate-y-6"
                      : ""
                  }`}
                >
                  {/* Top section — TechIcon badge */}
                  <div className="relative aspect-16/7 overflow-hidden sm:aspect-16/7">
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-surface/80 flex items-center justify-center"
                    >
                      <TechIcon name={tech.name} size="md" />
                    </div>
                    <div
                      className={`absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 ${
                        reverse ? "flex-row-reverse" : ""
                      }`}
                    >
                      <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                        {String(index + 1).padStart(2, "0")} ·{" "}
                        {tech.role.split(" ").slice(0, 3).join(" ")}…
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-black/45 text-white shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                        <TechIcon name={tech.name} size="sm" aria-hidden />
                      </span>
                    </div>
                  </div>

                  {/* Bottom ~70% — content */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                      {tech.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {tech.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {tech.how}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {tech.seenIn.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-border-subtle bg-background/80 px-2.5 py-1 text-[11px] font-semibold text-foreground/80 transition-colors duration-200 group-hover:border-primary/25"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
