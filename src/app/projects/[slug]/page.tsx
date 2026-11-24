import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Sparkles, AlertCircle, CheckCircle2, ChevronRight, Layers } from "lucide-react";
import { projects } from "@/data/content";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { NextGenCaseStudy } from "@/components/projects/NextGenCaseStudy";
import { SecureCodeAICaseStudy } from "@/components/projects/SecureCodeAICaseStudy";
import { StudentRiskCaseStudy } from "@/components/projects/StudentRiskCaseStudy";
import { CustomerShoppingCaseStudy } from "@/components/projects/CustomerShoppingCaseStudy";
import { NetflixSqlCaseStudy } from "@/components/projects/NetflixSqlCaseStudy";
import { FederatedLearningCaseStudy } from "@/components/projects/FederatedLearningCaseStudy";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? {
        title: `${p.title} — Architecture & Case Study`,
        description: p.overview,
        alternates: { canonical: `/projects/${p.slug}` },
      }
    : {};
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  if (slug === "nextgen-corporate-platform") {
    return <NextGenCaseStudy />;
  }

  if (slug === "securecode-ai") {
    return <SecureCodeAICaseStudy />;
  }

  if (slug === "student-academic-risk-prediction") {
    return <StudentRiskCaseStudy />;
  }

  if (slug === "customer-shopping-behavior-analytics") {
    return <CustomerShoppingCaseStudy />;
  }

  if (slug === "netflix-sql-analysis") {
    return <NetflixSqlCaseStudy />;
  }

  if (slug === "federated-learning-qa") {
    return <FederatedLearningCaseStudy />;
  }

  return (
    <article className="mx-auto max-w-4xl px-5 pt-28 pb-24">
      {/* Back button */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-xs font-mono text-mute transition hover:text-cyan"
      >
        <ArrowLeft size={14} aria-hidden />
        <span>Back to all projects</span>
      </Link>

      {/* Hero Header */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="cyan">{p.category}</Badge>
          {p.org && <Badge variant="blue">{p.org}</Badge>}
        </div>

        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-normal text-ink">
          {p.title}
        </h1>

        <p className="mt-4 text-lg text-mute leading-relaxed max-w-2xl">
          {p.overview}
        </p>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-5 py-2.5 text-xs font-medium text-mute transition hover:border-cyan/40 hover:text-cyan"
            >
              <Github size={15} />
              <span>View Source Code</span>
            </a>
          )}
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
            >
              <ExternalLink size={15} />
              <span>Launch Live Demo</span>
            </a>
          )}
        </div>
      </div>

      <hr className="my-10 border-line" />

      {/* Problem & Contribution Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <SpotlightCard className="p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-ink">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/10 text-xs font-bold text-amber-400">
              ?
            </span>
            <span>Problem Statement</span>
          </div>
          <p className="mt-3 text-sm text-mute leading-relaxed">
            {p.problem}
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-ink">
            <CheckCircle2 size={18} className="text-emerald" />
            <span>My Contribution</span>
          </div>
          <p className="mt-3 text-sm text-mute leading-relaxed">
            {p.contribution}
          </p>
        </SpotlightCard>
      </div>

      {/* Visual Step-by-Step Architecture Pipeline */}
      <div className="mt-12">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            System Architecture &amp; Execution Pipeline
          </h2>
        </div>

        <div className="relative rounded-2xl border border-line bg-surface-card p-6 sm:p-8">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {p.flow.map((step, i) => (
              <div
                key={step}
                className="relative flex flex-col justify-between rounded-xl border border-line bg-surface p-4 transition hover:border-cyan/30"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan/10 text-xs font-mono font-bold text-cyan">
                    0{i + 1}
                  </span>
                  {i < p.flow.length - 1 && (
                    <ChevronRight size={14} className="hidden sm:block text-slate-600" />
                  )}
                </div>
                <p className="mt-3 text-xs sm:text-sm font-medium text-ink leading-snug">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs font-mono text-mute">{p.flowNote}</p>
        </div>
      </div>

      {/* Key Implementation Details */}
      <div className="mt-12">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold mb-4">
          Key Implementation Details
        </h2>
        <div className="rounded-2xl border border-line bg-surface-card p-6">
          <ul className="space-y-3">
            {p.details.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-sm text-mute">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan shrink-0" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Verified Result Callout */}
      {p.result && (
        <div className="mt-8 rounded-2xl border border-emerald/30 bg-emerald/5 p-6">
          <div className="flex items-center gap-2 text-emerald font-medium text-sm">
            <Sparkles size={16} />
            <span>Verified Results &amp; Impact</span>
          </div>
          <p className="mt-2 text-sm text-mute leading-relaxed">{p.result}</p>
        </div>
      )}

      {/* Caveat / Limitations Callout */}
      {p.caveat && (
        <div className="mt-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
          <div className="flex items-center gap-2 text-amber-400 font-medium text-sm">
            <AlertCircle size={16} />
            <span>Engineering Boundaries &amp; Sandbox Limitations</span>
          </div>
          <p className="mt-2 text-sm text-mute leading-relaxed">{p.caveat}</p>
        </div>
      )}

      {/* Tech Stack */}
      <div className="mt-12">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold mb-4">
          Technologies Applied
        </h2>
        <div className="flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Badge key={s} variant="default" className="text-xs py-1.5">
              {s}
            </Badge>
          ))}
        </div>
      </div>

      {/* Bottom Footer Back Link */}
      <div className="mt-16 border-t border-line pt-8 flex items-center justify-between">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-cyan hover:underline"
        >
          <ArrowLeft size={16} />
          <span>Back to All Projects</span>
        </Link>
        <a
          href="/#contact"
          className="text-xs font-mono text-mute hover:text-ink"
        >
          Interested in discussing this project? →
        </a>
      </div>
    </article>
  );
}
