"use client";
import { MotionConfig } from "motion/react";

// Honour the visitor's "reduce motion" OS setting for every animation.
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
