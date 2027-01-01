"use client";

import { MotionConfig } from "framer-motion";

/**
 * Site-wide reduced-motion guard. With reducedMotion="user", framer-motion
 * drops transform and layout animations when the visitor has
 * prefers-reduced-motion set, and keeps opacity changes.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export default MotionProvider;
