"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Github, ExternalLink, Sparkles } from "lucide-react";
import { projects } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const filterCategories = [
  "All Projects",
  "Software & Backend",
  "AI & Machine Learning",
  "Data & SQL",
];

export function Projects() {
  const [activeTab, setActiveTab] = useState("All Projects");

  const filteredProjects = projects.filter((p) => {
    if (activeTab === "All Projects") return true;
    return p.filterCategories?.includes(activeTab);
  });

  return (
    <section id="projects" className="border-t border-line py-20 bg-surface/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Heading
            id="projects-heading"
            eyebrow="03 · ENGINEERING"
            title="Featured Projects"
            description="A selection of software engineering, applied AI, backend development and data analytics projects built through practical implementation."
            className="mb-0"
          />

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Project category filters"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface-card/90 p-1.5 self-start lg:self-auto"
          >
            {filterCategories.map((tab) => {
              const count =
                tab === "All Projects"
                  ? projects.length
                  : projects.filter((p) => p.filterCategories?.includes(tab)).length;
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? "bg-blue text-white shadow-md shadow-blue/25"
                      : "text-mute hover:text-ink hover:bg-surface/60"
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono ${
                      isActive ? "bg-white/20 text-white" : "bg-surface text-mute"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid: 2 columns on desktop/tablet, 1 on mobile */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((p) => (
            <SpotlightCard
              key={p.slug}
              className="group flex h-full flex-col justify-between p-6 bg-surface-card/80 border-line hover:border-cyan/40 transition duration-300"
            >
              <div>
                {/* Category & Organization Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-cyan truncate">
                    {p.category}
                  </span>
                  {p.org && (
                    <span className="shrink-0 rounded bg-blue/10 px-2 py-0.5 text-[11px] font-medium text-blue border border-blue/20">
                      {p.org}
                    </span>
                  )}
                </div>

                {/* Project Title with Detail Route Link */}
                <Link
                  href={`/projects/${p.slug}`}
                  className="mt-3 block group/title focus-visible:outline-cyan"
                >
                  <h3 className="flex items-center justify-between font-display text-xl sm:text-2xl font-medium text-ink transition group-hover/title:text-cyan">
                    <span>{p.title}</span>
                    <ArrowUpRight
                      size={18}
                      className="text-mute transition duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-cyan shrink-0 ml-2"
                      aria-hidden="true"
                    />
                  </h3>
                </Link>

                {/* Short Clear Description */}
                <p className="mt-3 text-sm text-mute leading-relaxed">
                  {p.overview}
                </p>

                {/* Verified Key Feature / Result Chip */}
                {p.highlight && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-cyan/20 bg-cyan/5 p-3 text-xs text-cyan font-mono leading-snug">
                    <Sparkles size={14} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />
                    <span>{p.highlight}</span>
                  </div>
                )}

                {/* Technology Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] text-mute"
                    >
                      {tech}
                    </span>
                  ))}
                  {p.stack.length > 5 && (
                    <span className="rounded-full border border-line bg-surface px-2 py-0.5 text-[10px] text-mute font-mono">
                      +{p.stack.length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Footer: Detail Link + External Icons */}
              <div className="mt-6 flex items-center justify-between border-t border-line/60 pt-4 text-xs">
                <Link
                  href={`/projects/${p.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-cyan hover:underline"
                >
                  <span>View Project Details</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-3">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-mute transition hover:text-cyan p-1"
                      aria-label={`View ${p.title} source code on GitHub`}
                    >
                      <Github size={16} />
                    </a>
                  )}
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-mute transition hover:text-cyan p-1"
                      aria-label={`Open ${p.title} live demo`}
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
