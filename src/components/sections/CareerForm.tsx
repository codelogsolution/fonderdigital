"use client";

import { useRef, useState } from "react";
import { PhoneInput, countryCodes } from "@/components/forms/PhoneInput";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  Plus,
  RotateCcw,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { getJob, type JobPost } from "@/config/jobs";
import { Toast, useToast } from "@/components/ui/Toast";
import { isValidLinkedInUrl, normalizeLinkedInUrl } from "@/lib/linkedin";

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

const roleOptions = [
  "Backend Developer",
  "Website Designer",
  "Web Developer",
  "Laravel(Php) Developer",
  "Full Stack Developer",
  "Frontend Developer",
  "Content Writer",
  "Content Marketer",
  "Growth Marketer",
  "Performance Marketer",
  "HR Manager",
  "Brand Manager",
  "Product Manager",
  "Content Strategist",
  "Copywriter",
  "Senior Editor",
  "Assistant Marketing Manager",
  "Social Media Executive",
  "Business Development Manager",
  "Video Editor",
  "Graphic Designer",
];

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
  totalExperience: string;
  noticePeriod: string;
  company: string;
  location: string;
  gender: string;
  skills: string;
  coverNote: string;
  linkedin: string;
  additionalLinks: string[];
  consent: boolean;
  role: string;
};

function emptyForm(): FormState {
  return {
    fullName: "",
    email: "",
    phone: "",
    totalExperience: "",
    noticePeriod: "",
    company: "",
    location: "",
    gender: "",
    skills: "",
    coverNote: "",
    linkedin: "",
    additionalLinks: [],
    consent: false,
    role: "",
  };
}

const labelCls = "block text-[13px] font-semibold text-foreground mb-1.5";
const fieldCls =
  "h-11 w-full rounded-xl border border-border-subtle bg-white/70 px-3.5 text-sm has-[option:disabled:checked]:text-muted not-has-[option:disabled:checked]:text-foreground placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50";
const selectArrowCls =
  "appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25em_1.25em] bg-[center_right_0.5rem] bg-no-repeat";

type ValidationErrors = Partial<
  Record<keyof FormState | "resumeFile" | "math", string>
>;

