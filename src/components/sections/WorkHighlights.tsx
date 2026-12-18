"use client";

import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import { caseStudies, type CaseStudy } from "@/config/site";
import {
  ArrowUpRight,
  ExternalLink,
  LayoutDashboard,
  BotMessageSquare,
  Globe,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

const highlights: {
  study: CaseStudy;
  icon: typeof Globe;
  category: string;
  reverse: boolean;
}[] = [
  {
    study: caseStudies.find((s) => s.client === "Yugibaba Health")!,
    icon: Globe,
    category: "Website",
    reverse: false,
  },
  {
    study: caseStudies.find((s) => s.client === "GoodMove")!,
    icon: Smartphone,
    category: "Mobile App",
    reverse: true,
  },
  {
    study: caseStudies.find((s) => s.client === "Internal & Client Projects")!,
    icon: LayoutDashboard,
    category: "Dashboard & Backend",
    reverse: false,
  },
  {
    study: caseStudies.find((s) => s.client === "Enterprise Client")!,
    icon: BotMessageSquare,
    category: "AI Chat Assistant",
    reverse: true,
  },
];

function HighlightCard({
  highlight,
  index,
}: {
  highlight: (typeof highlights)[0];
  index: number;
}) {
  const { study, icon: Icon, category, reverse } = highlight;
  const imageUrl = study.gallery?.[0] ?? study.thumbnail!;

  return (
    <Reveal
      key={study.client}
      direction={reverse ? "right" : "left"}
      delay={index * 0.06}
    >
      <section
        aria-labelledby={`highlight-${index}`}
        className="relative overflow-hidden py-9 sm:py-9 lg:py-12.5"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid gap-9 lg:gap-16 items-start ${reverse ? "lg:grid-cols-[1fr_1.1fr]" : "lg:grid-cols-[1.1fr_1fr]"} lg:items-center`}
          >
            {/* Image Column - Always first in DOM for mobile */}
            <div
              className={`relative aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 overflow-hidden rounded-2xl border border-border-subtle bg-surface/50 ${reverse ? "lg:order-2" : "lg:order-1"}`}
              aria-hidden="true"
            >
              <Image
                src={imageUrl}
                alt={`${study.title} — ${category} preview`}
                fill
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={index === 0}
                style={{ width: "100%", height: "100%" }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-surface/60 via-transparent to-transparent" />
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/90 text-primary-foreground shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  aria-label={`Visit ${study.title} live`}
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              )}
              <span className="absolute left-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg bg-surface/80 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-sm border border-primary/20">
                <Icon className="h-3.5 w-3.5" aria-hidden />
                {category}
              </span>
            </div>

            {/* Content Column */}
            <div
              className={`relative ${reverse ? "lg:order-1" : "lg:order-2"}`}
            >
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-primary">
                <span aria-hidden className="h-px w-6 bg-primary/55" />
                {index + 1}. {category}
              </p>
              <h2
                id={`highlight-${index}`}
                className="mt-4 max-w-xl text-3xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl"
              >
                {study.title.split(" ").slice(0, -2).join(" ")}{" "}
                <span className="bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text text-transparent">
                  {study.title.split(" ").slice(-2).join(" ")}
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
                {study.summary}
              </p>

              {study.metrics && study.metrics.length > 0 && (
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-0.5">
                      <span className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                        {metric.value}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-2">
                {study.services.slice(0, 5).map((service) => (
                  <span
                    key={service}
                    className="rounded-full border border-border-subtle bg-surface/70 px-3 py-1.5 text-xs font-medium text-foreground/80"
                  >
                    {service}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex items-center gap-4">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-primary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  View case study
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-3 text-sm font-bold text-foreground/80 transition-all hover:border-primary/50 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    Visit live
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-3 text-sm font-bold text-foreground/80 transition-all hover:border-primary/50 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  Start a similar project
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Divider between sections (except last) */}
        {index < highlights.length - 1 && (
          <div aria-hidden className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />
          </div>
        )}
      </section>
    </Reveal>
  );
}

export default function WorkHighlights() {
  return (
    <>
      {highlights.map((highlight, index) => (
        <HighlightCard
          key={highlight.study.client}
          highlight={highlight}
          index={index}
        />
      ))}
    </>
  );
}
