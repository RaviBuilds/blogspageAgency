"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type MotionValue } from "framer-motion";
import { EditorialMedia } from "@/components/ui/editorial-media";
import { BRAND_CHAPTER_ONE, BRAND_CHAPTER_TWO } from "@/lib/brand-story-data";
import { OFFICE_MEDIA, TOUCHPOINT_MEDIA, type EditorialMediaAsset } from "@/lib/studio-media";
import { cn } from "@/lib/utils";

export function BrandPillars({ progress: _progress }: { progress: MotionValue<number> }) {
  const points = BRAND_CHAPTER_ONE.touchpoints;
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const activePoint = points[active];
  const asset = TOUCHPOINT_MEDIA[activePoint as keyof typeof TOUCHPOINT_MEDIA];

  const move = (next: number) => {
    const index = (next + points.length) % points.length;
    setActive(index);
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index]?.focus();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      move(active + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      move(active - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      move(0);
    } else if (event.key === "End") {
      event.preventDefault();
      move(points.length - 1);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:items-stretch lg:gap-x-12">
      <div className="relative min-h-[28rem] overflow-hidden rounded-[5px] bg-stone lg:col-span-7 lg:min-h-[38rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePoint}
            initial={reduce ? false : { opacity: 0, scale: 1.035, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985, clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: reduce ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <EditorialMedia asset={asset} alt={`${activePoint} brand touchpoint`} className="size-full" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/20 bg-[#0F1011]/78 p-5 text-white backdrop-blur-md sm:p-7">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/55">Brand touchpoint</p>
          <p className="mt-2 font-display text-3xl italic tracking-[-0.02em] sm:text-4xl">{activePoint}</p>
        </div>
      </div>

      <div className="lg:col-span-5">
        <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Every encounter teaches people what your business values. Explore the six places where that impression becomes tangible.
        </p>
        <div ref={listRef} role="tablist" aria-orientation="vertical" onKeyDown={onKeyDown} className="border-t border-border">
          {points.map((point, index) => {
            const on = index === active;
            return (
              <button
                key={point}
                id={`brand-pillar-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="brand-pillar-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "focus-ring relative flex min-h-16 w-full items-center border-b border-border py-4 pl-5 pr-3 text-left transition-colors duration-300",
                  on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {on ? <motion.span layoutId="touchpoint-indicator" aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-vermilion" /> : null}
                <span className="text-xl font-medium tracking-[-0.02em] sm:text-2xl">{point}</span>
              </button>
            );
          })}
        </div>
        <div id="brand-pillar-panel" role="tabpanel" aria-labelledby={`brand-pillar-tab-${active}`} className="sr-only">
          {activePoint} is the selected brand touchpoint.
        </div>
      </div>
    </div>
  );
}

const OFFICE_DIPTYCH: readonly { label: string; asset: EditorialMediaAsset }[] = [
  { label: "Physical architecture", asset: OFFICE_MEDIA.physical },
  { label: "Digital flagship", asset: OFFICE_MEDIA.digital },
];

export function OfficeDiptych() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {OFFICE_DIPTYCH.map(({ label, asset }) => (
        <figure key={label} className="group relative overflow-hidden rounded-[4px] bg-stone">
          <EditorialMedia
            asset={asset}
            alt={label}
            className="aspect-[4/5] sm:aspect-[5/4]"
            mediaClassName="transition-transform duration-1000 group-hover:scale-[1.04] motion-reduce:transform-none"
          />
          <figcaption className="absolute inset-x-0 bottom-0 border-t border-white/20 bg-[#0F1011]/78 px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-white backdrop-blur-md">
            {label}
          </figcaption>
        </figure>
      ))}
      <p className="md:col-span-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
        {BRAND_CHAPTER_TWO.officeLayers.join(" · ")}
      </p>
    </div>
  );
}

export function OfficeExamplesStrip() {
  const [active, setActive] = useState(0);
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
      {BRAND_CHAPTER_TWO.examples.map((example, index) => {
        const on = index === active;
        const asset = OFFICE_MEDIA[example.label as keyof typeof OFFICE_MEDIA];
        return (
          <li key={example.label}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="focus-ring group/ex block w-full text-left"
            >
              <EditorialMedia
                asset={asset}
                alt={`${example.label}: ${example.detail}`}
                className={cn("aspect-[4/5] rounded-[4px] ring-1 ring-inset transition-opacity duration-500", on ? "opacity-100 ring-foreground/40" : "opacity-65 ring-foreground/10")}
                mediaClassName={cn("transition-transform duration-700 ease-out motion-reduce:transition-none", on ? "scale-[1.04] motion-reduce:scale-100" : "scale-100")}
              />
              <span className="mt-4 block border-t border-border pt-3 text-lg font-semibold tracking-[-0.02em] text-foreground">
                {example.label}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">{example.detail}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
