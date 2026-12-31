"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { NICHES } from "@/lib/niches";
import { trackEvent } from "@/lib/analytics";
import { BRIDGE } from "@/lib/homepage-data";
import { getIndustryStory } from "@/lib/industry-discovery";
import { INDUSTRY_MEDIA } from "@/lib/studio-media";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";
import { EditorialMedia } from "@/components/ui/editorial-media";
import { cn } from "@/lib/utils";

const HEADING_TEXT = BRIDGE.heading;
const HEADING_ACCENT = "different kinds of businesses.";
const HAS_ACCENT = HEADING_TEXT.endsWith(HEADING_ACCENT);
const HEADING_MAIN = HAS_ACCENT ? HEADING_TEXT.slice(0, -HEADING_ACCENT.length) : HEADING_TEXT;
const DEFAULT_SELECTED_ID = "dental-medical";

type Niche = (typeof NICHES)[number];

function IndustryPanel({ selected }: { selected: Niche }) {
  const story = getIndustryStory(selected.id);
  const asset = INDUSTRY_MEDIA[selected.id as keyof typeof INDUSTRY_MEDIA];
  return (
    <>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{selected.focus}</p>
      <h3 className="mt-5 text-balance text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">{selected.hero.headline}</h3>
      <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted-foreground">{selected.description}</p>

      <EditorialMedia
        asset={asset}
        alt={`${selected.title} editorial environment`}
        className="mt-8 aspect-[16/10] rounded-[4px] ring-1 ring-inset ring-foreground/10"
        mediaClassName="scale-[1.015]"
      />

      {story ? (
        <ol className="mt-8 grid grid-cols-3 border-y border-border">
          {story.story.map((label, index) => (
            <li key={label} className={cn("flex items-center gap-3 px-3 py-4", index > 0 && "border-l border-border")}>
              <span className="text-sm font-semibold tracking-tight text-foreground">{label}</span>
              {index < story.story.length - 1 ? <ArrowRight aria-hidden className="ml-auto hidden size-3.5 shrink-0 text-muted-foreground sm:block" /> : null}
            </li>
          ))}
        </ol>
      ) : null}

      <Link
        href={selected.href()}
        onClick={() => trackEvent("niche_card_click", { niche: selected.id, destination: selected.href() })}
        className="focus-ring mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-semibold text-background transition-colors duration-300 hover:bg-primary"
      >
        Explore {selected.title}<ArrowRight aria-hidden className="size-4" />
      </Link>
    </>
  );
}

export function BentoGrid() {
  const reduce = Boolean(useReducedMotion());
  const [selectedId, setSelectedId] = useState(DEFAULT_SELECTED_ID);
  const selected = NICHES.find((niche) => niche.id === selectedId) ?? NICHES[0];

  return (
    <section id="solutions" className="relative scroll-mt-24 bg-background">
      <Rule className="bg-foreground/20" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{BRIDGE.eyebrow}</p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>{HEADING_MAIN}{HAS_ACCENT ? <em>{HEADING_ACCENT}</em> : null}</MaskedLine>
            </h2>
          </div>
          <Rise className="lg:col-span-4" delay={0.1}><p className="body-copy text-muted-foreground">{BRIDGE.sub}</p></Rise>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-12 lg:mt-24 lg:grid-cols-12 lg:gap-x-12">
          <Rise className="lg:col-span-5">
            <ol className="border-b border-border">
              {NICHES.map((niche) => {
                const on = niche.id === selected.id;
                return (
                  <li key={niche.id} className="border-t border-border">
                    <Link
                      href={niche.href()}
                      aria-current={on ? "true" : undefined}
                      onMouseEnter={() => setSelectedId(niche.id)}
                      onFocus={() => setSelectedId(niche.id)}
                      onClick={(event) => {
                        if (!on && !window.matchMedia("(min-width: 1024px)").matches) {
                          event.preventDefault();
                          setSelectedId(niche.id);
                          return;
                        }
                        trackEvent("niche_card_click", { niche: niche.id, destination: niche.href() });
                      }}
                      className="focus-ring group relative flex items-center gap-4 py-4 pl-5 pr-2 lg:py-[1.125rem]"
                    >
                      {on ? <motion.span layoutId="industry-active" aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-foreground" transition={{ duration: reduce ? 0 : 0.4 }} /> : null}
                      <span className={cn("min-w-0 flex-1 text-lg font-semibold tracking-[-0.02em] transition-colors duration-300 lg:text-xl", on ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{niche.title}</span>
                      <span className="hidden text-xs text-muted-foreground sm:block">{niche.focus}</span>
                      <ArrowUpRight aria-hidden className={cn("size-4 shrink-0 transition-opacity duration-300", on ? "opacity-100" : "opacity-25 group-hover:opacity-80")} />
                    </Link>
                    {on ? <div className="mb-6 rounded-[6px] border border-border bg-linen p-5 lg:hidden"><IndustryPanel selected={selected} /></div> : null}
                  </li>
                );
              })}
            </ol>
          </Rise>

          <div className="hidden lg:col-span-7 lg:block">
            <div aria-live="polite" className="sticky top-28">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selected.id}
                  initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 12% 0)", y: 14 }}
                  animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)", y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(12% 0 0 0)", y: -8 }}
                  transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[6px] border border-border bg-linen p-8 lg:p-10"
                >
                  <IndustryPanel selected={selected} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
