"use client";

import { motion, type Variants } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Layers,
} from "lucide-react";
import { SiGithub, SiNextdotjs, SiPython, SiReact } from "react-icons/si";
import { Terminal } from "@/components/Terminal";
import { profile } from "@/data/profile";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.085, delayChildren: 0.12 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

export function Hero() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 sm:pb-28 sm:pt-32 lg:pb-28 lg:pt-28"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-1/4 -z-10 h-[540px] w-[540px] rounded-full bg-accent/[0.075] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-28 -z-10 h-[480px] w-[480px] rounded-full bg-[#6ea8ff]/[0.055] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-background to-transparent"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-10 xl:gap-16">
          {/* Copy */}
          <motion.div
            variants={container}
            initial={reducedMotion ? false : "hidden"}
            animate="visible"
            className="relative z-10"
          >
            <motion.div variants={item}>
              <span className="pill border-white/[0.1] bg-white/[0.03] px-3.5 py-2 text-zinc-300">
                <span
                  aria-hidden="true"
                  className="pulse-soft h-1.5 w-1.5 rounded-full bg-accent"
                />
                {profile.hero.eyebrow}
              </span>
            </motion.div>

            <h1 id="hero-title" className="mt-7">
              <motion.span
                variants={item}
                className="flex items-center gap-3 font-mono text-[clamp(1.05rem,4vw,1.3rem)] font-semibold uppercase leading-none tracking-[0.14em] text-zinc-50 sm:text-[1.4rem] sm:tracking-[0.16em] lg:text-[1.5rem]"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-accent sm:w-8"
                />
                {profile.hero.name}
              </motion.span>

              <motion.span
                variants={item}
                className="mt-5 block text-balance text-[clamp(2.55rem,10.5vw,3.4rem)] font-medium leading-[0.98] tracking-[-0.045em] sm:text-[clamp(3.4rem,7vw,4.5rem)] lg:text-[clamp(3.2rem,5.8vw,4.7rem)]"
              >
                <span className="block">
                  <span className="headline-silver">Building</span>{" "}
                  <em className="pr-[0.06em] font-serif text-accent italic font-normal tracking-[-0.02em]">
                    Ideas.
                  </em>
                </span>
                <span className="headline-silver mt-1 block">Engineering</span>
                <span className="block">
                  <em className="pr-[0.06em] font-serif text-accent italic font-normal tracking-[-0.02em]">
                    Possibilities.
                  </em>
                </span>
              </motion.span>
            </h1>

            <motion.p
              variants={item}
              className="mt-7 font-mono text-[10.5px] uppercase tracking-[0.17em] text-zinc-300 sm:text-xs"
            >
              AI/ML Enthusiast <span className="mx-1.5 text-accent">|</span>{" "}
              Full Stack Developer
            </motion.p>

            <motion.p
              variants={item}
              className="mt-4 max-w-[34rem] text-[15.5px] leading-7 text-muted sm:text-[17px] sm:leading-8"
            >
              {profile.hero.description}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href="#projects" className="btn btn-primary group w-full sm:w-auto">
                Explore My Work
                <ArrowDownRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <a href="#contact" className="btn btn-secondary group w-full sm:w-auto">
                Let&apos;s Connect
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-7">
              <a
                href={profile.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full text-sm text-zinc-400 transition-colors duration-200 hover:text-foreground"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.03] transition-colors duration-200 group-hover:border-accent/40 group-hover:text-accent">
                  <SiGithub className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs tracking-wide">
                  github.com/{profile.github.username}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* Developer visual */}
          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, y: 30, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.28 }}
            className="relative mx-auto w-full max-w-[580px] lg:max-w-none"
          >
            <div className="relative px-1 py-3 sm:px-3 sm:py-4 lg:px-0">
              {/* Orbit geometry */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 sm:h-[560px] sm:w-[560px]"
              >
                <div className="absolute inset-0 rounded-full border border-white/[0.05]" />
                <div className="orbit-spin absolute inset-[8%] rounded-full border border-dashed border-white/[0.09]">
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_18px_rgba(196,243,107,0.6)]" />
                </div>
                <div className="absolute inset-[25%] rounded-full border border-white/[0.04]" />
              </div>

              <div className="relative z-10 flex flex-col gap-3 sm:gap-4">
                {/* Profile summary — in flow so every line stays visible */}
                <aside
                  aria-label="Developer profile summary"
                  className="ml-auto w-full max-w-[430px] rounded-2xl border border-white/[0.08] bg-[#0f1014]/95 p-4 font-mono shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-sm"
                >
                  <p className="sr-only">
                    Focus on AI/ML and web. Build ideas and ship them. Keep
                    learning.
                  </p>
                  <div aria-hidden="true">
                    <div className="flex items-center gap-2 text-[10px] tracking-[0.1em] text-zinc-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                      profile.ts
                      <span className="ml-1 h-px flex-1 bg-white/[0.06]" />
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[10px] leading-5 text-zinc-400">
                      <p>
                        <span className="text-[#9cc2ff]">focus</span>: [
                        <span className="text-accent">&quot;AI/ML&quot;</span>,{" "}
                        <span className="text-accent">&quot;web&quot;</span>]
                      </p>
                      <p>
                        <span className="text-[#9cc2ff]">build</span>: () =&gt;{" "}
                        <span className="text-accent">ship()</span>
                      </p>
                      <p>
                        <span className="text-[#9cc2ff]">learn</span>: () =&gt;{" "}
                        <span className="text-[#9cc2ff]">true</span>
                      </p>
                    </div>
                  </div>
                </aside>

                {/* Terminal */}
                <motion.div
                  className="relative z-10"
                  style={{ rotate: reducedMotion ? 0 : -0.7 }}
                  whileHover={reducedMotion ? undefined : { rotate: 0 }}
                  transition={{ type: "spring", stiffness: 130, damping: 18 }}
                >
                  <Terminal />
                </motion.div>

                {/* Skills — one readable rail at every breakpoint */}
                <ul
                  aria-label="Core skills and focus areas"
                  className="grid grid-cols-2 gap-2"
                >
                  <li className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#131418] px-3 py-2 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.85)]">
                    <BrainCircuit
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold tracking-tight text-zinc-100">
                      AI / ML
                    </span>
                  </li>

                  <li className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#131418] px-3 py-2 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.85)]">
                    <SiReact
                      className="h-4 w-4 shrink-0 text-[#61DAFB]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 text-[11px] font-medium leading-tight text-zinc-200">
                      React <span className="text-zinc-600">·</span> Next.js
                    </span>
                    <SiNextdotjs
                      className="h-3.5 w-3.5 shrink-0 text-zinc-400"
                      aria-hidden="true"
                    />
                  </li>

                  <li className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#131418] px-3 py-2 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.85)]">
                    <SiPython
                      className="h-4 w-4 shrink-0 text-[#6FA8FF]"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-medium text-zinc-200">
                      Python
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                  </li>

                  <li className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[#131418] px-3 py-2 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.85)]">
                    <Layers
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-medium text-zinc-200">
                      Full Stack
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500 transition-colors duration-200 hover:text-zinc-200 lg:flex"
      >
        Scroll to explore
        <span className="relative h-px w-12 overflow-hidden bg-white/15">
          <span className="scroll-dot absolute top-0 h-px w-3 bg-accent" />
        </span>
      </motion.a>
    </section>
  );
}
