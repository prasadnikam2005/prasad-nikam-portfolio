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
                    {/* Card Header with Icon & Category Badge */}
                    <div className="flex items-center justify-between border-b border-line pb-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-surface p-2 border border-line">
                          {config.icon}
                        </div>
                        <h3 className="text-base font-medium text-ink">
                          {category.group}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono text-mute uppercase tracking-wider">
                        {config.tag}
                      </span>
                    </div>

                    {/* Skill Chips */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.items.map((item) => {
                        const isFoundational =
                          item.includes("Basic") || item.includes("Fundamentals");

                        return isFoundational ? (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1 rounded-full border border-dashed border-line/80 bg-surface/50 px-3 py-1 text-xs text-mute transition hover:text-ink hover:border-cyan/40 hover:scale-105"
                            title="Foundational / Academic Exposure"
                          >
                            <span className="h-1 w-1 rounded-full bg-slate-500" />
                            <span>{item}</span>
                          </span>
                        ) : (
                          <Badge
                            key={item}
                            variant="default"
                            className="text-xs py-1 px-3 bg-surface border-line text-ink hover:border-cyan/50 hover:text-cyan hover:scale-105 transition-all duration-200"
                          >
                            {item}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>

                  {/* Subtext note for practical scope */}
                  <div className="mt-5 border-t border-line/50 pt-3 text-[11px] font-mono text-mute flex items-center justify-between">
                    <span>{category.items.length} verified technologies</span>
                    {index < 2 && (
                      <span className="text-cyan text-[10px] font-medium">Core Stack</span>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Legend / Evidence Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 rounded-2xl border border-line bg-surface-card/40 p-4 text-center text-xs text-mute leading-relaxed max-w-3xl mx-auto backdrop-blur-sm"
        >
          Every technology listed above is grounded in practical industry projects, verified academic coursework, published research presentations, or hands-on software implementations.
        </motion.div>
      </div>
    </section>
  );
}
