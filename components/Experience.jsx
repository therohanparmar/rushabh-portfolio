"use client";
import { motion } from "motion/react";
import SectionTitle from "./SectionTitle";
import content, { formatMonth, duration } from "@/lib/content";

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

function Logo({ job }) {
  return job.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={job.logo} alt="" className="h-14 w-14 rounded-lg border border-line bg-white object-contain p-1" />
  ) : (
    <span className="grid h-14 w-14 place-items-center rounded-lg bg-brand/10 font-display text-lg font-bold text-brand" aria-hidden="true">
      {initials(job.company)}
    </span>
  );
}

export default function Experience() {
  const { experience } = content;
  return (
    <section id="experience" aria-labelledby="experience-title" className="container-page scroll-mt-20 py-20">
      <SectionTitle id="experience-title">{experience.heading}</SectionTitle>

      <ol className="mx-auto mt-12 max-w-3xl">
        {experience.items.map((job, i) => {
          const last = i === experience.items.length - 1;
          return (
            <motion.li
              key={job.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`flex gap-4 sm:gap-5 ${last ? "" : "mb-8 border-b border-line pb-8"}`}
            >
              <div className="shrink-0">
                {job.url ? (
                  <a href={job.url} target="_blank" rel="noopener noreferrer" aria-label={job.company}>
                    <Logo job={job} />
                  </a>
                ) : (
                  <Logo job={job} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold leading-snug">
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <p className="text-sm text-muted">{[job.type, job.location].filter(Boolean).join(" · ")}</p>
                <p className="mt-2 text-sm font-semibold text-brand">{job.role}</p>
                <p className="text-sm text-muted">
                  <time dateTime={job.start}>{formatMonth(job.start)}</time> –{" "}
                  {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : "Present"} · {duration(job.start, job.end)}
                </p>
                {job.highlights?.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm leading-6 text-muted">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
