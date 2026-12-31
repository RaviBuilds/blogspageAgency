import type { Metadata } from "next";
import Image from "next/image";

import { buildMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/seo/breadcrumb";
import { NICHES } from "@/lib/niches";
import { DELIVERY_MODELS } from "@/components/home/delivery-models";
import { projects } from "@/lib/featured-work-data";

export const metadata: Metadata = buildMetadata({
  path: "/about",
  title: "About Blogspage: a digital partner for businesses",
  description:
    "Blogspage, also known as Blogspage AI, is a Hyderabad company that designs brands and builds websites and web applications for growing businesses.",
  keywordPhrase: "a digital partner for businesses",
});

// At least three of the four real project cards in featured-work.tsx,
// mirrored here with their technology and labelled metric (Requirement 8.6,
// 8.7). Rendering three of four keeps the page focused; all three metrics
// stay "estimated" per the source file's own honesty note.
const MIRRORED_PROJECT_COUNT = 3;

export default function AboutPage() {
  const mirroredProjects = projects.slice(0, MIRRORED_PROJECT_COUNT);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 lg:px-8 lg:pb-32 lg:pt-24">
      <Breadcrumb trail={[{ name: "About", path: "/about" }]} />

      {/* Hero / intro */}
      <div className="mt-10 grid gap-x-10 gap-y-6 lg:grid-cols-12">
        <p className="mono-index lg:col-span-12">About</p>
        <h1 className="display-lg max-w-[20ch] text-foreground lg:col-span-9">
          Blogspage is a digital partner built to <span className="serif-em">ship</span>, not just advise.
        </h1>
        <p className="body-copy text-ink-2 lg:col-span-6">
          Blogspage, also known as Blogspage AI, designs brands and builds
          websites and web applications for growing businesses, with AI
          automation available as an add-on.
        </p>
      </div>
      <div
        className="relative mt-12 overflow-hidden rounded-[4px] bg-stone ring-1 ring-inset ring-[#111110]/10"
        style={{ aspectRatio: "1600 / 640" }}
      >
        <Image
          src="/images/studio-redesign/header-about.svg"
          alt=""
          width={1600}
          height={640}
          priority
          sizes="(min-width: 1152px) 1104px, 100vw"
          className="block h-full w-full object-cover"
        />
      </div>

      {/* Service categories */}
      <section className="mt-20 border-t border-border pt-10">
        <h2 className="font-display text-4xl leading-[1.1] tracking-[-0.025em] text-foreground">
          What we build
        </h2>
        <p className="mt-3 max-w-[60ch] text-base leading-[1.62] text-ink-2">
          Ten service categories, each engineered around a specific business
          problem.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {NICHES.map((niche) => (
            <li
              key={niche.id}
              className="rounded-md border border-border bg-card p-6"
            >
              <h3 className="font-semibold text-foreground">{niche.title}</h3>
              <p className="mt-1 text-sm leading-[1.62] text-ink-2">
                {niche.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Delivery models */}
      <section className="mt-20 border-t border-border pt-10">
        <h2 className="font-display text-4xl leading-[1.1] tracking-[-0.025em] text-foreground">
          How we work
        </h2>
        <p className="mt-3 max-w-[60ch] text-base leading-[1.62] text-ink-2">
          Two engagement models, chosen to match your risk, timeline, and
          business model.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {DELIVERY_MODELS.map((model) => (
            <li
              key={model.title}
              className="rounded-md border border-border bg-card p-6"
            >
              <p className="mono-index">
                {model.eyebrow}
              </p>
              <h3 className="mt-2 font-semibold text-foreground">{model.title}</h3>
              <p className="mt-1 text-sm leading-[1.62] text-ink-2">
                {model.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Delivered project case references */}
      <section className="mt-20 border-t border-border pt-10">
        <h2 className="font-display text-4xl leading-[1.1] tracking-[-0.025em] text-foreground">
          Delivered projects
        </h2>
        <p className="mt-3 max-w-[60ch] text-base leading-[1.62] text-ink-2">
          Real, shipped systems, with the technology used and the outcome we
          track for each.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {mirroredProjects.map((project) => (
            <li
              key={project.id}
              className="rounded-md border border-border bg-card p-6"
            >
              <h3 className="font-semibold text-foreground">{project.headline}</h3>
              <p className="mt-1 text-sm leading-[1.62] text-ink-2">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-stone px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="mt-3 flex flex-col gap-1">
                {project.metrics.map((metric) => (
                  <li key={metric.label} className="font-mono text-xs text-muted-foreground">
                    {metric.label}:{" "}
                    <span className="text-foreground">{metric.value}</span>{" "}
                    <span className="text-muted-foreground">({metric.basis})</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
