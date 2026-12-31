"use client";

import Link from "next/link";

type BlogFooterCTAProps = {
  headline: string;
  body: string;
  primaryLabel?: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export function BlogFooterCTA({
  headline,
  body,
  primaryLabel = "Talk to our AI",
  secondaryLabel,
  secondaryHref,
}: BlogFooterCTAProps) {
  const openChat = () => {
    window.dispatchEvent(new Event("open-ai-chat"));
  };

  return (
    <aside
      className="rounded-md border border-border bg-card px-6 py-12 text-center md:p-12"
      aria-label="Call to action"
    >
      <h2 className="display-lg mx-auto max-w-[22ch]">
        {headline}
      </h2>
      <p className="mx-auto mt-5 max-w-[60ch] text-base leading-[1.62] text-ink-2">{body}</p>
      <div className="mt-8 flex flex-row flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={openChat}
          className="inline-flex h-11 items-center justify-center rounded-full bg-vermilion px-6 text-sm font-semibold text-white transition-colors hover:bg-vermilion-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {primaryLabel}
        </button>
        <Link
          href={secondaryHref}
          className="inline-flex h-11 items-center justify-center rounded-full border border-foreground/30 px-6 text-sm font-semibold text-foreground transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {secondaryLabel}
        </Link>
      </div>
    </aside>
  );
}
