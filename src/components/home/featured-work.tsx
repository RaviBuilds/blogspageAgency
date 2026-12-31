"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { projects, type FeaturedProject } from "@/lib/featured-work-data";
import { FLAGSHIP_PROJECT_IDS, PROOF } from "@/lib/homepage-data";
import { trackEvent } from "@/lib/analytics";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";
import { PlinthFrame } from "@/components/ui/studio-frame";
import { cn } from "@/lib/utils";

/* MOVEMENT 4: Real proof (Blueprint §13). The crown jewel, on obsidian.

   Three flagship case-study spreads, one skeleton that alternates its
   hand: a 7/5 split where the real screenshot (mounted on a plinth) and the
   editorial column swap sides, an oversized ghost numeral behind the copy,
   and a hairline metadata table (Client / Scope / Stack / Impact) built only
   from fields that already exist in `featured-work-data.ts`. A row whose data
   is empty (NeoDent has no stack and no figures) is omitted, never filled.

   The project's `visualSequence` renders as an architectural strip of
   hairline-divided cells under the spread. For Phixl AI that is the five-step
   pipeline: Upload, AI Processing, Result, Account / Credits, Payment.

   Contracts kept: `id="work"`, only FLAGSHIP_PROJECT_IDS render, the
   `work_cta_click` event with its `cta_location` / `cta_label` /
   `destination` payload, the "(estimated)" basis next to every figure. */

const HEADING_TEXT = PROOF.heading;
const HEADING_ACCENT = "the back office.";
const HAS_ACCENT = HEADING_TEXT.endsWith(HEADING_ACCENT);
const HEADING_MAIN = HAS_ACCENT
  ? HEADING_TEXT.slice(0, HEADING_TEXT.length - HEADING_ACCENT.length)
  : HEADING_TEXT;

/** Crop anchor per project so the most legible part of the screenshot leads. */
const CROP_POSITION: Record<string, string> = {
  arogyadiet: "top left",
  "phixl-ai": "top",
  neodent: "top",
};

function MetaRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-border py-3 sm:grid-cols-[6.5rem_1fr]">
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm leading-relaxed text-foreground">{children}</dd>
    </div>
  );
}

/* Hairline metadata table. The numeric figure and its "estimated" basis stay
   in one visible block, as `featured-work-data.ts` requires. */
function MetaTable({ project }: { project: FeaturedProject }) {
  return (
    <dl className="mt-8 border-b border-border">
      <MetaRow label="Client">{project.tag}</MetaRow>
      <MetaRow label="Scope">{project.category ?? project.tag}</MetaRow>
      {project.tech.length > 0 ? (
        <MetaRow label="Stack">{project.tech.join(" · ")}</MetaRow>
      ) : null}
      {project.metrics.length > 0 ? (
        <MetaRow label="Impact">
          <ul className="flex flex-col gap-1">
            {project.metrics.map((metric) => (
              <li key={metric.label}>
                {metric.label}: <span className="font-semibold">{metric.value}</span>{" "}
                <span className="text-muted-foreground">({metric.basis})</span>
              </li>
            ))}
          </ul>
        </MetaRow>
      ) : null}
    </dl>
  );
}

