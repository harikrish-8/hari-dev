"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { navigation, profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const probe = scrollY + window.innerHeight * 0.35;
      let current: string = navigation[0].id;

      for (const item of navigation) {
        const element = document.getElementById(item.id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top + scrollY;
        if (top <= probe) current = item.id;
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        current = "contact";
      }

      setScrolled(scrollY > 16);
      setActiveSection(current);
    };

    const onScrollOrResize = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = [
        toggleRef.current,
        ...(menuRef.current?.querySelectorAll<HTMLElement>("a[href]") ?? []),
      ].filter((element): element is HTMLElement => Boolean(element));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
    <motion.header
      initial={reducedMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || menuOpen
          ? "border-white/[0.07] bg-[#09090b]/[0.78] backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between">
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="HARI.DEV — back to top"
          className="group inline-flex items-center gap-2.5 rounded-md"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-[3px] bg-accent shadow-[0_0_16px_rgba(196,243,107,0.45)] transition-transform duration-300 group-hover:rotate-45"
          />
          <span className="font-mono text-[15px] font-semibold tracking-[0.08em] text-foreground">
            HARI<span className="text-accent">.</span>DEV
          </span>
        </a>

        <div className="hidden items-center gap-1.5 md:flex">
          <nav aria-label="Primary" className="flex items-center">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group relative px-3.5 py-2 text-[13px] transition-colors duration-200 lg:px-4",
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 lg:inset-x-4",
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-50",
                    )}
                  />
                </a>
              );
            })}
          </nav>
          <Link
            href={profile.resumeUrl}
            className="btn btn-secondary btn-compact ml-2 gap-2"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-foreground transition-colors hover:border-accent/40 md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            key="mobile-menu"
            initial={reducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
            }
            transition={{ duration: 0.28, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col overflow-y-auto border-t border-white/[0.06] bg-[#09090b]/[0.97] backdrop-blur-2xl md:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid mask-grid opacity-50"
            />
            <nav
              aria-label="Mobile"
              className="container-page relative flex flex-1 flex-col pb-8 pt-5"
            >
              {navigation.map((item, index) => {
                const isActive = activeSection === item.id;

                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "location" : undefined}
                    initial={reducedMotion ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * index + 0.04,
                      duration: 0.35,
                      ease: EASE,
                    }}
                    className="group flex items-center justify-between border-b border-white/[0.06] py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          "font-mono text-[10px] tracking-[0.2em]",
                          isActive ? "text-accent" : "text-accent/60",
                        )}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={cn(
                          "text-[1.65rem] font-medium tracking-[-0.025em] transition-colors group-hover:text-accent",
                          isActive ? "text-foreground" : "text-zinc-300",
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 text-zinc-600 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </motion.a>
                );
              })}

              <Link
                href={profile.resumeUrl}
                onClick={closeMenu}
                className="mt-5 inline-flex items-center justify-between gap-4 rounded-2xl border border-accent/25 bg-accent/[0.06] px-5 py-4 text-sm font-medium text-accent transition-colors hover:border-accent/45 hover:bg-accent/[0.1]"
              >
                <span className="inline-flex items-center gap-3">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Resume
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="mt-auto flex items-center justify-between gap-4 pt-10">
                <a
                  href={profile.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-foreground"
                >
                  <SiGithub className="h-4 w-4" aria-hidden="true" />@
                  {profile.github.username}
                </a>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                  AI / ML · Full Stack
                </span>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
