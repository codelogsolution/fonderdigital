import type { ComponentType } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig, type SocialLink } from "@/config/site";
import { InstagramIcon, LinkedInIcon, BskyIcon } from "@/components/ui/BrandIcons";
import NewsletterForm from "@/components/layout/NewsletterForm";
import BrandMark from "@/components/ui/BrandMark";
import Copyright from "@/components/layout/Copyright";

const socialIcons: Record<
  SocialLink["icon"],
  ComponentType<{ className?: string }>
> = {
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  bsky: BskyIcon,
};

export default function Footer() {
  const phoneDisplay = "+91 (990) 001-4600";
  const phoneTel = `tel:${siteConfig.whatsappNumber.replace(/\D/g, "")}`;

  return (
    <footer className="band-dark relative text-muted group/spark">
      {/* Section-wide mouse-tracking spotlight */}
      <span
        aria-hidden
        className="pointer-events-none fixed inset-0 z-50 opacity-0 transition-opacity duration-500 group-hover/spark:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), var(--primary-soft), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-4 lg:px-8 lg:py-16 lg:pb-9">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Fonder Digital home"
              className="mb-3 inline-flex items-center gap-2"
            >
              <BrandMark className="h-10 w-10 text-foreground" />
              <span className="text-lg font-extrabold tracking-[-0.055em] text-foreground">
                Fonder<span className="text-primary">Digital</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-gray">
              {siteConfig.description}
            </p>

            {siteConfig.socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {siteConfig.socials.map((social) => {
                  const Icon = socialIcons[social.icon];
                  if (!Icon) return null;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="group flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-surface-2/60 text-silver-gray transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary hover:shadow-[0_8px_24px_var(--primary-soft)]"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-bold uppercase tracking-widest text-foreground">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {siteConfig.footerServices.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-silver-gray transition-colors hover:text-primary"
                  >
                    <span
                      aria-hidden
                      className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-bold uppercase tracking-widest text-foreground">
              Company
            </p>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-silver-gray transition-colors hover:text-primary"
                  >
                    <span
                      aria-hidden
                      className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/career"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-on-dark"
                >
                  <span
                    aria-hidden
                    className="h-px w-3 bg-primary transition-all duration-300 group-hover:w-5"
                  />
                  Careers — join the team
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <p className="text-sm font-bold uppercase tracking-widest text-foreground">
              Newsletter
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-gray">
              Want occasional notes on design, engineering, and growth? This
              opens an email draft so you can request updates.
            </p>
            <NewsletterForm className="mt-6 max-w-sm" />

            <ul className="mt-8 space-y-3 text-sm text-silver-gray">
              {[
                { label: "General inquiries", email: siteConfig.infoEmail },
                { label: "Support", email: siteConfig.supportEmail },
              ].map(({ label, email }) => (
                <li key={email} className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span className="min-w-0">
                    <span className="mr-2">{label}:</span>
                    <a
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-primary font-bold"
                    >
                      {email}
                    </a>
                  </span>
                </li>
              ))}
              {siteConfig.location && (
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  {siteConfig.location}
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="mr-2">Phone:</span>
                  <a
                    href={phoneTel}
                    className="transition-colors hover:text-primary font-bold"
                  >
                    {phoneDisplay}
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row">
          <p className="text-sm text-silver-gray text-center">
            <Copyright />
          </p>
          <div className="flex gap-6 text-sm text-silver-gray">
            <Link
              href="/privacy"
              className="transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
