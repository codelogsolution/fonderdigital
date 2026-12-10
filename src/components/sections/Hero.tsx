"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Flame } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/ui/Button";
import SplitText from "@/components/motion/SplitText";
import RotatingText from "@/components/motion/RotatingText";
import HeroStage from "@/components/sections/hero/HeroStage";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { heroRailServices, heroSlides } from "@/config/site";

const EASE = [0.16, 1, 0.3, 1] as const;
const heroWords = [
  "AI products",
  "websites",
  "apps",
  "SEO",
  "campaigns",
  "branding",
  "design",
  "content",
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const reduced = useReducedMotionSafe();
  const slide = heroSlides[activeSlide];

  const fade = (delay: number) => ({
    initial: false,
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0 : 0.55,
      delay: reduced ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <section
      id="home"
      className="home-hero relative isolate flex min-h-0 flex-col overflow-hidden [--hero-bg:var(--background)] bg-(--hero-bg) lg:min-h-svh"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-background/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="hero-grid mx-auto flex w-full max-w-7xl flex-1 flex-col items-center gap-10 px-4 pb-8 pt-24 sm:px-6 lg:grid lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:px-8 lg:pb-6 lg:pt-28">
        <div className="relative">
          <motion.div
            {...fade(0.05)}
            className="flex flex-wrap items-center gap-2.5 pt-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-background/70 py-1 pl-1 pr-3.5 text-xs font-semibold backdrop-blur-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-primary to-primary text-white">
                <Flame className="h-3.5 w-3.5" />
              </span>
              Our craft
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-xs font-semibold text-primary">
              Strategy + engineered delivery
            </span>
          </motion.div>

          <h1 className="hero-title mt-7 text-[clamp(2.15rem,10vw,2.6rem)] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[3.5rem]">
            <span className="block whitespace-nowrap">
              <SplitText text="Grow your" className="block" />
            </span>
            <span className="block whitespace-nowrap">
              <SplitText text="business with" className="block" />
            </span>
            <span className="block whitespace-nowrap mt-2">
              <RotatingText
                words={heroWords}
                typeSpeed={140}
                deleteSpeed={100}
                initialHoldPause={1800}
                className="font-bold transition-colors duration-200"
                onWordChange={setActiveSlide}
              />
            </span>
          </h1>

          <div className="hero-tagline mt-5 min-h-16 max-w-xl sm:min-h-14">
            <AnimatePresence mode="wait">
              <motion.p
                key={slide.word}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="text-lg leading-relaxed text-muted"
              >
                {slide.tagline}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            {...fade(0.2)}
            className="hero-lede mt-4 max-w-xl text-base leading-relaxed text-muted"
          >
            Fonder Digital plans and builds AI-enabled products, websites,
            mobile apps, and marketing systems to help growing businesses serve
            customers and work more effectively.
          </motion.p>
          <motion.div
            {...fade(0.28)}
            className="hero-cta mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="/contact" size="lg" className="btn-shine">
              Discuss your project
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/services" variant="outline" size="lg">
              What we build
            </Button>
          </motion.div>

          <motion.div
            {...fade(0.34)}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border-subtle pt-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                <Flame className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold tracking-tight">
                  One connected team
                </p>
                <p className="text-xs text-muted">Strategy through delivery</p>
              </div>
            </div>

            <div>
              <p className="mt-1 text-xs text-muted">
                Clear project rhythm{" "}
                <span className="px-1.5 text-primary">·</span> Visible
                milestones
              </p>
            </div>
          </motion.div>
        </div>

        <HeroStage
          className="hero-stage mx-auto w-full max-w-[288px] sm:max-w-105 lg:max-w-125"
          activeSlide={activeSlide}
        />
      </div>

      <div className="hero-rail mx-auto w-full max-w-8xl shrink-0 px-4 pb-6 sm:px-6 lg:px-8 lg:pb-6 lg:pr-13">
        <div className="flex flex-col gap-6 border-t border-border-subtle pt-6 pb-3 lg:flex-row lg:items-center lg:justify-between">
          <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {heroRailServices.map((service, i) => (
              <motion.li
                key={service.label}
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
                className="flex"
              >
                <Link
                  href={service.href}
                  className="group inline-flex w-full items-center gap-1 rounded-full border border-border-subtle bg-background/70 px-2 py-1.5 text-[11px] font-semibold text-muted backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-[0_10px_24px_-14px_rgba(180,83,9,0.35)] sm:w-auto sm:px-3.5 sm:py-2 sm:text-xs"
                >
                  <service.icon className="h-4 w-4" />
                  {service.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:h-3.5 sm:w-3.5"
                  />
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
