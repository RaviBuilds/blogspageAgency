import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BlogHeaderProps = {
  /** Breadcrumb element (renders its own JSON-LD). */
  breadcrumb: ReactNode;
  /** Mono index label above the title, e.g. "Journal". */
  eyebrow?: string;
  /** Contents of the h1. */
  title: ReactNode;
  /** Optional lead paragraph under the title. */
  description?: ReactNode;
  /** Extra content below the lead (e.g. author bio). */
  children?: ReactNode;
  /** Show the route-header poster plate under the title. */
  poster?: boolean;
  className?: string;
};

/**
 * Editorial header shared by the blog index, archive, author and category
 * routes. Server component: paper surface, hairline rule, display h1.
 */
export function BlogHeader({
  breadcrumb,
  eyebrow,
  title,
  description,
  children,
  poster = false,
  className,
}: BlogHeaderProps) {
  return (
    <section className={cn("border-b border-border bg-background", className)}>
      <div className="mx-auto max-w-6xl px-6 pb-12 pt-16 lg:px-8 lg:pb-16 lg:pt-24">
        {breadcrumb}
        <div className="mt-10 grid gap-x-10 gap-y-6 lg:grid-cols-12">
          {eyebrow ? (
            <p className="mono-index lg:col-span-12">{eyebrow}</p>
          ) : null}
          <h1 className="display-lg max-w-3xl text-foreground lg:col-span-8">
            {title}
          </h1>
          {description ? (
            <div className="body-copy text-ink-2 lg:col-span-5 lg:col-start-1">
              {description}
            </div>
          ) : null}
          {children ? (
            <div className="lg:col-span-8 lg:col-start-1">{children}</div>
          ) : null}
        </div>
        {poster ? (
          <div
            className="relative mt-12 overflow-hidden rounded-[4px] bg-stone ring-1 ring-inset ring-[#111110]/10"
            style={{ aspectRatio: "1600 / 640" }}
          >
            <Image
              src="/images/studio-redesign/header-blogs.svg"
              alt=""
              width={1600}
              height={640}
              priority
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="block h-full w-full object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
