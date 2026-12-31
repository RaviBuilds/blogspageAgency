"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EditorialMedia } from "@/components/ui/editorial-media";
import { HERO_JOURNEY } from "@/lib/homepage-data";
import { HERO_MEDIA } from "@/lib/studio-media";
import { cn } from "@/lib/utils";

/**
 * Eight-cell living gallery. The top row holds four tall portrait windows and
 * the lower row four shorter landscape windows. Every cell plays a local,
 * muted, seamless-loop architectural film over its own first-frame still,
 * with a slow drift and a staggered light sweep travelling across the grid.
 * A single active journey state changes the light path across the whole
 * installation without tying any cell to client work.
 */
const ACTIVE_CELLS = [
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
  [4, 0],
] as const;

export function HeroStageShell({ children }: { children: ReactNode }) {
  const steps = HERO_JOURNEY.steps;
  const initial = Math.max(0, steps.indexOf(HERO_JOURNEY.highlight));
  const [active, setActive] = useState(initial);
  const reduce = Boolean(useReducedMotion());

  return (
    <div className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-4 grid-rows-[minmax(0,1.65fr)_minmax(0,.82fr)]"
      >
        {HERO_MEDIA.map((asset, index) => {
          const highlighted = (ACTIVE_CELLS[active] as readonly number[]).includes(index);
          return (
            <motion.div
              key={asset.id}
              initial={false}
              animate={{
                opacity: highlighted ? 1 : 0.72,
                filter: highlighted ? "brightness(1.08) saturate(.82)" : "brightness(.78) saturate(.7)",
              }}
              transition={{ duration: reduce ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative min-h-0 overflow-hidden border-b border-r border-white/15 last:border-r-0",
                index >= 4 && "border-b-0",
              )}
            >
              <EditorialMedia
                asset={asset}
                video={!reduce}
                priority={index < 4}
                overlay={false}
                className="size-full"
                mediaClassName={cn(
                  "hero-film-plane scale-[1.08] motion-reduce:scale-100",
                  index % 2 === 1 && "[animation-direction:reverse]",
                )}
              />
              <span
                className="hero-cell-sweep absolute inset-0 bg-[linear-gradient(115deg,transparent_18%,rgba(245,242,235,.22)_48%,transparent_72%)] mix-blend-soft-light motion-reduce:hidden"
                style={{ animationDelay: `${index * 1.1}s` }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Calibrated obsidian veil and radial reading field. */}
      <div aria-hidden className="absolute inset-0 bg-[rgba(15,16,17,.62)]" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_28%_40%,rgba(15,16,17,.28)_0%,rgba(15,16,17,.74)_43%,rgba(15,16,17,.22)_78%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-12 lg:px-8 lg:py-16">
        <div className="max-w-[56rem]">{children}</div>
      </div>

      <nav
        aria-label={HERO_JOURNEY.label}
        className="relative z-10 border-t border-white/20 bg-surface-dark/35 px-6 backdrop-blur-sm lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <p className="pt-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/55">
            {HERO_JOURNEY.label}
          </p>
          <ol className="grid grid-cols-2 pb-4 sm:grid-cols-5">
            {steps.map((step, index) => {
              const on = index === active;
              return (
                <li key={step} className="relative">
                  {on ? (
                    <motion.span
                      aria-hidden
                      layoutId="hero-journey-light"
                      className="absolute inset-x-0 top-0 h-px bg-vermilion"
                      transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : null}
                  <button
                    type="button"
                    aria-pressed={on}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    className={cn(
                      "focus-ring min-h-12 w-full border-t border-white/15 pr-4 text-left text-sm font-medium transition-colors duration-500 sm:min-h-14",
                      on ? "text-white" : "text-white/48 hover:text-white/80",
                    )}
                  >
                    {step}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </div>
  );
}
