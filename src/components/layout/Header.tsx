"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";
import { serviceMenu, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { useScrollLock } from "@/lib/useScrollLock";
import ThemeSwitcher from "@/components/theme/ThemeSwitcher";
import HeaderBookingButton from "@/components/layout/HeaderBookingButton";
import { useLenis } from "@/components/motion/SmoothScroll";


function NavLink({
  label,
  href,
  active,
  chevron = false,
  open = false,
}: {
  label: string;
  href: string;
  active: boolean;
  chevron?: boolean;
  open?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative text-sm font-medium transition-colors duration-300",
        active ? "text-primary" : "text-muted hover:text-foreground",
      )}
    >
      <span className="relative inline-flex items-center gap-1.5">
        {label}
        {chevron && (
          <ChevronDown
            aria-hidden
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-300",
              open && "rotate-180",
            )}
          />
        )}
        <span
          aria-hidden
          className={cn(
            "absolute -left-3.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_10px_var(--primary-glow-strong)] transition-opacity duration-300",
            active ? "opacity-100" : "opacity-0",
          )}
        />
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-1.5 left-0 h-px w-full bg-linear-to-r from-primary to-transparent transition-transform duration-300 ease-out",
          active
            ? "origin-left scale-x-100"
            : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesCloseTimer = useRef<number | null>(null);
  const { scrollY } = useScroll();
  const { stop, start } = useLenis();

  const openServices = () => {
    if (servicesCloseTimer.current) {
      window.clearTimeout(servicesCloseTimer.current);
      servicesCloseTimer.current = null;
    }
    setServicesOpen(true);
  };

  const closeServices = () => {
    servicesCloseTimer.current = window.setTimeout(
      () => setServicesOpen(false),
      140,
    );
  };

  const closeServicesNow = () => {
    if (servicesCloseTimer.current) {
      window.clearTimeout(servicesCloseTimer.current);
      servicesCloseTimer.current = null;
    }
    setServicesOpen(false);
  };

  useScrollLock(menuOpen);

  useEffect(() => {
    if (menuOpen) {
      stop();
    } else {
      start();
    }
  }, [menuOpen, stop, start]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 60rem)").matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && servicesOpen) setServicesOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [servicesOpen]);

  useEffect(
    () => () => {
      if (servicesCloseTimer.current)
        window.clearTimeout(servicesCloseTimer.current);
    },
    [],
  );

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 16));

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <motion.button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-60 cursor-default bg-black/25 backdrop-blur-[1px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={cn(
          "fixed inset-x-0 top-0 z-70 transition-all duration-300",
          menuOpen
            ? "border-b border-border-subtle bg-background shadow-[0_8px_32px_rgba(2,6,23,0.08)]"
            : scrolled
              ? "glass shadow-[0_8px_32px_rgba(2,6,23,0.08)]"
              : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-8">
          <Link
            href="/"
            aria-label="Fonder Digital home"
            className="group flex items-center gap-2"
          >
            <BrandMark className="h-10 w-10 text-foreground transition-transform duration-300 group-hover:-rotate-3" />
            <span className="text-[1.1rem] font-extrabold tracking-[-0.055em] text-foreground sm:text-xl">
              Fonder<span className="text-primary">Digital</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary"
          >
            {siteConfig.nav.map((item) =>
              item.label === "Services" ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={openServices}
                  onMouseLeave={closeServices}
                >
                  <NavLink
                    label={item.label}
                    href={item.href}
                    active={isActive(item.href)}
                    chevron
                    open={servicesOpen}
                  />
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
                        onMouseEnter={openServices}
                        onMouseLeave={closeServices}
                        className="fixed left-1/2 top-20 z-50 w-full max-w-7xl -translate-x-1/2 pt-2 sm:pt-4"
                      >
                        <div className="glass overflow-hidden rounded-2xl shadow-[0_32px_90px_-20px_rgba(2,6,23,0.28)]">
                          <div className="grid grid-cols-2 gap-x-6 gap-y-8 p-6 sm:p-8 lg:grid-cols-4">
                            {serviceMenu.map((group) => (
                              <div key={group.label}>
                                <div className="flex items-center gap-3 border-b border-border-subtle pb-3">
                                  <span
                                    aria-hidden
                                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_12px_var(--primary-glow)]"
                                  />
                                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-foreground">
                                    {group.label}
                                  </p>
                                </div>
                                <ul className="mt-4 space-y-1">
                                  {group.items.map((svc) => (
                                    <li key={svc.label}>
                                      <Link
                                        href={svc.href}
                                        onClick={closeServicesNow}
                                        className="group/item flex items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors duration-200 hover:bg-surface-2/80"
                                      >
                                        <svc.icon className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover/item:scale-110" />
                                        <span className="text-[13px] font-medium text-foreground transition-colors duration-200 group-hover/item:text-primary">
                                          {svc.label}
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between gap-4 border-t border-border-subtle bg-surface-2/50 px-6 py-4 sm:px-8">
                            <p className="text-sm font-medium text-foreground">
                              Looking for something specific?
                            </p>
                            <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                              <Link
                                href="/services"
                                onClick={closeServicesNow}
                                className="text-sm font-semibold text-foreground transition-colors hover:text-primary"
                              >
                                All services
                              </Link>
                              <a
                                href={siteConfig.googleBookingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5"
                              >
                                Book a Call
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={item.href}
                  label={item.label}
                  href={item.href}
                  active={isActive(item.href)}
                />
              ),
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeSwitcher />
            <HeaderBookingButton />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 appearance-none items-center justify-center rounded-xl border border-border-subtle text-foreground transition-colors hover:border-primary/50 hover:text-primary lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              data-lenis-prevent
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="max-h-[calc(100dvh-4rem)] overflow-x-hidden overflow-y-auto overscroll-contain border-t-[0.5px] border-border-subtle bg-background shadow-[0_16px_32px_rgba(2,6,23,0.08)] lg:hidden"
              aria-label="Mobile"
            >
              <div
                className="flex flex-col gap-1 px-4 py-4"
              >
                {siteConfig.nav.map((item) => {
                  const active = isActive(item.href);

                  if (item.label === "Services") {
                    return (
                      <div key={item.href}>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((open) => !open)}
                          aria-expanded={servicesOpen}
                          className={cn(
                            "flex w-full appearance-none items-center justify-between rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                            active
                              ? "border-primary/30 bg-primary/5 text-primary"
                              : "border-transparent text-muted hover:bg-surface-2 hover:text-foreground",
                          )}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-300",
                              servicesOpen && "rotate-180",
                            )}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {servicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="mt-1 space-y-3 pl-3">
                                {serviceMenu.map((group) => (
                                  <div key={group.label}>
                                    <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                                      {group.label}
                                    </p>
                                    <div className="space-y-0.5">
                                      {group.items.map((item) => {
                                        const active = isActive(item.href);
                                        return (
                                          <Link
                                            key={`${group.label}-${item.label}`}
                                            href={item.href}
                                            onClick={() => {
                                              setServicesOpen(false);
                                              setMenuOpen(false);
                                            }}
                                            className={cn(
                                              "block rounded-lg px-3 py-2 text-sm transition-colors",
                                              active
                                                ? "bg-primary/5 font-semibold text-primary"
                                                : "text-muted hover:bg-surface-2 hover:text-primary",
                                            )}
                                          >
                                            {item.label}
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                                <Link
                                  href="/services"
                                  onClick={() => {
                                    setServicesOpen(false);
                                    setMenuOpen(false);
                                  }}
                                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-primary"
                                >
                                  View all services
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "block rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors",
                          active
                            ? "border-primary/30 bg-primary/5 text-primary"
                            : "border-transparent text-muted hover:bg-surface-2 hover:text-foreground",
                        )}
                      >
                        {item.label}
                      </Link>
                    </div>
                  );
                })}
                <div
                  className="mt-3 flex items-center gap-3"
                >
                  <div className="lg:hidden">
                    <ThemeSwitcher />
                  </div>
                  <div className="flex-1">
                    <HeaderBookingButton />
                  </div>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
