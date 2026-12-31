import Image from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Presentation frames for real client screenshots and SVG plates.
 * Server-component compatible: hover zoom is pure CSS and is disabled
 * under prefers-reduced-motion via the motion-reduce variant.
 */

type FrameImage = {
  src: string;
  alt: string;
  /** Intrinsic size. Required unless `fill` is used. */
  width?: number;
  height?: number;
  /** Fill the frame (the frame needs an aspect ratio, see `ratio`). */
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  /** Visual crop anchor for fill mode, e.g. "top". */
  objectPosition?: string;
};

type Tone = "stone" | "obsidian";

const toneClasses: Record<Tone, string> = {
  stone: "bg-stone ring-1 ring-inset ring-[#111110]/10",
  obsidian: "bg-[#0F1011] ring-1 ring-inset ring-[#F3EFE6]/10",
};

const zoomClasses =
  "transition-transform duration-500 ease-out group-hover/studio:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/studio:scale-100";

function FrameImageEl({
  image,
  className,
}: {
  image: FrameImage;
  className?: string;
}) {
  const common = {
    src: image.src,
    alt: image.alt,
    sizes: image.sizes ?? "(min-width: 1024px) 50vw, 100vw",
    priority: image.priority,
    className: cn("block h-full w-full object-cover", zoomClasses, className),
    style: image.objectPosition
      ? { objectPosition: image.objectPosition }
      : undefined,
  };
  if (image.fill || !image.width || !image.height) {
    return <Image {...common} alt={image.alt} fill />;
  }
  return (
    <Image {...common} alt={image.alt} width={image.width} height={image.height} />
  );
}

export interface StudioFrameProps extends React.ComponentProps<"figure"> {
  image: FrameImage;
  /** CSS aspect-ratio, e.g. "1266 / 862". Defaults to the image ratio. */
  ratio?: string;
  tone?: Tone;
  caption?: React.ReactNode;
  /** Allow the child image to zoom on hover. Default true. */
  zoom?: boolean;
}

/** Bare frame: 4px radius, 1px inner stroke, overflow-hidden for hover zoom. */
export function StudioFrame({
  image,
  ratio,
  tone = "stone",
  caption,
  zoom = true,
  className,
  ...props
}: StudioFrameProps) {
  const aspect =
    ratio ?? (image.width && image.height ? `${image.width} / ${image.height}` : "4 / 3");
  return (
    <figure className={cn("group/studio m-0", className)} {...props}>
      <div
        className={cn("relative overflow-hidden rounded-[4px]", toneClasses[tone])}
        style={{ aspectRatio: aspect }}
      >
        <FrameImageEl image={image} className={zoom ? undefined : "!transition-none group-hover/studio:!scale-100"} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[4px] ring-1 ring-inset ring-[#111110]/10"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export interface PlinthFrameProps extends StudioFrameProps {
  /** Padding around the framed screenshot. */
  inset?: "sm" | "md" | "lg";
}

const insetClasses = { sm: "p-3", md: "p-5 md:p-8", lg: "p-6 md:p-12" } as const;

/** Screenshot on a warm stone or obsidian plinth, with browser chrome. */
export function PlinthFrame({
  image,
  ratio,
  tone = "stone",
  caption,
  inset = "md",
  chromeLabel,
  className,
  ...props
}: Omit<PlinthFrameProps, "zoom"> & { chromeLabel?: string }) {
  return (
    <figure className={cn("group/studio m-0", className)} {...props}>
      <div
        className={cn(
          "overflow-hidden rounded-[6px]",
          toneClasses[tone],
          insetClasses[inset],
        )}
      >
        <BrowserChrome tone={tone} label={chromeLabel}>
          <div
            className="relative overflow-hidden"
            style={{
              aspectRatio:
                ratio ??
                (image.width && image.height ? `${image.width} / ${image.height}` : "4 / 3"),
            }}
          >
            <FrameImageEl image={image} />
          </div>
        </BrowserChrome>
      </div>
      {caption ? (
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export interface BrowserChromeProps extends React.ComponentProps<"div"> {
  tone?: Tone;
  /** Decorative address text, hidden from assistive tech. */
  label?: string;
}

/** Refined browser chrome: slim bar, address pill, no traffic-light dots. */
export function BrowserChrome({
  tone = "stone",
  label,
  className,
  children,
  ...props
}: BrowserChromeProps) {
  const dark = tone === "obsidian";
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[4px] ring-1 ring-inset",
        dark
          ? "bg-[#18191B] ring-[#F3EFE6]/12"
          : "bg-[#FCFBF8] ring-[#111110]/12",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className={cn(
          "flex h-8 items-center gap-3 border-b px-3",
          dark ? "border-[#F3EFE6]/10" : "border-[#111110]/10",
        )}
      >
        <span
          className={cn("h-px w-3", dark ? "bg-[#F3EFE6]/40" : "bg-[#111110]/40")}
        />
        <span
          className={cn(
            "flex h-5 min-w-0 flex-1 items-center rounded-[2px] px-2 font-mono text-[10px] tracking-[0.08em]",
            dark ? "bg-[#0F1011] text-[#F3EFE6]/55" : "bg-[#EAE5DA] text-[#66625B]",
          )}
        >
          <span className="truncate">{label ?? ""}</span>
        </span>
      </div>
      {children}
    </div>
  );
}
