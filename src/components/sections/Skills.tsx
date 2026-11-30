"use client";

import React from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { Code2, Server, Cpu, Sparkles, Database, ShieldCheck } from "lucide-react";

export function Skills() {
  const getCategoryConfig = (group: string) => {
    switch (group) {
      case "Programming Languages":
        return {
          icon: <Code2 className="text-blue" size={20} aria-hidden="true" />,
          accentBorder: "border-blue/30",
          tag: "Core Engineering",
        };
      case "Backend & Software Development":
        return {
          icon: <Server className="text-cyan" size={20} aria-hidden="true" />,
          accentBorder: "border-cyan/30",
          tag: "Architecture & APIs",
        };
      case "Machine Learning & Data Science":
        return {
          icon: <Cpu className="text-violet" size={20} aria-hidden="true" />,
          accentBorder: "border-line",
          tag: "Predictive Systems",
        };
      case "AI, NLP & Generative AI":
        return {
          icon: <Sparkles className="text-cyan" size={20} aria-hidden="true" />,
          accentBorder: "border-line",
          tag: "Applied Intelligence",
        };
      case "Databases & Data Analytics":
        return {
          icon: <Database className="text-amber-400" size={20} aria-hidden="true" />,
          accentBorder: "border-line",
          tag: "Data & Storage",
        };
      case "Development, Testing & Tools":
        return {
          icon: <ShieldCheck className="text-emerald" size={20} aria-hidden="true" />,
          accentBorder: "border-line",
          tag: "Automation & QA",
        };
      default:
        return {
          icon: <Code2 className="text-cyan" size={20} aria-hidden="true" />,
          accentBorder: "border-line",
          tag: "Technical Stack",
        };
    }
  };

  return (
    <section id="skills" className="border-t border-line py-20 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            id="skills-heading"
            eyebrow="02 · CAPABILITIES"
            title="Technical Skills &amp; Stack"
            description="Technologies, frameworks, and tooling applied across software engineering, backend systems, machine learning pipelines, and data analytics."
          />
        </motion.div>

        {/* 6-Card Grid with 3D Tilt */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((category, index) => {
            const config = getCategoryConfig(category.group);

            return (
              <motion.div
                key={category.group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <SpotlightCard
                  tilt={true}
                  className={`flex h-full flex-col justify-between p-6 bg-surface-card/80 transition-all duration-300 ${config.accentBorder} hover:border-cyan/40 hover:shadow-xl hover:shadow-cyan/5`}
                >
                  <div>
                    {/* Card Header with Icon & Subtle Category Description */}
                    <div className="flex items-start justify-between border-b border-line pb-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-surface p-2 border border-line shrink-0 mt-0.5">
                          {config.icon}
                        </div>
                        <div>
                          <h3 className="text-base font-medium text-ink leading-snug">
                            {category.group}
                          </h3>
                          <p className="text-xs text-mute font-mono mt-0.5 italic">
                            {config.tag}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Skill Chips */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <Badge
                          key={item}
                          variant="default"
                          className="text-xs py-1 px-3 bg-surface border-line text-ink hover:border-cyan/50 hover:text-cyan hover:scale-105 transition-all duration-200"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer with consistent count and tag */}
                  <div className="mt-5 border-t border-line/50 pt-3 text-[11px] font-mono text-mute flex items-center justify-between">
                    <span>{category.items.length} technologies</span>
                    <span className="text-cyan/70 text-[10px] font-mono uppercase tracking-wider">{config.tag}</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
