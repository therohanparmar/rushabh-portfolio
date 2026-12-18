"use client";
import { motion } from "motion/react";
import { FaArrowRight, FaDownload } from "react-icons/fa6";
import Avatar from "./Avatar";
import content, { site } from "@/lib/content";

export default function Hero() {
  const { hero } = content;
  return (
    <section id="home" aria-labelledby="hero-title" className="scroll-mt-20">
      <div className="mx-auto flex min-h-[calc(100dvh-5rem)] w-11/12 max-w-3xl flex-col items-center justify-center gap-4 py-12 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, type: "spring", stiffness: 110 }}
          className="relative"
        >
          {/* Rotating dashed ring around the photo */}
          <span className="absolute -inset-3 animate-[spin_24s_linear_infinite] rounded-full border-2 border-dashed border-brand/40" aria-hidden="true" />
          <Avatar priority className="h-36 w-36 shadow-xl sm:h-48 sm:w-48 lg:h-56 lg:w-56" textClass="text-5xl sm:text-6xl lg:text-7xl" />
        </motion.div>

        <motion.p
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-4 flex items-center gap-2 text-xl md:text-2xl"
        >
          {hero.greeting}
          <motion.span
            className="inline-block origin-[70%_90%]"
            animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1 }}
            aria-hidden="true"
          >
            👋
          </motion.span>
        </motion.p>

        {/* Not animated in so the largest text paints immediately (LCP). */}
        <h1 id="hero-title" className="bg-gradient-to-r from-ink via-ink to-brand bg-clip-text text-4xl font-semibold text-transparent sm:text-6xl lg:text-7xl">
          {hero.title}
        </h1>

        <p className="max-w-xl text-lg text-muted">{hero.tagline}</p>

        <ul className="flex flex-wrap justify-center gap-2" aria-label="Focus areas">
          {hero.badges.map((b) => (
            <li key={b} className="rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-xs font-medium text-brand">
              {b}
            </li>
          ))}
        </ul>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-4 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a href="#contact" className="btn-primary rounded-full px-9 py-3.5">
            {hero.contactLabel} <FaArrowRight aria-hidden="true" />
          </a>
          <a href={site.cvUrl} download className="btn-outline rounded-full bg-surface px-9 py-3.5">
            {hero.cvLabel} <FaDownload aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
