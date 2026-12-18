"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";
import content from "@/lib/content";

// Link keys in content.json -> icon + accessible label. Order = render order.
const LINK_META = {
  github: { icon: "github", label: "GitHub" },
  live: { icon: "live", label: "Live site" },
};

function Thumb({ project }) {
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={project.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
    );
  }
  const { text, from, to } = project.tile;
  return (
    <div
      className="absolute inset-0 grid place-items-center transition-transform duration-300 group-hover:scale-105"
      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
      aria-hidden="true"
    >
      <span className="font-display text-4xl font-bold text-white drop-shadow">{text}</span>
    </div>
  );
}

export default function Work() {
  const { work } = content;
  const all = work.categories[0];
  const [active, setActive] = useState(all);
  const filtered = active === all ? work.items : work.items.filter((w) => w.categories.includes(active));

  return (
    <section id="work" aria-labelledby="work-title" className="container-page scroll-mt-20 py-20">
      <SectionTitle id="work-title" subtitle={work.subtitle}>
        {work.heading}
      </SectionTitle>

      <div role="group" aria-label="Filter projects" className="mb-12 mt-10 flex flex-wrap justify-center gap-3">
        {work.categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              active === cat ? "border-brand bg-brand text-brand-ink" : "border-line text-muted hover:border-brand hover:text-brand"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {filtered.length} projects
      </p>

      <motion.ul layout className="mx-auto flex max-w-4xl flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.li
              key={project.title}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-brand/60 hover:shadow-lg sm:flex-row sm:gap-5"
            >
              <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl sm:h-auto sm:min-h-32 sm:w-40 sm:self-stretch">
                <Thumb project={project} />
              </div>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <ul className="flex shrink-0 flex-wrap justify-end gap-1.5">
                    {project.categories.map((c) => (
                      <li key={c} className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
                        {work.badgeLabels[c] || c}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-1 text-sm leading-6 text-muted">{project.description}</p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <ul className="flex flex-wrap gap-2" aria-label="Tags">
                    {project.tags.map((t) => (
                      <li key={t} className="rounded-md bg-canvas px-2 py-0.5 text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="ml-auto flex items-center gap-4 text-lg text-muted">
                    {Object.entries(LINK_META).map(([key, meta]) =>
                      project.links?.[key] ? (
                        <a
                          key={key}
                          href={project.links[key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title}: ${meta.label} (opens in a new tab)`}
                          title={meta.label}
                          className="transition-transform hover:scale-110 hover:text-brand"
                        >
                          <Icon name={meta.icon} />
                        </a>
                      ) : null
                    )}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
