"use client";

import type { ReactNode } from "react";
import Reveal from "@/components/motion/Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  accentAsBlock?: boolean;
  lede?: ReactNode;
  tone?: "light" | "dark";
  layout?: "stacked" | "split";
  align?: "left" | "center";
  aside?: ReactNode;
  id?: string;
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  accentAsBlock = false,
  lede,
  tone = "light",
  layout = "stacked",
  align = "left",
  aside,
  id,
  className,
}: SectionHeaderProps) {
  const centered = align === "center";
  const taglineColor =
    tone === "dark" ? "text-primary-accessible" : "text-accent-2";
  const ruleColor = tone === "dark" ? "bg-primary/60" : "bg-accent-2/55";
  const ledeColor = tone === "dark" ? "text-light-muted" : "text-muted";
  const accentGradient =
    tone === "dark"
      ? "bg-linear-to-r from-primary to-accent-2"
      : "bg-linear-to-r from-foreground via-primary to-accent-2";

  const heading = (
    <>
      <Reveal>
        <span
          className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] ${taglineColor}`}
        >
          <span aria-hidden className={`h-px w-7 ${ruleColor}`} />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          id={id}
          className={`mt-3 text-balance text-3xl font-extrabold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-4xl lg:text-5xl ${
            centered ? "mx-auto" : ""
          }`}
        >
          {title}
          {accent != null ? (
            <span
              className={`bg-clip-text text-transparent ${accentGradient} ${
                accentAsBlock ? "block pb-1" : ""
              }`}
            >
              {accentAsBlock ? accent : ` ${accent}`}
            </span>
          ) : null}
        </h2>
      </Reveal>
      {lede ? (
        <Reveal delay={0.1}>
          <p
            className={`mt-5 text-base leading-relaxed sm:text-lg ${ledeColor} ${
              centered ? "mx-auto max-w-2xl" : "max-w-xl"
            }`}
          >
            {lede}
          </p>
        </Reveal>
      ) : null}
    </>
  );

  const innerClass = centered ? "mx-auto max-w-3xl text-center" : "";

  const block = aside ? (
    <div
      className={
        layout === "split"
          ? `grid grid-cols-1 gap-6 ${innerClass} lg:grid-cols-2 lg:items-end lg:gap-x-16`
          : innerClass
      }
    >
      <div className={layout === "split" ? "max-w-2xl" : ""}>{heading}</div>
      <Reveal delay={0.1}>
        <div className={centered ? "lg:justify-self-center" : ""}>{aside}</div>
      </Reveal>
    </div>
  ) : (
    <div className={innerClass}>{heading}</div>
  );

  return className ? <div className={className}>{block}</div> : block;
}
