"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  ExternalLink,
  Globe,
  Search,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import TechIcon from "@/components/ui/TechIcon";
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

function serviceIcons(services: string[]) {
  const has = (k: string) =>
    services.some((s) => s.toLowerCase().includes(k));
  const icons: LucideIcon[] = [];
  if (has("web") || has("website")) icons.push(Globe);
  if (has("mobile") || has("app")) icons.push(Smartphone);
  if (has("backend") || has("api")) icons.push(Server);
  if (has("ai") || has("ml")) icons.push(BrainCircuit);
  return icons;
}

function ReelCard({ study }: { study: CaseStudy }) {
  const svcIcons = serviceIcons(study.services).slice(0, 3);
  const WatermarkIcon = svcIcons[0];
  const tags = study.services.slice(0, 4);

  return (
    <article
      className="group relative w-full overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-[0_20px_50px_-25px_var(--primary-glow)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_30px_60px_-20px_var(--primary-glow)]"
      aria-label={study.title}
    >
      {/* Top ~20% — image band with domain watermark + real tech icons */}
      <div className="relative h-40 overflow-hidden sm:h-44">
        {study.thumbnail ? (
          <Image
            src={study.thumbnail}
            alt={study.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-primary/25 via-transparent to-accent-2/15" />
        )}
        {WatermarkIcon && (
          <WatermarkIcon
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-[70%] text-white/20 transition-transform duration-700 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/20 to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
            {study.categoryBadge ?? study.industry}
          </span>
          <span className="rounded-full border border-white/25 bg-black/40 px-2.5 py-1 text-[10px] font-semibold text-white/80 backdrop-blur-md">
            {study.period}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-end p-4">
          <div className="flex flex-wrap gap-1.5">
            {study.techStack?.slice(0, 5).map((tech) => (
              <TechIcon key={tech} name={tech} size="sm" />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom ~80% — client, brief, metrics, tags & actions */}
      <div className="flex flex-col p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
          {study.client}
        </p>
        <h3 className="mt-2 text-xl font-extrabold tracking-tight">
          {study.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-2">
          {study.summary}
        </p>

        {study.metrics?.length ? (
          <div className="mt-5 grid grid-cols-3 divide-x divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-surface-2/60">
            {study.metrics.slice(0, 3).map((metric) => (
              <div key={metric.label} className="px-2 py-3 text-center">
                <p className="text-base font-extrabold tracking-tight text-foreground sm:text-lg">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted sm:text-[10px]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border-subtle bg-background/70 px-2.5 py-1 text-[10px] font-semibold text-foreground/70"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2.5 border-t border-border-subtle pt-5">
          <Link
            href={`/case-studies/${study.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
          >
            View case study
            <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
          </Link>
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2.5 text-xs font-bold text-foreground/85 transition-colors hover:border-primary/50 hover:text-primary"
            >
              Visit live
              <ExternalLink aria-hidden className="h-3.5 w-3.5" />
            </a>
          )}
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border-subtle px-4 py-2.5 text-xs font-semibold text-muted transition-colors hover:border-primary/50 hover:text-foreground"
          >
            Start a similar project
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function WorkPortfolio() {
  return (
    <>
      <section
        aria-labelledby="work-feature"
        className="relative isolate overflow-hidden py-9 sm:py-18 lg:py-12.5"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-40 top-0 h-128 w-lg rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-primary/35 to-transparent" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:px-8">
          <Reveal direction="left">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span aria-hidden className="h-px w-7 bg-primary/55" />
              Our work
            </p>
            <h2
              id="work-feature"
              className="mt-5 max-w-xl text-3xl font-extrabold leading-[1.08] tracking-tight lg:text-5xl"
            >
              Products we design, build &amp;{" "}
              <span className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-transparent">
                ship.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              From AI assistants and e-commerce storefronts to mobile apps and
              production backends — a look at the products we&apos;ve delivered
              end to end, and the stack behind them.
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
                    {caseStudies.map((study) => (
                      <ReelCard key={study.slug} study={study} />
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
        className="relative overflow-hidden py-9 sm:py-20 lg:py-12.5"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid gap-6 border-border-subtle lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden className="h-px w-7 bg-primary/55" />
                What we do
              </p>
              <h2
                id="capabilities-heading"
                className="mt-4 max-w-xl text-3xl font-extrabold tracking-tight lg:text-5xl"
              >
                One studio.{" "}
                <span className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-transparent">
                  Connected capabilities.
                </span>
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-muted">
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
