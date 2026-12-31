"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { StudioFrame } from "@/components/ui/studio-frame";
import { HERO_JOURNEY } from "@/lib/homepage-data";
import { DURATION, EASE_STUDIO } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Studio Work Stage: layered editorial frames of real client work that
 * re-layer as the visitor moves along the journey rail
 * (Brand, Website, Enquiries, Operations, Automation).
 *
 * The shell owns the rail state and lays out the message column (server
 * rendered children) beside the stage, with the rail underneath both.
 * Transform and opacity only; reduced motion renders each state instantly.
 */

type FrameState = { x: number; y: number; s: number; o: number; z: number };

const FRAMES = [
  {
    id: "neodent",
    name: "Neodent",
    image: { src: "/Neodent.jpg", width: 1261, height: 834 },
    alt: "Neodent dental clinic website",
    home: { left: "0%", top: "0%" },
  },
  {
    id: "arogyadiet",
    name: "ArogyaDiet",
    image: { src: "/ArogyaDiet.jpg", width: 1266, height: 862 },
    alt: "ArogyaDiet meal subscription platform",
    home: { left: "16%", top: "20%" },
  },
  {
    id: "pixl-ai",
    name: "Pixl AI",
    image: { src: "/phixlAI.jpg", width: 1264, height: 936 },
    alt: "Pixl AI product presentation site",
    home: { left: "32%", top: "40%" },
  },
] as const;

/** One layout per journey step: [Neodent, ArogyaDiet, Pixl AI]. */
const LAYOUTS: readonly (readonly [FrameState, FrameState, FrameState])[] = [
  // Brand: the clinic identity leads.
  [
    { x: 0, y: 0, s: 1, o: 1, z: 3 },
    { x: 6, y: -4, s: 0.96, o: 0.5, z: 2 },
    { x: 10, y: -8, s: 0.92, o: 0.3, z: 1 },
  ],
  // Website: the platform front page leads.
  [
    { x: -4, y: 2, s: 0.95, o: 0.45, z: 1 },
    { x: 0, y: 0, s: 1, o: 1, z: 3 },
    { x: 6, y: -4, s: 0.95, o: 0.5, z: 2 },
  ],
  // Enquiries: two frames side by side.
  [
    { x: -6, y: -4, s: 1, o: 0.9, z: 2 },
    { x: 4, y: 0, s: 1, o: 1, z: 3 },
    { x: 12, y: 4, s: 0.96, o: 0.5, z: 1 },
  ],
  // Operations: the product leads.
  [
    { x: -8, y: 6, s: 0.92, o: 0.3, z: 1 },
    { x: -4, y: 3, s: 0.96, o: 0.5, z: 2 },
    { x: 0, y: 0, s: 1, o: 1, z: 3 },
  ],
  // Automation: all three stacked evenly.
  [
    { x: -10, y: -6, s: 0.98, o: 0.8, z: 1 },
    { x: 0, y: 0, s: 1, o: 0.92, z: 2 },
    { x: 10, y: 6, s: 1, o: 1, z: 3 },
  ],
];

const LEAD_OF_STEP = [0, 1, 1, 2, 2] as const;

export function HeroStageShell({ children }: { children: ReactNode }) {
  const steps = HERO_JOURNEY.steps;
  const initial = Math.max(0, steps.indexOf(HERO_JOURNEY.highlight));
  const [active, setActive] = useState(initial);
  const reduce = Boolean(useReducedMotion());
  const layout = LAYOUTS[active] ?? LAYOUTS[initial];
  const lead = FRAMES[LEAD_OF_STEP[active] ?? 1];

  return (
    <>
      <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6">{children}</div>

        {/* Studio Work Stage. */}
        <div className="lg:col-span-6 lg:self-center">
          <div className="relative mx-auto aspect-[6/5] w-full max-w-[40rem] lg:ml-auto">
            {FRAMES.map((frame, i) => {
              const st = layout[i];
              return (
                <motion.div
                  key={frame.id}
                  initial={false}
                  animate={{ x: `${st.x}%`, y: `${st.y}%`, scale: st.s, opacity: st.o }}
                  transition={
                    reduce ? { duration: 0 } : { duration: DURATION.slow, ease: EASE_STUDIO }
                  }
                  className="absolute w-[66%]"
                  style={{ ...frame.home, zIndex: st.z }}
                >
                  <StudioFrame
                    tone="obsidian"
                    zoom={false}
                    image={{
                      ...frame.image,
                      alt: frame.alt,
                      sizes: "(min-width: 1024px) 28vw, 70vw",
                      priority: i === 0,
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
          <p
            aria-live="polite"
            className="mx-auto mt-6 flex max-w-[40rem] items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground lg:ml-auto"
          >
            <span className="tabular-nums">
              {String(active + 1).padStart(2, "0")} / {steps[active]}
            </span>
            <span>{lead.name}</span>
          </p>
        </div>
      </div>

      {/* Journey rail. */}
      <nav aria-label={HERO_JOURNEY.label} className="mt-14 lg:mt-16">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {HERO_JOURNEY.label}
        </p>
        <ol className="grid grid-cols-5 border-t border-border">
          {steps.map((step, i) => {
            const on = i === active;
            return (
              <li key={step} className="relative">
                {on ? (
                  <motion.span
                    aria-hidden
                    layoutId="hero-rail-indicator"
                    transition={
                      reduce ? { duration: 0 } : { duration: DURATION.base, ease: EASE_STUDIO }
                    }
                    className="absolute -top-px left-0 h-[2px] w-full bg-vermilion"
                  />
                ) : null}
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    "focus-ring flex min-h-14 w-full flex-col items-start gap-1 px-1 pb-1 pt-4 text-left transition-colors duration-300 sm:flex-row sm:items-baseline sm:gap-3 sm:pr-3",
                    on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="font-mono text-[11px] tabular-nums tracking-[0.1em]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium tracking-tight sm:text-lg">{step}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
