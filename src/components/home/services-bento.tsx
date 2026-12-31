"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import {
  HOME_VERTICALS,
  VERTICALS_SECTION,
  type HomeVertical,
} from "@/lib/homepage-verticals";
import { projects } from "@/lib/featured-work-data";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";
import { PlinthFrame } from "@/components/ui/studio-frame";

/* MOVEMENT 3: "Start with what your business needs today." (Blueprint §11-12)

   Paper surface. Three spacious horizontal editorial bands, separated by
   hairlines that draw in on scroll. Each band reads left to right:

     left    giant mono numeral, the capability title and its vocabulary tags
     middle  the plain promise, the body, and the linked Real Work proof card
     right   a cropped real project screenshot on a plinth and the arrow CTA

   Rendered from the presentation model in `homepage-verticals.ts`; proof
   copy resolves from `featured-work-data.ts`. The earlier miniature UI
   wireframes are gone: the imagery is the client's real site.

   Preserved: `id="services"`, the `solution_cta_click` event with its
   `pillar` / `destination` properties, every string in the data model. */

const HEADING_TEXT = VERTICALS_SECTION.heading;
const HEADING_ACCENT = "Build from there.";
const HAS_ACCENT = HEADING_TEXT.endsWith(HEADING_ACCENT);
const HEADING_MAIN = HAS_ACCENT
  ? HEADING_TEXT.slice(0, HEADING_TEXT.length - HEADING_ACCENT.length)
  : HEADING_TEXT;

/** Where each project screenshot is cropped so its most legible area leads. */
const CROP_POSITION: Record<string, string> = {
  best100movies: "top",
  "arogyadiet": "top left",
  "phixl-ai": "top",
};

function CapabilityBand({
  vertical,
  index,
}: {
  vertical: HomeVertical;
  index: number;
}) {
  const project = projects.find((p) => p.id === vertical.proofProjectId);
  const proofName = project?.headline ?? vertical.proofProjectId;

  return (
    <div>
      <Rule className="bg-foreground/20" delay={index * 0.05} />
      <Rise delay={0.05}>
        <article className="grid grid-cols-1 gap-y-10 py-14 lg:grid-cols-12 lg:gap-x-10 lg:py-20">
          {/* Left: numeral, title, tags */}
          <div className="lg:col-span-4">
            <div className="flex items-baseline gap-4">
              <span
                aria-hidden
                className="font-mono text-[clamp(4.5rem,9vw,8.5rem)] font-medium leading-[0.85] tracking-[-0.06em] text-foreground tabular-nums"
              >
                {vertical.number}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {vertical.stage}
              </span>
            </div>
            <h3 className="mt-8 text-2xl font-semibold leading-[1.1] tracking-[-0.025em] text-foreground lg:text-[1.9rem]">
              {vertical.title}
            </h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {vertical.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          {/* Middle: promise, body, proof card */}
          <div className="flex flex-col lg:col-span-4">
            <p className="font-display text-2xl italic leading-[1.15] tracking-[-0.01em] text-foreground lg:text-[1.75rem]">
              {vertical.plainPromise}
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {vertical.body}
            </p>
            <Link
              href={vertical.proofDestination}
              onClick={() =>
                trackEvent("solution_cta_click", {
                  cta_location: "vertical-proof",
                  pillar: vertical.id,
                  destination: vertical.proofDestination,
                })
              }
              className="focus-ring group/proof mt-8 block rounded-[4px] border border-border bg-linen p-5 transition-colors duration-300 hover:border-foreground/40 lg:mt-auto"
            >
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Built with
              </span>
              <span className="mt-2 flex items-start justify-between gap-4">
                <span>
                  <span className="block text-[15px] font-semibold text-foreground">
                    {proofName}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {vertical.proofDetail}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-foreground transition-transform duration-300 group-hover/proof:-translate-y-0.5 group-hover/proof:translate-x-0.5 motion-reduce:transition-none"
                />
              </span>
            </Link>
          </div>

          {/* Right: cropped real project preview and CTA */}
          <div className="flex flex-col lg:col-span-4">
            {project ? (
              <PlinthFrame
                tone="stone"
                inset="sm"
                ratio="4 / 3"
                chromeLabel={proofName}
                image={{
                  src: project.image,
                  alt: `${proofName} project preview`,
                  fill: true,
                  sizes: "(min-width: 1024px) 30vw, 100vw",
                  objectPosition: CROP_POSITION[project.id] ?? "top",
                }}
              />
            ) : null}
            <Link
              href={vertical.href}
              onClick={() =>
                trackEvent("solution_cta_click", {
                  cta_location: "vertical-cta",
                  pillar: vertical.id,
                  destination: vertical.href,
                })
              }
              className="focus-ring btn-roll mt-8 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-foreground"
            >
              <span className="btn-roll-label" data-label={vertical.ctaLabel}>
                <span>{vertical.ctaLabel}</span>
              </span>
              <ArrowRight aria-hidden className="btn-roll-arrow size-4" />
            </Link>
          </div>
        </article>
      </Rise>
    </div>
  );
}

export function ServiceVerticals() {
  return (
    <section id="services" className="relative scroll-mt-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-24 lg:px-8 lg:pb-12 lg:pt-36">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {VERTICALS_SECTION.eyebrow}
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>
                {HEADING_MAIN}
                {HAS_ACCENT ? <em>{HEADING_ACCENT}</em> : null}
              </MaskedLine>
            </h2>
          </div>
          <Rise className="lg:col-span-4" delay={0.1}>
            <p className="body-copy text-muted-foreground">
              {VERTICALS_SECTION.sub}
            </p>
          </Rise>
        </div>

        <div className="mt-16 lg:mt-24">
          {HOME_VERTICALS.map((vertical, index) => (
            <CapabilityBand key={vertical.id} vertical={vertical} index={index} />
          ))}
          <Rule className="bg-foreground/20" />
        </div>
      </div>
    </section>
  );
}
