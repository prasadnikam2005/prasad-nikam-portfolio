"use client";

import React from "react";
import { motion } from "framer-motion";
import { leadership } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  CheckCircle2,
  Calendar,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

export function Leadership() {
  return (
    <section id="leadership" className="border-t border-line py-20 relative">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            id="leadership-heading"
            eyebrow="06 · INITIATIVES"
            title="Leadership, Entrepreneurship &amp; Community Impact"
            description="Building communities, supporting innovation, and taking leadership responsibilities beyond academics."
          />
        </motion.div>

        {/* Leadership & Initiative Cards Grid with 3D Tilt */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {leadership.map((l, index) => (
            <motion.div
              key={l.org}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="h-full"
            >
              <SpotlightCard tilt={true} className="p-6 md:p-8 flex h-full flex-col justify-between bg-surface-card/85 hover:border-cyan/40 hover:shadow-2xl hover:shadow-cyan/5 transition-all duration-300">
                <div>
                  {/* 1. Organization & Period */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                    <span className="text-xs font-mono text-cyan font-medium">
                      {l.org}
                    </span>
                    <span className="text-xs text-mute font-mono flex items-center gap-1">
                      <Calendar size={12} />
                      {l.period}
                    </span>
                  </div>

                  {/* 2. Position / Title */}
                  <div className="mt-3">
                    <h3 className="text-xl font-medium text-ink sm:text-2xl">
                      {l.role}
                    </h3>
                  </div>

                  {/* Visual Progression for Google Ambassador */}
                  {l.progression && (
                    <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-mono text-cyan">
                      <span>{l.progression.from}</span>
                      <ArrowRight size={12} />
                      <span className="font-bold text-ink">{l.progression.to}</span>
                    </div>
                  )}

                  {/* 3. Short Description */}
                  <p className="mt-3 text-sm text-mute leading-relaxed">
                    {l.desc}
                  </p>

                  {/* Stages breakdown for Google Ambassador */}
                  {l.stages && l.stages.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      {l.stages.map((stg) => (
                        <div
                          key={stg.stage}
                          className="rounded-lg border border-line bg-surface p-3 text-xs leading-relaxed"
                        >
                          <div className="flex items-center justify-between font-mono text-cyan text-[11px] font-semibold">
                            <span>{stg.stage}</span>
                            <span className="text-mute">{stg.period}</span>
                          </div>
                          <p className="mt-1 text-mute">{stg.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* EduPulse Impact Metrics */}
                  {l.metrics && l.metrics.length > 0 && (
                    <div className="mt-4">
                      <div className="text-[11px] font-mono text-cyan uppercase tracking-wider mb-2 font-semibold flex items-center gap-1.5">
                        <TrendingUp size={13} />
                        <span>Profile-Reported Impact Metrics:</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-center">
                        {l.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-lg border border-line bg-surface p-2.5 transition hover:border-cyan/30"
                          >
                            <div className="font-mono text-lg sm:text-xl font-bold text-ink">
                              {m.value}
                            </div>
                            <div className="text-[11px] text-mute mt-0.5">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Contributions / Responsibilities list */}
                  <div className="mt-4">
                    <span className="text-xs font-mono text-cyan uppercase tracking-wider block mb-2 font-semibold">
                      {l.metrics ? "Key Contributions:" : "Key Responsibilities:"}
                    </span>
                    <ul className="space-y-2">
                      {l.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2 text-xs text-mute leading-relaxed sm:text-sm"
                        >
                          <CheckCircle2 size={14} className="mt-0.5 text-cyan shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Note / Caveat banner */}
                {l.note && (
                  <div className="mt-5 border-t border-line/60 pt-3 text-[11px] text-mute font-mono flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan shrink-0" />
                    <span>{l.note}</span>
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
