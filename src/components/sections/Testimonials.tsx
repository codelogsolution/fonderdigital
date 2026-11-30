"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials, type Testimonial } from "@/config/site";
import Reveal from "@/components/motion/Reveal";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

const previewReviews: Testimonial[] = [
  {
    name: "Jordan",
    quote:
      "Clear communication and a thoughtful process helped turn our early ideas into a polished experience for our customers.",
    rating: 4.5,
  },
  {
    name: "Akira",
    quote:
      "The team brought structure to a complex brief and made collaboration feel straightforward from the start. They kept us informed at each milestone, explained the thinking behind important choices, and gave us useful ways to share feedback. The final experience felt clear, considered, and aligned with what we wanted to achieve.",
    rating: 4,
  },
  {
    name: "Vicc",
    quote:
      "From the first concepts through final refinements, the work felt considered, responsive, and aligned with our goals.",
    rating: 5,
  },
  {
    name: "Thomson",
    quote:
      "They connected the design and development details into a cohesive product and kept decisions clear throughout. We always understood what was being worked on and why, and the review points made it easy to give timely feedback. The finished experience feels intuitive for our team and gives our customers a clearer way to engage.",
    rating: 4,
  },
  {
    name: "Seth Braddock",
    quote:
      "We appreciated the practical recommendations, quick feedback loops, and the care taken to make the final experience intuitive for our team and customers.",
    rating: 5,
  },
  {
    name: "Jerry",
    quote:
      "A collaborative team translated our early ideas into a clear digital experience. They kept feedback organized, explained decisions, and made the handoff easy for our team to continue.",
    rating: 3.8,
  },
];

function getVisibleCount() {
  if (window.matchMedia("(min-width: 1280px)").matches) return 3;
  if (window.matchMedia("(min-width: 768px)").matches) return 2;
  return 1;
}

// Short reviews (up to 6 lines) render in full. "Read more" only appears when
// 2+ full lines are actually hidden past the clamp — measured on the live
// element, so a half-line overflow never triggers the button.
const HIDDEN_THRESHOLD_PX = 36;

function StarPill({
  rating,
  size = "sm",
}: {
  rating?: number;
  size?: "sm" | "md";
}) {
  const starSize = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5"
      role="img"
      aria-label={
        rating !== undefined
          ? `${rating} out of 5 stars`
          : "Rating not provided"
      }
    >
      {Array.from({ length: 5 }, (_, index) => {
        const fill = rating !== undefined ? rating - index : 0;
        return (
          <span key={index} className={`relative ${starSize}`}>
            <Star
              aria-hidden="true"
              className={`absolute inset-0 ${starSize} text-white/15`}
            />
            {fill > 0 && (
              <Star
                aria-hidden="true"
                className={`absolute inset-0 ${starSize} fill-primary text-primary`}
                style={{
                  clipPath: `inset(0 ${100 - Math.min(1, fill) * 100}% 0 0)`,
                }}
              />
            )}
          </span>
        );
      })}
    </span>
  );
}

