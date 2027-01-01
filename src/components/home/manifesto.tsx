import { BRAND_CHAPTER_ONE } from "@/lib/brand-story-data";
import { MaskedLine, Rise, Rule } from "@/components/home/studio-motion";

/* MANIFESTO: the page's belief, stated once, right after the hero.

   Paper surface, typographic spread. No new copy: the three beats are the
   BRAND_CHAPTER_ONE fields (question, answer, bridgeToBrand) and were removed
   from chapter 1 so nothing is duplicated (see `brand-story.tsx`).

   - A full-bleed hairline draws across the top of the spread on scroll.
   - The question is set oversized and revealed line by line from clipped
     boxes. The words are split into three lines for the mask only; the text
     content is unchanged.
   - The answer is quiet, hung from a short vermilion rule.
   - The resolution is monumental Instrument Serif italic, pushed to the right
     of the 12-column field so the beats step across the page.

   Every word is a server-rendered text node. The motion primitives settle to
   the visible state before hydration and under reduced motion. */

function toLines(text: string, count: number): string[] {
  const words = text.split(" ");
  const size = Math.ceil(words.length / count);
  const lines: string[] = [];
  for (let i = 0; i < words.length; i += size) {
    lines.push(words.slice(i, i + size).join(" "));
  }
  return lines;
}

export function Manifesto() {
  const lines = toLines(BRAND_CHAPTER_ONE.question, 3);

  return (
    <section className="relative bg-background">
      <Rule className="bg-foreground/20" />

      <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8 lg:py-44">
        <h2 className="max-w-[14ch] text-[clamp(3rem,9.2vw,9rem)] font-semibold leading-[0.94] tracking-[-0.04em]">
          {lines.map((line, i) => (
            <MaskedLine key={line} delay={i * 0.1}>
              {i < lines.length - 1 ? `${line} ` : line}
            </MaskedLine>
          ))}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-y-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          <Rise className="lg:col-span-3" delay={0.15}>
            <span aria-hidden className="block h-[2px] w-12 bg-vermilion" />
            <p className="mt-6 text-xl font-medium tracking-tight text-muted-foreground sm:text-2xl">
              {BRAND_CHAPTER_ONE.answer}
            </p>
          </Rise>

          <Rise className="lg:col-span-9" delay={0.25} y={32}>
            <p className="font-display text-[clamp(2.75rem,8vw,7.5rem)] font-normal italic leading-[0.96] tracking-[-0.03em] text-balance">
              {BRAND_CHAPTER_ONE.bridgeToBrand}
            </p>
          </Rise>
        </div>
      </div>
    </section>
  );
}
