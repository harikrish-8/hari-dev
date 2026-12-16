"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface SectionHeadingProps {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      data-reveal=""
      className={cn("relative", className)}
      initial={reducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      animate={reducedMotion ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.45 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.75, ease: EASE }}
    >
      <div className="flex items-center gap-3.5">
        <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-accent">
          {index}
        </span>
        <span aria-hidden="true" className="h-px w-7 bg-accent/50" />
        <span className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-muted sm:text-[11px]">
          {eyebrow}
        </span>
      </div>

      <h2
        id={id}
        className="mt-5 max-w-[20ch] text-balance text-[2.4rem] font-medium leading-[1.02] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[4.15rem]"
      >
        {title}
      </h2>

      {description ? (
        <p className="mt-6 max-w-2xl text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
