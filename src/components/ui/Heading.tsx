import React from "react";
import { Badge } from "./Badge";

interface HeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function Heading({ id, eyebrow, title, description, className = "mb-12" }: HeadingProps) {
  return (
    <div id={id} className={`max-w-3xl ${className}`}>
      <Badge variant="cyan" className="mb-3 tracking-wider uppercase font-semibold">
        {eyebrow}
      </Badge>
      <h2 className="font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-base text-mute leading-relaxed">{description}</p>}
    </div>
  );
}
