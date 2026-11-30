"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

const items = [
  {
    question: "Do you only work on AI projects?",
    answer:
      "No. AI is our strength, not our only service. Many clients come to us for web and mobile apps, custom software, UI/UX, or digital marketing — and add AI later when they're ready.",
  },
  {
    question: "Can you take over a project from another agency?",
    answer:
      "In most cases, yes. We audit the current state of your project first, identify the risks, and only then outline a realistic path forward. If we can't add value, we'll tell you that too.",
  },
  {
    question: "How do you price your projects?",
    answer:
      "There's no one size. Pricing depends on scope, complexity, and goals. After a discovery call, you get a clear, fixed proposal — no surprises.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We don't disappear. Every client gets 12 months of post-launch support — bug fixes, improvements, and updates — at no extra charge.",
  },
  {
    question: "How will we be kept in the loop?",
    answer:
      "Through a live dashboard, daily and weekly updates, and regular status calls. If something changes, we tell you first — not at launch.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free discovery call. Bring an idea or a problem, and we'll give you an honest answer on whether we're the right fit for it.",
  },
];

export default function AboutFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const id = useId();

  return (
    <section className="relative overflow-hidden bg-surface/30 py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[100px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          <Reveal direction="left">
            <div className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
                FAQ
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl text-balance">
                Good questions, straight answers.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Everything we're asked most often, before we start working
                together.
              </p>
              <div className="mt-8 rounded-2xl border border-border-subtle bg-background/50 p-5">
                <p className="text-sm font-semibold text-foreground">
                  Still curious about something?
                </p>
                <p className="mt-1 text-sm text-muted/80">
                  Ask us directly — a real senior person will answer, not a
                  sales bot.
                </p>
                <a
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Start a conversation
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <div className="space-y-4">
              {items.map(({ question, answer }, index) => {
                const open = openIndex === index;
                const triggerId = `${id}-question-${index}`;
                const panelId = `${id}-answer-${index}`;

                return (
                  <div
                    key={question}
                    className={`group relative overflow-hidden rounded-2xl border bg-background/60 transition-all duration-300 ${
                      open
                        ? "border-primary/40 shadow-[0_16px_44px_-24px_var(--primary-glow-strong)]"
                        : "border-border-subtle hover:border-primary/25"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-1 -top-4 select-none font-display text-5xl font-black text-foreground/4 transition-colors duration-300 group-hover:text-primary/10"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="relative">
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(open ? null : index)}
                        className="flex w-full cursor-pointer appearance-none items-center justify-between gap-4 p-5 text-left text-base font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:p-6"
                      >
                        <span>{question}</span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            open
                              ? "rotate-45 border-primary bg-primary text-primary-foreground"
                              : "border-border-subtle text-primary"
                          }`}
                        >
                          <Plus aria-hidden="true" className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!open}
                      inert={!open}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                        open
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6">
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
