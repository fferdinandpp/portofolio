
"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.12 }}
      className="group"
    >
      <div className="relative overflow-hidden border border-border bg-surface">
        <div className="relative aspect-16/10 overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 60vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
          />

          <div className="absolute inset-0 bg-background/0 transition-colors duration-500 group-hover:bg-background/10" />

          <div className="absolute left-4 top-4 border border-white/20 bg-background/85 px-3 py-2 font-mono text-[10px] uppercase tracking-widest backdrop-blur">
            Project / {project.number}
          </div>

          {project.status && (
            <div className="absolute right-4 top-4 bg-accent px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider text-background">
              {project.status}
            </div>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.title} website`}
              className="absolute bottom-4 right-4 flex size-11 translate-y-3 items-center justify-center bg-accent text-background opacity-0 transition-all duration-300 hover:bg-white group-hover:translate-y-0 group-hover:opacity-100"
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-5 border-b border-border py-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] text-accent">
              {project.number}
            </span>
            <span className="h-px w-7 bg-border" />
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
              {project.category}
            </span>
          </div>

          <h3 className="font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-accent md:text-4xl">
            {project.title}
            <span className="text-accent">.</span>
          </h3>

          <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-border px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-6 md:flex-col md:items-end">
          <span className="font-mono text-[10px] text-muted">
            {project.year}
          </span>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider transition-colors hover:text-accent"
            >
              View Live <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
              Case Study Soon <ArrowDownRight size={15} />
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
