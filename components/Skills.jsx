"use client";
import { motion } from "motion/react";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";
import content from "@/lib/content";

export default function Skills() {
  const { skills } = content;
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 bg-surface/60 py-20">
      <div className="container-page">
        <SectionTitle id="skills-title">{skills.heading}</SectionTitle>

        {skills.groups.map((group, gi) => (
          <div key={group.title} className={gi === 0 ? "mt-12" : "mt-14"}>
            <h3 className="text-center text-xl font-medium text-muted">{group.title}</h3>
            <ul className="mt-6 flex flex-wrap justify-center gap-5">
              {group.items.map((item, i) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.04 * i, duration: 0.35 }}
                  className="group flex w-28 flex-col items-center rounded-2xl border border-line bg-canvas p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg sm:w-32"
                >
                  <span className="mb-3 flex h-12 items-center text-4xl transition-transform duration-300 group-hover:scale-110">
                    <Icon name={item.icon} style={{ color: item.color }} />
                  </span>
                  <span className="text-center text-sm font-medium">{item.name}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
