import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import fs from "node:fs";
import path from "node:path";
import { Linkedin, Github, ArrowUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { PointerAura } from "@/components/ui/PointerAura";
import { SITE_URL, profile } from "@/data/content";
import "./globals.css";

const desc = "Portfolio of Prasad Nikam — B.Tech CSE (AI & ML) student building applied AI, machine learning and backend systems.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Prasad Nikam — AI/ML & Backend Engineering Portfolio", template: "%s | Prasad Nikam" },
  description: desc,
  alternates: { canonical: "/" },
  openGraph: { title: "Prasad Nikam — AI/ML & Backend Engineering", description: desc, url: SITE_URL, type: "website" },
  twitter: { card: "summary", title: "Prasad Nikam", description: desc },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const resume = fs.existsSync(path.join(process.cwd(), "public/resume/Prasad_Nikam_Resume.pdf"));
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    email: profile.email,
    sameAs: [profile.github, profile.linkedin],
    alumniOf: "Vishwakarma Institute of Information Technology",
  };

  return (
    <html lang="en" className="dark">
      <body className="relative min-h-screen bg-bg text-ink antialiased selection:bg-cyan/25 selection:text-cyan">
        <ScrollProgress />
        <PointerAura />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-blue focus:px-4 focus:py-2.5 focus:text-white focus:shadow-lg focus:shadow-blue/30"
        >
          Skip to content
        </a>
        <Navbar resume={resume} />
        <main id="main">{children}</main>
        
        {/* Footer */}
        <footer className="relative border-t border-line/80 bg-surface/50 py-12 text-sm text-mute backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-5 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <a href="/#home" className="group inline-flex items-center font-display text-xl text-ink">
                <span>Prasad</span>
                <span className="text-cyan transition-transform group-hover:scale-125">.</span>
                <span>Nikam</span>
              </a>
              <p className="mt-1 text-xs text-mute font-mono">
                © 2026 Prasad Nikam. All rights reserved. · Pune, Maharashtra, India
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="rounded-full border border-line bg-surface-card p-2.5 text-mute transition hover:border-cyan/40 hover:text-cyan hover:scale-105"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="rounded-full border border-line bg-surface-card p-2.5 text-mute transition hover:border-cyan/40 hover:text-cyan hover:scale-105"
              >
                <Github size={16} />
              </a>
              <a
                href="#home"
                aria-label="Back to top"
                className="rounded-full border border-line bg-surface-card p-2.5 text-mute transition hover:border-cyan/40 hover:text-cyan hover:scale-105"
                title="Back to top"
              >
                <ArrowUp size={16} />
              </a>
            </div>
          </div>
        </footer>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
