"use client";
import { motion } from "motion/react";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";
import content from "@/lib/content";

export default function Awards() {
  const { awards } = content;
  return (
    <section id="awards" aria-labelledby="awards-title" className="container-page scroll-mt-20 py-20">
      <SectionTitle id="awards-title">{awards.heading}</SectionTitle>

      <ul className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
        {awards.items.map((a, i) => (
          <motion.li
            key={a.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex gap-4 rounded-xl border border-line bg-surface p-5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg ${
                a.icon === "trophy" ? "bg-accent/15 text-accent" : "bg-brand/10 text-brand"
              }`}
            >
              <Icon name={a.icon} />
            </span>
            <div>
              <h3 className="font-semibold leading-snug">{a.title}</h3>
              <p className="text-sm text-muted">{a.date}</p>
              <p className="mt-1 text-sm text-muted">{a.issuer}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
