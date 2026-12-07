
import { ArrowUp, ArrowUpRight } from "lucide-react";

const footerLinks = [
  {
    label: "GitHub",
    href: "https://github.com/fferdinandpp",
  },
  {
    label: "Curiculum Vitae",
    href: "https://drive.google.com/file/d/1Cj5YSHL3pBvHMWa6A2aWEOX3sEPAPBNB/view?usp=drive_link",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ferdinandpratama",
  },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#111311] text-foreground">
      <div className="container-main py-12">
        <div className="grid gap-10 border-b border-border pb-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <a
              href="#home"
              className="font-display text-3xl font-bold tracking-tight"
            >
              FP<span className="text-accent">.</span>
            </a>

            <p className="mt-5 max-w-sm text-xs leading-7 text-muted">
              Building digital experiences with curiosity, creativity,
              and a passion for technology.
            </p>
          </div>

          <div className="md:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Navigation
            </span>

            <div className="mt-5 flex flex-col gap-4">
              {[
                ["Home", "#home"],
                ["Works", "#work"],
                ["About", "#about"],
                ["Stack", "#stack"],
                ["Journey", "#experience"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="w-fit text-sm text-muted transition-colors hover:text-accent"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Find me online
            </span>

            <div className="mt-5 flex flex-col gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-widest text-muted">
            © {currentYear} Ferdinand Pratama. All rights reserved.
          </p>

          <div className="flex items-center justify-between gap-6">
            <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
              Designed & Developed with passion.
            </span>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex size-10 items-center justify-center border border-border transition-all hover:border-accent hover:bg-accent hover:text-background"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
