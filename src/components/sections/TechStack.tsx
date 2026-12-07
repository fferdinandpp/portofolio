
"use client";

import { motion } from "motion/react";
import { skillGroups } from "@/data/skills";
import { ArrowUpRight } from "lucide-react";

export default function TechStack() {
  return (
    <section id="stack" className="bg-surface py-28 md:py-36">
      <div className="container-main">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              03 / Technical Skills
            </span>

            <h2 className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl">
              TOOLS OF
              <br />
              <span className="text-accent">THE TRADE.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-muted md:col-span-4 md:justify-self-end">
            Technologies and tools I&lsquo;ve worked with across development
            projects, learning programs, and technical exploration.
          </p>
        </div>

        <div className="mt-16 border-t border-border">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="grid gap-6 border-b border-border py-9 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-[10px] text-accent">
                  {group.number} / 04
                </span>

                <h3 className="mt-3 font-display text-xl font-bold">
                  {group.category}
                </h3>

                <p className="mt-2 max-w-xs text-xs leading-6 text-muted">
                  {group.description}
                </p>
              </div>

              <div className="flex flex-wrap content-start gap-2 md:col-span-8 md:pt-5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="group inline-flex items-center gap-2 border border-border px-4 py-3 font-mono text-[10px] uppercase tracking-wider transition-all duration-300 hover:border-accent hover:bg-accent hover:text-background"
                  >
                    {skill}
                    <ArrowUpRight
                      size={11}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
