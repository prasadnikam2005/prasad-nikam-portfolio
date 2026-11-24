"use client";

import { useEffect, useState } from "react";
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
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-surface/80 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
      >
        {/* Brand Logo */}
        <a
          href="/#home"
          className="group flex items-center font-display text-xl tracking-tight text-ink"
        >
          <span>Prasad</span>
          <span className="text-cyan transition-transform group-hover:scale-125">.</span>
          <span>Nikam</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-6 text-xs font-medium tracking-wide lg:flex">
          {links.map((l) => {
            const id = l.href.replace("#", "");
            const isActive = active === id;

            return (
              <li key={l.name}>
                <a
                  href={`/${l.href}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`transition-colors py-1 ${
                    isActive
                      ? "text-cyan font-semibold border-b border-cyan"
                      : "text-mute hover:text-ink"
                  }`}
                >
                  {l.name}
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
              className="hidden items-center gap-1.5 rounded-full bg-blue px-4 py-2 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90 sm:flex"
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
            className="rounded-lg p-2 text-mute hover:bg-surface-card hover:text-ink lg:hidden"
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
      {open && (
        <div
          id="mobile-menu"
          className="border-b border-line bg-surface-card/95 px-6 py-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l.name}>
                <a
                  href={`/${l.href}`}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-sm font-medium text-mute hover:text-cyan"
                >
                  {l.name}
                </a>
              </li>
            ))}
            {resume ? (
              <li className="pt-2">
                <a
                  href="/resume/Prasad_Nikam_Resume.pdf"
                  download
                  className="flex items-center gap-2 py-2 text-sm font-medium text-cyan"
                >
                  <Download size={15} />
                  <span>Download Resume (PDF)</span>
                </a>
              </li>
            ) : (
              <li className="pt-2">
                <a
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 py-2 text-sm font-medium text-cyan"
                >
                  <Mail size={15} />
                  <span>Contact Me</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
