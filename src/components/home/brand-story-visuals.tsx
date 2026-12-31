"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { StudioFrame } from "@/components/ui/studio-frame";
import { BRAND_CHAPTER_ONE, BRAND_CHAPTER_TWO } from "@/lib/brand-story-data";
import { DURATION, EASE_STUDIO } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* Visuals for the two brand-story chapters, in the Warm Gallery Studio idiom.

   Chapter 1: a print-inspired Swiss orbital diagram (hairline rings, five
   brand dimensions, six touchpoint ticks, no glow) paired with the six-pillar
   architectural tabs. The active tab turns the orbit's pointer to its tick.
   The rings draw from the shared, reversible `scrollYProgress` owned by
   `brand-story.tsx`; reduced motion shows them fully drawn.

   Chapter 2: an editorial diptych of physical architecture against digital
   craft, and a four-column image strip with captions. */

const TAU = Math.PI * 2;
const C = 210;
const R_BRAND = 42;
const R_DIM = 92;
const R_OUT = 178;

/** Point on a circle, angle in turns where 0 is twelve o'clock. */
function polar(r: number, turn: number): [number, number] {
  const a = turn * TAU - Math.PI / 2;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
}

/* ── Chapter 1: orbit ──────────────────────────────────────────────────── */

function BrandOrbitDiagram({
  progress,
  active,
}: {
  progress: MotionValue<number>;
  active: number;
}) {
  const reduce = Boolean(useReducedMotion());
  const settled = useMotionValue(1);
  const p = reduce ? settled : progress;
  const innerDraw = useTransform(p, [0, 0.35], [0, 1], { clamp: true });
  const outerDraw = useTransform(p, [0.15, 0.55], [0, 1], { clamp: true });
  const marks = useTransform(p, [0.4, 0.7], [0, 1], { clamp: true });

  const dims = BRAND_CHAPTER_ONE.dimensions;
  const points = BRAND_CHAPTER_ONE.touchpoints;
  const turn = points.length > 0 ? active / points.length : 0;

  return (
    <svg
      viewBox="0 0 420 420"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      {/* Hairline cross-axes. */}
      <g className="stroke-foreground/15" strokeWidth={1}>
        <line x1={C} y1={C - R_OUT - 14} x2={C} y2={C + R_OUT + 14} />
        <line x1={C - R_OUT - 14} y1={C} x2={C + R_OUT + 14} y2={C} />
      </g>

      <motion.circle
        cx={C}
        cy={C}
        r={R_OUT}
        fill="none"
        className="stroke-foreground/45"
        strokeWidth={1}
        style={{ pathLength: outerDraw }}
      />
      <motion.circle
        cx={C}
        cy={C}
        r={R_DIM}
        fill="none"
        className="stroke-foreground/45"
        strokeWidth={1}
        style={{ pathLength: innerDraw }}
      />

      {/* Pointer: rotates to the active touchpoint's tick. */}
      <g
        className="transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{
          transform: `rotate(${turn * 360}deg)`,
          transformOrigin: `${C}px ${C}px`,
        }}
      >
        <line
          x1={C}
          y1={C - R_BRAND}
          x2={C}
          y2={C - R_OUT}
          className="stroke-vermilion"
          strokeWidth={1.25}
        />
        <circle cx={C} cy={C - R_OUT} r={6} className="fill-vermilion" />
      </g>

      <motion.g style={{ opacity: marks }}>
        {/* Six touchpoint ticks on the outer ring. */}
        {points.map((point, i) => {
          const [x, y] = polar(R_OUT, i / points.length);
          return (
            <circle
              key={point}
              cx={x}
              cy={y}
              r={i === active ? 0 : 3.5}
              className="fill-linen stroke-foreground/70"
              strokeWidth={1}
            />
          );
        })}

        {/* Five dimensions on the inner ring, labelled outward. */}
        {dims.map((dim, i) => {
          const turnD = i / dims.length;
          const [x, y] = polar(R_DIM, turnD);
          const [lx, ly] = polar(R_DIM + 16, turnD);
          const anchor = lx > C + 6 ? "start" : lx < C - 6 ? "end" : "middle";
          return (
            <g key={dim.label}>
              <circle cx={x} cy={y} r={4} className="fill-foreground" />
              <text
                x={lx}
                y={ly}
                textAnchor={anchor}
                dominantBaseline="middle"
                className="fill-foreground font-mono"
                style={{ fontSize: 9.5, letterSpacing: "0.08em", textTransform: "uppercase" }}
              >
                {dim.label}
              </text>
            </g>
          );
        })}
      </motion.g>

      {/* Centre: the brand. */}
      <circle cx={C} cy={C} r={R_BRAND} className="fill-foreground" />
      <text
        x={C}
        y={C}
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-background font-display"
        style={{ fontSize: 22, fontStyle: "italic" }}
      >
        {BRAND_CHAPTER_ONE.centerLabel}
      </text>
    </svg>
  );
}

/* ── Chapter 1: orbit + six architectural tabs ─────────────────────────── */

