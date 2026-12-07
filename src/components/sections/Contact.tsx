
"use client";

import { motion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";

const email = "ferditetsuya22@gmail.com";

const socials = [
  {
    label: "GitHub",
    value: "github.com/fferdinandpp",
    href: "https://github.com/fferdinandpp",
  },
  {
    label: "Curiculum Vitae",
    value: "potofolio-rose.vercel.app",
    href: "https://drive.google.com/file/d/1Cj5YSHL3pBvHMWa6A2aWEOX3sEPAPBNB/view?usp=drive_link",
  },
  {
    label: "LinkedIn",
    value: "www.linkedin.com/in/ferdinandpratama",
    href: "https://www.linkedin.com/in/ferdinandpratama",
  },
];

export default function Contact() {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      alert("Email copied to clipboard!");
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-accent py-28 text-background md:py-36">
      <div className="pointer-events-none absolute -right-32 -top-32 size-120 rounded-full border border-background/10" />
      <div className="pointer-events-none absolute -right-12 -top-12 size-88 rounded-full border border-background/10" />

      <div className="container-main relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            05 / Get In Touch
          </span>

          <h2 className="mt-8 font-display text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[0.82] tracking-[-0.075em]">
            LET&lsquo;S BUILD
            <br />
            SOMETHING
            <br />
            GREAT<span className="text-white">.</span>
          </h2>

          <div className="mt-12 flex flex-col gap-8 border-t border-background/20 pt-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-md">
              <p className="text-sm leading-7 md:text-base">
                Have a project in mind, a job opportunity, or just want to
                connect? I&lsquo;d love to hear from you.
              </p>

              <button
                type="button"
                onClick={copyEmail}
                className="group mt-7 inline-flex items-center gap-3 border border-background bg-background px-6 py-4 font-mono text-xs uppercase tracking-wider text-accent transition-all hover:bg-transparent hover:text-background"
              >
                <Mail size={16} />
                {email}
                <Copy
                  size={14}
                  className="transition-transform group-hover:scale-110"
                />
              </button>
            </div>

            <a
              href={`mailto:${email}`}
              className="inline-flex size-20 items-center justify-center rounded-full border border-background bg-background text-accent transition-all duration-300 hover:rotate-45 hover:bg-transparent hover:text-background md:size-28"
              aria-label="Send me an email"
            >
              <ArrowUpRight size={38} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
