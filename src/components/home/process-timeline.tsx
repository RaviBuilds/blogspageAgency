"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

import { PROCESS } from "@/lib/homepage-data";
import { EASE_STUDIO } from "@/lib/motion";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";
import { EditorialMedia } from "@/components/ui/editorial-media";
import { PROCESS_MEDIA } from "@/lib/studio-media";
import { cn } from "@/lib/utils";

/* MOVEMENT 6: How we work. Stone surface.

   Left (lg+): a sticky "Studio Dossier" card on warm obsidian. It follows the
   active phase: a live indicator, the phase number and title in oversized
   type, the "You end with" deliverable, and a four-row phase register with
   progress ticks. Right: PHASE 01 to PHASE 04 as hairline-divided chapters
   carrying the full copy (description, "You see", "You end with").

   Scroll sync is unchanged in kind: one section-level `useScroll` progress
   value, mapped to the active phase at the same boundaries the earlier
   artifact panel crossfaded on (0.28 / 0.50 / 0.74). Reversible: scrolling up
   winds the dossier back. Reduced motion keeps the state sync and drops the
   transitions. The dossier repeats copy the chapters already carry, so it is
   hidden from assistive tech; the chapters are the source of truth.

   Preserved: `id="process"`, every PROCESS string, the entry and terminal
   labels ("Your business" and "Ready for your customers"). */

const HEADING_TEXT = PROCESS.heading;
const HEADING_ACCENT = "You need to know what happens next.";
const HAS_ACCENT = HEADING_TEXT.endsWith(HEADING_ACCENT);
const HEADING_MAIN = HAS_ACCENT
  ? HEADING_TEXT.slice(0, HEADING_TEXT.length - HEADING_ACCENT.length)
  : HEADING_TEXT;

/** Section progress at which phases 2, 3 and 4 become active. */
const PHASE_BOUNDARIES = [0.28, 0.5, 0.74] as const;

function phaseAt(progress: number): number {
  if (progress >= PHASE_BOUNDARIES[2]) return 3;
  if (progress >= PHASE_BOUNDARIES[1]) return 2;
  if (progress >= PHASE_BOUNDARIES[0]) return 1;
  return 0;
}

function StudioDossier({ active }: { active: number }) {
  const reduce = Boolean(useReducedMotion());
  const step = PROCESS.steps[active];

  return (
    <div
      aria-hidden
      className="dark relative flex min-h-[34rem] flex-col rounded-[6px] bg-background p-8 text-foreground ring-1 ring-inset ring-border"
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          Studio Dossier
        </p>
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-sage" />
          Phase {step.number} / 04
        </p>
      </div>

      <div className="relative mt-10 min-h-[15rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.number}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: EASE_STUDIO }}
          >
            <span className="block font-mono text-[clamp(5rem,9vw,8rem)] font-medium leading-[0.85] tracking-[-0.06em] text-foreground/90 tabular-nums">
              {step.number}
            </span>
            <p className="mt-6 font-display text-[clamp(2.5rem,4vw,3.5rem)] italic leading-none tracking-[-0.03em]">
              {step.title}
            </p>
            <p className="mt-6 border-t border-border pt-4 text-sm leading-relaxed">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                You end with:
              </span>{" "}
              <span className="text-foreground/90">{step.outcome}</span>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Phase register: four rows, ticks fill as the phases are reached. */}
      <ul className="mt-auto pt-10">
        {PROCESS.steps.map((s, i) => (
          <li
            key={s.number}
            className="flex items-center gap-4 border-t border-border py-3"
          >
            <span
              className={cn(
                "font-mono text-xs tabular-nums transition-colors duration-300",
                i <= active ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {s.number}
            </span>
            <span
              className={cn(
                "flex-1 text-sm font-medium tracking-tight transition-colors duration-300",
                i <= active ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {s.title}
            </span>
            <span className="relative h-px w-16 overflow-hidden bg-border">
              <motion.span
                className="absolute inset-0 origin-left bg-foreground"
                initial={false}
                animate={{ scaleX: i <= active ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: EASE_STUDIO }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PhaseChapter({
  step,
  index,
  active,
}: {
  step: (typeof PROCESS.steps)[number];
  index: number;
  active: number;
}) {
  const isActive = index === active;
  return (
    <Rise>
      <article className="relative border-t border-border py-12 lg:py-16">
        <span
          aria-hidden
          className={cn(
            "absolute left-0 top-0 h-full w-[2px] origin-top bg-foreground transition-transform duration-500 ease-out motion-reduce:transition-none",
            isActive ? "scale-y-100" : "scale-y-0",
          )}
        />
        <div className="pl-6 lg:pl-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Phase {step.number}
          </p>
          <h3 className="mt-4 text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground lg:text-4xl">
            {step.title}
          </h3>
          <EditorialMedia
            asset={PROCESS_MEDIA[index]}
            alt={`${step.title} studio process atmosphere`}
            className="mt-6 aspect-[3/1] rounded-[3px] ring-1 ring-inset ring-foreground/10"
          />
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2">
            {step.description}
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed">
            <span className="font-semibold text-foreground">You see:</span>{" "}
            <span className="text-muted-foreground">{step.see}</span>
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed">
            <span className="font-semibold text-foreground">You end with:</span>{" "}
            <span className="text-muted-foreground">{step.outcome}</span>
          </p>
        </div>
      </article>
    </Rise>
  );
}

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  /* ONE section-level progress value drives the active phase. Reversible:
     scrolling back up winds the dossier backwards. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.5"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = phaseAt(value);
    setActive((current) => (current === next ? current : next));
  });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative scroll-mt-24 bg-stone"
    >
      <Rule className="bg-foreground/20" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {PROCESS.eyebrow}
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>
                {HEADING_MAIN}
                {HAS_ACCENT ? <em>{HEADING_ACCENT}</em> : null}
              </MaskedLine>
            </h2>
          </div>
          <Rise className="lg:col-span-4" delay={0.1}>
            <p className="body-copy text-muted-foreground">{PROCESS.sub}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {PROCESS.scopeNote}
            </p>
          </Rise>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-10 lg:mt-24 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <StudioDossier active={active} />
          </div>

          <div className="lg:col-span-7">
            <p className="pb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Your business
            </p>
            {PROCESS.steps.map((step, index) => (
              <PhaseChapter
                key={step.number}
                step={step}
                index={index}
                active={active}
              />
            ))}
            <div className="border-t border-border pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">
                Ready for your customers
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                {PROCESS.reviewNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
