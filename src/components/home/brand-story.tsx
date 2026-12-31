"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { BRAND_CHAPTER_ONE, BRAND_CHAPTER_TWO } from "@/lib/brand-story-data";
import {
  BrandPillars,
  OfficeDiptych,
  OfficeExamplesStrip,
} from "@/components/home/brand-story-visuals";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";

/* BRAND STORY: "Why does your business need a brand?"

   Two connected chapters sharing ONE scroll-linked progress value (same
   architecture as `process-timeline.tsx`): scrolling down draws the orbit's
   rings, scrolling back up reverses them. Reduced motion shows the orbit
   fully drawn.

   Chapter 1 (linen): the thesis, the orbital diagram and the six-pillar tabs.
   Chapter 2 (stone): the digital office diptych, the four-column strip and the
   closing statement. The question/answer/bridge lines live in `manifesto.tsx`
   and are not duplicated here. */

/** Heading with its last `count` words in serif italic; text is unchanged. */
function withTail(text: string, count: number): ReactNode {
  const words = text.split(" ");
  return (
    <>
      {words.slice(0, -count).join(" ")} <em>{words.slice(-count).join(" ")}</em>
    </>
  );
}

function ChapterMark({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-end gap-5">
      <span
        aria-hidden
        className="font-display text-[clamp(4rem,8vw,7rem)] italic leading-[0.8] tracking-[-0.04em] text-foreground/90"
      >
        {index}
      </span>
      <div className="mb-1 flex-1">
        <Rule />
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </p>
      </div>
    </div>
  );
}

export function BrandStory() {
  const sectionRef = useRef<HTMLDivElement>(null);

  /* ONE section-level progress value drives the chapter 1 orbit. Both offset
     endpoints track the wrapper's START edge, so progress completes over a
     fixed viewport-relative scroll distance rather than the combined height of
     both chapters. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "start 0.35"],
  });

  return (
    <div ref={sectionRef}>
      {/* Chapter 1: Built for the long run. */}
      <section
        id={BRAND_CHAPTER_ONE.anchorId}
        className="scroll-mt-24 border-t border-border bg-linen"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
          <ChapterMark index="01" label={BRAND_CHAPTER_ONE.eyebrow} />

          <div className="mt-14 grid grid-cols-1 gap-y-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-12">
            <h2 className="text-[clamp(2.25rem,4.6vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em] lg:col-span-7">
              <MaskedLine>{withTail(BRAND_CHAPTER_ONE.insight, 1)}</MaskedLine>
            </h2>
            <Rise className="lg:col-span-5 lg:col-start-8" delay={0.1}>
              <p className="body-copy text-foreground">{BRAND_CHAPTER_ONE.lead}</p>
              <p className="body-copy mt-5 text-muted-foreground">
                {BRAND_CHAPTER_ONE.explanation}
              </p>
            </Rise>
          </div>

          <div className="mt-16 lg:mt-24">
            <BrandPillars progress={scrollYProgress} />
          </div>
        </div>
      </section>

      {/* Chapter 2: Your website is your digital office. */}
      <section
        id={BRAND_CHAPTER_TWO.anchorId}
        className="scroll-mt-24 border-t border-border bg-stone"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
          <ChapterMark index="02" label={BRAND_CHAPTER_TWO.eyebrow} />

          <div className="mt-14 grid grid-cols-1 gap-y-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-12">
            <h2 className="text-[clamp(2.25rem,4.6vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em] lg:col-span-7">
              <MaskedLine>{withTail(BRAND_CHAPTER_TWO.question, 3)}</MaskedLine>
            </h2>
            <Rise className="lg:col-span-4 lg:col-start-9" delay={0.1}>
              <p className="body-copy text-muted-foreground">{BRAND_CHAPTER_TWO.lead}</p>
            </Rise>
          </div>

          <Rise className="mt-14 lg:mt-20">
            <OfficeDiptych />
          </Rise>

          <div className="mt-20 lg:mt-28">
            <Rise>
              <p className="body-copy max-w-[44ch] text-foreground">
                {BRAND_CHAPTER_TWO.examplesLead}
              </p>
            </Rise>
            <Rise className="mt-10" delay={0.1}>
              <OfficeExamplesStrip />
            </Rise>
            <Rise className="mt-12">
              <p className="font-display text-3xl italic tracking-[-0.02em] text-foreground sm:text-4xl">
                {BRAND_CHAPTER_TWO.examplesTransition}
              </p>
            </Rise>
          </div>

          {/* Closing statement. */}
          <div className="mt-24 border-t border-border pt-16 lg:mt-36 lg:pt-24">
            <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-12">
              <p className="text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-balance lg:col-span-10">
                {withTail(BRAND_CHAPTER_TWO.final.line1, 3)}
              </p>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="body-copy text-muted-foreground">
                  {BRAND_CHAPTER_TWO.final.line2}
                </p>
                <p className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {BRAND_CHAPTER_TWO.final.line3}
                </p>
                <div className="mt-8">
                  <Link
                    href={BRAND_CHAPTER_TWO.final.cta.href}
                    onClick={() =>
                      trackEvent("contact_cta_click", {
                        cta_location: "brand-story",
                        cta_label: "start-building-your-digital-office",
                        destination: BRAND_CHAPTER_TWO.final.cta.href,
                      })
                    }
                    className="focus-ring btn-roll inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-7 text-sm font-semibold text-linen transition-colors duration-300 hover:bg-vermilion"
                  >
                    <span
                      className="btn-roll-label"
                      data-label={BRAND_CHAPTER_TWO.final.cta.label}
                    >
                      <span>{BRAND_CHAPTER_TWO.final.cta.label}</span>
                    </span>
                    <ArrowRight aria-hidden className="btn-roll-arrow size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
