
"use client";

import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Code2, Layers3, Cloud } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Creating responsive and functional web applications.",
  },
  {
    icon: Layers3,
    title: "Fullstack Perspective",
    description: "Connecting user interfaces with backend services and APIs.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Exploring cloud infrastructure, automation, and deployment.",
  },
];

export default function About() {
  return (
    <section id="about" className="container-main py-28 md:py-36">
      <div className="mb-14 flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          02 / About Me
        </span>
        <span className="h-px w-12 bg-border" />
      </div>

      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.06em] md:text-7xl"
          >
            MORE THAN
            <br />
            JUST <span className="text-accent">CODE.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 max-w-2xl space-y-6 text-sm leading-8 text-muted md:text-base"
          >
            <p>
              I&lsquo;m Ferdinand Pratama, an Information Technology graduate
              passionate about building digital products and meaningful
              web experiences.
            </p>

            <p>
              My experience spans frontend and fullstack web development
              through professional programs, collaborative projects, and
              independent work. I enjoy transforming ideas into responsive
              interfaces while ensuring they work seamlessly with backend
              services and APIs.
            </p>

            <p>
              Beyond web development, I have explored cloud computing and
              DevOps practices through the AWS Full Stack Cloud Engineer
              program. I&lsquo;m continuously learning, experimenting, and
              improving the way I build digital solutions.
            </p>
          </motion.div>

          <a
            href="#experience"
            className="mt-9 inline-flex items-center gap-3 border-b border-accent pb-3 font-mono text-[10px] uppercase tracking-widest text-accent transition-colors hover:text-white"
          >
            Explore My Journey
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="flex flex-col justify-center lg:col-span-5">
          <div className="border-y border-border">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group flex gap-5 border-b border-border py-7 last:border-b-0"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center border border-border text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-muted">
                      {item.description}
                    </p>
                  </div>

                  <ArrowDownRight
                    size={16}
                    className="ml-auto shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:translate-y-1 group-hover:text-accent"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-24 border-t border-border pt-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          My approach
        </span>

        <div className="mt-7 grid gap-8 md:grid-cols-3">
          {[
            ["01", "Understand", "Start with the problem and understand what users need."],
            ["02", "Build", "Turn ideas into practical, well-structured solutions."],
            ["03", "Improve", "Test, learn, and refine the experience continuously."],
          ].map(([number, title, description]) => (
            <div key={number} className="border-l border-accent pl-5">
              <span className="font-mono text-[10px] text-accent">{number}</span>
              <h3 className="mt-3 font-display text-2xl font-bold">{title}</h3>
              <p className="mt-3 max-w-xs text-xs leading-6 text-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
