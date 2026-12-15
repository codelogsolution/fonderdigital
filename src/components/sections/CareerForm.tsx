"use client";

import { useRef, useState } from "react";
import Script from "next/script";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  RotateCcw,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import {
  getJob,
  type JobPost,
  designationOptions,
  relevantExperienceOptions,
} from "@/config/jobs";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb?: () => void) => void;
      execute: (siteKey: string, params: { action: string }) => Promise<string>;
    };
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const RESUME_ACCEPT =
  "application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const experienceOptions = [
  "Fresher",
  "1-2 years",
  "3-5 years",
  "6-8 years",
  "8-10 years",
  "10+ years",
];

const noticeOptions = [
  "Immediate",
  "15 days",
  "30 days",
  "45 days",
  "60+ days",
];

const genderOptions = ["Prefer not to say", "Female", "Male", "Other"];

type MathProblem = {
  a: number;
  b: number;
  op: "+" | "-" | "×";
  answer: number;
};

function newProblem(): MathProblem {
  const kind = Math.floor(Math.random() * 3);
  if (kind === 0) {
    const a = 1 + Math.floor(Math.random() * 9);
    const b = 1 + Math.floor(Math.random() * 9);
    return { a, b, op: "+", answer: a + b };
  }
  if (kind === 1) {
    const a = 4 + Math.floor(Math.random() * 9);
    const b = 1 + Math.floor(Math.random() * Math.max(1, a - 1));
    return { a, b, op: "-", answer: a - b };
  }
  const a = 2 + Math.floor(Math.random() * 8);
  const b = 2 + Math.floor(Math.random() * 8);
  return { a, b, op: "×", answer: a * b };
}

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  designation: string;
  totalExperience: string;
  relevantExperience: string;
  noticePeriod: string;
  company: string;
  location: string;
  gender: string;
  skills: string;
  coverNote: string;
  consent: boolean;
};

function emptyForm(designation = ""): FormState {
  return {
    fullName: "",
    email: "",
    phone: "",
    designation,
    totalExperience: "",
    relevantExperience: "",
    noticePeriod: "",
    company: "",
    location: "",
    gender: "",
    skills: "",
    coverNote: "",
    consent: false,
  };
}

const labelCls = "block text-[13px] font-semibold text-foreground mb-1.5";
const fieldCls =
  "h-11 w-full rounded-xl border border-border-subtle bg-white/70 px-3.5 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50";
const selectArrowCls =
  "appearance-none bg-no-repeat bg-right-2.5 right-2.5 block py-2";

type ValidationErrors = Partial<
  Record<keyof FormState | "resumeFile" | "math", string>
>;

