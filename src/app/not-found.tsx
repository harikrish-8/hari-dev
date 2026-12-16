import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid mask-grid opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[460px] w-[460px] rounded-full bg-accent/[0.08] blur-[130px]"
      />

      <div className="container-page relative flex flex-1 flex-col py-6 sm:py-8">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="HARI.DEV — home"
            className="group inline-flex items-center gap-2.5 rounded-md"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[3px] bg-accent shadow-[0_0_16px_rgba(196,243,107,0.45)] transition-transform duration-300 group-hover:rotate-45"
            />
            <span className="font-mono text-[15px] font-semibold tracking-[0.08em] text-foreground">
              HARI<span className="text-accent">.</span>DEV
            </span>
          </Link>
          <span className="pill">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            Error 404
          </span>
        </header>

        <div className="flex flex-1 flex-col items-start justify-center py-16 lg:py-24">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-accent">
            Off the map
          </p>
          <p
            aria-hidden="true"
            className="mt-5 select-none font-serif text-[9rem] leading-[0.78] tracking-[-0.03em] text-foreground sm:text-[13rem]"
          >
            4<span className="italic text-accent">0</span>4
          </p>
          <h1 className="mt-8 max-w-xl text-balance text-3xl font-medium tracking-[-0.035em] text-foreground sm:text-5xl">
            This page wandered off the grid.
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
            The link may be broken, or the page may have moved. Head back to
            the homepage and keep exploring.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
            <Link href="/#projects" className="btn btn-secondary group">
              View projects
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
          <span>{profile.brand}</span>
          <span>{profile.role}</span>
        </footer>
      </div>
    </main>
  );
}
