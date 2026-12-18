"use client";
import { motion } from "motion/react";

// Fades content up the first time it scrolls into view.
export default function Reveal({ children, delay = 0, className = "", as = "div", ...rest }) {
  const Cmp = motion[as];
  return (
    <Cmp
      {...rest}
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Cmp>
  );
}
