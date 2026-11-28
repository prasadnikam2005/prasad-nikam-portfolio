"use client";

import React from "react";
import { motion } from "framer-motion";
import { experience } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import {
  ExternalLink,
  Calendar,
  CheckCircle2,
  Globe,
  Github,
  ShieldCheck,
  Award,
  Linkedin,
} from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line py-20 relative">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            id="experience-heading"
            eyebrow="04 · TRACK RECORD"
            title="Work &amp; Industry Experience"
            description="Practical experience through industry-sponsored projects and technical development, spanning backend engineering, AI-powered applications, machine learning and database-driven software systems."
          />
        </motion.div>

        <div className="relative mt-12 pl-6 md:pl-10">
          {/* Vertical timeline rule line */}
          <div className="absolute left-2.5 top-3 bottom-3 w-px bg-gradient-to-b from-cyan via-blue to-line md:left-4" />

          <div className="space-y-10">
            {experience.map((e, index) => {
              const isFirst = index === 0;

              return (
                <motion.div
                  key={e.org}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline indicator node */}
                  <div
                    className={`absolute -left-[27px] md:-left-[35px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-surface transition-all duration-300 ${
                      isFirst ? "border-cyan shadow-md shadow-cyan/50" : "border-line"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isFirst ? "bg-cyan animate-pulse" : "bg-mute"
                      }`}
                    />
                  </div>

                  <SpotlightCard tilt={true} className="p-6 md:p-8 bg-surface-card/85 hover:border-cyan/40">
                    {/* Header: Role, Org & Period */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={isFirst ? "cyan" : "default"}>
                            {e.type}
                          </Badge>
                          <span className="text-xs text-mute font-mono flex items-center gap-1">
                            <Calendar size={12} />
                            {e.period}
                          </span>
                        </div>
                        <h3 className="mt-2 text-xl font-medium text-ink sm:text-2xl">
                          {e.role}
                        </h3>
                        <p className="text-sm font-medium text-cyan">{e.org}</p>
                      </div>
                    </div>

                    {/* Project Title Callout */}
                    {e.project && (
                      <div className="mt-3 rounded-lg border border-line/60 bg-surface/50 px-3 py-2 text-xs font-mono">
                        <span className="text-cyan font-semibold">Project: </span>
                        <span className="text-ink">{e.project}</span>
                      </div>
                    )}

                    {/* Summary / Description */}
                    <p className="mt-4 text-sm text-mute leading-relaxed">
                      {e.summary}
                    </p>

                    {/* Responsibilities list */}
                    <div className="mt-4">
                      <span className="text-xs font-mono uppercase tracking-wider text-cyan block mb-2 font-semibold">
                        Key Responsibilities &amp; Technical Contributions:
                      </span>
                      <ul className="space-y-2">
                        {e.points.map((p) => (
                          <li key={p} className="flex items-start gap-2.5 text-xs text-mute sm:text-sm">
                            <CheckCircle2 size={15} className="mt-0.5 text-cyan shrink-0" />
                            <span className="leading-relaxed">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    {e.stack && (
                      <div className="mt-5 border-t border-line/60 pt-4">
                        <span className="text-xs font-medium text-ink">Tech Stack: </span>
                        <span className="text-xs font-mono text-mute">{e.stack}</span>
                      </div>
                    )}

                    {/* Actions / Links */}
                    {e.links && e.links.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line/60 pt-4">
                        {e.links.map((lnk) => {
                          let Icon = Globe;
                          let highlightClass = "hover:border-cyan/40 hover:text-cyan";

                          if (lnk.type === "repo") {
                            Icon = Github;
                            highlightClass = "hover:border-cyan/40 hover:text-cyan";
                          } else if (lnk.type === "verify-offer") {
                            Icon = ShieldCheck;
                            highlightClass = "hover:border-cyan/40 hover:text-cyan border-cyan/20 bg-cyan/5 text-cyan/90";
                          } else if (lnk.type === "verify-cert") {
                            Icon = Award;
                            highlightClass = "hover:border-emerald/40 hover:text-emerald border-emerald/20 bg-emerald/5 text-emerald/90";
                          } else if (lnk.type === "linkedin") {
                            Icon = Linkedin;
                            highlightClass = "hover:border-blue/40 hover:text-blue";
                          }

                          return (
                            <a
                              key={lnk.label}
                              href={lnk.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-mute transition hover:scale-105 ${highlightClass}`}
                            >
                              <Icon size={12} />
                              <span>{lnk.label}</span>
                              <ExternalLink size={10} className="opacity-70" />
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
