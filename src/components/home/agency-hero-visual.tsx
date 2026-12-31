"use client";

import { useRef, type PointerEvent } from "react";
import styles from "./agency-hero.module.css";

export function AgencyHeroVisual() {
  const rootRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const root = rootRef.current;
    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = root.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    root.style.setProperty("--window-x", `${x * 10}px`);
    root.style.setProperty("--window-y", `${y * 8}px`);
    root.style.setProperty("--window-rx", `${1.5 - y * 2}deg`);
    root.style.setProperty("--window-ry", `${-4 + x * 2}deg`);
    root.style.setProperty("--delivery-x", `${x * 18}px`);
    root.style.setProperty("--delivery-y", `${y * 14}px`);
    root.style.setProperty("--tech-x", `${x * -20}px`);
    root.style.setProperty("--tech-y", `${y * -16}px`);
  };

  const resetPointer = () => {
    const root = rootRef.current;
    if (!root) return;
    [
      "--window-x",
      "--window-y",
      "--window-rx",
      "--window-ry",
      "--delivery-x",
      "--delivery-y",
      "--tech-x",
      "--tech-y",
    ].forEach((property) => root.style.removeProperty(property));
  };

  return (
    <div
      ref={rootRef}
      className={styles.visual}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className={styles.visualAura} />
      <div className={`${styles.orbit} ${styles.orbitOne}`}>
        <span />
      </div>
      <div className={`${styles.orbit} ${styles.orbitTwo}`} />

      <div className={styles.studioWindow}>
        <div className={styles.windowBar}>
          <div className={styles.windowDots}>
            <i />
            <i />
            <i />
          </div>
          <div className={styles.windowAddress}>
            <span /> blogspage.ai / studio
          </div>
          <div className={styles.windowMore}>•••</div>
        </div>

        <div className={styles.windowCanvas}>
          <div className={styles.canvasTopline}>
            <span>LIVE / 03</span>
            <span>CREATIVE SYSTEM™</span>
          </div>
          <div className={styles.objectStage}>
            <div className={`${styles.objectRing} ${styles.ringA}`} />
            <div className={`${styles.objectRing} ${styles.ringB}`} />
            <span className={`${styles.axis} ${styles.axisX}`} />
            <span className={`${styles.axis} ${styles.axisY}`} />
            <div className={styles.coreShape}>
              <span />
            </div>
          </div>
          <div className={styles.canvasFooter}>
            <span>Brand systems</span>
            <span>Digital products</span>
            <span>AI automation</span>
          </div>
        </div>
      </div>

      <div className={`${styles.floatCard} ${styles.deliveryCard}`}>
        <div className={styles.cardLabel}>
          <span /> Delivery system
        </div>
        <strong>One team</strong>
        <small>strategy to launch</small>
        <svg
          className={styles.miniChart}
          viewBox="0 0 120 38"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="agency-chart-fill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#30e9e1" stopOpacity=".35" />
              <stop offset="1" stopColor="#30e9e1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            fill="url(#agency-chart-fill)"
            d="M0 34 15 30 28 32 43 22 56 25 72 14 85 18 102 7 120 2V38H0Z"
          />
          <path
            className={styles.chartLine}
            d="M0 34 15 30 28 32 43 22 56 25 72 14 85 18 102 7 120 2"
          />
        </svg>
      </div>

      <div className={`${styles.floatCard} ${styles.techCard}`}>
        <span className={styles.techIcon}>✦</span>
        <span>
          <small>Powered by</small>Human ideas + AI
        </span>
      </div>

      <div className={styles.visualCaption}>
        <span>DESIGN</span>
        <i />
        <span>ENGINEERING</span>
        <i />
        <span>GROWTH</span>
      </div>
    </div>
  );
}
