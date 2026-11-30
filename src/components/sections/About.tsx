"use client";

import React from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { GraduationCap, Code2, Users2, Presentation } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: <GraduationCap className="text-cyan" size={20} aria-hidden="true" />,
      title: "Academic Foundation",
      description:
        "B.Tech CSE (AI & ML), VIIT Pune · 9.54 CGPA · 98.27 MHT-CET percentile.",
    },
    {
      icon: <Code2 className="text-blue" size={20} aria-hidden="true" />,
      title: "Software & AI Engineering",
      description:
        "Experience with Python, FastAPI, backend APIs, Groq LLM integrations and machine learning applications.",
    },
    {
      icon: <Presentation className="text-violet" size={20} aria-hidden="true" />,
      title: "Research Presentation",
      description:
        "Presented research on Hinglish sentiment analysis using Bi-LSTM at CSMA 2026.",
    },
    {
      icon: <Users2 className="text-emerald" size={20} aria-hidden="true" />,
      title: "Leadership & Community",
      description:
        "Google Student Ambassador program, AIMSS, VIT Pune and student mentorship through EduPulse Guidance.",
    },
  ];

  return (
    <section id="about" className="border-t border-line py-20 bg-surface/30 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            id="about-heading"
            eyebrow="01 · BACKGROUND"
            title="From Computer Science Fundamentals to Practical Software Engineering"
            description="My academic foundation, engineering experience and journey of building practical technology solutions."
          />
        </motion.div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-start">
          {/* Left Column: Narrative paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 text-sm sm:text-base text-mute leading-relaxed"
          >
            {profile.about.map((p, index) => (
              <p key={index} className="text-left">
                {p}
              </p>
            ))}
          </motion.div>

          {/* Right Column: Highlights Cards with 3D Tilt */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
              >
                <SpotlightCard
                  tilt={true}
                  className="flex h-full flex-col justify-start p-5 bg-surface-card/80 border-line hover:border-cyan/40"
                >
                  <div className="mb-3 inline-flex self-start rounded-xl bg-surface p-2.5 border border-line">
                    {item.icon}
                  </div>
                  <h3 className="text-sm sm:text-base font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-mute leading-relaxed">
                    {item.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
