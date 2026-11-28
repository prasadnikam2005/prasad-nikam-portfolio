"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download, Mail } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Research", href: "#research" },
  { name: "Leadership", href: "#leadership" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar({ resume }: { resume: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    links.forEach((l) => {
      const el = document.getElementById(l.href.replace("#", ""));
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "py-2 sm:py-3" : "py-4 sm:py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between px-5 transition-all duration-300 ${
          scrolled
            ? "rounded-2xl border border-line/80 bg-surface/85 shadow-2xl shadow-black/40 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        {/* Brand Logo */}
        <a
          href="/#home"
          className="group flex items-center font-display text-xl tracking-tight text-ink"
        >
          <span>Prasad</span>
          <span className="text-cyan transition-transform duration-300 group-hover:scale-150">.</span>
          <span>Nikam</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-1 text-xs font-medium tracking-wide lg:flex">
          {links.map((l) => {
            const id = l.href.replace("#", "");
            const isActive = active === id;

            return (
              <li key={l.name} className="relative">
                <a
                  href={`/${l.href}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative z-10 px-3 py-1.5 transition-colors duration-200 block rounded-full ${
                    isActive ? "text-cyan font-semibold" : "text-mute hover:text-ink"
                  }`}
                >
                  {l.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-cyan/10 border border-cyan/30"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          {resume ? (
            <a
              href="/resume/Prasad_Nikam_Resume.pdf"
              download
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-blue to-cyan px-4 py-2 text-xs font-medium text-slate-950 shadow-md shadow-cyan/20 transition hover:shadow-lg hover:shadow-cyan/30 hover:scale-[1.02] active:scale-[0.98] sm:flex"
            >
              <Download size={13} aria-hidden />
              <span>Resume</span>
            </a>
          ) : (
            <a
              href="/#contact"
              className="hidden items-center gap-1.5 rounded-full border border-line bg-surface-card px-4 py-2 text-xs font-medium text-mute transition hover:border-cyan/40 hover:text-cyan sm:flex"
            >
              <Mail size={13} aria-hidden />
              <span>Contact</span>
            </a>
          )}

          <button
            className="rounded-xl border border-line/60 bg-surface-card/80 p-2 text-mute hover:border-cyan/40 hover:text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-2 rounded-2xl border border-line bg-surface-card/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.name}>
                  <a
                    href={`/${l.href}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-mute transition hover:bg-surface hover:text-cyan"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
              {resume ? (
                <li className="pt-2 border-t border-line/60">
                  <a
                    href="/resume/Prasad_Nikam_Resume.pdf"
                    download
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-lg bg-cyan/10 px-3 py-2.5 text-sm font-medium text-cyan border border-cyan/30"
                  >
                    <Download size={15} />
                    <span>Download Resume (PDF)</span>
                  </a>
                </li>
              ) : (
                <li className="pt-2 border-t border-line/60">
                  <a
                    href="/#contact"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm font-medium text-cyan"
                  >
                    <Mail size={15} />
                    <span>Contact Me</span>
                  </a>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