function Field({
  label,
  required,
  error,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className={labelCls}>
        {label}
        {required && <span className="ml-0.5 text-primary">*</span>}
      </label>
      {children}
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export default function CareerForm({
  initialJobSlug,
  className,
}: {
  initialJobSlug?: string;
  className?: string;
}) {
  const initialJob: JobPost | undefined = getJob(initialJobSlug);
  const [form, setForm] = useState<FormState>(() => {
    const matched = initialJob?.title || "";
    return emptyForm(matched);
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [math, setMath] = useState(newProblem);
  const [mathAnswer, setMathAnswer] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");
  const [appId, setAppId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  /** Declarative validation runner */
  function validate(): boolean {
    const e: ValidationErrors = {};

    const rules: {
      field: keyof FormState | "resumeFile" | "math";
      test: () => boolean;
      msg: string;
    }[] = [
      {
        field: "fullName",
        test: () => form.fullName.trim().length >= 2,
        msg: "Enter your full name",
      },
      {
        field: "email",
        test: () => /^\S+@\S+\.\S+$/.test(form.email),
        msg: "Enter a valid email",
      },
      {
        field: "phone",
        test: () =>
          !form.phone.trim() ||
          /^[+\d\s()-]{8,}$/.test(form.phone.replace(/\s/g, "")),
        msg: "Enter a valid phone number",
      },
      {
        field: "designation",
        test: () => !!form.designation,
        msg: "Select a role",
      },
      {
        field: "totalExperience",
        test: () => !!form.totalExperience,
        msg: "Select total experience",
      },
      {
        field: "relevantExperience",
        test: () => !!form.relevantExperience,
        msg: "Select relevant experience",
      },
      {
        field: "resumeFile",
        test: () => !!resumeFile,
        msg: "Upload your CV / resume",
      },
      {
        field: "consent",
        test: () => form.consent,
        msg: "Please confirm you agree to be contacted",
      },
      {
        field: "math",
        test: () =>
          mathAnswer.trim() !== "" && Number(mathAnswer.trim()) === math.answer,
        msg: "Quick check failed — try again or ⟲",
      },
    ];

    rules.forEach((rule) => {
      if (!e[rule.field] && !rule.test()) {
        e[rule.field] = rule.msg;
      }
    });

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function readToken(): Promise<string> {
    if (!RECAPTCHA_SITE_KEY || !window.grecaptcha) return "";
    await window.grecaptcha.ready();
    return window.grecaptcha.execute(RECAPTCHA_SITE_KEY, {
      action: "career_application",
    });
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;

    setStatus("submitting");
    setServerError("");

    try {
      let resumeBase64 = "";
      if (resumeFile) {
        resumeBase64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const result = reader.result as string;
            resolve(result.split(",")[1] ?? "");
          };
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(resumeFile);
        });
      }

      const recaptchaToken = await readToken();

      const payload = {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        jobSlug:
          initialJob?.slug ??
          (form.designation === "Other / Open application"
            ? "general-application"
            : undefined),
        totalExperience: form.totalExperience,
        relevantExperience: form.relevantExperience,
        noticePeriod: form.noticePeriod,
        companyName: form.company.trim(),
        location: form.location.trim(),
        skills: form.skills.trim(),
        coverNote: form.coverNote.trim(),
        resumeName: resumeFile?.name ?? "",
        resumeContentType: resumeFile?.type ?? "application/pdf",
        resumeData: resumeBase64,
        recaptchaToken,
      };

      const res = await fetch("/api/career-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setServerError(
          data.message || "Something went wrong. Please try again.",
        );
        return;
      }
      setStatus("success");
      setAppId(data.applicationId ?? null);
    } catch {
      setStatus("error");
      setServerError(
        "Could not submit right now. Please email your CV to " +
          siteConfig.infoEmail +
          " instead.",
      );
    }
  }

  function handleFile(file: File | null) {
    if (!file) return;
    if (file.size > MAX_RESUME_BYTES) {
      setErrors((p) => ({ ...p, resumeFile: "CV must be 5 MB or less" }));
      return;
    }
    const okType =
      file.type === "application/pdf" ||
      file.type === "application/msword" ||
      file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.name.toLowerCase().endsWith(".pdf") ||
      file.name.toLowerCase().endsWith(".doc") ||
      file.name.toLowerCase().endsWith(".docx");
    if (!okType) {
      setErrors((p) => ({ ...p, resumeFile: "PDF, DOC or DOCX only" }));
      return;
    }
    setErrors((p) => ({ ...p, resumeFile: undefined }));
    setResumeFile(file);
  }

  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-[28px] border border-border-subtle bg-surface/50 shadow-[0_24px_70px_-30px_rgba(23,19,15,0.35)] lg:grid-cols-[minmax(320px,420px)_1fr]",
        className,
      )}
    >
      {/* Left panel — company / trust */}
      <aside className="relative flex flex-col gap-10 bg-(--card-visual-bg) p-8 text-(--card-visual-ink) lg:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/25 blur-[90px]" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_100%,var(--primary-glow),transparent_60%)]" />
        </div>

        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary-on-dark">
            Fonder Digital · Careers
          </p>
          <h3 className="mt-4 text-2xl font-extrabold leading-tight">
            Join a small team
            <br />
            that ships real products.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-(--card-visual-ink)/70">
            Founded in 2024 and serving clients across 7 countries, we build AI
            and web products end to end. Every application is read by a senior
            engineer — no automated screens.
          </p>
        </div>

        <div className="relative">
          <p className="text-[10px] font-bold uppercase tracking-wider text-(--primary-on-dark)/80">
            Why Fonder Digital?
          </p>
          <ul className="mt-4 space-y-4 text-sm">
            {[
              {
                t: "High-Impact Roles",
                d: "Own features end-to-end, shipped weekly.",
              },
              {
                t: "Senior-Only Culture",
                d: "Zero bureaucracy. Work directly with founders.",
              },
              {
                t: "Global Remote",
                d: "Flexible across India, UK & US time zones.",
              },
            ].map((item) => (
              <li key={item.t} className="group">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-on-dark" />
                  <div>
                    <p className="font-bold leading-none">{item.t}</p>
                    <p className="mt-1 text-[13px] text-(--card-visual-ink)/65">
                      {item.d}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-auto">
          <div className="grid grid-cols-2 gap-3">
            {[
              { v: "50+", l: "Projects delivered" },
              { v: "17", l: "Senior people" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl border border-(--card-visual-chip) bg-(--card-visual-chip) p-3.5"
              >
                <p className="text-2xl font-extrabold text-primary-on-dark">
                  {s.v}
                </p>
                <p className="mt-0.5 text-xs text-(--card-visual-ink)/65">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-(--card-visual-ink)/55">
            Questions? Email{" "}
            <a
              href={`mailto:${siteConfig.infoEmail}`}
              className="font-semibold text-primary-on-dark underline-offset-2 hover:underline"
            >
              {siteConfig.infoEmail}
            </a>
          </p>
        </div>
      </aside>

      {/* Right panel — form / success */}
      <div className="bg-white p-6 sm:p-8 lg:p-10">
        {status === "success" ? (
          <SuccessPanel
            appId={appId}
            onReset={() => {
              setStatus("idle");
              setAppId(null);
            }}
          />
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <header className="mb-6">
              <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                Apply for this role
              </h2>
              <p className="mt-1 text-sm text-muted">
                {initialJob ? (
                  <>
                    Applying to{" "}
                    <span className="font-semibold text-foreground">
                      {initialJob.title}
                    </span>{" "}
                    · {initialJob.location}
                  </>
                ) : (
                  "Fill in your details and attach your CV. Takes about 2 minutes."
                )}
              </p>
            </header>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" required error={errors.fullName}>
                <input
                  className={fieldCls}
                  value={form.fullName}
                  onChange={(e) => set("fullName", e.target.value)}
                  placeholder="Your full name"
                  autoComplete="name"
                />
              </Field>
              <Field label="Email Address" required error={errors.email}>
                <input
                  type="email"
                  className={fieldCls}
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="name@email.com"
                  autoComplete="email"
                />
              </Field>
              <Field label="Mobile Number" required error={errors.phone}>
                <input
                  type="tel"
                  className={fieldCls}
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                />
              </Field>
              <Field label="Designation" required error={errors.designation}>
                <select
                  className={cn(fieldCls, selectArrowCls)}
                  value={form.designation}
                  onChange={(e) => set("designation", e.target.value)}
                >
                  <option value="">Select role…</option>
                  {designationOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label="Total Experience"
                required
                error={errors.totalExperience}
              >
                <select
                  className={cn(fieldCls, selectArrowCls)}
                  value={form.totalExperience}
                  onChange={(e) => set("totalExperience", e.target.value)}
                >
                  <option value="">Select…</option>
                  {experienceOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label="Relevant Experience"
                required
                error={errors.relevantExperience}
              >
                <select
                  className={cn(fieldCls, selectArrowCls)}
                  value={form.relevantExperience}
                  onChange={(e) => set("relevantExperience", e.target.value)}
                >
                  <option value="">How many years?</option>
                  {relevantExperienceOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Notice Period">
                <select
                  className={cn(fieldCls, selectArrowCls)}
                  value={form.noticePeriod}
                  onChange={(e) => set("noticePeriod", e.target.value)}
                >
                  <option value="">Select…</option>
                  {noticeOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Current / Last Company">
                <input
                  className={fieldCls}
                  value={form.company}
                  onChange={(e) => set("company", e.target.value)}
                  placeholder="Company name"
                />
              </Field>
              <Field label="Current Location">
                <input
                  className={fieldCls}
                  value={form.location}
                  onChange={(e) => set("location", e.target.value)}
                  placeholder="City, Country"
                />
              </Field>
              <Field label="Gender">
                <select
                  className={fieldCls}
                  value={form.gender}
                  onChange={(e) => set("gender", e.target.value)}
                >
                  <option value="">Prefer not to say</option>
                  {genderOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Key Skills">
                <input
                  className={fieldCls}
                  value={form.skills}
                  onChange={(e) => set("skills", e.target.value)}
                  placeholder="e.g. React, Next.js, TypeScript, RAG"
                />
              </Field>
            </div>

            <div className="mt-4">
              <Field label="Cover Note (optional)">
                <textarea
                  rows={3}
                  className={cn(fieldCls, "h-24 resize-y py-2.5")}
                  value={form.coverNote}
                  onChange={(e) => set("coverNote", e.target.value)}
                  placeholder="Tell us briefly why you'd be a great fit…"
                />
              </Field>
            </div>

            {/* Resume upload */}
            <div className="mt-4">
              <input
                ref={fileInputRef}
                type="file"
                accept={RESUME_ACCEPT}
                className="hidden"
                id="resume"
                onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
              />
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") &&
                  fileInputRef.current?.click()
                }
                className={cn(
                  "flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-6 text-center transition-colors",
                  errors.resumeFile
                    ? "border-rose-400 bg-rose-50/50"
                    : "border-primary/40 bg-primary-soft hover:bg-primary-soft/70",
                )}
              >
                {resumeFile ? (
                  <>
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span className="truncate">{resumeFile.name}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setResumeFile(null);
                        }}
                        className="rounded-full p-1 text-muted hover:bg-surface-2"
                        aria-label="Remove file"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-muted">
                      {(resumeFile.size / 1024 / 1024).toFixed(1)} MB · click to
                      replace
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="h-5 w-5 text-primary" />
                    <p className="text-sm font-medium text-foreground">
                      Please upload your CV / Resume{" "}
                      <span className="text-primary">*</span>
                    </p>
                    <p className="text-xs text-muted">
                      PDF, DOC or DOCX · up to 5 MB
                    </p>
                  </>
                )}
              </div>
              {errors.resumeFile && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.resumeFile}
                </p>
              )}
            </div>

            {/* Consent */}
            <label className="mt-5 flex items-start gap-3 text-sm text-muted">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => set("consent", e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-border-subtle accent-primary"
              />
              <span>
                I agree to be contacted by Fonder Digital about this application
                and confirm the details above are accurate.
                {errors.consent && (
                  <span className="block text-xs text-rose-600">
                    {errors.consent}
                  </span>
                )}
              </span>
            </label>

            {serverError ? (
              <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {serverError}
              </p>
            ) : null}

            {/* Fallback trust line */}
            <p className="mt-5 flex items-start gap-2 rounded-xl bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <span>
                If you are unable to submit your details, please share your
                recently updated resume at{" "}
                <a
                  href={`mailto:${
                    siteConfig.infoEmail
                  }?subject=Career application — ${
                    form.fullName || form.designation || "Fonder Digital"
                  }`}
                  className="font-semibold text-primary"
                >
                  {siteConfig.infoEmail}
                </a>
                .
              </span>
            </p>

            {/* Actions */}
            <div className="mt-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {/* Quick check — visible anti-bot box beside Submit */}
                <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface/60 px-3.5 py-2.5">
                  <span className="text-[13px] font-bold text-foreground tabular-nums">
                    {math.a} {math.op} {math.b} =
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={mathAnswer}
                    onChange={(e) => {
                      setMathAnswer(e.target.value.replace(/[^0-9]/g, ""));
                      setErrors((p) => ({ ...p, math: undefined }));
                    }}
                    placeholder="?"
                    aria-label="Quick check answer"
                    className="h-8 w-12 rounded-lg border border-border-subtle bg-white px-2 text-center text-sm font-bold text-foreground placeholder:text-muted/50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setMath(newProblem());
                      setMathAnswer("");
                    }}
                    aria-label="New quick check"
                    className="rounded-full p-1 text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting" || !RECAPTCHA_SITE_KEY}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-primary-accessible hover:shadow-[0_10px_30px_-10px_var(--primary-glow-strong)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      Submit Application
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

              {errors.math ? (
                <p className="mt-1.5 text-xs text-rose-600">{errors.math}</p>
              ) : null}

              {RECAPTCHA_SITE_KEY ? (
                <div className="mt-4">
                  <RecaptchaBadge />
                </div>
              ) : null}
            </div>

            <Script
              src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
              strategy="afterInteractive"
            />
          </form>
        )}
      </div>
    </div>
  );
}

function RecaptchaBadge() {
  return (
    <div className="mt-3 flex justify-center">
      <p className="text-[11px] text-muted">
        <span className="font-medium text-foreground/70">
          Protected by reCAPTCHA
        </span>
        <span className="mx-1">·</span>
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/70 underline-offset-2 hover:underline"
        >
          Privacy
        </a>
        <span className="mx-1">·</span>
        <a
          href="https://policies.google.com/terms"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/70 underline-offset-2 hover:underline"
        >
          Terms
        </a>
      </p>
    </div>
  );
}

function SuccessPanel({
  appId,
  onReset,
}: {
  appId: string | null;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-foreground">
        Application received
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        Thank you — we've got your details and CV. A senior team member will
        review your application personally and reach out within{" "}
        <strong className="text-foreground">3 business days</strong>.
      </p>
      {appId ? (
        <p className="mt-4 rounded-full bg-surface px-3 py-1 text-xs text-muted">
          Reference: {appId.slice(0, 8)}
        </p>
      ) : null}
      <p className="mt-4 text-xs text-muted">
        Didn't get a confirmation email? Write to{" "}
        <a
          href={`mailto:${siteConfig.infoEmail}`}
          className="font-semibold text-primary"
        >
          {siteConfig.infoEmail}
        </a>
        .
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
      >
        Apply for another role
      </button>
    </div>
  );
}
