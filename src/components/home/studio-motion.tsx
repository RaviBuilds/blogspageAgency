"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { useMotionReady } from "@/components/home/progress-reveal";
import { cn } from "@/lib/utils";
import { DURATION, EASE_STUDIO } from "@/lib/motion";

/* Warm Gallery Studio motion primitives for the homepage.

   Same SSR contract as `scroll-reveal.tsx`: the server ships the settled
   composition, the hidden state arms after hydration (`useMotionReady`), and
   reduced motion resolves to the settled state. Transform and opacity only. */

function useReveal<T extends HTMLElement>(margin: "-10% 0px" | "-5% 0px" = "-10% 0px") {
  const ref = useRef<T>(null);
  const reduce = Boolean(useReducedMotion());
  const armed = useMotionReady();
  const inView = useInView(ref, { once: true, margin });
  const settled = reduce || !armed;
  return { ref, show: settled || inView, instant: reduce };
}

/** Hairline rule that draws from the left when it scrolls into view. */
export function Rule({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const { ref, show, instant } = useReveal<HTMLSpanElement>("-5% 0px");
  return (
    <motion.span
      ref={ref}
      aria-hidden
      initial={false}
      animate={{ scaleX: show ? 1 : 0 }}
      transition={{
        duration: instant || !show ? 0 : DURATION.draw,
        delay: instant || !show ? 0 : delay,
        ease: EASE_STUDIO,
      }}
      className={cn("block h-px w-full origin-left bg-border", className)}
    />
  );
}

/** One masked headline line: the text rises out of a clipped box. */
export function MaskedLine({
  children,
  delay = 0,
  className,
  as: Tag = "span",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "span" | "div";
}) {
  const { ref, show, instant } = useReveal<HTMLSpanElement>();
  const Outer = Tag;
  return (
    <Outer className={cn("block overflow-hidden pb-[0.14em] -mb-[0.14em]", className)}>
      <motion.span
        ref={ref}
        initial={false}
        animate={{ y: show ? "0%" : "108%" }}
        transition={{
          duration: instant || !show ? 0 : DURATION.slow,
          delay: instant || !show ? 0 : delay,
          ease: EASE_STUDIO,
        }}
        className="block"
      >
        {children}
      </motion.span>
    </Outer>
  );
}

/** Fade and short rise for a block, once, on scroll. */
export function Rise({
  children,
  delay = 0,
  y = 20,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const { ref, show, instant } = useReveal<HTMLDivElement>();
  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : y }}
      transition={{
        duration: instant || !show ? 0 : DURATION.slow,
        delay: instant || !show ? 0 : delay,
        ease: EASE_STUDIO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
