"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Search,
  Smartphone,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import { caseStudies, type CaseStudy } from "@/config/site";

const capabilities = [
  {
    title: "AI engineering",
    detail: "RAG assistants, AI features and workflow integrations",
    href: "/services/ai-development",
    icon: BrainCircuit,
  },
  {
    title: "Web development",
    detail: "Responsive websites and digital products",
    href: "/services/web-dev",
    icon: Code2,
  },
  {
    title: "Mobile apps",
    detail: "Product experiences for iOS and Android",
    href: "/services/app-dev",
    icon: Smartphone,
  },
  {
    title: "Search & growth",
    detail: "SEO and digital marketing shaped around goals",
    href: "/services/seo",
    icon: Search,
  },
];

function ReelCard({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <article
      className="relative w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface p-4 shadow-[0_18px_50px_-30px_var(--primary-glow-strong)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_24px_60px_-30px_var(--primary-glow-strong)] sm:p-5"
      aria-label={study.title}
    >
      <div className="relative mb-4 aspect-video overflow-hidden rounded-xl border border-border-subtle bg-surface-2/60">
        <Image
          src={study.gallery?.[0] ?? study.thumbnail!}
          alt={`${study.title} preview`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 45vw, 30vw"
          style={{ width: "100%", height: "100%" }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-surface/50 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-primary/30 bg-surface/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-primary backdrop-blur-sm">
          {study.industry}
        </span>
        {study.liveUrl && (
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-transform hover:scale-105"
            aria-label={`Visit ${study.title} live`}
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-extrabold leading-snug tracking-tight sm:text-lg">
          {study.title}
        </h3>
        <span className="shrink-0 text-[10px] font-bold text-muted">
          0{index + 1}
        </span>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-muted/80 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
        {study.summary}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] text-muted/70">
        <span className="font-semibold text-foreground/80">{study.client}</span>
        <span aria-hidden>·</span>
        <span>{study.period}</span>
      </div>

      {study.metrics && study.metrics.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {study.metrics.map((metric) => (
            <span
              key={metric.label}
              className="flex items-baseline gap-1.5 rounded-lg border border-primary/15 bg-primary/5 px-2.5 py-1.5"
            >
              <span className="text-xs font-extrabold text-primary">
                {metric.value}
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.08em] text-muted">
                {metric.label}
              </span>
            </span>
          ))}
        </div>
      )}

      {study.techStack && study.techStack.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {study.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-medium text-primary"
            >
              {tech}
            </span>
          ))}
          {study.techStack.length > 4 && (
            <span className="rounded-full bg-surface-2/60 px-2 py-0.5 text-[9px] font-medium text-muted">
              +{study.techStack.length - 4}
            </span>
          )}
        </div>
      )}
    </article>
  );
}

export default function WorkPortfolio() {
  return (
    <>
      <section
        aria-labelledby="work-feature"
        className="relative isolate overflow-hidden py-12 sm:py-18"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-40 top-0 h-128 w-lg rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-primary/35 to-transparent" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:px-8">
          <Reveal direction="left">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span aria-hidden className="h-px w-7 bg-primary/55" />
              Our work
            </p>
            <h2
              id="work-feature"
              className="mt-5 max-w-xl text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
            >
              Products we design, build &amp;{" "}
              <span className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-transparent">
                ship.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              From AI assistants and e-commerce storefronts to mobile apps and
              production backends — a look at the products we&apos;ve
              delivered end to end, and the stack behind them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Next.js",
                "React",
                "Responsive experience",
                "Service-led content",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border-subtle bg-surface/70 px-3.5 py-2 text-xs font-semibold text-foreground/80"
                >
                  {item}
                </span>
              ))}
            </div>
            <a
              href="https://www.fonderdigital.com"
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-foreground"
            >
              Visit the live website{" "}
              <ArrowUpRight aria-hidden className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <div className="relative mx-auto flex h-140 w-full max-w-sm flex-col lg:ml-auto lg:mr-0 lg:max-w-md">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[3rem] bg-linear-to-br from-primary/15 via-transparent to-primary/5 blur-2xl"
              />
              <div className="lg:-rotate-2">
                <div className="case-reel-mask overflow-hidden">
                  <div className="case-reel flex flex-col gap-5 pb-5">
                    {[...caseStudies, ...caseStudies].map((study, i) => (
                      <ReelCard
                        key={i}
                        study={study}
                        index={i % caseStudies.length}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="capabilities-heading"
        className="relative overflow-hidden py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid gap-6 border-border-subtle pt-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden className="h-px w-7 bg-primary/55" />
                What we do
              </p>
              <h2
                id="capabilities-heading"
                className="mt-4 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                One studio.{" "}
                <span className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-transparent">
                  Connected capabilities.
                </span>
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Explore the services Fonder Digital offers. Each engagement is
              scoped to the business goal, the people using it, and the work
              required.
            </p>
          </Reveal>
          <div className="mt-10 grid border-t border-border-subtle sm:grid-cols-2">
            {capabilities.map(({ title, detail, href, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 0.04}>
                <Link
                  href={href}
                  className="group flex min-h-32 items-start gap-5 border-b border-border-subtle py-6 transition-colors hover:bg-primary/[0.035] sm:px-5 sm:py-8"
                >
                  <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/6 text-primary transition-transform duration-300 group-hover:scale-105">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3 text-lg font-bold tracking-tight">
                      {title}
                      <ArrowUpRight
                        aria-hidden
                        className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted">
                      {detail}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 flex items-center gap-3 text-xs text-muted">
            <ArrowDown aria-hidden className="h-4 w-4 text-primary" />
            <span>
              Have a specific brief?{" "}
              <Link
                href="/contact"
                className="font-bold text-primary hover:text-foreground"
              >
                Tell us what you&apos;re building.
              </Link>
            </span>
          </Reveal>
        </div>
      </section>
    </>
  );
}
