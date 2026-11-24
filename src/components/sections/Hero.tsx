import Image from "next/image";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { StatsBanner } from "@/components/ui/StatCounter";

const heroSkills = [
  "Python",
  "Java",
  "SQL",
  "Machine Learning",
  "FastAPI",
  "PostgreSQL",
  "Generative AI",
  "Data Analytics",
];

export function Hero() {
  return (
    <section id="home" className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          {/* LEFT: Information & Positioning */}
          <div className="flex flex-col">
            {/* Availability Badge & Location */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Badge variant="emerald" dot className="text-[11px] sm:text-xs">
                Open to Software Engineering &amp; Technology Opportunities
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-mute font-mono">
                <MapPin size={13} className="text-cyan shrink-0" aria-hidden="true" />
                <span>Pune, Maharashtra, India</span>
              </span>
            </div>

            {/* Small Introduction */}
            <p className="mt-5 text-xs sm:text-sm font-mono font-semibold uppercase tracking-[0.2em] text-cyan">
              HELLO, I&apos;M PRASAD NIKAM
            </p>

            {/* Main Headline */}
            <h1 className="mt-3 font-display text-3xl leading-[1.15] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12] text-ink font-normal tracking-tight">
              Building Software.{" "}
              <span className="gradient-text font-medium">Solving Problems.</span>{" "}
              Applying AI.
            </h1>

            {/* Professional Description */}
            <p className="mt-5 text-sm sm:text-base lg:text-lg text-mute leading-relaxed max-w-2xl">
              Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Vishwakarma Institute of Information Technology, Pune. Experienced in developing software applications, Python backend services, machine learning solutions, LLM integrations and data-driven applications.
            </p>

            {/* Technical Skill Chips */}
            <div className="mt-6">
              <div className="flex flex-wrap gap-2">
                {heroSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="default"
                    className="text-xs py-1 px-3 bg-surface-card/80 border-line text-ink hover:border-cyan/40 hover:text-cyan transition"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="/#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue/25 transition hover:bg-blue/90 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>

              <a
                href="/resume/Prasad_Nikam_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface-card px-5 py-3 text-sm font-medium text-mute transition hover:border-cyan/40 hover:text-cyan active:scale-[0.98]"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-5 text-mute">
              <a
                href="https://github.com/prasadnikam2005"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan"
                aria-label="GitHub profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/prasad-nikam-a968a3290/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:prashunikam2005@gmail.com"
                className="transition hover:text-cyan"
                aria-label="Send Email"
              >
                <Mail size={20} />
              </a>
              <span className="h-4 w-px bg-line" aria-hidden="true" />
              <a
                href="mailto:prashunikam2005@gmail.com"
                className="text-xs font-mono text-mute hover:text-cyan transition truncate max-w-[200px] sm:max-w-none"
              >
                prashunikam2005@gmail.com
              </a>
            </div>
          </div>

          {/* RIGHT: Actual Profile Photograph */}
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[370px]">
            {/* Subtle ambient rim glow behind photograph */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue/20 via-cyan/15 to-violet/20 blur-xl opacity-75" />

            {/* Photograph Container */}
            <div className="relative aspect-[3.2/4] overflow-hidden rounded-2xl sm:rounded-3xl border border-line-hover bg-surface-card shadow-2xl">
              <Image
                src="/images/profile/prasad.jpg"
                alt="Prasad Nikam — Computer Science & Engineering (AI & ML) Student"
                fill
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 370px"
                className="object-cover object-top"
              />
              {/* Subtle dark gradient overlay at bottom for contrast and depth */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
            </div>
          </div>
        </div>

        {/* Hero Statistics */}
        <StatsBanner />
      </div>
    </section>
  );
}
