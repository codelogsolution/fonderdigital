import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  /** Last part of the title, rendered with the signature light gradient. */
  accent?: string;
  description?: string;
};

export default function PageHeader({
  eyebrow,
  title,
  accent,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden pb-0 pt-30 sm:pb-14 sm:pt-26 lg:pb-12 lg:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-105 bg-grid mask-[radial-gradient(70%_60%_at_50%_0%,black,transparent)] opacity-60" />
        <div className="absolute -top-32 left-1/2 h-105 w-180 -translate-x-1/2 rounded-full bg-primary/12 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={0.05}>
          <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <span aria-hidden className="h-px w-7 bg-primary/45" />
            {eyebrow}
          </span>
        </Reveal>

        <h1 className="mt-5 max-w-4xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.02]">
          <SplitText text={title} by="word" className="inline-block" />
          {accent && (
            <span className="block bg-linear-to-r from-foreground via-primary to-accent-2 bg-clip-text pb-1 text-transparent">
              <SplitText
                text={accent}
                by="word"
                className="inline-block"
                delay={0.2}
              />
            </span>
          )}
        </h1>

        {description && (
          <Reveal delay={0.45}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          </Reveal>
        )}

        <Reveal delay={0.55}>
          <div
            aria-hidden
            className="mt-8 h-px w-full bg-linear-to-r from-transparent via-border-subtle to-transparent"
          />
        </Reveal>
      </div>
    </section>
  );
}
