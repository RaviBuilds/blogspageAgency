"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { NICHES } from "@/lib/niches";
import { trackEvent } from "@/lib/analytics";
import { BRIDGE, FLAGSHIP_PROJECT_IDS } from "@/lib/homepage-data";
import { EASE_STUDIO } from "@/lib/motion";
import { projects } from "@/lib/featured-work-data";
import { getIndustryStory } from "@/lib/industry-discovery";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";
import { PlinthFrame } from "@/components/ui/studio-frame";
import { cn } from "@/lib/utils";

/* MOVEMENT 5: Industry solution discovery (Blueprint §15 bridge)

   Paper surface. Left, an ultra-crisp sector index: all ten industries as
   hairline rows with tabular numerals, every row a real link to its existing
   /solutions/<slug> route. The active row carries a bold ink indicator that
   travels between rows (framer `layoutId`). Right, a framed editorial case
   stage that crossfades (AnimatePresence) to the selected industry: the
   niche's own verified headline and description, a real project screenshot
   on a plinth where one exists (kind "real"), a typographic plate where it
   does not (kind "concept": no client work is ever implied), and a refined
   three-step outcome bar from `industry-discovery.ts`.

   Preserved: `id="solutions"`, the BRIDGE wording, the `niche_card_click`
   payload ({ niche, destination }) on every row and on "Explore", the proof
   link's `work_cta_click`, hover and keyboard focus driving selection. The
   stage resolves a default industry at rest, so nothing is hover-gated. */

const HEADING_TEXT = BRIDGE.heading;
const HEADING_ACCENT = "different kinds of businesses.";
const HAS_ACCENT = HEADING_TEXT.endsWith(HEADING_ACCENT);
const HEADING_MAIN = HAS_ACCENT
  ? HEADING_TEXT.slice(0, HEADING_TEXT.length - HEADING_ACCENT.length)
  : HEADING_TEXT;

/** The industry resolved into the stage at rest: the proof-backed flagship. */
const DEFAULT_SELECTED_ID = "dental-medical";

/** Proof links route to the Real Work field the project lives in. */
function proofDestination(projectId: string): "#work" | "#more-work" {
  return (FLAGSHIP_PROJECT_IDS as readonly string[]).includes(projectId)
    ? "#work"
    : "#more-work";
}

