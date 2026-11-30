import Image from "next/image";
import { Target, Zap, Shield, BarChart3 } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import Reveal from "@/components/motion/Reveal";
import AboutByTheNumbers from "@/components/sections/AboutByTheNumbers";
import AboutFaq from "@/components/sections/AboutFaq";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn how Fonder Digital provides AI development, web and mobile apps, custom software, UI/UX design, and digital marketing with full visibility and senior team execution.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      {/* Hero / Opening Statement — with image (replaces PageHeader + Section 1) */}
      <section className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-38 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
            alt="Modern tech office workspace"
            fill
            className="object-cover opacity-10"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-background" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal direction="left">
              <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-border-subtle bg-linear-to-br from-primary/10 to-transparent">
                <Image
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80"
                  alt="Fonder Digital team collaborating on AI project"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex gap-3 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                    AI Development
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white/90 text-xs font-semibold">
                    Web & Mobile
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white/90 text-xs font-semibold">
                    Digital Marketing
                  </span>
                </div>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.1}>
              <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
                About Fonder Digital
              </p>
              <h1 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl xl:text-6xl text-balance">
                Building intelligent digital products — with full visibility.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg max-w-xl">
                Fonder Digital is a Noida-based technology and AI development
                agency founded in 2024. We help startups, entrepreneurs, and
                established businesses across India, the USA, UK, and Canada
                build, automate, and scale through generative AI, AI-powered
                applications, web and mobile development, custom software, UI/UX
                design, and digital marketing. One senior team. One point of
                contact. Zero black boxes.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 2: Why We Exist — with image */}
      <section className="py-14 sm:py-20 bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal direction="left" delay={0.1} className="order-2 lg:order-1">
              <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
                Why We Exist
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl text-balance">
                Most agencies hand you a promise. We hand you a live view of the
                work.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg max-w-xl">
                Fonder was founded on a simple observation: hiring an agency
                often means losing visibility. You share a brief, you wait, and
                you find out what went wrong at launch — or not at all. Add the
                complexity of AI to the mix, and most teams bolt "AI features"
                onto old processes and call it innovation. We built Fonder to
                work differently. Every client gets a live dashboard with daily
                and weekly updates, a small senior team that never hands your
                project off, and a full year of post-launch support. Because our
                responsibility doesn't end with the launch email.
              </p>
            </Reveal>
            <Reveal direction="right" className="order-1 lg:order-2">
              <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-border-subtle bg-linear-to-br from-primary/5 to-transparent">
                <Image
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80"
                  alt="Live project dashboard with real-time collaboration"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex gap-3 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-semibold">
                    Live Dashboard
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white/90 text-xs font-semibold">
                    Daily Updates
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white/90 text-xs font-semibold">
                    12-Month Support
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Our Principles — equal height cards with professional hover images */}
      <section className="py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-radial from-primary/5 via-transparent to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary mx-auto">
              <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
              How We Work
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              Four principles, on every project.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {[
              {
                icon: Target,
                title: "Outcomes before output",
                description:
                  "We start with the business goal — what should this product do for your revenue, cost, or customer experience — and build backward from there.",
                bgImage:
                  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
              },
              {
                icon: Zap,
                title: "AI-first, not AI-washed",
                description:
                  "Intelligent systems are designed in from the first architecture decision, not layered on at the end as a feature list.",
                bgImage:
                  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80",
              },
              {
                icon: Shield,
                title: "Senior team, no handoffs",
                description:
                  "Your project is worked on by people who know it end to end. No juniors picking up what seniors started. No account-manager relay.",
                bgImage:
                  "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&q=80",
              },
              {
                icon: BarChart3,
                title: "Transparency as the default",
                description:
                  "Live dashboard, regular updates, honest status calls. If something is at risk, you hear it from us first — not from a milestone slipping.",
                bgImage:
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
              },
            ].map((principle, idx) => (
              <Reveal
                key={principle.title}
                delay={idx * 0.09}
                direction="up"
                className={`sm:mt-0 ${
                  idx % 2 === 1 ? "sm:translate-y-0 lg:translate-y-6" : ""
                }`}
              >
                <div className="group relative h-full overflow-hidden rounded-3xl border border-border-subtle bg-surface/50 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_56px_-24px_var(--primary-glow-strong)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-primary via-accent-2 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-4 select-none font-display text-6xl font-black leading-none text-foreground/5 transition-colors duration-500 group-hover:text-primary/15"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Image
                      src={principle.bgImage}
                      alt=""
                      fill
                      className="object-cover scale-110 group-hover:scale-100 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-background/98 via-background/40 to-background/60" />
                  </div>
                  <div className="relative p-6 sm:p-7 h-full flex flex-col">
                    <span className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-accent-2 text-primary-foreground shadow-[0_10px_24px_-10px_var(--primary-glow-strong)] transition-transform duration-500 group-hover:scale-110">
                      <principle.icon className="h-6 w-6" />
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-foreground">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted/85">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: By the Numbers — scroll cascade */}
      <AboutByTheNumbers />

      {/* Section 5: Leadership — The Core Team */}
      <section className="relative py-14 sm:py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-accent-2/10 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary mx-auto">
              <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
              Leadership
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              The people accountable for your project.
            </h2>
          </Reveal>

          <div className="mt-16 relative">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch relative z-10">
              {[
                {
                  name: "VISHAL MEHTA",
                  role: "Founder & CEO",
                  desc: "Founded Fonder after 7 years in growth — digital, content, and performance — with one rule: a client should never have to guess where their project stands.",
                  focus: "Growth, strategy & delivery",
                  side: "center",
                },
                {
                  name: "RISHABH",
                  role: "Co-founder & CTO",
                  desc: "Owns Fonder's technology side — architecture, AI systems, and backend engineering. Every stack decision and system we build for clients passes through his desk, so what ships is what was planned, not what survived.",
                  focus: "Architecture, AI & engineering",
                  side: "left",
                },
                {
                  name: "SHAURYA",
                  role: "Co-founder & Head of Design & Frontend",
                  desc: "Leads design and the interface your customers actually touch — from first wireframe to the final pixel. If it doesn't convert, it doesn't ship.",
                  focus: "Design, UX & frontend",
                  side: "right",
                },
              ].map((member, idx) => {
                const isCEO = member.name === "VISHAL MEHTA";
                // Mobile/tablet: CEO first (idx 0), then Rishabh (idx 1), then Shaurya (idx 2)
                // Desktop (lg, 3 cols): CEO centered, Rishabh left, Shaurya right
                const orderClasses = isCEO
                  ? "order-1 lg:order-2"
                  : member.side === "left"
                    ? "order-2 lg:order-1"
                    : "order-3";
                return (
                  <Reveal
                    key={member.name}
                    delay={idx * 0.12}
                    direction="up"
                    className={orderClasses}
                  >
                    <div
                      className={`group relative h-full rounded-3xl overflow-hidden border transition-all duration-700 flex flex-col ${
                        isCEO
                          ? "lg:scale-[1.06] lg:-translate-y-6 lg:z-30 lg:shadow-[0_40px_100px_-30px_var(--primary-glow-strong)] border-primary/40 bg-linear-to-b from-surface/80 to-surface/40 ring-1 ring-primary/20"
                          : "lg:z-10 bg-surface/50 border-border-subtle hover:border-primary/30 hover:shadow-[0_24px_60px_-20px_var(--primary-glow)]"
                      }`}
                    >
                      {/* Top accent bar - thicker for CEO */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-accent-2 to-transparent ${isCEO ? "h-2" : ""}`}
                      />

                      {/* Subtle background glow for CEO */}
                      {isCEO && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-4 bg-[radial-gradient(ellipse_at_center,var(--primary-glow)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                        />
                      )}

                      <div className="relative flex flex-col h-full p-6 lg:p-8">
                        {/* Monogram */}
                        <div className="flex items-center gap-4 mb-6">
                          <span
                            className={`flex shrink-0 items-center justify-center rounded-2xl font-display font-bold text-primary-foreground shadow-[0_12px_32px_-12px_var(--primary-glow-strong)] transition-all duration-500 group-hover:scale-110 group-hover:-rotate-2 ${
                              isCEO
                                ? "h-18 w-18 bg-linear-to-br from-primary via-accent-2 to-primary text-3xl"
                                : "h-15 w-15 bg-linear-to-br from-primary to-accent-2 text-xl"
                            }`}
                          >
                            {member.name
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                              {member.role}
                            </p>
                            <h3
                              className={`mt-1 font-extrabold tracking-tight text-foreground ${isCEO ? "text-2xl lg:text-3xl" : "text-2xl lg:text-3xl"}`}
                            >
                              {member.name}
                            </h3>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm leading-relaxed text-muted flex-1">
                          {member.desc}
                        </p>

                        {/* Footer - always at bottom */}
                        <div className="mt-8 flex items-center gap-3 border-t border-border-subtle pt-6">
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full bg-primary transition-transform duration-300 group-hover:scale-150 ${
                              isCEO ? "h-2.5 w-2.5" : ""
                            }`}
                          />
                          <p
                            className={`text-xs font-semibold uppercase tracking-[0.14em] text-foreground/70 ${isCEO ? "text-sm" : ""}`}
                          >
                            {member.focus}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Section separator before Team */}
          <div className="mt-16 hidden lg:block">
            <div className="relative">
              <div className="absolute left-0 right-0 top-1/2 h-px bg-linear-to-r from-transparent via-border-subtle to-transparent" />
              <div className="relative flex items-center justify-center">
                <span className="bg-background px-6 text-xs font-bold uppercase tracking-[0.2em] text-muted/60">
                  The Team
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: The Team — with image */}
      <section className="py-14 sm:py-20 bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal direction="left">
              <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-border-subtle bg-linear-to-br from-primary/5 to-transparent">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Fonder team working across multiple time zones"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex gap-3 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                    17 Specialists
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white/90 text-xs font-semibold">
                    IST • ET • UK Hours
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white/90 text-xs font-semibold">
                    Senior Only
                  </span>
                </div>
              </div>
            </Reveal>
            <Reveal
              direction="right"
              delay={0.1}
              className="order-2 lg:order-1"
            >
              <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
                The Team
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl text-balance">
                A small senior team across time zones.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg max-w-xl">
                Fonder runs on 17 designers, engineers, and marketers working
                across IST, ET, and UK hours — so your project keeps moving
                while you sleep. Fewer people on your account than most agencies
                put on it, which means every name you meet owns the outcome, not
                just a task in the list.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Design",
                  "Frontend",
                  "Backend",
                  "AI/ML",
                  "DevOps",
                  "Growth",
                  "Content",
                  "Strategy",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full border border-border-subtle bg-surface text-sm font-medium text-foreground/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 7: Who We Work With — with image */}
      <section className="py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-radial from-primary/3 via-transparent to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal direction="left" className="order-2 lg:order-1">
              <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
                Who We Work With
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl text-balance">
                From seed-stage startups to established companies.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg max-w-xl">
                Fonder partners with founders and teams in India, the USA, UK,
                Canada, and beyond — across fintech, e-commerce, SaaS,
                healthcare, and other target industries. If you're building
                something ambitious or automating something that shouldn't be
                done by hand, you're our kind of client.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Fintech",
                  "E-commerce",
                  "SaaS",
                  "Healthcare",
                  "EdTech",
                  "PropTech",
                  "Logistics",
                ].map((industry) => (
                  <span
                    key={industry}
                    className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal
              direction="right"
              delay={0.1}
              className="order-1 lg:order-2"
            >
              <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-border-subtle bg-linear-to-br from-primary/10 to-transparent">
                <Image
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80"
                  alt="Global collaboration across industries"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex gap-3 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                    Global Clients
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white/90 text-xs font-semibold">
                    Multiple Industries
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur text-white/90 text-xs font-semibold">
                    Ambitious Projects
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 8: FAQ — accordion */}
      <AboutFaq />

      {/* Section 9: Closing CTA — with subtle background */}
      <section className="py-14 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=1200&q=80"
            alt="Planning a project together"
            fill
            className="object-cover opacity-5"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/5 via-transparent to-background" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <Reveal className="text-center max-w-4xl mx-auto">
            <div className="max-w-4xl mx-auto bg-linear-to-b from-primary/5 to-surface/50 rounded-3xl border border-primary/10 p-8 sm:p-12 lg:p-16">
              <p className="mx-auto inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <span aria-hidden="true" className="h-px w-7 bg-primary/55" />
                Ready When You Are
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-4xl lg:text-5xl text-balance">
                Let's talk about what you're building.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg max-w-2xl mx-auto">
                Book a free 30-minute discovery call. Come with an idea, a
                half-built product, or a problem. Leave with a clear plan — and
                an honest answer on whether we're the right fit for it.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <a
                  href="/contact"
                  className="w-full sm:w-auto rounded-full bg-primary px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-primary-foreground shadow-[0_8px_24px_-8px_var(--primary-glow-strong)] transition-all hover:shadow-[0_12px_32px_-8px_var(--primary-glow-strong)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  Book a Free Discovery Call →
                </a>
                <a
                  href="/contact"
                  className="w-full sm:w-auto rounded-full border-2 border-primary px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-primary transition-all hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  Discuss Your Project
                </a>
              </div>
              <p className="mt-8 text-sm text-muted/60">
                No sales pressure. Just a clear conversation about what's
                possible.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
