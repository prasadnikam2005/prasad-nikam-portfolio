import React from "react";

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
    <div className="mx-auto mt-12 sm:mt-16 max-w-6xl">
      <div className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-surface-card/70 p-5 sm:p-6 backdrop-blur-md sm:grid-cols-3 lg:grid-cols-5 sm:gap-5 md:gap-6">
        {stats.map((s, idx) => (
          <div
            key={s.label}
            className={`flex flex-col border-l-2 border-cyan/40 pl-3.5 py-1 ${
              idx === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <span className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-ink">
              {s.value}
            </span>
            <span className="mt-1 text-xs font-medium text-mute leading-snug">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
