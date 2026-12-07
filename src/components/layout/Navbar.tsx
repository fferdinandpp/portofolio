
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";


const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Works", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Journey", href: "#experience" },
  { label: "Contact", href: "#contact" },
];


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-5 pt-5 md:px-8">
      <nav className="mx-auto max-w-360 flex min-h-17 items-center justify-between border border-white/10 bg-[#111311]/90 px-5 backdrop-blur-xl md:px-7">
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-tight"
          onClick={() => setIsOpen(false)}
        >
          FP<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
            >
              <span className="mr-2 text-accent/50">0{index + 1}</span>
              {link.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 border border-accent px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-background md:flex"
        >
          Let&lsquo;s Talk <ArrowUpRight size={14} />
        </a>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="flex size-10 items-center justify-center border border-white/15 text-foreground md:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 border border-white/10 bg-[#1D211D] p-5 md:hidden"
          >
            <div className="flex flex-col">
              {navLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 py-4 font-mono text-xs uppercase tracking-[0.16em] transition-colors hover:text-accent"
                >
                  <span>
                    <span className="mr-4 text-accent">0{index + 1}</span>
                    {link.label}
                  </span>
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
