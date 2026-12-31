import { HeroCtas } from "@/components/home/hero-ambient";
import { HeroStageShell } from "@/components/home/hero-stage";
import { HERO } from "@/lib/homepage-data";

const HEADLINE_LINES = HERO.headlineLines;

/** First word of the italic serif phrase, resolved against the real copy. */
const EMPHASIS_FIRST_WORD = "find,";

/**
 * Words the supporting copy quietly emphasizes. Weight only: the emphasis
 * lifts them to full foreground without introducing a second colour.
 */
const SUBCOPY_EMPHASIS = new Set([
  "brand",
  "website",
  "business software",
  "AI automation",
]);

const SUBCOPY_SPLIT = /(brand|website|business software|AI automation)/g;

/**
 * Masked line reveal, server rendered. Each headline line is a clipped box
 * (`overflow-hidden`) and its inner span plays the existing `.hero-word`
 * rise keyframe from `globals.css`, one line after the other. Every word is a
 * real text node in the HTML, so the headline is fully crawlable, and
 * `prefers-reduced-motion` settles it through the keyframe's own media query.
 *
 * The phrase from `EMPHASIS_FIRST_WORD` to the end of its line is wrapped in
 * `<em>`, which `globals.css` sets in Instrument Serif italic. Same colour as
 * the rest of the line.
 */
function MaskedHeadline({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        const at = words.indexOf(EMPHASIS_FIRST_WORD);
        const lead = at > 0 ? words.slice(0, at).join(" ") + " " : at === 0 ? "" : line;
        const phrase = at >= 0 ? words.slice(at).join(" ") : "";
        return (
          <span
            key={lineIdx}
            className="block overflow-hidden pb-[0.12em] pr-[0.1em]"
          >
            <span
              className="hero-word block"
              style={
                {
                  "--word-index": lineIdx,
                  "--word-step": "140ms",
                  ...(lineIdx === 0 ? { animationDelay: "0ms" } : null),
                } as React.CSSProperties
              }
            >
              {lead}
              {phrase ? <em className="pr-[0.06em]">{phrase}</em> : null}
            </span>
          </span>
        );
      })}
    </>
  );
}

export function Hero() {
  return (
    // The navbar is a fixed 64px masthead: `pt-16` starts the hero cleanly
    // below it. Film grain is pinned to 3% so it reads as paper tooth, not noise.
    <section className="film-grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background pt-16 text-foreground [&::before]:!opacity-[0.03]">
      {/* Hairline grid framing: four columns, outer verticals plus dividers. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] mx-auto max-w-7xl px-6 lg:px-8"
      >
        <div className="grid h-full grid-cols-2 border-x border-border lg:grid-cols-4">
          <span className="border-r border-border" />
          <span className="border-r border-border max-lg:border-r-0" />
          <span className="hidden border-r border-border lg:block" />
          <span className="hidden lg:block" />
        </div>
      </div>

      <div className="relative z-[2] mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pb-10 lg:px-8 lg:pb-12">
        {/* Index rail: eyebrow left, capability line right, hairline under. */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-border py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>{HERO.eyebrow}</span>
          <span>{HERO.capabilityLine}</span>
        </div>

        <div className="flex flex-1 flex-col justify-center py-12 lg:py-16">
          <HeroStageShell>
            <h1
              className="font-sans text-[clamp(2.75rem,5.6vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-balance"
              style={{ opacity: 1 }}
            >
              <MaskedHeadline lines={HEADLINE_LINES} />
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {HERO.subcopy.split(SUBCOPY_SPLIT).map((part, i) =>
                SUBCOPY_EMPHASIS.has(part) ? (
                  <strong key={`${part}-${i}`} className="font-medium text-foreground">
                    {part}
                  </strong>
                ) : (
                  part
                ),
              )}
            </p>

            <HeroCtas />
          </HeroStageShell>
        </div>
      </div>
    </section>
  );
}
