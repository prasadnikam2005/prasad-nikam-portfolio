import React from "react";

type BadgeVariant = "default" | "cyan" | "blue" | "emerald" | "violet";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-surface-card border-line text-mute hover:border-line-hover hover:text-ink",
  cyan: "bg-cyan/10 border-cyan/30 text-cyan hover:bg-cyan/15",
  blue: "bg-blue/10 border-blue/30 text-blue hover:bg-blue/15",
  emerald: "bg-emerald/10 border-emerald/30 text-emerald hover:bg-emerald/15",
  violet: "bg-violet/10 border-violet/30 text-violet hover:bg-violet/15",
};

export function Badge({ children, variant = "default", className = "", dot = false }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${variantStyles[variant]} ${className}`}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            variant === "emerald"
              ? "bg-emerald animate-pulse"
              : variant === "cyan"
              ? "bg-cyan"
              : variant === "blue"
              ? "bg-blue"
              : "bg-mute"
          }`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
