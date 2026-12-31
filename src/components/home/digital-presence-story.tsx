"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { PRESENCE_STORY } from "@/lib/homepage-data";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";
import { EditorialMedia } from "@/components/ui/editorial-media";
import { ZERO_STAGE_MEDIA } from "@/lib/studio-media";

/* MOVEMENT 2b: the "starting from zero" story (Blueprint §10)

   Paper surface, 5/7 split. Left: the storefront composition plate on stone,
   with the channels a business already uses as source tags. Right: the five
   value points as a hairline-separated numbered list and one strong CTA.
   The plate is decorative; the heading, lead and benefits carry the meaning as
   real text. The hub, website and outputs vocabulary is kept as the plate's
   caption. */

const HEADING_ACCENT = "That's okay.";
const HAS_ACCENT = PRESENCE_STORY.heading.endsWith(HEADING_ACCENT);
const HEADING_MAIN = HAS_ACCENT
  ? PRESENCE_STORY.heading.slice(0, PRESENCE_STORY.heading.length - HEADING_ACCENT.length)
  : PRESENCE_STORY.heading;

export function DigitalPresenceStory() {
  return (
    <section
      id={PRESENCE_STORY.anchorId}
      className="relative scroll-mt-24 bg-background"
    >
      <Rule className="bg-foreground/20" />

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {PRESENCE_STORY.eyebrow}
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>
                {HEADING_MAIN}
                {HAS_ACCENT ? <em>{HEADING_ACCENT}</em> : null}
              </MaskedLine>
            </h2>
          </div>
          <Rise className="lg:col-span-4 lg:self-end" delay={0.1}>
            <p className="body-copy text-muted-foreground">{PRESENCE_STORY.lead}</p>
          </Rise>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-14 lg:mt-24 lg:grid-cols-12 lg:gap-x-12">
          {/* Plate: storefront composition framed on stone. */}
          <Rise className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[4px] bg-stone p-3 ring-1 ring-inset ring-foreground/10">
                <EditorialMedia
                  asset={ZERO_STAGE_MEDIA}
                  alt="Warm creative studio in architectural daylight"
                  className="aspect-[4/3] rounded-[2px]"
                  mediaClassName="transition-transform duration-1000 hover:scale-[1.04] motion-reduce:transform-none"
                />
                <div className="absolute inset-x-7 bottom-7 rounded-[3px] border border-white/25 bg-[#0F1011]/82 p-4 text-white backdrop-blur-md">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/55">
                    One owned digital flagship
                  </p>
                  <p className="mt-2 font-display text-2xl italic">{PRESENCE_STORY.siteNode}</p>
                </div>
              </div>
              <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                {PRESENCE_STORY.hub} · {PRESENCE_STORY.siteNode} · {PRESENCE_STORY.outputs.join(" · ")}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {PRESENCE_STORY.channels.map((channel) => (
                  <li
                    key={channel}
                    className="rounded-full border border-border-strong px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                  >
                    {channel}
                  </li>
                ))}
              </ul>
            </div>
          </Rise>

          {/* Value points: numbered editorial list. */}
          <div className="lg:col-span-7">
            <ol>
              {PRESENCE_STORY.benefits.map((benefit, i) => (
                <li key={benefit}>
                  <Rule delay={i * 0.06} />
                  <Rise delay={i * 0.06}>
                    <div className="py-7 sm:py-9">
                      <p className="max-w-2xl text-xl font-medium leading-snug tracking-[-0.015em] text-foreground sm:text-2xl">
                        {benefit}
                      </p>
                    </div>
                  </Rise>
                </li>
              ))}
            </ol>
            <Rule />

            <div className="mt-12">
              <Link
                href={PRESENCE_STORY.cta.href}
                onClick={() =>
                  trackEvent("contact_cta_click", {
                    cta_location: "online-presence",
                    cta_label: "start-with-your-website",
                    destination: PRESENCE_STORY.cta.href,
                  })
                }
                className="focus-ring btn-roll inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-7 text-sm font-semibold text-linen transition-colors duration-300 hover:bg-vermilion"
              >
                <span className="btn-roll-label" data-label={PRESENCE_STORY.cta.label}>
                  <span>{PRESENCE_STORY.cta.label}</span>
                </span>
                <ArrowRight aria-hidden className="btn-roll-arrow size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
