"use client";
import { motion } from "motion/react";
import Avatar from "./Avatar";
import RichText from "./RichText";
import SectionTitle from "./SectionTitle";
import content from "@/lib/content";

export default function About() {
  const { about } = content;
  return (
    <section id="about" aria-labelledby="about-title" className="container-page scroll-mt-20 py-20">
      <SectionTitle id="about-title">{about.heading}</SectionTitle>

      <div className="mt-16 flex flex-col items-stretch gap-12 lg:flex-row">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-xs shrink-0 lg:mx-0 lg:w-80"
        >
          {/* Offset frame behind the photo card */}
          <span className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2 border-brand/50" aria-hidden="true" />
          <Avatar rounded="rounded-3xl" className="relative aspect-[4/5] w-full" textClass="text-8xl" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 space-y-5 leading-8 text-muted"
        >
          {about.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} bold={about.bold} />
            </p>
          ))}
        </motion.div>
      </div>

      <dl className="mt-14 grid grid-cols-3 gap-2 sm:gap-4">
        {about.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex flex-col-reverse rounded-xl border-l-4 border-brand bg-surface px-2 py-4 text-center sm:p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1"
          >
            <dt className="text-xs text-muted sm:text-sm">{s.label}</dt>
            <dd className="font-display text-2xl font-semibold text-ink sm:text-3xl">{s.value}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
}
