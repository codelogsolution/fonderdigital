import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/sections/SectionHeader";
import CallToAction from "@/components/sections/CallToAction";
import TechIcon from "@/components/ui/TechIcon";
import TechnologyDeepDive from "@/components/sections/TechnologyDeepDive";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata = createPageMetadata({
  title: "Fonder Digital | Technology & Engineering Stack",
  description:
    "The technologies, languages, and infrastructure Fonder Digital uses to build, scale, and maintain AI systems, web platforms, mobile apps, and growth campaigns for businesses in the US and UK.",
  path: "/technology",
});

type TechGroup = {
  title: string;
  description: string;
  skills: string[];
};

const techGroups: TechGroup[] = [
  {
    title: "Frontend & Web",
    description:
      "Interfaces and web platforms built for speed, clarity, and a smooth experience on every device.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
    ],
  },
  {
    title: "Backend & APIs",
    description:
      "The services, APIs, and integrations that keep products reliable as they grow in load.",
    skills: [
      "Node.js",
      "PHP Laravel",
      "Java",
      "NestJS",
      "FastAPI",
      "GraphQL",
      "REST",
    ],
  },
  {
    title: "Mobile",
    description:
      "Cross-platform and native apps chosen for the product, not by default — shared code or platform-specific when it earns its place.",
    skills: [
      "React Native",
      "Flutter",
      "Kotlin",
      "Swift",
      "Expo",
      "Android Studio",
      "Xcode",
    ],
  },
  {
    title: "Data & Storage",
    description:
      "Databases, vector stores, and caches matched to the data, the scale, and how the product queries it.",
    skills: [
      "PostgreSQL",
      "pgvector",
      "MongoDB",
      "Redis",
      "Supabase",
      "Firebase",
      "Elasticsearch",
    ],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Deployment, environments, and pipelines that make releases repeatable and the systems observable.",
    skills: [
      "AWS",
      "Azure",
      "GitHub CI/CD",
      "Social Media & Reels",
      "Docker",
      "Kubernetes",
      "Terraform",
    ],
  },
];

const principles = [
  {
    title: "Chosen for the workload",
    text:
      "We pick a stack against the real data, scale, and team — and write down why, so the next developer understands the choice.",
  },
  {
    title: "Reviewed, tested, documented",
    text:
      "Code moves through pull requests, automated checks, and QA. A handoff is a working system your team can keep, not a source dump.",
  },
  {
    title: "Built to be maintained",
    text:
      "Naming, structure, monitoring, and clear ownership are part of the acceptance criteria — maintainability is a deliverable, not a hope.",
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
      <section className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
        >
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
              <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-[1.0] tracking-[-0.045em] sm:text-5xl lg:text-[3.5rem]">
                The stack we know{" "}
                <span className="block bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text pb-1 text-transparent">
                  inside out.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Every technology on this page is one we use in delivered work —
                chosen against your product, your data, and the team that will
                keep it running. No tools for the sake of a logo wall.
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

      {/* Technology groups */}
      <section className="relative border-t border-border-subtle py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
            {techGroups.map((group, index) => (
              <Reveal
                key={group.title}
                delay={(index % 3) * 0.06}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface/70 p-6 sm:p-8 transition-[border-color,background-color] duration-300 hover:border-primary/40 hover:bg-surface sm:p-7">
                  <TechIcon name={group.title.split(" & ")[0] || group.title.split(" ")[0]} size="md" />
                  <h2 className="relative mt-6 text-lg font-bold tracking-tight sm:text-xl">
                    {group.title}
                  </h2>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted">
                    {group.description}
                  </p>
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border-subtle bg-background px-3 py-1.5 text-xs font-medium text-foreground/80 transition-colors duration-200 group-hover:border-primary/25"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we choose — image + principles */}
      <section className="relative isolate overflow-hidden bg-surface/30 py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -left-48 top-1/3 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal direction="left">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle">
                <Image
                  src="/images/photo-1461749280684.webp"
                  alt="Engineer reviewing architecture across two monitors"
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                    Fit
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                    Scale
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md">
                    Team
                  </span>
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
              <div className="mt-8 grid gap-3 sm:grid-cols-1">
                {principles.map(({ title, text }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 rounded-2xl border border-border-subtle bg-background/70 p-4"
                  >
                    <TechIcon name={title} size="md" />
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

      <CallToAction secondaryLabel="View Our Services" secondaryHref="/services" />
    </>
  );
}