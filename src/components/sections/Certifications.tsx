"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import {
  Award,
  Calendar,
  Cloud,
  Database,
  Cpu,
  Code2,
  Copy,
  Check,
  Building2,
  Sparkles,
} from "lucide-react";

type CategoryFilter =
  | "All"
  | "Cloud Computing"
  | "Data Analytics & Business Intelligence"
  | "Artificial Intelligence & Machine Learning"
  | "Programming & Computer Science";

export function Certifications() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories: { label: string; filter: CategoryFilter; count: number }[] = [
    { label: "All Certifications", filter: "All", count: certifications.length },
    {
      label: "Cloud Computing",
      filter: "Cloud Computing",
      count: certifications.filter((c) => c.category === "Cloud Computing").length,
    },
    {
      label: "Data Analytics & BI",
      filter: "Data Analytics & Business Intelligence",
      count: certifications.filter((c) => c.category === "Data Analytics & Business Intelligence").length,
    },
    {
      label: "AI & Machine Learning",
      filter: "Artificial Intelligence & Machine Learning",
      count: certifications.filter((c) => c.category === "Artificial Intelligence & Machine Learning").length,
    },
    {
      label: "Programming & CS",
      filter: "Programming & Computer Science",
      count: certifications.filter((c) => c.category === "Programming & Computer Science").length,
    },
  ];

  const filteredCertifications =
    activeFilter === "All"
      ? certifications
      : certifications.filter((c) => c.category === activeFilter);

  const handleCopy = (id: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Cloud Computing":
        return Cloud;
      case "Data Analytics & Business Intelligence":
        return Database;
      case "Artificial Intelligence & Machine Learning":
        return Cpu;
      case "Programming & Computer Science":
        return Code2;
      default:
        return Award;
    }
  };

  const getCategoryVariant = (category: string) => {
    switch (category) {
      case "Cloud Computing":
        return "cyan" as const;
      case "Data Analytics & Business Intelligence":
        return "blue" as const;
      case "Artificial Intelligence & Machine Learning":
        return "violet" as const;
      case "Programming & Computer Science":
        return "emerald" as const;
      default:
        return "default" as const;
    }
  };

  return (
    <section id="certifications" className="border-t border-line py-20 relative">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            id="certifications-heading"
            eyebrow="08 · CREDENTIALS"
            title="Certifications &amp; Professional Learning"
            description="Continuous learning through industry-recognized certifications and technical courses across cloud computing, data analytics, artificial intelligence, and software development."
          />
        </motion.div>

        {/* Category Filters with Animated Indicator */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeFilter === cat.filter;
            return (
              <button
                key={cat.filter}
                type="button"
                onClick={() => setActiveFilter(cat.filter)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-mono transition-all duration-200 ${
                  isActive
                    ? "text-cyan font-semibold border border-cyan/40 bg-cyan/15 shadow-sm shadow-cyan/15"
                    : "bg-surface-card text-mute border border-line hover:border-cyan/30 hover:text-ink"
                }`}
              >
                <span>{cat.label}</span>
                <span className="rounded-full bg-surface px-1.5 py-0.2 text-[10px] text-mute border border-line/60">
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certifications Gallery Grid with 3D Tilt */}
        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredCertifications.map((cert) => {
              const Icon = getCategoryIcon(cert.category);
              const variant = getCategoryVariant(cert.category);

              return (
                <motion.div
                  key={cert.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <SpotlightCard
                    tilt={true}
                    className="p-6 flex h-full flex-col justify-between bg-surface-card/85 hover:border-cyan/40 hover:shadow-2xl hover:shadow-cyan/5 transition-all duration-300"
                  >
                    <div>
                      {/* Top Bar: Category & Date */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                        <Badge variant={variant} className="text-[11px]">
                          <Icon size={12} className="mr-1 inline-block" />
                          {cert.category}
                        </Badge>

                        <div className="flex items-center gap-1.5">
                          {cert.isRecent && (
                            <span className="rounded-full border border-emerald/30 bg-emerald/10 px-2 py-0.5 text-[10px] font-mono text-emerald font-semibold">
                              Recent
                            </span>
                          )}
                          <span className="text-xs text-mute font-mono flex items-center gap-1">
                            <Calendar size={11} />
                            {cert.issueDate}
                          </span>
                        </div>
                      </div>

                      {/* Issuing Organization */}
                      <div className="mt-4 flex items-center gap-1.5 text-xs font-mono text-cyan">
                        <Building2 size={13} className="shrink-0 opacity-80" />
                        <span className="font-semibold">{cert.issuer}</span>
                      </div>

                      {/* Certification Title */}
                      <h3 className="mt-2 text-base sm:text-lg font-semibold text-ink leading-snug">
                        {cert.title}
                      </h3>

                      {/* Associated Skills */}
                      {cert.skills && cert.skills.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] font-mono text-mute"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Footer / Credential ID */}
                    <div className="mt-6 border-t border-line/60 pt-4 flex items-center justify-between">
                      {cert.credentialId ? (
                        <div className="flex items-center justify-between w-full">
                          <div className="text-[11px] font-mono text-mute">
                            <span className="opacity-70">ID: </span>
                            <span className="text-ink font-semibold">{cert.credentialId}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(cert.credentialId!)}
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-mute hover:text-cyan transition-colors"
                            title="Copy Credential ID"
                          >
                            {copiedId === cert.credentialId ? (
                              <>
                                <Check size={12} className="text-emerald" />
                                <span className="text-emerald text-[10px]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy size={12} />
                                <span className="text-[10px]">Copy ID</span>
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <div className="text-[11px] font-mono text-mute/80 flex items-center gap-1">
                          <Sparkles size={11} className="text-cyan/70" />
                          <span>Verified Technical Course</span>
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
