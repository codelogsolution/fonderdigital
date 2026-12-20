"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Toast, useToast } from "@/components/ui/Toast";

type NewsletterFormProps = { className?: string };

type Status = "idle" | "submitting" | "success" | "error";

export default function NewsletterForm({ className }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const { toast, showToast, dismissToast } = useToast();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || status === "submitting") return;
    setStatus("submitting");
    try {
      const response = await fetch("/api/newsletter/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), subscribed: true }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
      };
      if (!response.ok) {
        throw new Error(data.message || "Failed to subscribe");
      }
      setStatus("success");
      showToast("You're on the list!", "success");
    } catch (error) {
      setStatus("error");
      showToast(
        error instanceof Error
          ? error.message
          : "Couldn't confirm your subscription.",
      );
    }
  };

  if (status === "success") {
    return (
      <>
        <Toast toast={toast} onClose={dismissToast} />
        <div
        className={cn(
          "flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/5 px-5 py-4",
          className,
        )}
        role="status"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Check className="h-4 w-4" />
        </span>
        <p className="text-sm text-foreground">
          You&apos;re on the list — a welcome email is on its way to{" "}
          <span className="font-semibold">{email}</span>.
        </p>
        </div>
      </>
    );
  }

  if (status === "error") {
    return (
      <>
        <Toast toast={toast} onClose={dismissToast} />
        <div
        className={cn(
          "flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/5 px-5 py-4",
          className,
        )}
        role="alert"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-500">
          <AlertCircle className="h-4 w-4" />
        </span>
        <p className="text-sm text-foreground">
          Couldn&apos;t confirm your subscription. Try again, or email{" "}
          <a
            href={`mailto:${siteConfig.infoEmail}`}
            className="font-semibold text-primary underline underline-offset-4"
          >
            {siteConfig.infoEmail}
          </a>
          .
        </p>
        </div>
      </>
    );
  }

  return (
    <>
      <Toast toast={toast} onClose={dismissToast} />
      <form
      onSubmit={handleSubmit}
      className={cn(
        "flex items-center gap-2 rounded-2xl border border-border-subtle bg-surface-2/60 p-2 transition-colors duration-300 focus-within:border-primary/50",
        className,
      )}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@company.com"
        className="h-10 min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground placeholder:text-muted/60 focus:outline-none"
      />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="flex h-10 shrink-0 items-center gap-2 appearance-none rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-[0_0_24px_var(--primary-line)] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <>
            Request updates <Send className="h-3.5 w-3.5" />
          </>
        )}
      </button>
      </form>
    </>
  );
}
