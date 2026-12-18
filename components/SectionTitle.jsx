"use client";
import { motion } from "motion/react";

// Centered section heading with optional subtitle.
export default function SectionTitle({ id, children, subtitle }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <motion.h2
        id={id}
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-semibold sm:text-5xl"
      >
        {children}
      </motion.h2>
      <span className="mx-auto mt-4 block h-1 w-12 rounded-full bg-brand" aria-hidden="true" />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-5 text-muted"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
