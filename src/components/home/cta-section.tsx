"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { trackEvent } from "@/lib/analytics";
import { FINAL_CTA } from "@/lib/homepage-data";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";

/* MOVEMENT 7: Final conversion (Blueprint §20). Linen surface.

   "Tell us where you want your business to go." with four understandable
   starting paths, set as dramatic full-width typographic rows. On hover or
   keyboard focus an ink highlight sweeps across the row from the left
   (transform only) and the arrow rolls out and back in. The rows keep their
   click behavior: each is a real link to `#contact?need=<need>`, which
   `ConversationExperience` parses out of the hash, and fires the same
   `contact_cta_click` event.

   The page ends on linen rather than going dark: the footer directly below is
   already a dark island, and a dark ending here would merge into it. */

const HEADING_TEXT = FINAL_CTA.heading;
const HEADING_ACCENT = "your business to go.";
const HAS_ACCENT = HEADING_TEXT.endsWith(HEADING_ACCENT);
const HEADING_MAIN = HAS_ACCENT
  ? HEADING_TEXT.slice(0, HEADING_TEXT.length - HEADING_ACCENT.length)
  : HEADING_TEXT;

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-linen">
      <Rule className="bg-foreground/20" />
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 lg:px-8 lg:pb-36 lg:pt-40">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {FINAL_CTA.eyebrow}
        </p>
        <h2 className="mt-8 max-w-[18ch] text-[clamp(3rem,8.4vw,8rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          <MaskedLine>{HEADING_MAIN}</MaskedLine>
          {HAS_ACCENT ? (
            <MaskedLine delay={0.1}>
              <em>{HEADING_ACCENT}</em>
            </MaskedLine>
          ) : null}
        </h2>
        <Rise delay={0.1}>
          <p className="body-copy mt-10 max-w-xl text-muted-foreground">
            {FINAL_CTA.sub}
          </p>
        </Rise>

        {/* The four paths: oversized rows, ink sweep on hover. */}
        <Rise className="mt-20 lg:mt-28" delay={0.1}>
          <ul className="border-t border-foreground">
            {FINAL_CTA.choices.map((choice, index) => (
              <li key={choice.need} className="border-b border-border-strong">
                <Link
                  href={`#contact?need=${choice.need}`}
                  onClick={() =>
                    trackEvent("contact_cta_click", {
                      cta_location: "final-cta",
                      need: choice.need,
                      destination: `#contact?need=${choice.need}`,
                    })
                  }
                  className="focus-ring group relative flex items-center gap-6 overflow-hidden px-2 py-8 transition-colors duration-500 ease-out sm:gap-10 sm:px-6 lg:py-12"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden
                    className="relative z-10 w-8 shrink-0 font-mono text-xs tabular-nums tracking-[0.14em] text-muted-foreground transition-colors duration-500 group-hover:text-background group-focus-visible:text-background"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="relative z-10 flex-1 text-[clamp(1.75rem,4.8vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-foreground transition-[color,transform] duration-500 ease-out group-hover:translate-x-2 group-hover:text-background group-focus-visible:translate-x-2 group-focus-visible:text-background motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                    {choice.label}
                  </span>
                  {/* Directional arrow: rolls out to the right while a second
                      one arrives from the left. */}
                  <span
                    aria-hidden
                    className="relative z-10 block size-8 shrink-0 overflow-hidden text-foreground transition-colors duration-500 group-hover:text-background group-focus-visible:text-background sm:size-12"
                  >
                    <ArrowRight className="absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:translate-x-full group-focus-visible:translate-x-full motion-reduce:transition-none" />
                    <ArrowRight className="absolute inset-0 size-full -translate-x-full transition-transform duration-500 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Rise>

        {/* The footnote, set as metadata: the last text before the footer. */}
        <Rise delay={0.1}>
          <p className="mt-12 max-w-sm font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground">
            {FINAL_CTA.footnote}
          </p>
        </Rise>
      </div>
    </section>
  );
}
