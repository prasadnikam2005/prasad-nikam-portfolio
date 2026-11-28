"use client";

import React from "react";
import { motion } from "framer-motion";

interface StatItem {
  value: string;
  label: string;
}

const stats: StatItem[] = [
  {
    value: "9.54/10",
    label: "Current CGPA — VIIT Pune",
  },
  {
    value: "98.27",
    label: "MHT-CET Percentile",
  },
  {
    value: "85.67%",
    label: "12th Standard (HSC)",
  },
  {
    value: "96.80%",
    label: "10th Standard (SSC)",
  },
  {
    value: "2027",
    label: "Expected Graduation",
  },
];

export function StatsBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
      className="mx-auto mt-12 sm:mt-16 max-w-6xl"
    >
      <div className="grid grid-cols-2 gap-3.5 sm:gap-5 rounded-2xl border border-line bg-surface-card/70 p-4 sm:p-6 backdrop-blur-xl sm:grid-cols-3 lg:grid-cols-5 md:gap-6 shadow-xl shadow-black/20 hover:border-cyan/30 transition-all duration-300">
        {stats.map((s, idx) => (
          <motion.div
            key={s.label}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className={`flex flex-col border-l-2 border-cyan/40 pl-3 sm:pl-3.5 py-1 ${
              idx === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <span className="font-display text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink">
              {s.value}
            </span>
            <span className="mt-1 text-[11px] sm:text-xs font-medium text-mute leading-snug">
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
