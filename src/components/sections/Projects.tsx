
"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";

export default function Projects() {
  return (
    <section id="work" className="container-main py-28 md:py-36">
      <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              01 / Selected Works
            </span>
            <span className="h-px w-12 bg-border" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl"
          >
            SELECTED
            <br />
            <span className="text-accent">WORKS.</span>
          </motion.h2>
        </div>

        <div className="md:col-span-4 md:justify-self-end">
          <p className="max-w-xs text-sm leading-7 text-muted">
            A collection of digital experiences, web applications, and
            projects shaped by curiosity, collaboration, and problem-solving.
          </p>
        </div>
      </div>

      <div className="space-y-14 md:space-y-20">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
          />
        ))}
      </div>

      <div className="mt-16 flex flex-col gap-5 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
          More projects and experiments coming soon.
        </p>

        <a
          href="https://github.com/fferdinandpp"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-accent"
        >
          Explore GitHub
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </a>
      </div>
    </section>
  );
}
