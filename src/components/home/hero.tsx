import { HeroCtas } from "@/components/home/hero-ambient";
import { HeroStageShell } from "@/components/home/hero-stage";
import { HERO } from "@/lib/homepage-data";

const HEADLINE_LINES = HERO.headlineLines;
const EMPHASIS_FIRST_WORD = "find,";
const SUBCOPY_EMPHASIS = new Set(["brand", "website", "business software", "AI automation"]);
const SUBCOPY_SPLIT = /(brand|website|business software|AI automation)/g;

function MaskedHeadline({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, lineIndex) => {
        const words = line.split(" ");
        const at = words.indexOf(EMPHASIS_FIRST_WORD);
        const lead = at > 0 ? `${words.slice(0, at).join(" ")} ` : at === 0 ? "" : line;
        const phrase = at >= 0 ? words.slice(at).join(" ") : "";
        return (
          <span key={line} className="block overflow-hidden pb-[0.12em] pr-[0.1em]">
            <span
              className="hero-word block"
              style={{ "--word-index": lineIndex, "--word-step": "140ms" } as React.CSSProperties}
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
    <section className="dark film-grain relative isolate overflow-hidden bg-[#0F1011] pt-16 text-white [&::before]:!opacity-[0.025]">
      <HeroStageShell>
        <div className="mb-8 flex max-w-3xl flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/60">
          <span>{HERO.eyebrow}</span>
          <span>{HERO.capabilityLine}</span>
        </div>

        <h1 className="max-w-[11.5ch] text-[clamp(3.25rem,7.2vw,7.25rem)] font-semibold leading-[0.89] tracking-[-0.052em] text-balance text-white [text-shadow:0_2px_30px_rgba(15,16,17,.45)]">
          <MaskedHeadline lines={HEADLINE_LINES} />
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
          {HERO.subcopy.split(SUBCOPY_SPLIT).map((part, index) =>
            SUBCOPY_EMPHASIS.has(part) ? (
              <strong key={`${part}-${index}`} className="font-medium text-white">
                {part}
              </strong>
            ) : (
              part
            ),
          )}
        </p>

        <HeroCtas />
      </HeroStageShell>
    </section>
  );
}
