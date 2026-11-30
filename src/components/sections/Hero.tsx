"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Sparkles, Award } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { StatsBanner } from "@/components/ui/StatCounter";

// Dynamic import of 3D Scene with ssr: false for fast initial paint and clean WebGL execution
const HeroScene = dynamic(
  () => import("@/components/3d/HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => null,
  }
);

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function ProfilePhotoCard({ className = "" }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      {/* Ambient cyan/blue rim glow */}
      <div className="absolute -inset-2.5 sm:-inset-3 rounded-[2.2rem] sm:rounded-[2.5rem] bg-gradient-to-tr from-blue/30 via-cyan/25 to-violet/30 blur-2xl opacity-80" />

      {/* Main Portrait Glassmorphic Frame */}
      <div className="relative aspect-[3.2/4] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-line-hover bg-surface-card/90 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-cyan/50 hover:shadow-cyan/10">
        <Image
          src="/images/profile/prasad.jpg"
          alt="Prasad Nikam — Computer Science & Engineering (AI & ML) Student"
          fill
          priority
          sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 390px"
          className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
        />

        {/* Subtle dark gradient overlay at bottom for contrast and depth */}
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-bg via-bg/40 to-transparent" />

        {/* Floating Badge inside bottom of photo */}
        <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3 sm:bottom-3 rounded-xl sm:rounded-2xl border border-line/80 bg-surface-card/85 p-2.5 sm:p-3 backdrop-blur-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-ink">Prasad Nikam</div>
              <div className="text-[10px] sm:text-[11px] font-mono text-cyan">B.Tech CSE (AI &amp; ML)</div>
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-cyan/30 bg-cyan/10 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-mono text-cyan font-bold">
              <Award size={12} />
              <span>9.54 CGPA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative pt-20 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* 3D WebGL Canvas Layer - Full hero interactive 3D backdrop (calibrated opacity for mobile readability) */}
      <div className="absolute inset-0 -z-10 h-full w-full pointer-events-none opacity-30 sm:opacity-55 lg:opacity-85">
        <HeroScene />
      </div>

      {/* Subtle radial ambient lighting behind content */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2 h-[550px] w-[900px] rounded-full bg-gradient-to-tr from-cyan/8 via-blue/8 to-violet/8 blur-[140px] -z-10" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          {/* LEFT: Information & Positioning */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            {/* Availability Badge & Location */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <Badge variant="cyan" className="text-[11px] sm:text-xs font-medium">
                Open to Software Engineering &amp; AI/ML Roles
              </Badge>
              <Badge variant="emerald" dot className="text-[11px] sm:text-xs font-medium">
                Available for Immediate Joining
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-mute font-mono">
                <MapPin size={13} className="text-cyan shrink-0" aria-hidden="true" />
                <span>Pune, Maharashtra, India</span>
              </span>
            </motion.div>

            {/* Small Introduction */}
            <motion.p
              variants={itemVariants}
              className="mt-5 text-xs sm:text-sm font-mono font-semibold uppercase tracking-[0.2em] text-cyan flex items-center gap-2"
            >
              <Sparkles size={14} className="text-cyan animate-pulse" />
              <span>HELLO, I&apos;M PRASAD NIKAM</span>
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-3 font-display text-3xl leading-[1.18] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12] text-ink font-normal tracking-tight"
            >
              Building Software.{" "}
              <span className="gradient-text font-medium">Solving Problems.</span>{" "}
              Applying AI.
            </motion.h1>

            {/* MOBILE ONLY PORTRAIT CARD: Prominently featured right near top */}
            <motion.div
              variants={itemVariants}
              className="my-6 block lg:hidden"
            >
              <ProfilePhotoCard className="max-w-[260px] sm:max-w-[300px]" />
            </motion.div>

            {/* Professional Description */}
            <motion.p
              variants={itemVariants}
              className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-mute leading-relaxed max-w-2xl"
            >
              Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Vishwakarma Institute of Information Technology, Pune. Experienced in developing software applications, Python backend services, machine learning solutions, LLM integrations and data-driven applications.
            </motion.p>

            {/* Technical Skill Chips */}
            <motion.div variants={itemVariants} className="mt-6">
              <div className="flex flex-wrap gap-2">
                {heroSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="default"
                    className="text-xs py-1 px-3 bg-surface-card/90 border-line text-ink hover:border-cyan/50 hover:text-cyan hover:scale-105 transition-all duration-200"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="/#projects"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue to-cyan px-6 py-3.5 text-sm font-medium text-slate-950 shadow-lg shadow-cyan/25 transition-all duration-200 hover:shadow-cyan/40 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>

              <a
                href="/resume/Prasad_Nikam_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface-card px-5 py-3.5 text-sm font-medium text-mute transition-all duration-200 hover:border-cyan/40 hover:text-cyan hover:bg-surface-hover active:scale-[0.98]"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="mt-8 flex items-center gap-5 text-mute">
              <a
                href="https://github.com/prasadnikam2005"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan hover:scale-110"
                aria-label="GitHub profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/prasad-nikam-a968a3290/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-cyan hover:scale-110"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:prashunikam2005@gmail.com"
                className="transition hover:text-cyan hover:scale-110"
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
            </motion.div>
          </motion.div>

          {/* DESKTOP ONLY RIGHT COLUMN: Prominent, High-Resolution Profile Photograph with Glassmorphic 3D Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="hidden lg:block relative mx-auto w-full max-w-[390px]"
          >
            <ProfilePhotoCard />
          </motion.div>
        </div>

        {/* Hero Statistics */}
        <StatsBanner />
      </div>
    </section>
  );
}
