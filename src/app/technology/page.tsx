import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/sections/SectionHeader";
import CallToAction from "@/components/sections/CallToAction";
import TechIcon from "@/components/ui/TechIcon";
import TechnologyDeepDive from "@/components/sections/TechnologyDeepDive";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import {
  techGroups,
  techCategoryIcons,
  type TechCategory,
} from "@/config/technologies";

export const metadata = createPageMetadata({
  title: "Fonder Digital | Technology & Engineering Stack",
  description:
    "The technologies, languages, and infrastructure Fonder Digital uses to build, scale, and maintain AI systems, web platforms, mobile apps, and growth campaigns for businesses in the US and UK.",
  path: "/technology",
});

const principles = [
  {
    title: "Chosen for the workload",
    text: "We pick a stack against the real data, scale, and team — and write down why, so the next developer understands the choice.",
  },
  {
    title: "Reviewed, tested, documented",
    text: "Code moves through pull requests, automated checks, and QA. A handoff is a working system your team can keep, not a source dump.",
  },
  {
    title: "Built to be maintained",
    text: "Naming, structure, monitoring, and clear ownership are part of the acceptance criteria — maintainability is a deliverable, not a hope.",
  },
];

export default function TechnologyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Technology", path: "/technology" },
        ]}
      />

      {/* Hero */}
      <section className="relative pt-28 pb-9 sm:pt-28 sm:pb-12 lg:pt-38 lg:pb-12.5">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid opacity-35 mask-[linear-gradient(to_bottom,black,transparent_90%)]" />
          <div className="absolute -right-40 top-10 h-112 w-md rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <Reveal direction="left">
              <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden className="h-px w-7 bg-primary/55" />
                How we build
              </span>
              <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-none tracking-[-0.045em] sm:text-5xl lg:text-[3.5rem]">
                The stack we know{" "}
                <span className="block bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text pb-1 text-transparent">
                  inside out.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Every technology on this page is one we use in delivered work —
                chosen against your product, your data, and the team that will
                keep it running. No tools for the sake of a logo wall. Tap
                through to the ones we write about in detail.
              </p>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
              >
                See it across our services
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Technology groups — 5 cards, real brand icons, linked chips */}
      <section className="relative border-t border-border-subtle py-9 sm:py-9 lg:py-12.5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techGroups.map((group, index) => {
              const CatIcon = techCategoryIcons[group.category as TechCategory];
              return (
                <Reveal
                  key={group.category}
                  delay={(index % 3) * 0.06}
                  className="h-full"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface/70 p-6 transition-[border-color,background-color] duration-300 hover:border-primary/40 hover:bg-surface sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-foreground">
                          {group.category}
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-muted">
                          {group.description}
                        </p>
                      </div>
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/6 text-primary">
                        <CatIcon className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="relative mt-5 flex flex-col gap-2">
                      {group.items.map((item) => {
                        const href = item.page
                          ? `/technologies/${item.page}`
                          : undefined;
                        const inner = (
                          <>
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center">
                              <TechIcon name={item.name} size="sm" />
                            </span>
                            <span className="flex-1 truncate text-left text-sm font-semibold text-foreground">
                              {item.name}
                            </span>
                            {href && (
                              <ArrowUpRight
                                aria-hidden
                                className="h-3.5 w-3.5 shrink-0 text-muted/50 transition-colors group-hover/item:text-primary"
                              />
                            )}
                          </>
                        );
                        return href ? (
                          <Link
                            key={item.name}
                            href={href}
                            className="group/item flex items-center gap-3 rounded-xl border border-border-subtle bg-background px-3 py-2 transition-colors duration-200 hover:border-primary/40 hover:bg-primary/3"
                          >
                            {inner}
                          </Link>
                        ) : (
                          <div
                            key={item.name}
                            className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background px-3 py-2"
                          >
                            {inner}
                          </div>
                        );
                      })}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we choose — image + principles */}
      <section className="relative isolate overflow-hidden bg-surface/30 py-9 sm:py-9 lg:py-12.5">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-48 top-1/3 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal direction="left">
              <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-border-subtle">
                <Image
                  src="/images/photo-1461749280684.webp"
                  alt="Engineer reviewing architecture across two monitors"
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                  {["Fit", "Scale", "Team"].map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.08}>
              <SectionHeader
                eyebrow="How we choose"
                title="Not the newest tool."
                accent="The right one."
                lede="A technology only earns a place when it fits the product and the people who will maintain it. These are the rules we hold to across every layer of the stack."
              />
              <div className="mt-8 grid gap-3">
                {principles.map(({ title, text }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 rounded-2xl border border-border-subtle bg-background/70 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/6 text-primary">
                      <span className="text-xs font-extrabold">
                        {title.charAt(0)}
                      </span>
                    </span>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How we use it — deep dives */}
      <TechnologyDeepDive />

      <CallToAction
        secondaryLabel="View Our Services"
        secondaryHref="/services"
      />
    </>
  );
}
