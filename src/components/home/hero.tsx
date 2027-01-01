import { HeroCtas } from "@/components/home/hero-ambient";
import { HeroStageShell } from "@/components/home/hero-stage";
import { HERO } from "@/lib/homepage-data";
import styles from "./hero-stage.module.css";

const HEADLINE_LINES = HERO.headlineLines;
const EMPHASIS_FIRST_WORD = "find,";
const SUBCOPY_EMPHASIS = new Set([
  "brand",
  "website",
  "business software",
  "AI automation",
]);
const SUBCOPY_SPLIT = /(brand|website|business software|AI automation)/g;

function MaskedHeadline({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, lineIndex) => {
        const words = line.split(" ");
        const at = words.indexOf(EMPHASIS_FIRST_WORD);
        const lead =
          at > 0 ? `${words.slice(0, at).join(" ")} ` : at === 0 ? "" : line;
        const phrase = at >= 0 ? words.slice(at).join(" ") : "";

        return (
          <span key={line} className={styles.headlineLine}>
            <span
              className="hero-word block"
              style={
                {
                  "--word-index": lineIndex,
                  "--word-step": "140ms",
                } as React.CSSProperties
              }
            >
              {lead}
              {phrase ? <em>{phrase}</em> : null}
            </span>
          </span>
        );
      })}
    </>
  );
}

export function Hero() {
  return (
    <section
      className={`${styles.hero} dark relative isolate overflow-hidden bg-[#050608] pt-16 text-white`}
      aria-labelledby="hero-title"
    >
      <HeroStageShell>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowSignal} aria-hidden="true" />
          <span>{HERO.eyebrow}</span>
        </div>

        <h1 id="hero-title" className={styles.headline}>
          <MaskedHeadline lines={HEADLINE_LINES} />
        </h1>

        <p className={styles.subcopy}>
          {HERO.subcopy
            .split(SUBCOPY_SPLIT)
            .map((part, index) =>
              SUBCOPY_EMPHASIS.has(part) ? (
                <strong key={`${part}-${index}`}>{part}</strong>
              ) : (
                part
              ),
            )}
        </p>

        <div className={styles.capabilities} aria-label="Agency capabilities">
          {HERO.capabilityLine.split(" · ").map((capability, index) => (
            <span key={capability}>
              <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
              {capability}
            </span>
          ))}
        </div>

        <HeroCtas />
      </HeroStageShell>
    </section>
  );
}
