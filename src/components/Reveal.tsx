"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
}

/** Scroll-triggered reveal that renders instantly when motion is reduced. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  amount = 0.2,
}: RevealProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      data-reveal=""
      className={cn(className)}
      initial={reducedMotion ? false : { opacity: 0, y }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      animate={reducedMotion ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
      transition={
        reducedMotion ? { duration: 0 } : { duration: 0.72, ease: EASE, delay }
      }
    >
      {children}
    </motion.div>
  );
}
