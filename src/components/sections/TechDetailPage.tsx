"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import TechIcon from "@/components/ui/TechIcon";
import Reveal from "@/components/motion/Reveal";
import {
  getTechDetail,
  techDetails,
  techDetailSlugs,
  type TechDetail,
} from "@/config/technologies";
import { cn } from "@/lib/utils";

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border-subtle">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="text-base font-bold text-foreground">{q}</span>
        <ChevronDown
          aria-hidden
          className={cn(
            "h-5 w-5 shrink-0 text-primary transition-transform duration-300",
            open && "rotate-180",
          )}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="pb-4 text-sm leading-relaxed text-muted">{a}</p>
      </motion.div>
    </div>
  );
}

export default function TechDetailPage({ slug }: { slug: string }) {
  const tech = getTechDetail(slug);
  if (!tech) return null;

  const prev = (() => {
    const i = techDetailSlugs.indexOf(slug);
    return techDetails[
      (i - 1 + techDetailSlugs.length) % techDetailSlugs.length
    ];
  })();
  const next = (() => {
    const i = techDetailSlugs.indexOf(slug);
    return techDetails[(i + 1) % techDetailSlugs.length];
  })();
  const related = tech.related
    .map((s) => getTechDetail(s))
    .filter(Boolean) as TechDetail[];

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-28 pb-9 sm:pt-28 sm:pb-12 lg:pt-38 lg:pb-12.5">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid opacity-35 mask-[linear-gradient(to_bottom,black,transparent_85%)]" />
          <div className="absolute -right-40 top-8 h-112 w-md rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
            <Link href="/technology" className="hover:text-primary">
              Technology
            </Link>
            <span className="mx-2">/</span>
            <span className="text-primary">{tech.category}</span>
          </p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <Reveal direction="left">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border-subtle bg-surface shadow-sm">
                  <TechIcon name={tech.icon} size="lg" />
                </span>
                <div>
                  <h1 className="text-balance text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                    {tech.name}
                  </h1>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    {tech.category}
                  </p>
                </div>
              </div>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                {tech.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Start a project
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-background/70 px-5 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  See it in our work
                </Link>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.08}>
              <div className="rounded-2xl border border-border-subtle bg-surface/70 p-5 backdrop-blur-sm sm:p-6">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary">
                  Used for
                </p>
                <ul className="mt-3 space-y-2">
                  {tech.usedFor.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <Check
                        aria-hidden
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                        strokeWidth={3}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What it is */}
      <section className="border-y border-border-subtle bg-surface/40 py-9 sm:py-9 lg:py-12.5">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal direction="left">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <Sparkles aria-hidden className="h-4 w-4" />
              What {tech.name} is
            </div>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {tech.whatItIs}
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <CircleHelp aria-hidden className="h-4 w-4" />
              Where it fits
            </div>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {tech.usedFor.join(" · ")}. We choose it against the product, the
              data, and the team that will keep it running — not because it is
              fashionable.
            </p>
          </Reveal>
        </div>
      </section>

      {/* How we use it — personal explanation */}
      <section className="py-9 sm:py-9 lg:py-12.5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <Workflow aria-hidden className="h-4 w-4" />
                How Fonder Digital uses {tech.name}
              </div>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
                A working choice, not a logo.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {tech.howWeUse}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Implementation flow */}
      <section className="border-y border-border-subtle bg-surface/40 py-9 sm:py-9 lg:py-12.5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span aria-hidden className="h-px w-7 bg-primary/55" />
              {tech.name} implementation flow
            </div>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
              From first commit to production.
            </h2>
          </Reveal>
          <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
            {tech.flow.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="h-full">
                <li className="group relative flex h-full flex-col rounded-2xl border border-border-subtle bg-background/85 p-5 transition-colors duration-300 hover:border-primary/40">
                  <span className="font-mono text-[11px] font-bold tracking-widest text-primary">
                    {s.step}
                  </span>
                  <p className="mt-3 text-base font-extrabold text-foreground">
                    {s.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.detail}
                  </p>
                  {i < tech.flow.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-primary/25 lg:block"
                    />
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-9 sm:py-9 lg:py-12.5">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
          <Reveal direction="left">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              FAQ
            </div>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight">
              Straight answers on {tech.name}.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              The questions clients ask us most about this technology, answered
              the way we would answer them on a call.
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.08}>
            <div>
              {tech.faqs.map((f) => (
                <FaqItem key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related tech */}
      {related.length > 0 && (
        <section className="border-t border-border-subtle py-9 sm:py-9 lg:py-12.5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Often paired with
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/technologies/${r.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface px-4 py-3 transition-colors duration-200 hover:border-primary/40"
                  >
                    <TechIcon name={r.icon} size="sm" />
                    <span className="text-sm font-bold text-foreground group-hover:text-primary">
                      {r.name}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-4 w-4 text-muted transition-colors group-hover:text-primary"
                    />
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Prev / next */}
      <nav
        aria-label="Technology navigation"
        className="border-t border-border-subtle bg-surface/40"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href={`/technologies/${prev.slug}`}
            className="group flex min-w-0 items-center gap-3"
          >
            <span className="shrink-0 text-xs font-bold uppercase tracking-widest text-muted">
              ← {prev.category}
            </span>
            <span className="truncate text-sm font-bold text-foreground transition-colors group-hover:text-primary">
              {prev.name}
            </span>
          </Link>
          <Link
            href="/technology"
            className="shrink-0 text-xs font-bold text-muted hover:text-primary"
          >
            All technologies
          </Link>
          <Link
            href={`/technologies/${next.slug}`}
            className="group flex min-w-0 items-center justify-end gap-3 text-right"
          >
            <span className="shrink-0 text-xs font-bold uppercase tracking-widest text-muted">
              {next.category} →
            </span>
            <span className="truncate text-sm font-bold text-foreground transition-colors group-hover:text-primary">
              {next.name}
            </span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
