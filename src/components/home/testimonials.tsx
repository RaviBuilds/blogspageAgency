import { ArrowRight } from "lucide-react";

import { Rise, Rule } from "@/components/home/studio-motion";
import { ReviewStars } from "@/components/home/review-stars";
import { TESTIMONIALS, type Testimonial } from "@/lib/testimonials-data";
import { cn } from "@/lib/utils";

/* MOVEMENT 5: Trust, the editorial testimonial spread. Paper surface.

   Genuine Google reviews set as oversized Instrument Serif pull-quotes, side
   by side, divided by a single 1px architectural rule. Only the customer's
   published words render; the owner's replies are deliberately omitted. Review
   text is verbatim, and `whitespace-pre-line` keeps the reviewer's own line
   breaks.

   Provenance is a quiet monochrome "Verified on Google" badge plus a plain
   source note and the external link. No brand-colored marks, no watermark,
   no counts, no averages, and no Review / AggregateRating structured data
   (that needs a separate validated SEO plan).

   Data-gated: renders nothing while `testimonials-data.ts` is empty. */

/** The Google Business Profile review surface this section points at. */
const GOOGLE_REVIEWS_URL = "https://share.google/rZkl9ylSYHIUOAe6d";

function PullQuote({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <Rise
      delay={0.1 + index * 0.12}
      className={cn(
        "flex",
        index > 0 &&
          "border-t border-border pt-14 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0",
        index === 0 && "lg:pr-16",
      )}
    >
      <figure className="flex w-full flex-col">
        <span
          aria-hidden
          className="font-display text-[5rem] italic leading-[0.6] text-foreground/25"
        >
          &ldquo;
        </span>
        <blockquote className="mt-4 flex-1 whitespace-pre-line font-display text-[clamp(1.6rem,2.5vw,2.4rem)] italic leading-[1.22] tracking-[-0.015em] text-foreground">
          {testimonial.quote}
        </blockquote>
        <figcaption className="mt-10 flex items-center justify-between gap-6 border-t border-border pt-5">
          <span className="text-sm leading-tight">
            <span className="block font-semibold text-foreground">
              {testimonial.authorName}
            </span>
            <span className="mt-2 flex items-center gap-3">
              <ReviewStars rating={testimonial.rating} />
              {testimonial.dateLabel ? (
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {testimonial.dateLabel}
                </span>
              ) : null}
            </span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Google review
          </span>
        </figcaption>
      </figure>
    </Rise>
  );
}

export function Testimonials() {
  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section className="relative bg-background">
      <Rule className="bg-foreground/20" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-40">
        <Rise>
          <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:items-end lg:gap-x-8">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Proof, not promises
              </p>
              <h2 className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                5-star work gets <em>remembered</em>.
              </h2>
              <p className="body-copy mt-6 text-muted-foreground">
                Real words from the businesses that trusted Blogspage with
                their work.
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
              {/* Understated monochrome badge. */}
              <div className="inline-flex flex-col gap-2 rounded-[4px] border border-border-strong px-4 py-3 lg:items-end">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <ReviewStars rating={5} />
                  <span className="text-sm font-semibold text-foreground">
                    Verified on Google
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  5-star client feedback from real businesses.
                </p>
              </div>
            </div>
          </div>
        </Rise>

        <div className="mt-16 grid grid-cols-1 gap-y-14 border-t border-border pt-16 lg:mt-24 lg:grid-cols-2 lg:pt-20">
          {TESTIMONIALS.map((testimonial, index) => (
            <PullQuote key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Provenance: a restrained source note with the external link. */}
        <Rise delay={0.1}>
          <div className="mt-20 flex flex-col gap-6 border-t border-border pt-8 lg:mt-28 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Source · Google
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">
                Blogspage Google Business Profile
              </p>
              <div className="mt-2 space-y-0.5 text-sm leading-relaxed text-muted-foreground">
                <p>Unedited.</p>
                <p>Unfiltered.</p>
                <p>Exactly as published.</p>
              </div>
            </div>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring btn-roll inline-flex min-h-11 items-center gap-2 text-sm font-bold text-foreground"
            >
              <span className="btn-roll-label" data-label="View all Google reviews">
                <span>View all Google reviews</span>
              </span>
              <ArrowRight aria-hidden className="btn-roll-arrow size-4" />
            </a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
