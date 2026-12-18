"use client";

import {
  BarChart3,
  Camera,
  MessageCircle,
  Share2,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/motion/Reveal";

type Channel = {
  icon: LucideIcon;
  name: string;
  detail: string;
};

const channels: Channel[] = [
  {
    icon: Camera,
    name: "Instagram & Facebook",
    detail: "Feeds, stories, and reels planned around what each stage of your audience needs to see.",
  },
  {
    icon: BarChart3,
    name: "LinkedIn",
    detail: "Thought leadership and campaign support for B2B audiences that buy on credibility.",
  },
  {
    icon: MessageCircle,
    name: "Community & X",
    detail: "Conversational presence where your audience already discusses your category.",
  },
];

const deliverables = [
  "Channel plan: which platforms fit your audience and goals, and why",
  "Content themes, calendar, and production cadence agreed before work starts",
  "Creative briefs and assets sized for feed, story, and campaign use",
  "Posting, community replies, and moderation within the agreed scope",
  "Reporting that ties engagement to the business actions you actually track",
];

export default function SocialMediaSection() {
  return (
    <section
      id="social-media"
      aria-label="Social media marketing"
      className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-grid opacity-30 mask-[linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -left-48 top-1/4 h-96 w-96 rounded-full bg-primary/8 blur-[120px]" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <Reveal direction="left">
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden className="h-px w-7 bg-primary/55" />
            Social media marketing
          </span>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Social that sounds like your brand — and moves toward a goal.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            We plan organic social the same way we plan campaigns: around your
            audience, your offer, and the next action you want people to take.
            Then we keep the output consistent, useful, and on-brand across the
            channels that matter to you.
          </p>
          <div className="mt-7 space-y-3">
            {channels.map(({ icon: Icon, name, detail }) => (
              <div
                key={name}
                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-background/70 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="h-4.5 w-4.5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">{name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.08}>
          <div className="rounded-2xl border border-border-subtle bg-surface/60 p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <Share2 className="h-5 w-5" aria-hidden />
              </span>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-muted">
                What the work includes
              </p>
            </div>
            <ul className="mt-6 space-y-3">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border-subtle bg-background/75 p-4 text-sm text-foreground/90"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5">
              {[
                "Content calendar",
                "Creative production",
                "Community support",
                "Reporting",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border-subtle bg-background/80 px-3 py-1.5 text-[10px] font-semibold text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
