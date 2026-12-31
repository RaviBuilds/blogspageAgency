"use client";

import { motion, useReducedMotion } from "framer-motion";

import { EASE_STUDIO } from "@/lib/motion";
import type { ReactNode } from "react";

type FadeUpProps = {
  children: ReactNode;
  /** Stagger delay in seconds. */
  delay?: number;
  className?: string;
};

/**
 * Scroll-triggered fade-up.
 * Animates only `opacity` + `transform` (hardware-accelerated, no reflow),
 * on the studio easing curve.
 */
export function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: EASE_STUDIO }}
    >
      {children}
    </motion.div>
  );
}
