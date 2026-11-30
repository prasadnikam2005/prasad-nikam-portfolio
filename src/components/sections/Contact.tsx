"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Phone,
  Clock,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  MessageSquare,
} from "lucide-react";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleCopyEmail = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formSubject || `Portfolio Inquiry from ${formName || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formName}\nEmail: ${formEmail}\n\nMessage:\n${formMessage}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const opportunityAreas = [
    "Software Engineering",
    "Associate Software Engineer / Graduate Engineer Trainee",
    "Python Backend Development",
    "AI/ML Engineering",
    "Data Science and Data Analytics",
    "Applied Generative AI and LLM Development",
  ];

  return (
    <section id="contact" className="border-t border-line py-20 bg-surface/30 relative">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            id="contact-heading"
            eyebrow="09 · CONNECT"
            title="Let's Collaborate &amp; Build"
            description="I am actively exploring opportunities across Software Engineering, Python Backend Development, AI/ML Engineering, Data Science, and Applied Generative AI. I am open to internships, graduate engineering roles, full-time opportunities, and meaningful technical collaborations."
          />
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr] items-start">
          {/* Left Column: Main Direct Contact Card */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <SpotlightCard tilt={true} className="p-7 sm:p-10 border-blue/30 bg-surface-card/90 shadow-2xl shadow-blue/5 hover:border-cyan/40">
                <span className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
                  Direct Inquiries
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-normal text-ink">
                  Have a project or opportunity?
                </h3>
                <p className="mt-3 text-sm sm:text-base text-mute leading-relaxed">
                  Whether you are hiring for a software engineering role, building AI-powered applications, exploring backend solutions, or looking for a technical collaborator, I would be happy to connect and discuss how I can contribute.
                </p>

                {/* Email & Phone Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-cyan px-6 py-3 text-xs sm:text-sm font-medium text-slate-950 shadow-lg shadow-cyan/25 transition-all duration-200 hover:shadow-cyan/40 hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <Mail size={15} />
                    <span>Send Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-xs sm:text-sm font-medium text-mute transition-all duration-200 hover:border-cyan/40 hover:text-cyan hover:scale-[1.03]"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-emerald" />
                        <span className="text-emerald font-semibold">Email Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-3 text-xs font-medium text-mute transition-all duration-200 hover:border-cyan/40 hover:text-cyan hover:scale-[1.03]"
                  >
                    <Phone size={14} className="text-cyan" />
                    <span>{profile.phone}</span>
                  </a>
                </div>

                {/* Direct email address callout */}
                <div className="mt-5 rounded-xl border border-line/60 bg-surface/50 p-3 flex items-center justify-between gap-3 text-xs font-mono">
                  <div className="flex items-center gap-2 truncate text-mute">
                    <Mail size={13} className="text-cyan shrink-0" />
                    <span className="truncate text-ink">{profile.email}</span>
                  </div>
                  <span className="text-[10px] text-mute uppercase shrink-0">Primary Contact</span>
                </div>

                {/* Location & Time Zone Grid */}
                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line/60 pt-5 text-xs text-mute">
                  <div className="flex items-center gap-2">
                    <MapPin size={15} className="text-cyan shrink-0" />
                    <span>{profile.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={15} className="text-cyan shrink-0" />
                    <span>IST (UTC+05:30)</span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Optional Interactive Message Composer Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <SpotlightCard tilt={false} className="p-6 bg-surface-card/85">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare size={16} className="text-cyan" />
                    <h4 className="text-sm font-semibold text-ink">
                      Quick Message Composer
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowForm(!showForm)}
                    className="text-xs font-mono text-cyan hover:underline"
                  >
                    {showForm ? "Collapse Form" : "Compose Message"}
                  </button>
                </div>

                {showForm ? (
                  <form onSubmit={handleFormSubmit} className="mt-4 space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-mono text-mute uppercase mb-1">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink placeholder:text-mute/60 focus:border-cyan focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-mute uppercase mb-1">
                          Your Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink placeholder:text-mute/60 focus:border-cyan focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-mute uppercase mb-1">
                        Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={formSubject}
                        onChange={(e) => setFormSubject(e.target.value)}
                        placeholder="Software Engineering Opportunity / Collaboration"
                        className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink placeholder:text-mute/60 focus:border-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-mute uppercase mb-1">
                        Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        placeholder="Hello Prasad, I would like to discuss..."
                        className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink placeholder:text-mute/60 focus:border-cyan focus:outline-none resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-mute font-mono">
                        Launches your default mail application
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue to-cyan px-5 py-2 text-xs font-medium text-slate-950 shadow-md shadow-cyan/20 transition hover:shadow-cyan/30 hover:scale-105"
                      >
                        <Send size={12} />
                        <span>Send Message</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <p className="mt-3 text-xs text-mute leading-relaxed">
                    Click &ldquo;Compose Message&rdquo; to draft a subject and message directly into your email client, or use the direct email button above.
                  </p>
                )}
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Right Column: Social Profiles & Current Availability */}
          <div className="space-y-6">
            {/* LinkedIn Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.15 }}
            >
              <SpotlightCard tilt={true} className="p-6 bg-surface-card/85 hover:border-cyan/40">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue/10 p-2.5 text-blue border border-blue/20">
                      <Linkedin size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-ink">LinkedIn</h4>
                      <span className="text-[11px] font-mono text-cyan">Professional Network</span>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-mute leading-relaxed">
                  Connect with me and follow my professional journey, projects, and career updates.
                </p>
                <div className="mt-4">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-mute transition hover:border-cyan/40 hover:text-cyan hover:scale-105"
                  >
                    <span>View LinkedIn Profile</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* GitHub Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.2 }}
            >
              <SpotlightCard tilt={true} className="p-6 bg-surface-card/85 hover:border-cyan/40">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-surface p-2.5 text-ink border border-line">
                      <Github size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-ink">GitHub</h4>
                      <span className="text-[11px] font-mono text-cyan">Code &amp; Repositories</span>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-mute leading-relaxed">
                  Explore my repositories, software projects, technical implementations, and code.
                </p>
                <div className="mt-4">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-mute transition hover:border-cyan/40 hover:text-cyan hover:scale-105"
                  >
                    <span>Explore GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Current Availability Status Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.25 }}
            >
              <SpotlightCard tilt={true} className="p-6 border-emerald/30 bg-emerald/5 hover:border-emerald/40">
                <div className="flex items-center justify-between border-b border-emerald/20 pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald">
                    <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" />
                    <span>Current Status</span>
                  </div>
                  <Badge variant="emerald" className="text-[10px]">
                    Available for Immediate Joining
                  </Badge>
                </div>

                <div className="mt-3">
                  <h4 className="text-sm font-semibold text-ink">
                    Open to Software Engineering &amp; AI/ML Roles
                  </h4>
                  <p className="mt-1.5 text-xs text-mute leading-relaxed">
                    B.Tech CSE (AI &amp; ML) student graduating in 2027. Available for Immediate Joining across internships, graduate engineering opportunities, full-time discussions, and research collaborations.
                  </p>
                </div>

                <div className="mt-4">
                  <div className="text-[11px] font-mono text-cyan uppercase tracking-wider mb-2 font-semibold">
                    Relevant Opportunity Areas:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {opportunityAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-line bg-surface/80 px-2 py-1 text-[11px] font-mono text-mute"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