function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function Field({
  label,
  required,
  error,
  htmlFor,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  error?: string;
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={labelCls}>
        {label}
        {required && <span className="ml-0.5 text-rose-600">*</span>}
      </label>
      {children}
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export default function CareerForm({
  initialJobSlug,
  className,
  defaultCountryCode,
  showRoleDropdown,
}: {
  initialJobSlug?: string;
  className?: string;
  defaultCountryCode?: string;
  showRoleDropdown?: boolean;
}) {
  const initialJob: JobPost | undefined = getJob(initialJobSlug);
  const [form, setForm] = useState<FormState>(() => emptyForm());

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [math, setMath] = useState(newProblem);
  const [mathAnswer, setMathAnswer] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");
  const [appId, setAppId] = useState<string | null>(null);
  const [linkErrors, setLinkErrors] = useState<string[]>([]);
  const { toast, showToast, dismissToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const keySkillsClass = showRoleDropdown ? "sm:col-span-8" : "sm:col-span-12";

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function setAdditionalLink(index: number, value: string) {
    setForm((prev) => ({
      ...prev,
      additionalLinks: prev.additionalLinks.map((link, i) =>
        i === index ? value : link,
      ),
    }));
    setLinkErrors((prev) => prev.map((error, i) => (i === index ? "" : error)));
    if (errors.additionalLinks) {
      setErrors((prev) => ({ ...prev, additionalLinks: undefined }));
    }
  }

  function addAdditionalLink() {
    setForm((prev) => ({
      ...prev,
      additionalLinks: [...prev.additionalLinks, ""],
    }));
    setLinkErrors((prev) => [...prev, ""]);
  }

  function removeAdditionalLink(index: number) {
    setForm((prev) => ({
      ...prev,
      additionalLinks: prev.additionalLinks.filter((_, i) => i !== index),
    }));
    setLinkErrors((prev) => prev.filter((_, i) => i !== index));
  }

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
        test: () => {
          const cleaned = form.phone.trim();
          const match = countryCodes.find((c) =>
            cleaned.startsWith(c.code + " "),
          );
          if (!match) return false;

          const nationalNumber = cleaned
            .slice(match.code.length)
            .replace(/\s/g, "");
          const expectedLen = match.nationalNumberLength || 10;
          return (
            nationalNumber.length === expectedLen && nationalNumber.length > 0
          );
        },
        msg: "Enter a valid mobile number with correct country code",
      },
      {
        field: "totalExperience",
        test: () => !!form.totalExperience,
        msg: "Select total experience",
      },
      {
        field: "noticePeriod",
        test: () => !!form.noticePeriod,
        msg: "Select notice period",
      },
      {
        field: "company",
        test: () => form.company.trim().length >= 2,
        msg: "Enter current/last company",
      },
      {
        field: "location",
        test: () => form.location.trim().length >= 2,
        msg: "Enter current location",
      },
      {
        field: "gender",
        test: () => !!form.gender,
        msg: "Select gender",
      },
      {
        field: "skills",
        test: () => form.skills.trim().length >= 2,
        msg: "Enter your key skills",
      },
      {
        field: "linkedin",
        test: () => isValidLinkedInUrl(form.linkedin.trim()),
        msg: "Enter a valid LinkedIn profile URL",
      },
      {
        field: "additionalLinks",
        test: () =>
          form.additionalLinks.every((link) => isValidHttpUrl(link.trim())),
        msg: "Enter a valid URL for every additional link",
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

    setLinkErrors(
      form.additionalLinks.map((link) =>
        isValidHttpUrl(link.trim()) ? "" : "Enter a valid URL",
      ),
    );

    setErrors(e);
    return Object.keys(e).length === 0;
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

      const payload = {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        jobSlug: initialJob?.slug,
        totalExperience: form.totalExperience,
        noticePeriod: form.noticePeriod,
        role: form.role,
        companyName: form.company.trim(),
        location: form.location.trim(),
        skills: form.skills.trim(),
        gender: form.gender,
        linkedin: normalizeLinkedInUrl(form.linkedin),
        links: form.additionalLinks.map((link) => link.trim()).filter(Boolean),
        coverNote: form.coverNote.trim(),
        resumeName: resumeFile?.name ?? "",
        resumeContentType: resumeFile?.type ?? "application/pdf",
        resumeData: resumeBase64,
      };

      const res = await fetch("/api/career-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        const message =
          data.message || "Something went wrong. Please try again.";
        setServerError(message);
        showToast(message);
        return;
      }
      setStatus("success");
      setAppId(data.applicationId ?? null);
      showToast("Application submitted successfully", "success");
    } catch {
      setStatus("error");
      const message =
        "Could not submit right now. Please email your CV to " +
        siteConfig.infoEmail +
        " instead.";
      setServerError(message);
      showToast(message);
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
    <>
      <Toast toast={toast} onClose={dismissToast} />
      <div
        className={cn(
          "grid overflow-hidden rounded-[28px] border border-border-subtle bg-surface/50 shadow-[0_24px_70px_-30px_rgba(23,19,15,0.35)] lg:grid-cols-[minmax(320px,420px)_1fr]",
          className,
        )}
      >
        <aside className="hidden relative lg:flex flex-col gap-10 bg-(--card-visual-bg) p-8 text-(--card-visual-ink) lg:p-10">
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
              Founded in 2024 and serving clients across 7 countries, we build
              AI and web products end to end. Every application is read by a
              senior engineer — no automated screens.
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
              <header className="mb-6 hidden lg:block">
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

              <div className="grid gap-4 sm:grid-cols-2 mb-3">
                <Field
                  label="Full Name"
                  required
                  error={errors.fullName}
                  htmlFor="fullName"
                >
                  <input
                    id="fullName"
                    className={fieldCls}
                    value={form.fullName}
                    onChange={(e) => set("fullName", e.target.value)}
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                </Field>
                <Field
                  label="Email Address"
                  required
                  error={errors.email}
                  htmlFor="email"
                >
                  <input
                    id="email"
                    type="email"
                    className={fieldCls}
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="name@email.com"
                    autoComplete="email"
                  />
                </Field>
                <Field
                  label="Mobile Number"
                  required
                  error={errors.phone}
                  htmlFor="phone"
                >
                  <PhoneInput
                    id="phone"
                    value={form.phone}
                    onChange={(val) => set("phone", val)}
                    placeholder="98765 43210"
                    defaultCountryCode={defaultCountryCode}
                  />
                </Field>
                <Field
                  htmlFor="totalExperience"
                  label="Total Experience"
                  required
                  error={errors.totalExperience}
                >
                  <select
                    id="totalExperience"
                    className={cn(fieldCls, selectArrowCls)}
                    value={form.totalExperience}
                    onChange={(e) => set("totalExperience", e.target.value)}
                  >
                    <option disabled value="">
                      Select Experience
                    </option>
                    {experienceOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field
                  label="Notice Period"
                  required
                  htmlFor="noticePeriod"
                  error={errors.noticePeriod}
                >
                  <select
                    id="noticePeriod"
                    className={cn(fieldCls, selectArrowCls)}
                    value={form.noticePeriod}
                    onChange={(e) => set("noticePeriod", e.target.value)}
                  >
                    <option disabled value="">
                      Select Notice Period
                    </option>
                    {noticeOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field
                  label="Current / Last Company"
                  required
                  htmlFor="company_name"
                  error={errors.company}
                >
                  <input
                    id="company_name"
                    className={fieldCls}
                    value={form.company}
                    onChange={(e) => set("company", e.target.value)}
                    placeholder="Company name"
                  />
                </Field>
                <Field
                  label="Current Location"
                  required
                  htmlFor="location"
                  error={errors.location}
                >
                  <input
                    id="location"
                    className={fieldCls}
                    value={form.location}
                    onChange={(e) => set("location", e.target.value)}
                    placeholder="City, Country"
                  />
                </Field>
                <Field
                  label="Gender"
                  required
                  htmlFor="gender"
                  error={errors.gender}
                >
                  <select
                    id="gender"
                    className={cn(fieldCls, selectArrowCls)}
                    value={form.gender}
                    onChange={(e) => set("gender", e.target.value)}
                  >
                    <option disabled value="">
                      Select Gender
                    </option>
                    {genderOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-12 mb-3">
                {showRoleDropdown && (
                  <Field
                    className="sm:col-span-4"
                    label="Role/Designation"
                    required
                    htmlFor="role"
                    error={errors.role}
                  >
                    <select
                      id="role"
                      className={cn(fieldCls, selectArrowCls)}
                      value={form.role}
                      onChange={(e) => set("role", e.target.value)}
                    >
                      <option disabled value="">
                        Select Role/Designation
                      </option>
                      {roleOptions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>
                )}

                <div className={keySkillsClass}>
                  <Field
                    label="Key Skills"
                    required
                    htmlFor="skills"
                    error={errors.skills}
                  >
                    <input
                      id="skills"
                      className={fieldCls}
                      value={form.skills}
                      onChange={(e) => set("skills", e.target.value)}
                      placeholder="e.g. React, Next.js, TypeScript, RAG"
                    />
                  </Field>
                </div>
              </div>

              <div className="mt-4">
                <Field
                  label="LinkedIn URL"
                  required
                  htmlFor="linkedin"
                  error={errors.linkedin}
                >
                  <input
                    id="linkedin"
                    type="url"
                    className={fieldCls}
                    value={form.linkedin}
                    onChange={(e) => set("linkedin", e.target.value)}
                    placeholder="Add URL: e.g. https://linkedin.com/in/username"
                    autoComplete="url"
                  />
                </Field>

                {form?.additionalLinks?.map((link, index) => (
                  <div key={index} className="mt-3 flex items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor={`additional-link-${index}`}
                        className={labelCls}
                      >
                        Additional Link {index + 1}
                      </label>
                      <input
                        id={`additional-link-${index}`}
                        type="url"
                        className={fieldCls}
                        value={link}
                        onChange={(e) =>
                          setAdditionalLink(index, e.target.value)
                        }
                        placeholder="e.g. https://github.com/username, https://portfolio.com, etc."
                      />
                      {linkErrors[index] ? (
                        <p className="mt-1 text-xs text-rose-600">
                          {linkErrors[index]}
                        </p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAdditionalLink(index)}
                      className="mt-6.5 rounded-xl border border-border-subtle p-3 text-muted transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                      aria-label={`Remove additional link ${index + 1}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addAdditionalLink}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80"
                >
                  <Plus className="h-4 w-4" />
                  Add another link
                </button>
                {errors?.additionalLinks ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.additionalLinks}
                  </p>
                ) : null}
              </div>

              <div className="mt-4">
                <Field
                  label="Cover Note (optional)"
                  htmlFor="coverNote"
                  error={errors.coverNote}
                >
                  <textarea
                    id="coverNote"
                    rows={3}
                    className={cn(fieldCls, "h-24 resize-y py-2.5")}
                    value={form.coverNote}
                    onChange={(e) => set("coverNote", e.target.value)}
                    placeholder="Tell us briefly why you'd be a great fit…"
                  />
                </Field>
              </div>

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
                    errors?.resumeFile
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
                        {resumeFile.size < 1024 * 1024
                          ? `${Math.max(1, Math.round(resumeFile.size / 1024))} KB`
                          : `${(resumeFile.size / 1024 / 1024).toFixed(1)} MB`}{" "}
                        · click to replace
                      </p>
                    </>
                  ) : (
                    <>
                      <Upload className="h-5 w-5 text-primary" />
                      <p className="text-sm font-medium text-foreground">
                        Please upload your CV / Resume{" "}
                        <span className="text-rose-600">*</span>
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

              <label className="mt-5 flex items-start gap-3 text-sm text-muted">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => set("consent", e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border-subtle accent-primary"
                />
                <span>
                  I agree to be contacted by Fonder Digital about this
                  application and confirm the details above are accurate.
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

              <p className="mt-5 flex items-start gap-2 rounded-xl bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>
                  If you are unable to submit your details, please share your
                  recently updated resume at{" "}
                  <a
                    href={`mailto:${
                      siteConfig.infoEmail
                    }?subject=Career application — ${
                      form.fullName || initialJob?.title || "Fonder Digital"
                    }`}
                    className="font-semibold text-primary"
                  >
                    {siteConfig.infoEmail}
                  </a>
                  .
                </span>
              </p>

              <div className="mt-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="w-max flex items-center gap-3 rounded-xl border border-border-subtle bg-surface/60 px-3.5 py-2.5">
                    <span className="text-[13px] font-bold text-foreground tabular-nums">
                      {math.a} {math.op} {math.b} =
                    </span>
                    <input
                      id="mathAnswer"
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
                    disabled={status === "submitting"}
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
              </div>

              {errors.math ? (
                <p className="mt-1.5 text-xs text-rose-600">{errors.math}</p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </>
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
