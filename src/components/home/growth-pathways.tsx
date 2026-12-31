"use client";

import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  GROWTH_PILLARS,
  GROWTH_SECTION,
  TRUST,
  type GrowthPillar,
} from "@/lib/homepage-data";
import { MaskedLine, Rise } from "@/components/home/studio-motion";
import { cn } from "@/lib/utils";

/* MOVEMENT 5b: "How your business grows" (`id="models"`). Linen surface.

   A deliberately different format from the capability bands above: a tight,
   high-contrast, three-column typographic ledger. A heavy ink rule opens the
   ledger, columns are divided by vertical hairlines, and each column reads
   top to bottom as: bold serif italic step header (START, BUILD, SCALE),
   title, promise, the four-step chain as plain text, mono capability tags and
   an inline proof link. No miniature interfaces, no icons.

   The old `delivery-models.tsx` stays in the repo for `/about`. Every string
   comes from `GROWTH_SECTION`, `GROWTH_PILLARS` and `TRUST`. */

export function GrowthPathways() {
  const { heading, headingAccent } = GROWTH_SECTION;
  const headingRest = heading.startsWith(headingAccent)
    ? heading.slice(headingAccent.length)
    : "";

  return (
    <section id="models" className="relative scroll-mt-24 bg-linen">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {GROWTH_SECTION.eyebrow}
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>
                {headingRest ? (
                  <>
                    <em>{headingAccent}</em>
                    {headingRest}
                  </>
                ) : (
                  heading
                )}
              </MaskedLine>
            </h2>
          </div>
          <Rise className="lg:col-span-4" delay={0.1}>
            <p className="body-copy text-muted-foreground">{GROWTH_SECTION.sub}</p>
          </Rise>
        </div>

        {/* The ledger. */}
        <Rise className="mt-16 lg:mt-24">
          <div className="grid grid-cols-1 border-t-2 border-foreground lg:grid-cols-3">
            {GROWTH_PILLARS.map((pillar, index) => (
              <LedgerColumn key={pillar.id} pillar={pillar} index={index} />
            ))}
          </div>
          <div className="border-t border-border" />
        </Rise>

        <div className="mt-14 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* The three assurances, as one quiet line (existing TRUST titles). */}
          <p className="text-sm text-muted-foreground">
            {TRUST.assurances.map((assurance) => assurance.title).join("  ·  ")}
          </p>
          <Link
            href={GROWTH_SECTION.ctaHref}
            className="focus-ring btn-roll inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-foreground"
          >
            <span className="btn-roll-label" data-label={GROWTH_SECTION.ctaLabel}>
              <span>{GROWTH_SECTION.ctaLabel}</span>
            </span>
            <ArrowRight aria-hidden className="btn-roll-arrow size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function LedgerColumn({
  pillar,
  index,
}: {
  pillar: GrowthPillar;
  index: number;
}) {
  return (
    <article
      className={cn(
        "flex flex-col py-10 lg:px-8 lg:py-12",
        index > 0 && "border-t border-border lg:border-l lg:border-t-0",
        index === 0 && "lg:pl-0",
        index === GROWTH_PILLARS.length - 1 && "lg:pr-0",
      )}
    >
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-xs tabular-nums tracking-[0.14em] text-muted-foreground">
          {pillar.number}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {pillar.chainFacing}
        </span>
      </div>

      <p className="mt-8 font-display text-[clamp(3.5rem,6vw,5.5rem)] font-normal italic leading-[0.9] tracking-[-0.04em] text-foreground">
        {pillar.stage}
      </p>

      <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em] text-foreground">
        {pillar.title}
      </h3>
      <p className="mt-2 text-base leading-relaxed text-ink-2">{pillar.promise}</p>

      {/* The world's chain, as plain text. */}
      <p className="mt-8 border-t border-border pt-5 text-sm font-medium leading-relaxed text-foreground">
        {pillar.chain.map((step, i) => (
          <Fragment key={step}>
            {i > 0 ? (
              <span aria-hidden className="px-2 text-muted-foreground">
                →
              </span>
            ) : null}
            {step}
          </Fragment>
        ))}
      </p>

      <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
        {pillar.capabilities.map((capability) => (
          <li
            key={capability}
            className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground"
          >
            {capability}
          </li>
        ))}
      </ul>

      {/* Proof: verified project name and story frame, linked to its route. */}
      <div className="mt-auto border-t border-border pt-5 lg:mt-10">
        <p className="text-sm text-muted-foreground">
          Real work:{" "}
          <Link
            href={pillar.proofHref}
            className="focus-ring link-draw font-semibold text-foreground"
          >
            {pillar.proofProject}
          </Link>
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {pillar.proofLine}
        </p>
      </div>
    </article>
  );
}
