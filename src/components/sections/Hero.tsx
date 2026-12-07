
"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-36"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-48 top-1/4 size-128 rounded-full border border-accent/10 md:right-32" />
      <div className="pointer-events-none absolute -right-28 top-[32%] size-88 rounded-full border border-accent/10" />
      <div className="pointer-events-none absolute -right-8 top-[39%] size-48 rounded-full bg-accent/[0.035] blur-3xl" />

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <motion.div
              variants={reveal}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.6 }}
              className="mb-8 flex items-center gap-3"
            >
              <span className="size-2 animate-pulse rounded-full bg-accent" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Web Developer / Indonesia
              </span>
              <span className="h-px w-12 bg-border" />
              <span className="font-mono text-[10px] text-muted">
                PORTFOLIO 2026
              </span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.12, delayChildren: 0.15 }}
              className="font-display text-[clamp(3.5rem,10vw,9.5rem)] font-bold leading-[0.84] tracking-[-0.075em]"
            >
              <motion.span variants={reveal} className="block">
                BUILDING
              </motion.span>
              <motion.span
                variants={reveal}
                className="block text-accent"
              >
                DIGITAL
                <span className="text-foreground">.</span>
              </motion.span>
              <motion.span variants={reveal} className="block">
                EXPERIENCES
              </motion.span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="mt-10 grid gap-8 md:grid-cols-2 md:items-end"
            >
              <p className="max-w-md text-sm leading-7 text-muted md:text-base">
                Hi, I&lsquo;m Ferdinand Pratama. I build thoughtful digital
                experiences by combining web development, problem-solving,
                and a passion for technology.
              </p>

              <div className="flex flex-wrap gap-3 md:justify-end">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-4 bg-accent px-6 py-4 font-mono text-[10px] font-bold uppercase tracking-wider text-background transition-transform hover:-translate-y-1"
                >
                  Explore My Work
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-3 border border-white/15 px-6 py-4 font-mono text-[10px] uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
                >
                  About Me
                  <MoveUpRight size={15} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right-side editorial detail */}
          <motion.aside
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="hidden lg:col-span-3 lg:block"
          >
            <div className="border-l border-border pl-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                A little about me
              </span>

              <div className="my-7 font-display text-6xl font-bold tracking-tighter text-accent">
                FP<span className="text-foreground">.</span>
              </div>

              <p className="text-xs leading-6 text-muted">
                Turning ideas into functional, accessible, and meaningful
                web experiences.
              </p>

              <div className="mt-8 border-t border-border pt-5">
                <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
                  Currently
                </span>
                <p className="mt-2 text-sm">Open to opportunities</p>
                <span className="mt-3 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-accent">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Available for work
                </span>
              </div>
            </div>
          </motion.aside>
        </div>

        <motion.a
          href="#work"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-20 inline-flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
        >
          Scroll to explore
          <ArrowDown size={14} className="animate-bounce text-accent" />
        </motion.a>
      </div>
    </section>
  );
}
