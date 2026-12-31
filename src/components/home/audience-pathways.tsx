"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { AUDIENCE } from "@/lib/homepage-data";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";

/* MOVEMENT 2: "Where are you right now?" (Blueprint §9)

   Stone surface, full-width Swiss matrix: three border-divided columns,
   01 START / 02 IMPROVE / 03 EXPAND, each topped with its pathway mark.
   Selection is unchanged state: the selected column takes the linen surface and
   full contrast, the others sit back. Title, line, detail and CTA all render
   server-side in every column, so each pathway navigates before hydration and
   without JavaScript. Every CTA keeps its href and `problem_selector_click`
   tracking. */

/** Stage vocabulary and mark per pathway. Stage names stay as authored. */
const PATH_META: Record<
  string,
  { kicker: string; stages: readonly [string, string, string]; mark: string }
> = {
  "no-website": {
    kicker: "Start",
    stages: ["Business", "Website", "Enquiry"],
    mark: "/images/studio-redesign/pathway-start.svg",
  },
  "have-website": {
    kicker: "Improve",
    stages: ["Website", "Presence", "Enquiries"],
    mark: "/images/studio-redesign/pathway-improve.svg",
  },
  "need-software": {
    kicker: "Expand",
    stages: ["Website", "Software", "Automation"],
    mark: "/images/studio-redesign/pathway-expand.svg",
  },
};

/** Heading with the last two words in serif italic; text is unchanged. */
function HeadingWithEmphasis({ text }: { text: string }) {
  const words = text.split(" ");
  const lead = words.slice(0, -2).join(" ");
  const tail = words.slice(-2).join(" ");
  return (
    <>
      {lead} <em>{tail}</em>
    </>
  );
}

export function AudiencePathways() {
  // Pre-select the first path so no column renders an inactive first paint.
  const [selected, setSelected] = useState<string>(AUDIENCE.paths[0].id);

  return (
    <section className="relative bg-stone">
      <Rule className="bg-foreground/20" />

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-8">
          <Rise className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {AUDIENCE.eyebrow}
            </p>
          </Rise>
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1] tracking-[-0.035em]">
              <MaskedLine>
                <HeadingWithEmphasis text={AUDIENCE.heading} />
              </MaskedLine>
            </h2>
            <Rise delay={0.12} className="mt-6">
              <p className="body-copy text-muted-foreground">{AUDIENCE.sub}</p>
            </Rise>
          </div>
        </div>

        <Rise delay={0.1} className="mt-16 lg:mt-24">
          <div className="grid grid-cols-1 border-y border-border md:grid-cols-3 md:divide-x md:divide-border max-md:divide-y max-md:divide-border">
            {AUDIENCE.paths.map((path, i) => {
              const isSelected = selected === path.id;
              const meta = PATH_META[path.id];
              return (
                <div
                  key={path.id}
                  onMouseEnter={() => setSelected(path.id)}
                  onClick={() => setSelected(path.id)}
                  className={cn(
                    "group/cell relative flex flex-col p-6 transition-colors duration-500 sm:p-8 lg:p-10",
                    isSelected ? "bg-linen" : "hover:bg-linen/60",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <Image
                      src={meta.mark}
                      alt=""
                      width={88}
                      height={88}
                      className="size-[72px] rounded-[2px] lg:size-[88px]"
                    />
                    <div className="flex flex-col items-end gap-3 text-right">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                        {String(i + 1).padStart(2, "0")} / {meta.kicker}
                      </span>
                      {path.featured ? (
                        <span className="inline-flex items-center rounded-full border border-border-strong px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground">
                          Most common starting point
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-expanded={isSelected}
                    onClick={() => setSelected(path.id)}
                    className="focus-ring mt-12 rounded-[2px] text-left lg:mt-16"
                  >
                    <span className="block text-2xl font-semibold leading-[1.1] tracking-[-0.025em] text-foreground lg:text-[1.75rem]">
                      {path.title}
                    </span>
                    <span
                      className={cn(
                        "mt-4 block text-base leading-relaxed transition-colors duration-500",
                        isSelected ? "text-ink-2" : "text-muted-foreground",
                      )}
                    >
                      {path.line}
                    </span>
                  </button>
                  <span className="sr-only">
                    Journey: {meta.stages.join(" → ")}
                  </span>

                  <div className="mt-8 flex flex-1 flex-col border-t border-border pt-6">
                    <p
                      className={cn(
                        "text-sm leading-relaxed transition-opacity duration-500",
                        isSelected ? "text-muted-foreground" : "text-muted-foreground opacity-70",
                      )}
                    >
                      {path.detail}
                    </p>
                    <div className="mt-auto pt-8">
                      <Link
                        href={path.cta.href}
                        onClick={() =>
                          trackEvent("problem_selector_click", {
                            path: path.id,
                            destination: path.cta.href,
                          })
                        }
                        className="focus-ring btn-roll inline-flex min-h-11 items-center gap-2 text-sm font-bold text-foreground"
                      >
                        <span className="btn-roll-label" data-label={path.cta.label}>
                          <span>{path.cta.label}</span>
                        </span>
                        <ArrowRight aria-hidden className="btn-roll-arrow size-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Rise>
      </div>
    </section>
  );
}
