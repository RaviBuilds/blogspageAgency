import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { AgencyHeroVisual } from "@/components/home/agency-hero-visual";
import { HERO_JOURNEY } from "@/lib/homepage-data";
import styles from "./agency-hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.noise} aria-hidden="true" />
      <div className={styles.glowOne} aria-hidden="true" />
      <div className={styles.glowTwo} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={`${styles.eyebrow} ${styles.revealOne}`}>
            <span className={styles.signal}>
              <i />
            </span>
            <span>Independent digital studio</span>
            <span className={styles.location}>Hyderabad · India</span>
          </div>

          <h1
            id="hero-title"
            className={`${styles.headline} ${styles.revealTwo}`}
          >
            We build digital
            <br />
            experiences that
            <br />
            <span>move business.</span>
          </h1>

          <p className={`${styles.lede} ${styles.revealThree}`}>
            Strategy, design, technology and AI, working as one team to turn
            ambitious ideas into <strong>products people choose.</strong>
          </p>

          <div className={`${styles.actions} ${styles.revealFour}`}>
            <Link className={styles.primaryButton} href="#contact">
              <span>Build something great</span>
              <span className={styles.buttonIcon}>
                <ArrowRight aria-hidden />
              </span>
            </Link>
            <Link className={styles.workLink} href="#work">
              <span className={styles.playIcon}>
                <Play aria-hidden />
              </span>
              <span>See our work</span>
            </Link>
          </div>

          <div
            className={`${styles.disciplines} ${styles.revealFive}`}
            aria-label="Our core disciplines"
          >
            <div>
              <strong>01</strong>
              <span>Strategy</span>
            </div>
            <i />
            <div>
              <strong>02</strong>
              <span>Design</span>
            </div>
            <i />
            <div>
              <strong>03</strong>
              <span>Engineering</span>
            </div>
          </div>
        </div>

        <div className={`${styles.visualWrap} ${styles.revealThree}`}>
          <AgencyHeroVisual />
        </div>
      </div>

      <div className={styles.journeyRail}>
        <p>{HERO_JOURNEY.label}</p>
        <div>
          {HERO_JOURNEY.steps.map((step, index) => (
            <span
              key={step}
              className={
                step === HERO_JOURNEY.highlight ? styles.activeStep : undefined
              }
            >
              {step}
              {index < HERO_JOURNEY.steps.length - 1 ? (
                <i aria-hidden="true" />
              ) : null}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.scrollCue} aria-hidden="true">
        <span>Scroll to explore</span>
        <i />
      </div>
    </section>
  );
}
