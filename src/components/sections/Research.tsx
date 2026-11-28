"use client";

import React from "react";
import { motion } from "framer-motion";
import { research } from "@/data/content";
import { Heading } from "@/components/ui/Heading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import {
  Calendar,
  CheckCircle2,
  Sparkles,
  ArrowDown,
  Layers,
  Cpu,
  Network,
  MapPin,
  MessageSquare,
} from "lucide-react";

export function Research() {
  const challenges = [
    "Hindi-English language mixing",
    "Informal and non-standard Roman-script spelling",
    "Vocabulary and tokenization challenges",
    "Contextual dependencies in code-mixed sequences",
    "Sentiment classification of noisy social media text",
  ];

  const methodologySteps = [
    {
      num: "01",
      title: "Data Preparation",
      desc: "Prepare Hinglish tweet data related to Kumbh Mela for sentiment classification.",
    },
    {
      num: "02",
      title: "Text Preprocessing",
      desc: "Perform multilingual text preprocessing and prepare noisy social media text for model input.",
    },
    {
      num: "03",
      title: "Tokenization & Embedding Preparation",
      desc: "Convert processed text into token sequences and prepare embedding representations.",
    },
    {
      num: "04",
      title: "Bi-LSTM Sequence Modeling",
      desc: "Use a Bidirectional LSTM architecture to capture contextual dependencies from forward and backward sequence representations.",
    },
    {
      num: "05",
      title: "Sentiment Classification",
      desc: "Apply the trained deep learning model to sentiment classification of Hinglish text.",
    },
  ];

  const contributions = [
    "Developed a deep learning-based NLP model for Hinglish sentiment classification.",
    "Performed multilingual text preprocessing and tokenization.",
    "Prepared embedding representations and input sequences.",
    "Applied Bi-LSTM sequence modeling to capture contextual dependencies.",
    "Explored challenges in processing noisy, informal and code-mixed social media text.",
    "Presented the research at CSMA 2026.",
  ];

  const technologies = [
    "Python",
    "Deep Learning",
    "Natural Language Processing",
    "Bi-LSTM",
    "Sentiment Analysis",
    "Text Preprocessing",
    "Tokenization",
    "Embedding Preparation",
    "Sequence Modeling",
  ];

  return (
    <section id="research" className="border-t border-line py-20 bg-surface/30 relative">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Heading
            id="research-heading"
            eyebrow="05 · RESEARCH"
            title="Academic Research &amp; Conference Presentation"
            description="Exploring deep learning architectures and natural language processing techniques for code-mixed language understanding and sentiment classification."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10"
        >
          <SpotlightCard tilt={false} className="p-6 sm:p-10 border-cyan/30 bg-surface-card/85 shadow-2xl">
            {/* Top Tag Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="violet" dot>
                  {research.status}
                </Badge>
                <Badge variant="cyan">{research.venue}</Badge>
                <span className="text-xs text-mute font-mono flex items-center gap-1 ml-1">
                  <Calendar size={12} />
                  {research.date}
                </span>
              </div>

              <div className="text-xs font-mono text-cyan font-medium">
                {research.domain}
              </div>
            </div>

            {/* Paper Title */}
            <h3 className="mt-6 font-display text-2xl font-normal text-ink sm:text-4xl leading-tight">
              {research.title}
            </h3>

            {/* Conference presentation callout strip */}
            <div className="mt-4 rounded-xl border border-line bg-surface/60 p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-ink">
                <MapPin size={14} className="text-cyan shrink-0" />
                <span className="font-medium">{research.conference}</span>
              </div>
              <span className="text-mute font-mono">{research.institution}</span>
            </div>

            {/* Research Overview */}
            <div className="mt-6 space-y-3 text-sm text-mute leading-relaxed">
              <p>{research.summary}</p>
              <p>{research.overviewExtended}</p>
            </div>

            {/* 1. Core Problem: Understanding Code-Mixed Hinglish */}
            <div className="mt-10 border-t border-line pt-8">
              <div className="flex items-center gap-2 text-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                <MessageSquare size={14} />
                <span>Problem Domain</span>
              </div>
              <h4 className="mt-1 text-lg font-medium text-ink sm:text-xl">
                Understanding Code-Mixed Hinglish
              </h4>

              <div className="mt-3 space-y-3 text-xs sm:text-sm text-mute leading-relaxed">
                <p>
                  Hinglish text combines Hindi and English, frequently written in Roman script. Its informal vocabulary, inconsistent spelling and dual-language syntactic switching create challenges for conventional sentiment analysis approaches.
                </p>
                <p>
                  Standard tokenization and vocabulary mapping techniques may struggle to represent these variations effectively.
                </p>
              </div>

              {/* Challenges Grid */}
              <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {challenges.map((c, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-line bg-surface p-3 text-xs text-mute transition hover:border-cyan/40 hover:text-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan shrink-0 mt-1.5" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Research Methodology Workflow */}
            <div className="mt-10 border-t border-line pt-8">
              <div className="flex items-center gap-2 text-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                <Network size={14} />
                <span>Execution Pipeline</span>
              </div>
              <h4 className="mt-1 text-lg font-medium text-ink sm:text-xl">
                Research Methodology
              </h4>
              <p className="mt-1 text-xs text-mute">
                Five-stage natural language processing workflow tailored for code-mixed social media text.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {methodologySteps.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-xl border border-line bg-surface p-4 transition-all duration-200 hover:border-cyan/40 hover:scale-[1.02] flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold text-cyan">
                        {step.num}
                      </span>
                      <h5 className="mt-2 text-xs font-semibold text-ink">
                        {step.title}
                      </h5>
                    </div>
                    <p className="mt-2 text-[11px] text-mute leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Model Architecture (Conceptual Illustration) */}
            <div className="mt-10 border-t border-line pt-8">
              <div className="flex items-center gap-2 text-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                <Cpu size={14} />
                <span>Deep Learning Pipeline</span>
              </div>
              <h4 className="mt-1 text-lg font-medium text-ink sm:text-xl">
                Model Architecture
              </h4>
              <p className="mt-1 text-xs text-mute">
                Bidirectional LSTM sequential representation capturing forward and backward dependencies.
              </p>

              {/* Visual Architecture Flow */}
              <div className="mt-6 rounded-2xl border border-line bg-[#040816]/90 p-5 sm:p-7 backdrop-blur-md">
                <div className="mx-auto max-w-xl space-y-3 text-xs font-mono">
                  {/* Step 1: Input */}
                  <div className="rounded-xl border border-line bg-surface-card p-3 text-center">
                    <span className="text-mute block text-[10px]">Input</span>
                    <span className="text-ink font-semibold">Hinglish Tweet Input (Roman Script Text)</span>
                  </div>

                  <div className="flex justify-center text-cyan">
                    <ArrowDown size={14} />
                  </div>

                  {/* Step 2: Preprocessing */}
                  <div className="rounded-xl border border-line bg-surface p-3 text-center">
                    <span className="text-cyan block text-[10px]">Step 01</span>
                    <span className="text-ink">Text Preprocessing (Noise Removal &amp; Normalization)</span>
                  </div>

                  <div className="flex justify-center text-cyan">
                    <ArrowDown size={14} />
                  </div>

                  {/* Step 3: Tokenization & Embedding */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-line bg-surface p-3 text-center">
                      <span className="text-cyan block text-[10px]">Step 02</span>
                      <span className="text-ink">Tokenization</span>
                    </div>
                    <div className="rounded-xl border border-line bg-surface p-3 text-center">
                      <span className="text-cyan block text-[10px]">Step 03</span>
                      <span className="text-ink">Embedding Representation</span>
                    </div>
                  </div>

                  <div className="flex justify-center text-cyan">
                    <ArrowDown size={14} />
                  </div>

                  {/* Step 4: Bi-LSTM Core */}
                  <div className="rounded-xl border-2 border-cyan/40 bg-surface-card p-4 shadow-lg shadow-cyan/10">
                    <div className="text-center font-bold text-cyan text-xs">
                      Bidirectional LSTM Sequence Modeling
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[11px]">
                      <div className="rounded-lg border border-line bg-surface p-2.5 text-mute">
                        <span className="text-cyan block font-semibold">Forward LSTM</span>
                        <span>Left-to-Right Context</span>
                      </div>
                      <div className="rounded-lg border border-line bg-surface p-2.5 text-mute">
                        <span className="text-emerald block font-semibold">Backward LSTM</span>
                        <span>Right-to-Left Context</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center text-cyan">
                    <ArrowDown size={14} />
                  </div>

                  {/* Step 5: Contextual Representation */}
                  <div className="rounded-xl border border-line bg-surface p-3 text-center">
                    <span className="text-cyan block text-[10px]">Step 04</span>
                    <span className="text-ink">Contextual Representation (Concatenated Forward + Backward States)</span>
                  </div>

                  <div className="flex justify-center text-cyan">
                    <ArrowDown size={14} />
                  </div>

                  {/* Step 6: Output */}
                  <div className="rounded-xl border border-emerald/40 bg-emerald/10 p-3 text-center text-emerald">
                    <span className="block text-[10px] font-bold uppercase tracking-wider">Output</span>
                    <span className="font-semibold text-xs">Sentiment Classification Output</span>
                  </div>
                </div>

                <div className="mt-6 border-t border-line/60 pt-4 text-xs text-mute leading-relaxed">
                  <p>
                    The Bidirectional LSTM processes token sequences in both forward and backward directions. Combining contextual information from both directions helps the model represent sequential dependencies in code-mixed text.
                  </p>
                  <p className="mt-2 text-[11px] text-mute/80 font-mono">
                    * Conceptual architecture illustration — Demonstrates bidirectional sequential processing flow for code-mixed NLP.
                  </p>
                </div>
              </div>
            </div>

            {/* 4. My Research Contributions */}
            <div className="mt-10 border-t border-line pt-8">
              <div className="flex items-center gap-2 text-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                <CheckCircle2 size={14} />
                <span>Contributions</span>
              </div>
              <h4 className="mt-1 text-lg font-medium text-ink sm:text-xl">
                My Research Contributions
              </h4>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {contributions.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-line bg-surface p-3 text-xs text-mute transition hover:border-cyan/40 hover:text-ink"
                  >
                    <CheckCircle2 size={14} className="text-cyan shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Technologies & Research Concepts */}
            <div className="mt-10 border-t border-line pt-8">
              <div className="flex items-center gap-2 text-cyan font-mono text-xs uppercase tracking-wider font-semibold">
                <Layers size={14} />
                <span>Methodological Toolkit</span>
              </div>
              <h4 className="mt-1 text-lg font-medium text-ink sm:text-xl">
                Technologies &amp; Research Concepts
              </h4>

              <div className="mt-4 flex flex-wrap gap-2">
                {technologies.map((t) => (
                  <Badge key={t} variant="default" className="text-xs py-1 px-2.5 bg-surface hover:border-cyan/40 hover:text-cyan transition-all">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 6. Dedicated Conference Presentation Card */}
            <div className="mt-10 rounded-2xl border border-line bg-surface/90 p-6 sm:p-7 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-violet/30 bg-violet/10 px-3 py-1 text-xs font-mono text-violet">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet animate-pulse" />
                    <span>Presented at CSMA 2026</span>
                  </div>
                  <h4 className="mt-3 text-base font-semibold text-ink sm:text-lg">
                    International Conference on Complex Systems Modeling, Analysis &amp; Applications
                  </h4>
                  <p className="mt-1 text-xs text-mute">
                    CHRIST (Deemed to be University) · Bengaluru, India
                  </p>
                </div>

                <div className="shrink-0 text-left sm:text-right font-mono text-xs text-cyan border-t sm:border-t-0 sm:border-l border-line pt-3 sm:pt-0 sm:pl-5">
                  <div className="text-mute text-[10px] uppercase">Presentation Date</div>
                  <div className="font-semibold text-sm mt-0.5">13 February 2026</div>
                </div>
              </div>
            </div>

            {/* 7. Bottom Key Takeaway */}
            <div className="mt-8 rounded-xl border border-line/70 bg-surface/50 p-4 flex items-start gap-3">
              <Sparkles size={16} className="text-cyan shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-mute leading-relaxed italic">
                &ldquo;{research.takeaway}&rdquo;
              </p>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
