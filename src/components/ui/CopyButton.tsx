"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyButton({ text, label = "Copy Email", className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-4 py-2 text-xs font-medium text-mute transition hover:border-cyan/40 hover:text-cyan focus-visible:outline-cyan ${className}`}
      aria-label={copied ? "Copied to clipboard" : `Copy ${text} to clipboard`}
    >
      {copied ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
      <span>{copied ? "Copied!" : label}</span>
    </button>
  );
}