/* Architectural strip: hairline-divided numbered cells, one per step. */
function SequenceStrip({ project }: { project: FeaturedProject }) {
  const steps = project.visualSequence ?? [];
  if (steps.length === 0) return null;
  return (
    <ol
      className="mt-10 grid grid-cols-1 border-y border-border sm:grid-cols-2 lg:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
      style={{ "--steps": steps.length } as React.CSSProperties}
    >
      {steps.map((step, i) => (
        <li
          key={step}
          className={cn(
            "flex items-baseline gap-3 border-border px-4 py-5 lg:flex-col lg:gap-6 lg:py-6",
            i > 0 && "border-t sm:[&:nth-child(2)]:border-t-0 lg:border-t-0 lg:border-l",
            i > 1 && "sm:[&:nth-child(odd)]:border-l-0 sm:border-l",
          )}
        >
          <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-medium tracking-tight text-foreground">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}

function CaseStudy({ project, index }: { project: FeaturedProject; index: number }) {
  const flip = index % 2 === 1;
  const href = project.solutionHref;

  return (
    <article className="relative">
      <Rule className="bg-foreground/20" />
      <div className="relative grid grid-cols-1 gap-y-12 pt-12 lg:grid-cols-12 lg:gap-x-12 lg:pt-20">
        {/* Oversized ghost numeral, decorative. */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -top-2 hidden select-none font-mono text-[clamp(9rem,17vw,16rem)] font-medium leading-none tracking-[-0.06em] text-foreground/[0.06] tabular-nums lg:block",
            flip ? "left-0" : "right-0",
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <Rise
          className={cn("lg:col-span-7", flip ? "lg:order-2" : "lg:order-1")}
        >
          <PlinthFrame
            tone="obsidian"
            inset="md"
            ratio="16 / 10"
            chromeLabel={project.headline}
            image={{
              src: project.image,
              alt: `${project.headline} - live product screenshot`,
              fill: true,
              sizes: "(min-width: 1024px) 58vw, 100vw",
              objectPosition: CROP_POSITION[project.id] ?? "top",
            }}
          />
        </Rise>

        <Rise
          delay={0.1}
          className={cn(
            "relative flex flex-col lg:col-span-5 lg:justify-center",
            flip ? "lg:order-1" : "lg:order-2",
          )}
        >
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {String(index + 1).padStart(2, "0")} / {project.category ?? project.tag}
          </p>
          <h3 className="mt-5 text-[clamp(1.9rem,3.2vw,3rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-foreground">
            {project.headline}
          </h3>
          {project.storyFrame ? (
            <p className="mt-4 font-display text-xl italic leading-snug text-foreground/90 lg:text-2xl">
              {project.storyFrame}
            </p>
          ) : null}
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <MetaTable project={project} />

          {href && project.solutionCta ? (
            <Link
              href={href}
              onClick={() =>
                trackEvent("work_cta_click", {
                  cta_location: "featured-work",
                  cta_label: `${project.id}-cta`,
                  destination: href,
                })
              }
              className="focus-ring btn-roll mt-8 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-foreground"
            >
              <span className="btn-roll-label" data-label={project.solutionCta}>
                <span>{project.solutionCta}</span>
              </span>
              <ArrowRight aria-hidden className="btn-roll-arrow size-4" />
            </Link>
          ) : null}
        </Rise>
      </div>

      <Rise delay={0.05}>
        <SequenceStrip project={project} />
      </Rise>
    </article>
  );
}

export function FeaturedProof() {
  // Resolve the evidence-gated flagship list against the real project data.
  // An unknown id can only mean the two modules drifted; dropping it beats
  // rendering an empty card shell.
  const flagship = FLAGSHIP_PROJECT_IDS.map((id) =>
    projects.find((project) => project.id === id),
  ).filter((project): project is FeaturedProject => Boolean(project));

  return (
    <section
      id="work"
      className="dark film-grain relative scroll-mt-24 overflow-hidden bg-background text-foreground"
    >
      <div className="relative z-[2] mx-auto max-w-7xl px-6 py-28 lg:px-8 lg:py-44">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {PROOF.eyebrow}
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,5.6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <MaskedLine>
                {HEADING_MAIN}
                {HAS_ACCENT ? <em>{HEADING_ACCENT}</em> : null}
              </MaskedLine>
            </h2>
          </div>
          <Rise className="lg:col-span-4" delay={0.1}>
            <p className="body-copy text-muted-foreground">{PROOF.sub}</p>
          </Rise>
        </div>

        <div className="mt-20 flex flex-col gap-28 lg:mt-28 lg:gap-44">
          {flagship.map((project, index) => (
            <CaseStudy key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
