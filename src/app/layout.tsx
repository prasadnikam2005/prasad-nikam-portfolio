import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import fs from "node:fs";
import path from "node:path";
import { Linkedin, Github } from "lucide-react";
import Navbar from "@/components/Navbar";
import { SITE_URL, profile } from "@/data/content";
import "./globals.css";
const desc = "Portfolio of Prasad Nikam — B.Tech CSE (AI & ML) student building applied AI, machine learning and backend systems.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Prasad Nikam — AI/ML & Backend Engineering Portfolio", template: "%s | Prasad Nikam" },
  description: desc, alternates: { canonical: "/" },
  openGraph: { title: "Prasad Nikam — AI/ML & Backend Engineering", description: desc, url: SITE_URL, type: "website" },
  twitter: { card: "summary", title: "Prasad Nikam", description: desc },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const resume = fs.existsSync(path.join(process.cwd(), "public/resume/Prasad_Nikam_Resume.pdf"));
  const ld = { "@context": "https://schema.org", "@type": "Person", name: profile.name, url: SITE_URL, email: profile.email, sameAs: [profile.github, profile.linkedin], alumniOf: "Vishwakarma Institute of Information Technology" };
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-blue focus:px-3 focus:py-2">Skip to content</a>
        <Navbar resume={resume} />
        <main id="main">{children}</main>
        <footer className="border-t border-line py-10 text-sm text-mute">
          <div className="mx-auto max-w-6xl px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="font-display text-lg text-ink">
                Prasad<span className="text-cyan">.</span>Nikam
              </p>
              <p className="mt-1 text-xs text-mute font-mono">
                © 2026 Prasad Nikam. All rights reserved. · Pune, Maharashtra, India
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="rounded-full border border-line bg-surface p-2 text-mute transition hover:border-cyan/40 hover:text-cyan"
              >
                <Linkedin size={15} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="rounded-full border border-line bg-surface p-2 text-mute transition hover:border-cyan/40 hover:text-cyan"
              >
                <Github size={15} />
              </a>
            </div>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