export function BrandPillars({ progress }: { progress: MotionValue<number> }) {
  const points = BRAND_CHAPTER_ONE.touchpoints;
  const [active, setActive] = useState(0);
  const reduce = Boolean(useReducedMotion());
  const listRef = useRef<HTMLDivElement>(null);

  const move = (next: number) => {
    const i = (next + points.length) % points.length;
    setActive(i);
    listRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      move(active + 1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      move(active - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      move(0);
    } else if (e.key === "End") {
      e.preventDefault();
      move(points.length - 1);
    }
  };

  const swap = reduce
    ? { duration: 0 }
    : { duration: DURATION.base, ease: EASE_STUDIO };

  return (
    <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:items-center lg:gap-x-12">
      <div className="mx-auto w-full max-w-[34rem] lg:col-span-7 lg:max-w-none">
        <BrandOrbitDiagram progress={progress} active={active} />
        <span className="sr-only">
          A brand is built from: {BRAND_CHAPTER_ONE.dimensions.map((d) => d.label).join(", ")}.
        </span>
      </div>

      <div className="lg:col-span-5">
        <div
          ref={listRef}
          role="tablist"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="border-t border-border"
        >
          {points.map((point, i) => {
            const on = i === active;
            return (
              <button
                key={point}
                id={`brand-pillar-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="brand-pillar-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  "focus-ring relative flex min-h-14 w-full items-baseline gap-5 border-b border-border py-4 pl-5 pr-2 text-left transition-colors duration-300",
                  on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {on ? (
                  <motion.span
                    aria-hidden
                    layoutId="brand-pillar-indicator"
                    transition={swap}
                    className="absolute inset-y-0 left-0 w-[3px] bg-vermilion"
                  />
                ) : null}
                <span className="font-mono text-xs tabular-nums tracking-[0.1em]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                  {point}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="brand-pillar-panel"
          role="tabpanel"
          aria-labelledby={`brand-pillar-tab-${active}`}
          className="mt-8 min-h-[7.5rem] overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={swap}
              className="flex items-end justify-between gap-6"
            >
              <p className="font-display text-[clamp(2.5rem,5vw,4rem)] italic leading-[1] tracking-[-0.02em] text-foreground">
                {points[active]}
              </p>
              <span className="pb-2 font-mono text-xs tabular-nums tracking-[0.1em] text-muted-foreground">
                {String(active + 1).padStart(2, "0")} / {String(points.length).padStart(2, "0")}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="sr-only">Touchpoints: {points.join(" → ")}</span>
      </div>
    </div>
  );
}

/* ── Chapter 2: diptych ─────────────────────────────────────────────────── */

export function OfficeDiptych() {
  return (
    <div>
      <StudioFrame
        tone="stone"
        ratio="2 / 1"
        image={{
          src: "/images/studio-redesign/digital-office-diptych.svg",
          alt: "",
          width: 1600,
          height: 800,
          sizes: "(min-width: 1280px) 1200px, 100vw",
        }}
        caption={BRAND_CHAPTER_TWO.officeLayers.join(" · ")}
      />
      <span className="sr-only">
        A physical office introduces your brand in person; your website carries the
        same brand identity online, presented as: {BRAND_CHAPTER_TWO.officeLayers.join(", ")}.
      </span>
    </div>
  );
}

/* ── Chapter 2: four-column image strip ─────────────────────────────────── */

const EXAMPLE_IMAGES: Record<string, string> = {
  "Dental clinic": "/images/studio-redesign/digital-office-dental-clinic.svg",
  Gym: "/images/studio-redesign/digital-office-gym.svg",
  School: "/images/studio-redesign/digital-office-school.svg",
  "Professional office": "/images/studio-redesign/digital-office-professional-office.svg",
};

export function OfficeExamplesStrip() {
  const [active, setActive] = useState(0);
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
      {BRAND_CHAPTER_TWO.examples.map((example, i) => {
        const on = i === active;
        return (
          <li key={example.label}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="focus-ring group/ex block w-full text-left"
            >
              <span
                className={cn(
                  "relative block aspect-[4/5] overflow-hidden rounded-[4px] bg-stone ring-1 ring-inset transition-[opacity] duration-500 sm:aspect-[3/4]",
                  on ? "opacity-100 ring-foreground/40" : "opacity-60 ring-foreground/10",
                )}
              >
                <Image
                  src={EXAMPLE_IMAGES[example.label]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 22vw, 46vw"
                  className={cn(
                    "object-cover transition-transform duration-700 ease-out motion-reduce:transition-none",
                    on ? "scale-[1.04] motion-reduce:scale-100" : "scale-100",
                  )}
                />
              </span>
              <span className="mt-4 flex items-baseline gap-3 border-t border-border pt-3">
                <span className="font-mono text-[11px] tabular-nums tracking-[0.1em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                  {example.label}
                </span>
              </span>
              <span className="mt-1 block pl-8 text-sm text-muted-foreground">
                {example.detail}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
