"use client";

import React from "react";
import { motion } from "framer-motion";
import { education } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import {
  Calendar,
  Award,
  BookOpen,
  TrendingUp,
  Music,
  PenTool,
} from "lucide-react";

export function Education() {
  const btech = education[0];
  const hsc = education[1];
  const ssc = education[2];

  return (
    <section id="education" className="border-t border-line py-20 bg-surface/20 relative">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            id="education-heading"
            eyebrow="07 · ACADEMICS"
            title="Education"
            description="Building a strong academic foundation in computer science, artificial intelligence, and emerging technologies."
          />
        </motion.div>

        <div className="mt-12 space-y-8">
          {/* 1. Primary B.Tech Card with 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <SpotlightCard tilt={true} className="p-6 md:p-8 border-cyan/40 bg-surface-card/90 shadow-2xl shadow-cyan/5">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                {/* Left Column: Degree & Institution */}
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="cyan" dot>
                      Undergraduate Degree
                    </Badge>
                    <span className="text-xs text-mute font-mono flex items-center gap-1">
                      <Calendar size={12} />
                      {btech.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                      {btech.institution}
                    </h3>
                    {btech.clarification && (
                      <p className="mt-1 text-xs text-mute/80 italic font-mono">
                        *{btech.clarification}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <div className="text-sm sm:text-base font-semibold text-cyan">
                      {btech.qualification}
                    </div>
                    <div className="text-xs sm:text-sm text-mute mt-0.5">
                      {btech.branch}
                    </div>
                  </div>
                </div>

                {/* Right Column: Prominent CGPA Highlight */}
                <div className="rounded-2xl border border-cyan/40 bg-cyan/10 p-5 text-center shrink-0 min-w-[200px] shadow-lg shadow-cyan/10 backdrop-blur-md">
                  <div className="text-[11px] font-mono text-cyan uppercase tracking-wider font-semibold">
                    {btech.scoreLabel}
                  </div>
                  <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
                    {btech.scoreHighlight}
                  </div>
                  <div className="mt-1 text-[11px] text-mute font-mono">
                    Consistent Academic Excellence
                  </div>
                </div>
              </div>

              {/* Semester-wise Academic Performance */}
              {btech.semesters && (
                <div className="mt-8 border-t border-line pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp size={15} className="text-cyan" />
                      <h4 className="text-xs font-mono uppercase tracking-wider text-cyan font-semibold">
                        Semester-wise SGPA
                      </h4>
                    </div>
                    <span className="text-[11px] text-mute font-mono">
                      Scale: 10.00
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                    {btech.semesters.map((s) => {
                      const score = parseFloat(s.sgpa);
                      const pct = Math.min(100, Math.max(0, (score / 10) * 100));

                      return (
                        <div
                          key={s.semester}
                          className="rounded-xl border border-line bg-surface p-3 text-center transition hover:border-cyan/40 hover:scale-105"
                        >
                          <div className="text-[11px] font-mono text-mute">
                            {s.semester}
                          </div>
                          <div className="mt-1 font-mono text-lg font-bold text-ink">
                            {s.sgpa}
                          </div>
                          {/* Compact bar indicator */}
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue to-cyan"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Relevant Academic Areas */}
              {btech.areas && (
                <div className="mt-6 border-t border-line/60 pt-5">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={14} className="text-cyan" />
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan font-semibold">
                      Relevant Academic Areas:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {btech.areas.map((area) => (
                      <Badge key={area} variant="default" className="text-xs py-1 px-3 bg-surface hover:border-cyan/40 hover:text-cyan transition-all">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </SpotlightCard>
          </motion.div>

          {/* 2. Secondary Education Grid (HSC & SSC) */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* HSC Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="h-full"
            >
              <SpotlightCard tilt={true} className="p-6 flex h-full flex-col justify-between bg-surface-card/85 hover:border-cyan/40">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <Badge variant="blue">Class XII · Science</Badge>
                    <span className="text-xs text-mute font-mono flex items-center gap-1">
                      <Calendar size={12} />
                      {hsc.period}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug">
                      {hsc.institution}
                    </h3>
                    <p className="mt-1 text-xs text-cyan font-mono">
                      {hsc.qualification}
                    </p>
                  </div>

                  {/* Academic Highlights */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-line bg-surface p-3 text-center">
                      <div className="text-[10px] font-mono text-mute uppercase">
                        HSC Board
                      </div>
                      <div className="mt-1 font-mono text-xl font-bold text-ink">
                        {hsc.scoreHighlight}
                      </div>
                    </div>

                    {hsc.secondaryScores && hsc.secondaryScores[0] && (
                      <div className="rounded-xl border border-cyan/30 bg-cyan/5 p-3 text-center">
                        <div className="text-[10px] font-mono text-cyan uppercase font-semibold">
                          MHT-CET
                        </div>
                        <div className="mt-1 font-mono text-xl font-bold text-cyan">
                          {hsc.secondaryScores[0].value}
                        </div>
                      </div>
                    )}
                  </div>

                  {hsc.secondaryScores && hsc.secondaryScores[1] && (
                    <div className="mt-2 text-right text-[11px] font-mono text-mute">
                      Class XI: <span className="text-ink font-semibold">{hsc.secondaryScores[1].value}</span>
                    </div>
                  )}

                  {/* Academic Recognition */}
                  {hsc.recognition && (
                    <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                        <Award size={14} className="shrink-0" />
                        <span>{hsc.recognition.title}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-mute leading-relaxed">
                        {hsc.recognition.desc}
                      </p>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>

            {/* SSC Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="h-full"
            >
              <SpotlightCard tilt={true} className="p-6 flex h-full flex-col justify-between bg-surface-card/85 hover:border-cyan/40">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <Badge variant="emerald">Class X · SSC</Badge>
                    <span className="text-xs text-mute font-mono flex items-center gap-1">
                      <Calendar size={12} />
                      {ssc.period}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug">
                      {ssc.institution}
                    </h3>
                    <p className="mt-1 text-xs text-cyan font-mono">
                      {ssc.qualification}
                    </p>
                  </div>

                  {/* Score Highlight */}
                  <div className="mt-5 rounded-xl border border-emerald/30 bg-emerald/5 p-4 text-center">
                    <div className="text-[10px] font-mono text-emerald uppercase font-semibold">
                      {ssc.scoreLabel}
                    </div>
                    <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-ink">
                      {ssc.scoreHighlight}
                    </div>
                    <div className="mt-1 text-[11px] text-mute font-mono">
                      Distinction Result
                    </div>
                  </div>

                  {/* Activities and Interests */}
                  {ssc.activities && (
                    <div className="mt-5 border-t border-line/60 pt-4">
                      <div className="text-[11px] font-mono text-mute uppercase mb-2">
                        Activities &amp; Interests:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {ssc.activities.map((act) => (
                          <span
                            key={act}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs text-mute transition hover:border-cyan/30"
                          >
                            {act === "Music" ? <Music size={12} className="text-cyan" /> : <PenTool size={12} className="text-blue" />}
                            <span>{act}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