export function BentoGrid() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(DEFAULT_SELECTED_ID);

  const selected = NICHES.find((niche) => niche.id === selectedId) ?? NICHES[0];
  const selectedIndex = NICHES.findIndex((niche) => niche.id === selected.id);
  const story = getIndustryStory(selected.id);
  const proof = story?.proofProjectId
    ? projects.find((project) => project.id === story.proofProjectId)
    : undefined;

  return (
    <section id="solutions" className="relative scroll-mt-24 bg-background">
      <Rule className="bg-foreground/20" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {BRIDGE.eyebrow}
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>
                {HEADING_MAIN}
                {HAS_ACCENT ? <em>{HEADING_ACCENT}</em> : null}
              </MaskedLine>
            </h2>
          </div>
          <Rise className="lg:col-span-4" delay={0.1}>
            <p className="body-copy text-muted-foreground">{BRIDGE.sub}</p>
          </Rise>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-12 lg:mt-24 lg:grid-cols-12 lg:gap-x-12">
          {/* Sector index: every entry is a real link to its solution route. */}
          <Rise className="order-2 lg:order-1 lg:col-span-5">
            <ol className="list-none border-b border-border">
              {NICHES.map((niche, index) => {
                const isSelected = niche.id === selected.id;
                const nicheStory = getIndustryStory(niche.id);

                return (
                  <li key={niche.id} className="border-t border-border">
                    <Link
                      href={niche.href()}
                      aria-current={isSelected ? "true" : undefined}
                      onMouseEnter={() => setSelectedId(niche.id)}
                      onFocus={() => setSelectedId(niche.id)}
                      onClick={() =>
                        trackEvent("niche_card_click", {
                          niche: niche.id,
                          destination: niche.href(),
                        })
                      }
                      className="focus-ring group relative flex items-baseline gap-5 py-4 pl-5 pr-2 lg:py-[1.125rem]"
                    >
                      {isSelected ? (
                        <motion.span
                          layoutId="industry-active"
                          aria-hidden
                          className="absolute inset-y-0 left-0 w-[3px] bg-foreground"
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.4,
                            ease: EASE_STUDIO,
                          }}
                        />
                      ) : null}
                      <span
                        className={cn(
                          "w-7 shrink-0 font-mono text-xs tabular-nums transition-colors duration-300",
                          isSelected ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 lg:text-xl",
                            isSelected
                              ? "text-foreground"
                              : "text-muted-foreground group-hover:text-foreground",
                          )}
                        >
                          {niche.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {niche.focus}
                        </span>
                        {/* Mobile only: the stage is hidden below md, so the
                            proof-backed industries carry their verified
                            benefit line in the index itself. */}
                        {nicheStory?.proofProjectId ? (
                          <span className="mt-1.5 block text-sm leading-snug text-ink-2 md:hidden">
                            {niche.hero.headline}
                          </span>
                        ) : null}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className={cn(
                          "size-4 shrink-0 self-center transition-[opacity,transform] duration-300 motion-reduce:transition-none",
                          isSelected
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </Rise>

          {/* Case stage: crossfades to the selected industry. */}
          <div className="order-1 hidden md:block lg:order-2 lg:col-span-7">
            <div aria-live="polite" className="lg:sticky lg:top-28">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.25,
                    ease: EASE_STUDIO,
                  }}
                  className="relative flex flex-col rounded-[6px] border border-border bg-linen p-6 lg:p-10"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {String(selectedIndex + 1).padStart(2, "0")} / {selected.focus}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      {selected.title}
                    </p>
                  </div>

                  <h3 className="mt-6 text-balance text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
                    {selected.hero.headline}
                  </h3>
                  <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted-foreground">
                    {selected.description}
                  </p>

                  <div className="mt-8">
                    {story?.visual.kind === "real" ? (
                      <PlinthFrame
                        tone="stone"
                        inset="sm"
                        ratio="16 / 10"
                        chromeLabel={proof?.headline}
                        image={{
                          src: story.visual.image,
                          alt: story.visual.alt,
                          fill: true,
                          sizes: "(min-width: 1024px) 40vw, 100vw",
                          objectPosition: "top",
                        }}
                      />
                    ) : (
                      <div
                        aria-hidden
                        className="relative flex aspect-[16/10] items-end overflow-hidden rounded-[4px] bg-stone p-6 ring-1 ring-inset ring-foreground/10"
                      >
                        <span className="absolute right-5 top-2 select-none font-mono text-[9rem] font-medium leading-none tracking-[-0.06em] text-foreground/[0.07] tabular-nums">
                          {String(selectedIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="relative font-display text-[clamp(2.5rem,4.6vw,4.25rem)] italic leading-[0.95] tracking-[-0.03em] text-foreground">
                          {selected.title}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Three-step outcome bar. */}
                  {story ? (
                    <ol className="mt-8 grid grid-cols-3 border-y border-border">
                      {story.story.map((label, i) => (
                        <li
                          key={`${i}-${label}`}
                          className={cn(
                            "flex flex-col gap-3 px-4 py-4",
                            i > 0 && "border-l border-border",
                          )}
                        >
                          <span className="flex items-center justify-between font-mono text-[11px] tabular-nums tracking-[0.14em] text-muted-foreground">
                            {String(i + 1).padStart(2, "0")}
                            {i < story.story.length - 1 ? (
                              <ArrowRight aria-hidden className="size-3.5" />
                            ) : null}
                          </span>
                          <span className="text-sm font-semibold tracking-tight text-foreground">
                            {label}
                          </span>
                        </li>
                      ))}
                    </ol>
                  ) : null}

                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    {/* Small proof reference: project evidence, never a
                        duplicate case study. Industries without a real
                        project render no proof line. */}
                    {proof ? (
                      <Link
                        href={proofDestination(proof.id)}
                        onClick={() =>
                          trackEvent("work_cta_click", {
                            cta_location: "industry-discovery",
                            cta_label: `${proof.id}-proof`,
                          })
                        }
                        className="focus-ring link-draw inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-2"
                      >
                        Real work: {proof.headline}
                        <ArrowUpRight aria-hidden className="size-3.5" />
                      </Link>
                    ) : null}
                    <Link
                      href={selected.href()}
                      onClick={() =>
                        trackEvent("niche_card_click", {
                          niche: selected.id,
                          destination: selected.href(),
                        })
                      }
                      className="focus-ring ml-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background transition-colors duration-300 hover:bg-primary"
                    >
                      Explore {selected.title}
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
