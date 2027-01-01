import type { ReactNode } from "react";
import { HERO, HERO_JOURNEY } from "@/lib/homepage-data";
import styles from "./hero-stage.module.css";

function WebsiteNode() {
  return (
    <div className={`${styles.systemNode} ${styles.websiteNode}`}>
      <div className={styles.nodeHeader}>
        <span>Website</span>
        <i />
      </div>
      <div className={styles.siteChrome}>
        <span>
          <i /> yourbusiness.com
        </span>
        <span>Home&nbsp;&nbsp; Work&nbsp;&nbsp; Contact</span>
      </div>
      <div className={styles.siteBody}>
        <strong>Your business, online.</strong>
        <span />
        <span />
        <b className={styles.siteCta}>Enquire</b>
      </div>
      <div className={styles.nodeStages}>
        <span>Find</span>
        <span>Trust</span>
        <span>Contact</span>
      </div>
    </div>
  );
}

function DarkNode({
  className,
  title,
  stages,
  tone,
}: {
  className: string;
  title: string;
  stages: readonly [string, string, string];
  tone: "blue" | "violet";
}) {
  return (
    <div
      className={`${styles.systemNode} ${styles.darkNode} ${className}`}
      data-tone={tone}
    >
      <div className={styles.nodeHeader}>
        <span>{title}</span>
        <i />
      </div>
      <div className={styles.nodeStages}>
        {stages.map((stage) => (
          <span key={stage}>{stage}</span>
        ))}
      </div>
      <div className={styles.telemetry} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function AgencySystemVisual({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={styles.systemScene}
      data-mobile={mobile ? "true" : undefined}
    >
      <div className={`${styles.connection} ${styles.connectionOne}`} />
      <div className={`${styles.connection} ${styles.connectionTwo}`} />
      <div className={`${styles.connection} ${styles.connectionThree}`} />
      <div className={`${styles.connection} ${styles.connectionFour}`} />
      <span className={styles.signalPacket} />

      <WebsiteNode />
      <DarkNode
        className={styles.businessNode}
        title="Your business"
        stages={["Offer", "Serve", "Grow"]}
        tone="blue"
      />
      <DarkNode
        className={styles.customersNode}
        title="Customers"
        stages={["Enquiry", "Booking", "History"]}
        tone="blue"
      />

      {!mobile ? (
        <>
          <DarkNode
            className={styles.aiNode}
            title="AI assistant"
            stages={["Reads", "Drafts", "Sorts"]}
            tone="violet"
          />
          <DarkNode
            className={styles.automationNode}
            title="Automation"
            stages={["Trigger", "Action", "Done"]}
            tone="violet"
          />
          <DarkNode
            className={styles.softwareNode}
            title="Business software"
            stages={["Queue", "Status", "Live"]}
            tone="blue"
          />
        </>
      ) : null}
    </div>
  );
}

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
        <AgencySystemVisual mobile={mobile} />
      </div>
    </div>
  );
}

/**
 * Digital-agency hero stage. The copy remains server-rendered and the visual
 * is a CSS/HTML business system: a website connected to customer, software,
 * AI, and automation surfaces. Reduced motion keeps the assembled diagram.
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
