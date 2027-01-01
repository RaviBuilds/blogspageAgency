import type { ReactNode } from "react";
import { HeroSystemVisual } from "@/components/home/hero-system";
import { HERO, HERO_JOURNEY } from "@/lib/homepage-data";
import styles from "./hero-stage.module.css";

function StudioFrame({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={`${styles.visualFrame} ${mobile ? styles.visualFrameMobile : ""}`}
      aria-hidden="true"
    >
      <div className={styles.visualChrome}>
        <span className={styles.chromeLights}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.chromeTitle}>{HERO.capabilityLine}</span>
        <span className={styles.chromeSignal} />
      </div>

      <div className={styles.frameCoordinates}>
        <span>01</span>
        <span>04</span>
      </div>

      <div className={styles.visualCanvas}>
        <HeroSystemVisual variant={mobile ? "mobile" : "desktop"} />
      </div>
    </div>
  );
}

/**
 * Digital-agency hero stage. The copy remains server-rendered and the right
 * side visual reuses the existing live business-system topology. Decorative
 * atmosphere is pure CSS, while reduced-motion handling stays owned by the
 * system visual itself.
 */
export function HeroStageShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.stage}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.noise} aria-hidden="true" />
      <div className={styles.beam} aria-hidden="true" />
      <div className={styles.orbital} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>{children}</div>

        <div className={styles.visualColumn}>
          <div className={styles.visualHalo} aria-hidden="true" />
          <div className={styles.desktopVisual}>
            <StudioFrame />
          </div>
          <div className={styles.mobileVisual}>
            <StudioFrame mobile />
          </div>
        </div>
      </div>

      <div className={styles.journeyRail}>
        <div className={styles.journeyInner}>
          <p>{HERO_JOURNEY.label}</p>
          <ol>
            {HERO_JOURNEY.steps.map((step, index) => (
              <li
                key={step}
                data-active={
                  step === HERO_JOURNEY.highlight ? "true" : undefined
                }
              >
                <span>{step}</span>
                {index < HERO_JOURNEY.steps.length - 1 ? (
                  <i aria-hidden="true" />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
