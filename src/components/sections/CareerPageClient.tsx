"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  SlidersHorizontal,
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
        "group relative flex flex-col rounded-3xl border bg-white/80 p-4 transition-all duration-300 sm:p-7",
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

      <div className="mt-4 lg:flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <span className="text-xs font-semibold text-muted block lg:min-w-0">
          {job.skills.slice(0, 3).join(" · ")}
          {job.skills.length > 3 ? " +" : ""}
        </span>
        <button
          type="button"
          onClick={onApply}
          className="mt-2.5 inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-all duration-200 hover:bg-primary-accessible hover:shadow-[0_8px_24px_-8px_var(--primary-glow)] lg:mt-0 lg:ml-auto"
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

export default function CareerPageClient({
  jobSlug,
  defaultCountryCode,
}: {
  jobSlug?: string;
  defaultCountryCode: string;
}) {
  const router = useRouter();
  const [applyJob, setApplyJob] = useState<JobPost | null>(() => {
    return jobSlug ? getJob(jobSlug) || null : null;
  });

  const handleSetApplyJob = (job: JobPost | null) => {
    setApplyJob(job);
    if (job) {
      router.push(`/career?job=${job.slug}`, { scroll: false });
    } else {
      router.push("/career", { scroll: false });
    }
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedExperiences, setSelectedExperiences] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === "Tab") && skillInput.trim()) {
      e.preventDefault();
      const tag = skillInput.trim().toLowerCase();
      if (!selectedSkills.includes(tag)) {
        setSelectedSkills([...selectedSkills, tag]);
      }
      setSkillInput("");
    }
  };

  const removeSkillTag = (tagToRemove: string) => {
    setSelectedSkills(selectedSkills.filter((t) => t !== tagToRemove));
  };

  const toggleLocation = (loc: string) => {
    if (selectedLocations.includes(loc)) {
      setSelectedLocations(selectedLocations.filter((l) => l !== loc));
    } else {
      setSelectedLocations([...selectedLocations, loc]);
    }
  };

  const toggleExperience = (exp: string) => {
    if (selectedExperiences.includes(exp)) {
      setSelectedExperiences(selectedExperiences.filter((e) => e !== exp));
    } else {
      setSelectedExperiences([...selectedExperiences, exp]);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      searchQuery === "" ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.blurb.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      selectedLocations.length === 0 ||
      selectedLocations.includes(job.location);

    const matchesExperience =
      selectedExperiences.length === 0 ||
      selectedExperiences.includes(job.experience);

    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.some((skill) =>
        job.skills.some((s) => s.toLowerCase().includes(skill)),
      );

    return (
      matchesSearch && matchesLocation && matchesExperience && matchesSkills
    );
  });

  const availableLocations = Array.from(new Set(jobs.map((j) => j.location)));
  const availableExperiences = Array.from(
    new Set(jobs.map((j) => j.experience)),
  );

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
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-all duration-200 hover:bg-primary-accessible hover:shadow-[0_10px_30px_-10px_var(--primary-glow)]"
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

        {/* Search & Filter Toolbar */}
        <Reveal delay={0.1}>
          <div className="mb-8">
            <div className="flex gap-3 sm:flex-row">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="career-search"
                  type="text"
                  placeholder="Search roles, skills, or departments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-11 w-full rounded-xl border border-border-subtle bg-white/70 pl-10 pr-4 text-sm font-medium text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                />
              </div>

              {/* Filter toggle button */}
              <button
                type="button"
                onClick={() => setFiltersOpen(!filtersOpen)}
                aria-expanded={filtersOpen}
                className={cn(
                  "inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-bold transition-all",
                  filtersOpen
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_8px_24px_-8px_var(--primary-glow)]"
                    : "border-border-subtle bg-white/70 text-foreground hover:border-primary/40 hover:text-primary",
                )}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filter
                {(selectedLocations.length > 0 ||
                  selectedExperiences.length > 0 ||
                  selectedSkills.length > 0) && (
                  <span
                    className={cn(
                      "ml-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold",
                      filtersOpen
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-primary text-primary-foreground",
                    )}
                  >
                    {selectedLocations.length +
                      selectedExperiences.length +
                      selectedSkills.length}
                  </span>
                )}
              </button>
            </div>

            {/* Filter panel */}
            <AnimatePresence>
              {filtersOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="mt-3 overflow-hidden"
                >
                  <div className="rounded-2xl border border-border-subtle bg-white/60 p-5 sm:p-6">
                    {/* Skills - dedicated wrapper */}
                    <div className="mb-6">
                      <label className="mb-2.5 block text-xs font-bold uppercase tracking-[0.18em] text-muted">
                        Skills
                      </label>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {selectedSkills.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeSkillTag(tag)}
                              className="rounded-full p-0.5 transition-colors hover:bg-primary/20"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                      <input
                        type="text"
                        placeholder="Type a skill, press Tab or Enter to add"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={handleSkillKeyDown}
                        className="h-10 w-full rounded-lg border border-dashed border-border-subtle bg-white/50 px-3 py-2 text-sm text-foreground placeholder:text-muted/70 focus:border-primary focus:outline-none"
                      />
                    </div>

                    {/* Location & Experience checkboxes */}
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div>
                        <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.18em] text-muted">
                          Location
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {availableLocations.map((loc) => (
                            <button
                              key={loc}
                              type="button"
                              onClick={() => toggleLocation(loc)}
                              aria-pressed={selectedLocations.includes(loc)}
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                                selectedLocations.includes(loc)
                                  ? "border-primary bg-primary text-primary-foreground shadow-[0_4px_12px_-4px_var(--primary-glow)]"
                                  : "border-border-subtle bg-white/70 text-muted hover:border-primary/40 hover:text-foreground",
                              )}
                            >
                              {selectedLocations.includes(loc) && (
                                <Check className="h-3 w-3" />
                              )}
                              {loc}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.18em] text-muted">
                          Experience
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {availableExperiences.map((exp) => (
                            <button
                              key={exp}
                              type="button"
                              onClick={() => toggleExperience(exp)}
                              aria-pressed={selectedExperiences.includes(exp)}
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                                selectedExperiences.includes(exp)
                                  ? "border-primary bg-primary text-primary-foreground shadow-[0_4px_12px_-4px_var(--primary-glow)]"
                                  : "border-border-subtle bg-white/70 text-muted hover:border-primary/40 hover:text-foreground",
                              )}
                            >
                              {selectedExperiences.includes(exp) && (
                                <Check className="h-3 w-3" />
                              )}
                              {exp}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Active skill tags (always visible outside panel too) */}
            {/* {selectedSkills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedSkills.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeSkillTag(tag)}
                      aria-label={`Remove ${tag}`}
                      className="rounded-full p-0.5 transition-colors hover:bg-primary/20"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )} */}
          </div>
        </Reveal>

        {/* No results state */}
        {filteredJobs.length === 0 ? (
          <Reveal>
            <div className="rounded-3xl border border-dashed border-border-subtle bg-surface/40 py-16 text-center">
              <p className="text-lg font-bold text-foreground">
                No roles match your filters
              </p>
              <p className="mt-1 text-sm text-muted mb-6">
                Try adjusting your search or clearing some filters to see all
                available opportunities.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSkills([]);
                  setSelectedLocations([]);
                  setSelectedExperiences([]);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary-accessible"
              >
                Clear all filters
              </button>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredJobs.map((job, i) => (
              <Reveal key={job.slug} delay={(i % 2) * 0.1}>
                <JobCard job={job} onApply={() => handleSetApplyJob(job)} />
              </Reveal>
            ))}
          </div>
        )}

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
          onClose={() => handleSetApplyJob(null)}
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
              onClick={() => handleSetApplyJob(null)}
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
              defaultCountryCode={defaultCountryCode}
              className="rounded-none border-0 shadow-none lg:grid-cols-[minmax(280px,340px)_1fr]"
            />
          </div>
        </Modal>
      </AnimatePresence>
    </>
  );
}
