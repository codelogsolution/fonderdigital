"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Layers,
  ListChecks,
  Wrench,
} from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import type { CaseStudy } from "@/config/site";

type CaseStudyDetailProps = {
  study: CaseStudy;
  prev?: CaseStudy;
  next?: CaseStudy;
};

function InfoTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border-subtle bg-surface/70 p-4 sm:p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
        {label}
      </p>
      <p className="mt-1.5 text-sm font-bold text-foreground sm:text-base">
        {value}
      </p>
    </div>
  );
}

export default function CaseStudyDetail({
  study,
  prev,
  next,
}: CaseStudyDetailProps) {
  const images = study.gallery?.length
    ? study.gallery
    : study.thumbnail
      ? [study.thumbnail]
      : [];

  return (
    <>
      {/* Case header */}
      <section className="relative isolate overflow-hidden py-9 sm:py-9 lg:py-12.5">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-muted transition-colors hover:text-primary"
            >
              <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
              Back to our work
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-primary/30 bg-primary/8 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  {study.industry}
                </span>
                <span className="text-xs font-semibold text-muted">
                  {study.client} · {study.period}
                </span>
              </div>
              <h1 className="mt-5 text-balance text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
                {study.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {study.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Visit live product
                    <ExternalLink aria-hidden className="h-4 w-4" />
                  </a>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-3 text-sm font-bold text-foreground/80 transition-all hover:border-primary/50 hover:bg-primary/5"
                >
                  Start a similar project
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.1}>
              <div className="grid grid-cols-2 gap-3">
                <InfoTile label="Client" value={study.client} />
                <InfoTile label="Timeline" value={study.period} />
                <div className="col-span-2 rounded-2xl border border-border-subtle bg-surface/70 p-4 sm:p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                    Engagement
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {study.services.slice(0, 5).map((service) => (
                      <span
                        key={service}
                        className="rounded-full border border-border-subtle bg-background/80 px-2.5 py-1 text-[10px] font-semibold text-foreground/80"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Gallery */}
          {images.length > 0 && (
            <Reveal delay={0.12}>
              <div
                className={`mt-12 grid gap-4 ${
                  images.length > 1 ? "sm:grid-cols-2" : ""
                }`}
              >
                {images.slice(0, 2).map((src, i) => (
                  <div
                    key={src + i}
                    className={`relative overflow-hidden rounded-3xl border border-border-subtle bg-surface/50 ${
                      images.length === 1
                        ? "aspect-video"
                        : "aspect-video sm:aspect-4/3"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${study.title} — screen ${i + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      style={{ width: "100%", height: "100%" }}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                      {i === 0 ? "Product view" : "In the details"}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Metrics */}
      {study.metrics.length > 0 && (
        <section className="relative border-y border-border-subtle bg-surface/40 py-9 sm:py-9 lg:py-12.5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                What it delivered
              </p>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {study.metrics.map((metric, index) => (
                <Reveal key={metric.label} delay={index * 0.06}>
                  <div className="rounded-2xl border border-border-subtle bg-background/80 p-5 text-center sm:p-6">
                    <p className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      {metric.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What was built + stack */}
      <section className="relative isolate overflow-hidden py-9 sm:py-9 lg:py-12.5">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-48 top-1/3 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
        </div>
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <ListChecks className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                What was built
              </h2>
            </div>
            {(study.features ?? []).length > 0 ? (
              <ul className="mt-7 space-y-2.5">
                {(study.features ?? []).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface/70 px-4 py-3 text-sm leading-relaxed text-foreground/85"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-sm leading-relaxed text-muted">
                The scope is defined by the services listed above — tell us more
                on a call.
              </p>
            )}
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <Wrench className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Stack
              </h2>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {(study.techStack ?? []).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border-subtle bg-surface/80 px-3.5 py-2 text-xs font-semibold text-foreground/85"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-border-subtle bg-surface/70 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <Layers className="h-4 w-4" aria-hidden />
                </span>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  Services in scope
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {study.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Prev / next */}
      {(prev || next) && (
        <section className="border-t border-border-subtle py-9 sm:py-9 lg:py-12.5">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            {prev ? (
              <Link
                href={`/case-studies/${prev.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface/70 p-4 transition-colors hover:border-primary/40 sm:p-5"
              >
                <ArrowLeft
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:-translate-x-0.5"
                />
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Previous case
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    {prev.title}
                  </span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/case-studies/${next.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface/70 p-4 text-right transition-colors hover:border-primary/40 sm:p-5"
              >
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Next case
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    {next.title}
                  </span>
                </span>
                <ArrowLeft
                  aria-hidden
                  className="h-4 w-4 shrink-0 rotate-180 text-primary transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            ) : (
              <span />
            )}
          </div>
        </section>
      )}
    </>
  );
}