function ReviewCard({
  review,
  reviewKey,
  showQuotes,
  expanded,
  onToggle,
}: {
  review: Testimonial;
  reviewKey: string;
  showQuotes: boolean;
  expanded: boolean;
  onToggle: () => void;
}) {
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const [hasMore, setHasMore] = useState(false);

  useLayoutEffect(() => {
    const element = quoteRef.current;
    if (!element) return;
    const check = () => {
      if (expanded) {
        setHasMore(false);
        return;
      }
      const hidden = element.scrollHeight - element.clientHeight;
      setHasMore(hidden > HIDDEN_THRESHOLD_PX);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(element);
    return () => observer.disconnect();
  }, [expanded, reviewKey]);

  const quoteText: ReactNode = showQuotes ? (
    <>&ldquo;{review.quote}&rdquo;</>
  ) : (
    review.quote
  );

  return (
    <figure className="group relative flex h-88 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/4.5 p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/7.5 hover:shadow-[0_30px_60px_-30px_var(--primary-glow)] sm:h-92 sm:p-6">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-10 z-0 font-display text-8xl font-black leading-none text-white/4.5"
      >
        “
      </span>
      <div className="relative z-10">
        <StarPill rating={review.rating} />
      </div>
      <blockquote className="relative z-10 mt-5 flex min-h-0 flex-1 flex-col text-[15px] leading-7 text-foreground sm:text-base">
        <p
          ref={quoteRef}
          id={`review-quote-${reviewKey}`}
          tabIndex={expanded ? 0 : undefined}
          className={
            expanded
              ? "testimonial-quote-scrollbar min-h-0 flex-1 overflow-y-auto pr-1"
              : "line-clamp-6 pr-1"
          }
          {...(expanded ? { "data-lenis-prevent": true } : {})}
        >
          {quoteText}
        </p>
        {hasMore && !expanded && (
          <button
            type="button"
            aria-expanded={false}
            aria-controls={`review-quote-${reviewKey}`}
            onClick={onToggle}
            className="mt-0.5 w-fit rounded-sm text-xs font-medium text-primary-accessible decoration-transparent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Read more <span aria-hidden="true">→</span>
          </button>
        )}
      </blockquote>
      <figcaption className="relative z-10 mt-4 flex shrink-0 items-center gap-1 border-t border-white/10 pt-1">
        <div className="flex items-center gap-2 pt-2">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-linear-to-br from-primary/25 to-primary/5 text-xs font-bold text-primary-accessible shadow-[0_0_20px_-6px_var(--primary-glow)]"
          >
            {review.name
              .split(/\s+/)
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold text-foreground">
              {review.name}
            </span>
            <span className="mt-0.5 block truncate text-xs text-muted-accessible">
              {[review.role, review.company].filter(Boolean).join(" · ") ||
                "Client"}
            </span>
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const [visibleCount, setVisibleCount] = useState(1);
  const [firstVisible, setFirstVisible] = useState(0);
  const [isSpotlit, setIsSpotlit] = useState(false);
  const [expandedReviews, setExpandedReviews] = useState<
    Record<string, boolean>
  >({});
  const reducedMotion = useReducedMotionSafe();
  const isPreview = testimonials.length === 0;
  const reviews = isPreview ? previewReviews : testimonials;
  const total = reviews.length;
  const average =
    reviews.reduce((sum, review) => sum + (review.rating ?? 0), 0) /
    Math.max(total, 1);

  useEffect(() => {
    const updateVisibleCount = () => {
      const nextCount = getVisibleCount();
      setVisibleCount(nextCount);
      setFirstVisible((current) => Math.min(current, Math.max(0, total - 1)));
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount, { passive: true });
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [total]);

  const move = (direction: -1 | 1) => {
    setFirstVisible(
      (current) => (current + direction * visibleCount + total) % total,
    );
  };
  const visibleReviews = Array.from(
    { length: Math.min(visibleCount, total) },
    (_, index) => reviews[(firstVisible + index) % total],
  );
  const canMove = total > visibleCount;

  const arrowClasses =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground backdrop-blur-xl transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary-accessible focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      onPointerMove={(event) => {
        const section = event.currentTarget;
        const bounds = section.getBoundingClientRect();
        section.style.setProperty(
          "--spotlight-x",
          `${event.clientX - bounds.left}px`,
        );
        section.style.setProperty(
          "--spotlight-y",
          `${event.clientY - bounds.top}px`,
        );
        setIsSpotlit(true);
      }}
      onPointerLeave={() => setIsSpotlit(false)}
      className="band-dark relative isolate overflow-hidden border-y border-border-subtle py-8 sm:py-10 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-dots opacity-[0.12] mask-[radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <div className="absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/12 blur-[110px]" />
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-accent-2/10 blur-[110px]" />
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-500 ${
          isSpotlit ? "opacity-0.6" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(520px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), color-mix(in srgb, var(--primary-glow) 60%, transparent), transparent 68%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary-accessible">
                <span aria-hidden="true" className="h-px w-7 bg-primary/60" />
                Client perspectives
              </span>
              <h2
                id="testimonials-heading"
                className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Good work, told in their words.
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <StarPill rating={average} size="md" />
              <span className="text-xs font-semibold text-muted-accessible">
                {average.toFixed(1)} avg · {total} reviews
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 sm:mt-10">
          <div className="relative">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Client reviews"
              className="-my-2 overflow-x-clip py-2 px-6 xl:px-10"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={firstVisible}
                  initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, x: -18 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.28,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
                >
                  {visibleReviews.map((review) => {
                    const reviewKey = `${review.name}-${
                      review.company ?? "client"
                    }`;
                    return (
                      <ReviewCard
                        key={reviewKey}
                        review={review}
                        reviewKey={reviewKey}
                        showQuotes={!isPreview}
                        expanded={Boolean(expandedReviews[reviewKey])}
                        onToggle={() =>
                          setExpandedReviews((current) => ({
                            ...current,
                            [reviewKey]: true,
                          }))
                        }
                      />
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {canMove && (
              <>
                {/* Desktop arrows - outside cards at vertical center */}
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Show previous client reviews"
                  className={`absolute left-0 top-1/2 z-20 -translate-y-1/2 hidden xl:flex ${arrowClasses}`}
                >
                  <ArrowLeft aria-hidden="true" className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Show next client reviews"
                  className={`absolute right-0 top-1/2 z-20 -translate-y-1/2 hidden xl:flex ${arrowClasses}`}
                >
                  <ArrowRight aria-hidden="true" className="h-4.5 w-4.5" />
                </button>

                {/* Mobile/Tablet arrows - at vertical center of first/last visible cards,
                 positioned at card edges (accounting for carousel padding) */}
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Show previous client reviews"
                  className={`absolute left-0 top-1/2 -translate-y-1/2 translate-x-10 xl:hidden ${arrowClasses}`}
                >
                  <ArrowLeft aria-hidden="true" className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Show next client reviews"
                  className={`absolute right-0 top-1/2 -translate-y-1/2 -translate-x-10 xl:hidden ${arrowClasses}`}
                >
                  <ArrowRight aria-hidden="true" className="h-4.5 w-4.5" />
                </button>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
