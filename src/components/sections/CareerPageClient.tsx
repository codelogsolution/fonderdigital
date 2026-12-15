"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Quote,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import Modal from "@/components/ui/Modal";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { jobs, getJob, type JobPost } from "@/config/jobs";
import { siteConfig } from "@/config/site";
import CareerForm from "@/components/sections/CareerForm";

function MetaChip({
  icon: Icon,
  children,
}: {
  icon: typeof Clock;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white/70 px-3 py-1.5 text-xs font-medium text-muted">
      <Icon className="h-3.5 w-3.5 text-primary" />
      {children}
    </span>
  );
}

function JobCard({ job, onApply }: { job: JobPost; onApply: () => void }) {
  const isOpen = job.status === "hiring";
  return (
    <article
      id={job.slug}
      className={cn(
        "group relative flex flex-col rounded-3xl border bg-white/80 p-6 transition-all duration-300 sm:p-7",
        "border-border-subtle hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(23,19,15,0.35)]",
        isOpen && "border-primary/25 bg-primary-soft/40",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors",
              isOpen
                ? "bg-primary text-primary-foreground"
                : "bg-surface-2 text-muted group-hover:bg-primary group-hover:text-primary-foreground",
            )}
          >
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-tight text-foreground">
              {job.title}
            </h3>
            <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-primary">
              {job.department}
            </p>
          </div>
        </div>
        {isOpen ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-foreground/80" />
            Hiring
          </span>
        ) : (
          <span className="shrink-0 rounded-full border border-border-subtle px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-muted">
            Rolling
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <MetaChip icon={MapPin}>{job.location}</MetaChip>
        <MetaChip icon={Clock}>{job.type}</MetaChip>
        <MetaChip icon={Users}>{job.experience}</MetaChip>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">{job.blurb}</p>

      <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
        <span className="text-xs font-semibold text-muted">
          {job.skills.slice(0, 3).join(" · ")}
          {job.skills.length > 3 ? " +" : ""}
        </span>
        <button
          type="button"
          onClick={onApply}
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-all duration-200 hover:bg-primary-accessible hover:shadow-[0_8px_24px_-8px_rgba(180,83,9,0.55)]"
        >
          Apply now
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: Sparkles,
      title: "Pick your role",
      body: "Choose a role below — or send a general application if you think you'd be a great fit anyway.",
    },
    {
      icon: Building2,
      title: "Share details + CV",
      body: "A short form and your CV. No cover-letter essays, no 40-question portals.",
    },
    {
      icon: CheckCircle2,
      title: "Real human reply",
      body: "A senior team member reads every application personally. You'll hear back within 3 business days.",
    },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {steps.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.12}>
          <div className="h-full rounded-[20px] border border-border-subtle bg-surface/50 p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <s.icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Step {i + 1}
              </span>
            </div>
            <h3 className="mt-4 text-base font-bold text-foreground">
              {s.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {s.body}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function JobSplitView({ job, onBack }: { job: JobPost; onBack: () => void }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="group inline-flex items-center gap-2 py-6 text-sm font-semibold text-muted transition-colors hover:text-primary"
      >
        <ArrowRight className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5" />
        Back to all roles
      </button>

      <div className="grid gap-8 lg:grid-cols-[1fr_560px] lg:gap-10">
        {/* Left — job description */}
        <div className="order-2 lg:order-1">
          <div className="rounded-3xl border border-border-subtle bg-white/80 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  {job.department}
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
                  {job.title}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground/80" />
                Now hiring
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <MetaChip icon={MapPin}>{job.location}</MetaChip>
              <MetaChip icon={Clock}>{job.type}</MetaChip>
              <MetaChip icon={Users}>{job.experience}</MetaChip>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted">
              {job.overview}
            </p>

            <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-foreground">
              What you'll do
            </h3>
            <ul className="mt-3 space-y-2.5">
              {job.responsibilities.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-2.5 text-sm text-muted"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-foreground">
              Good to have
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {job.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-primary/25 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-primary/20 bg-primary-soft/60 p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <Quote className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted">
                We're a small, senior team — so your work goes out under your
                name, not behind a big-agency logo. Every application is read
                personally, and if you're a fit we'll reach out within{" "}
                <strong className="text-foreground">3 business days</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Right — sticky form card */}
        <div className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-24">
            <CareerForm initialJobSlug={job.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CareerPageClient({ jobSlug }: { jobSlug?: string }) {
  const router = useRouter();
  const deepJob = jobSlug ? getJob(jobSlug) : undefined;
  const [applyJob, setApplyJob] = useState<JobPost | null>(null);

  const hero = (
    <section className="relative overflow-hidden pt-32 sm:pt-28 lg:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-96 bg-grid mask-[radial-gradient(70%_60%_at_50%_0%,black,transparent)] opacity-60" />
        <div className="absolute -top-32 left-1/2 h-96 w-176 -translate-x-1/2 rounded-full bg-primary/12 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={0.05}>
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden className="h-px w-7 bg-primary/45" />
            Careers at Fonder Digital
          </span>
        </Reveal>

        <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
          Do the best work of your career
          <span className="mt-2 block bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text pb-1 text-transparent">
            with a team that ships.
          </span>
        </h1>

        <Reveal delay={0.35}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Fonder Digital is an AI and software studio founded in 2024. In two
            years we've delivered 50+ projects for clients in 7 countries — and
            we keep the team deliberately small, senior, and remote-first.
          </p>
        </Reveal>

        <Reveal delay={0.45}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#roles"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-all duration-200 hover:bg-primary-accessible hover:shadow-[0_10px_30px_-10px_rgba(180,83,9,0.6)]"
            >
              View open roles
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-white/70 px-5 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              About fonder digital
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );

  // Deep-linked job view (e.g. /career?job=ai-engineer — the LinkedIn share link)
  if (deepJob) {
    return (
      <>
        {hero}
        <JobSplitView job={deepJob} onBack={() => router.push("/career")} />
      </>
    );
  }

  return (
    <>
      {hero}

      {/* Trust / stats band */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border-subtle bg-border-subtle sm:grid-cols-4">
            {[
              { v: "2 yrs", l: "building since 2024" },
              { v: "50+", l: "projects delivered" },
              { v: "7", l: "countries served" },
              { v: "17", l: "senior designers & engineers" },
            ].map((s) => (
              <div key={s.l} className="bg-surface/60 p-5 sm:p-6">
                <p className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                  {s.v}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{s.l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* How it works */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Simple by design
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                How applying works
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm text-muted sm:block">
              About two minutes, no portal, and a real person on the other side.
            </p>
          </div>
        </Reveal>
        <HowItWorks />
      </section>

      {/* Open roles */}
      <section
        id="roles"
        className="mx-auto mt-20 max-w-7xl scroll-mt-24 px-4 pb-24 sm:px-6 lg:px-8"
      >
        <Reveal>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Open roles
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Join the team
              </h2>
            </div>
            <span className="hidden text-sm text-muted sm:block">
              {jobs.filter((j) => j.status === "hiring").length} hiring now ·
              rolling applications welcome
            </span>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {jobs.map((job, i) => (
            <Reveal key={job.slug} delay={(i % 2) * 0.1}>
              <JobCard job={job} onApply={() => setApplyJob(job)} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-8 rounded-3xl border border-dashed border-primary/30 bg-primary-soft/50 p-6 text-center sm:p-8">
            <p className="text-sm leading-relaxed text-muted">
              Didn't find your role? We review{" "}
              <strong className="text-foreground">every</strong> application
              personally — including open ones.
            </p>
            <p className="mt-3 text-xs text-muted">
              Or email{" "}
              <a
                href={`mailto:${siteConfig.infoEmail}?subject=Open application — Careers`}
                className="font-semibold text-primary underline-offset-2 hover:underline"
              >
                {siteConfig.infoEmail}
              </a>{" "}
              with your CV.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Apply popup — Appinventiv-style */}
      <AnimatePresence>
        <Modal
          isOpen={!!applyJob}
          onClose={() => setApplyJob(null)}
          labelledBy="apply-modal-title"
          panelClassName="w-full max-w-6xl"
        >
          <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4 sm:px-8">
            <div>
              <p
                id="apply-modal-title"
                className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted"
              >
                Apply for
              </p>
              <h2 className="mt-0.5 text-lg font-extrabold tracking-tight text-foreground">
                {applyJob?.title ?? "Open Application"}
                <span className="ml-2 text-sm font-semibold text-muted">
                  @ Fonder Digital
                </span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setApplyJob(null)}
              aria-label="Close"
              className="rounded-full bg-surface-2 p-2 text-muted transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain">
            <CareerForm
              key={applyJob?.slug}
              initialJobSlug={applyJob?.slug}
              className="rounded-none border-0 shadow-none lg:grid-cols-[minmax(280px,340px)_1fr]"
            />
          </div>
        </Modal>
      </AnimatePresence>
    </>
  );
}
