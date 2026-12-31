"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

/**
 * Instrumented hero CTA pair (analytics contract §32). Event names and
 * payloads are unchanged. Real crawlable `<Link>` anchors; `trackEvent`
 * requires a client component.
 *
 * Primary: the one vermilion pill with the tactile label roll. Secondary:
 * a plain text link with the underline draw. The hero island pins its own
 * dark palette, so the paper text on the vermilion fill stays legible.
 */
export function HeroCtas() {
  const primaryLabel = "Tell Us What Your Business Needs";
  return (
    <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
      <Link
        href="#contact"
        className="focus-ring btn-roll inline-flex min-h-12 items-center gap-3 rounded-full bg-vermilion px-6 text-sm font-semibold text-[#FCFBF8] transition-colors duration-300 hover:bg-vermilion-hover"
        onClick={() =>
          trackEvent("hero_cta_click", {
            cta_location: "hero",
            cta_label: "tell-us-what-your-business-needs",
            destination: "#contact",
          })
        }
      >
        <span className="btn-roll-label" data-label={primaryLabel}>
          <span>{primaryLabel}</span>
        </span>
        <ArrowRight aria-hidden className="btn-roll-arrow size-4" />
      </Link>
      <Link
        href="#work"
        className="focus-ring link-draw inline-flex min-h-11 items-center text-sm font-semibold text-foreground"
        onClick={() =>
          trackEvent("work_cta_click", {
            cta_location: "hero",
            cta_label: "see-what-weve-built",
            destination: "#work",
          })
        }
      >
        See What We&apos;ve Built
      </Link>
    </div>
  );
}
