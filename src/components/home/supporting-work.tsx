import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { projects, type FeaturedProject } from "@/lib/featured-work-data";
import { SUPPORTING, SUPPORTING_PROJECT_IDS } from "@/lib/homepage-data";
import { TrackedLink } from "@/components/home/tracked-link";
import { Rise, Rule } from "@/components/home/studio-motion";
import { cn } from "@/lib/utils";

/* MOVEMENT 4b: Supporting work (Blueprint §14).

   "More systems we've built." The archive after the three flagship spreads,
   on the same obsidian island: a three-column museum gallery shelf. Every
   thumbnail sits in an identical 16:10 frame on a hairline, and zooms to
   scale(1.03) on hover (transform only, off under reduced motion).

   Server component: the only client islands are `TrackedLink` and the
   studio-motion reveals.

   Contracts kept: `id="more-work"` (the verticals' proof links target it),
   projects derived by filtering `featured-work-data.ts` against
   SUPPORTING_PROJECT_IDS, nothing renders when that filter is empty, every
   link fires `work_cta_click` with `cta_location: "supporting-work"`. */

export function SupportingWork() {
  const supporting = SUPPORTING_PROJECT_IDS.map((id) =>
    projects.find((project) => project.id === id),
  ).filter((project): project is FeaturedProject => Boolean(project));

  if (supporting.length === 0) {
    return null;
  }

  return (
    <section
      id="more-work"
      className="dark relative scroll-mt-24 bg-background text-foreground"
    >
      <div className="relative mx-auto max-w-7xl px-6 pb-28 lg:px-8 lg:pb-44">
        <Rule className="bg-foreground/20" />
        <Rise>
          <div className="flex flex-col gap-6 pt-12 lg:flex-row lg:items-end lg:justify-between lg:pt-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Archive
              </p>
              <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                {SUPPORTING.heading}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SUPPORTING.sub}
            </p>
          </div>
        </Rise>

        <div
          className={cn(
            "mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-20",
            supporting.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2",
          )}
        >
          {supporting.map((project, index) => (
            <Rise key={project.id} delay={index * 0.08}>
              <SupportingCard project={project} index={index} />
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

function SupportingCard({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  const cardClassName =
    "focus-ring group relative flex h-full flex-col border-t border-border pt-5";

  const body = (
    <>
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {project.tag}
        </span>
      </div>

      {/* Uniform 16:10 frame: every thumbnail is cropped to the same plate. */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-surface-dark-raised ring-1 ring-inset ring-border">
        <Image
          src={project.image}
          alt={`${project.headline} - live product screenshot`}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em] text-foreground">
          {project.headline}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {project.description}
        </p>

        {project.metrics.length > 0 ? (
          <ul className="mt-4 flex flex-col gap-1">
            {project.metrics.map((metric) => (
              <li key={metric.label} className="text-xs text-muted-foreground">
                {metric.label}:{" "}
                <span className="font-semibold text-foreground">{metric.value}</span>{" "}
                <span>({metric.basis})</span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* The card IS the link: this label tells the visitor where it goes.
            Cards with a live site carry two explicit links instead (an anchor
            cannot nest inside another anchor), rendered below. */}
        {project.solutionCta && !project.liveUrl ? (
          <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-foreground">
            {project.solutionCta}
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </span>
        ) : null}

        {project.liveUrl ? (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
            {project.solutionHref && project.solutionCta ? (
              <TrackedLink
                href={project.solutionHref}
                ctaLabel={project.id}
                ctaLocation="supporting-work"
                className="focus-ring inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-foreground"
              >
                {project.solutionCta}
                <ArrowUpRight aria-hidden className="size-4" />
              </TrackedLink>
            ) : null}
            <TrackedLink
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              ctaLabel={`${project.id}-live-site`}
              ctaLocation="supporting-work"
              aria-label={`Visit the live ${project.headline} site (opens in a new tab)`}
              className="focus-ring link-draw inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-foreground"
            >
              Visit live site
              <ArrowUpRight aria-hidden className="size-4" />
            </TrackedLink>
          </div>
        ) : null}
      </div>
    </>
  );

  if (!project.solutionHref || project.liveUrl) {
    return <article className={cardClassName}>{body}</article>;
  }

  return (
    <TrackedLink
      href={project.solutionHref}
      ctaLabel={project.id}
      ctaLocation="supporting-work"
      aria-label={`${project.headline} - ${project.solutionCta}`}
      className={cardClassName}
    >
      {body}
    </TrackedLink>
  );
}
