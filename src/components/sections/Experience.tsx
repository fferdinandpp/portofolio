
"use client";

import { motion } from "motion/react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="container-main py-28 md:py-36">
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            04 / Experience & Journey
          </span>

          <h2 className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl">
            THE PATH
            <br />
            <span className="text-accent">SO FAR.</span>
          </h2>
        </div>

        <p className="max-w-xs text-sm leading-7 text-muted md:col-span-4 md:justify-self-end">
          Learning, collaborating, and building through professional
          programs and hands-on development projects.
        </p>
      </div>

      <div className="relative mt-16">
        <div className="absolute bottom-0 left-4.75 top-0 w-px bg-border md:left-6.75" />

        <div className="space-y-12">
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.number}
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="relative grid gap-7 pl-14 md:grid-cols-12 md:gap-10 md:pl-20"
            >
              <div className="absolute left-0 top-1 flex size-10 items-center justify-center border border-accent bg-background font-mono text-[10px] text-accent md:size-14">
                {experience.number}
              </div>

              <div className="md:col-span-4">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-accent">
                  <CalendarDays size={13} />
                  {experience.period}
                </div>

                <p className="mt-4 font-mono text-[9px] uppercase tracking-widest text-muted">
                  {experience.type}
                </p>

                <p className="mt-2 text-sm font-medium">
                  {experience.organization}
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                  {experience.title}
                  <span className="text-accent">.</span>
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                  {experience.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {experience.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-xs leading-6 text-muted"
                    >
                      <span className="mt-2 size-1.5 shrink-0 bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-border px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="mt-16 border-t border-border pt-8">
        <a
          href="https://github.com/fferdinandpp"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-accent transition-colors hover:text-white"
        >
          More of my work on GitHub
          <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
