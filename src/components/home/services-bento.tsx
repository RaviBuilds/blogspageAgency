"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { HOME_VERTICALS, VERTICALS_SECTION, type HomeVertical } from "@/lib/homepage-verticals";
import { CAPABILITY_MEDIA } from "@/lib/studio-media";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";
import { EditorialMedia } from "@/components/ui/editorial-media";

const HEADING_TEXT = VERTICALS_SECTION.heading;
const HEADING_ACCENT = "Build from there.";
const HAS_ACCENT = HEADING_TEXT.endsWith(HEADING_ACCENT);
const HEADING_MAIN = HAS_ACCENT ? HEADING_TEXT.slice(0, -HEADING_ACCENT.length) : HEADING_TEXT;

function CapabilityBand({ vertical, index }: { vertical: HomeVertical; index: number }) {
  const asset = CAPABILITY_MEDIA[vertical.id as keyof typeof CAPABILITY_MEDIA];
  return (
    <div>
      <Rule className="bg-foreground/20" delay={index * 0.05} />
      <Rise delay={0.05}>
        <article className="group grid grid-cols-1 gap-y-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:py-20">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{vertical.stage}</p>
            <h3 className="mt-5 text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground lg:text-4xl">{vertical.title}</h3>
            <p className="mt-5 font-display text-2xl italic leading-[1.15] text-foreground">{vertical.plainPromise}</p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{vertical.body}</p>
          </div>

          <div className="lg:col-span-5">
            <EditorialMedia
              asset={asset}
              alt={`${vertical.title} editorial atmosphere`}
              className="aspect-[4/3] rounded-[4px] ring-1 ring-inset ring-foreground/10"
              mediaClassName="transition-transform duration-1000 group-hover:scale-[1.04] motion-reduce:transform-none"
            />
          </div>

          <div className="flex flex-col lg:col-span-3">
            <ul className="flex flex-wrap gap-2">
              {vertical.capabilities.map((capability) => (
                <li key={capability} className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                  {capability}
                </li>
              ))}
            </ul>
            <Link
              href={vertical.href}
              onClick={() => trackEvent("solution_cta_click", { cta_location: "vertical-cta", pillar: vertical.id, destination: vertical.href })}
              className="focus-ring btn-roll mt-10 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-foreground"
            >
              <span className="btn-roll-label" data-label={vertical.ctaLabel}><span>{vertical.ctaLabel}</span></span>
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
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{VERTICALS_SECTION.eyebrow}</p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>{HEADING_MAIN}{HAS_ACCENT ? <em>{HEADING_ACCENT}</em> : null}</MaskedLine>
            </h2>
          </div>
          <Rise className="lg:col-span-4" delay={0.1}><p className="body-copy text-muted-foreground">{VERTICALS_SECTION.sub}</p></Rise>
        </div>
        <div className="mt-16 lg:mt-24">
          {HOME_VERTICALS.map((vertical, index) => <CapabilityBand key={vertical.id} vertical={vertical} index={index} />)}
          <Rule className="bg-foreground/20" />
        </div>
      </div>
    </section>
  );
}
