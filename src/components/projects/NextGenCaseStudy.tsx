import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  CheckCircle2,
  AlertTriangle,
  Server,
  Database,
  Sparkles,
  Workflow,
  ShieldCheck,
  ChevronRight,
  Layers,
  ArrowDown,
  Building2,
  Calendar,
  UserCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function NextGenCaseStudy() {
  const techStackLayers = [
    { layer: "Frontend Layer", technologies: "Next.js, React, Tailwind CSS" },
    { layer: "Backend Layer", technologies: "Python, FastAPI" },
    { layer: "API Validation", technologies: "Pydantic" },
    { layer: "Database Interaction", technologies: "SQLAlchemy" },
    { layer: "Database Persistence", technologies: "PostgreSQL, Supabase" },
    { layer: "AI / LLM Integration", technologies: "Groq Llama 3.1 8B Instant" },
    { layer: "Workflow Automation", technologies: "n8n, Gmail API" },
    { layer: "Version Control", technologies: "Git, GitHub" },
  ];

  const workflowSteps = [
    {
      num: "01",
      title: "Enquiry Submission",
      desc: "A visitor submits an enquiry through the Next.js corporate website interface.",
    },
    {
      num: "02",
      title: "Backend Validation",
      desc: "FastAPI receives the request and validates structured input parameters using Pydantic.",
    },
    {
      num: "03",
      title: "Save-First Persistence",
      desc: "The enquiry is stored in PostgreSQL/Supabase before external AI processing begins.",
      highlight: true,
    },
    {
      num: "04",
      title: "AI-Powered Analysis",
      desc: "The backend connects to Groq Llama 3.1 8B Instant to process and analyze the enquiry content.",
    },
    {
      num: "05",
      title: "Intelligent Triage",
      desc: "The AI workflow generates classification, priority assessment, summary, and suggested team routing.",
    },
    {
      num: "06",
      title: "Automated Notifications",
      desc: "Configured n8n webhooks and Gmail workflow trigger automated notifications to internal teams.",
    },
  ];

  const concepts = [
    "REST API development",
    "Backend application architecture",
    "Database persistence",
    "ORM-based database interaction",
    "Structured data validation",
    "Third-party API integration",
    "LLM application integration",
    "Webhook-based automation",
    "Failure-aware application design",
    "Collaborative software development",
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 pt-24 pb-24 sm:pt-28">
      {/* Back button */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-xs font-mono text-mute transition hover:text-cyan focus-visible:outline-cyan"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>Back to all projects</span>
      </Link>

      {/* 1. Project Header & Metadata */}
      <header className="mt-8 border-b border-line pb-10">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="cyan">Full-Stack Engineering</Badge>
          <Badge variant="blue">Backend Development</Badge>
          <Badge variant="violet">Applied AI</Badge>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-normal text-ink tracking-tight">
          NextGen Corporate Platform
        </h1>

        <p className="mt-3 text-base sm:text-xl text-cyan font-medium leading-relaxed">
          AI-Powered Corporate Website with Automated Enquiry Management and Analytics Dashboard
        </p>

        {/* Metadata Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-surface-card/90 p-4 sm:grid-cols-4 sm:gap-4 text-xs">
          <div className="flex flex-col">
            <span className="text-mute font-mono flex items-center gap-1">
              <Building2 size={13} className="text-cyan shrink-0" />
              Organization
            </span>
            <span className="mt-1 font-medium text-ink">Two Registers</span>
          </div>

          <div className="flex flex-col">
            <span className="text-mute font-mono flex items-center gap-1">
              <Calendar size={13} className="text-cyan shrink-0" />
              Duration
            </span>
            <span className="mt-1 font-medium text-ink">Aug 2026 – Nov 2026</span>
          </div>

          <div className="flex flex-col">
            <span className="text-mute font-mono flex items-center gap-1">
              <UserCheck size={13} className="text-cyan shrink-0" />
              My Role
            </span>
            <span className="mt-1 font-medium text-ink">Backend &amp; AI/ML Dev</span>
          </div>

          <div className="flex flex-col">
            <span className="text-mute font-mono flex items-center gap-1">
              <Users size={13} className="text-cyan shrink-0" />
              Project Type
            </span>
            <span className="mt-1 font-medium text-cyan">Collaborative Industry</span>
          </div>
        </div>

        {/* Action Button & Quick Summary */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <a
            href="https://github.com/prasadnikam2005/nextgen-corporate-platform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
          >
            <Github size={15} />
            <span>View Source on GitHub</span>
          </a>

          <span className="text-xs font-mono text-mute">
            Collaborative team project repository
          </span>
        </div>
      </header>

      {/* 1. Project Overview */}
      <section className="mt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          01 · Project Overview
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            NextGen Corporate Platform is an AI-powered corporate website designed to establish a professional digital presence and streamline business enquiry management.
          </p>
          <p>
            The platform combines a modern corporate frontend with backend APIs, centralized enquiry storage, LLM-powered enquiry analysis, and automated email notification workflows.
          </p>
          <p>
            The system aims to simplify how businesses capture, organize, analyze, and respond to incoming enquiries through an integrated software solution.
          </p>
        </div>
      </section>

      {/* 2. Problem Statement */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          02 · Problem Statement
        </h2>
        <div className="mt-4 space-y-3 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            Traditional enquiry management processes often depend on manual review, scattered communication channels, and disconnected tools. This creates several key operational challenges:
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <span className="text-amber-400 font-mono text-xs font-semibold">Challenge 01</span>
            <p className="mt-1.5 text-xs sm:text-sm text-ink">
              Enquiry information may be difficult to organize, categorize, and track across disparate inboxes.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-4">
            <span className="text-amber-400 font-mono text-xs font-semibold">Challenge 02</span>
            <p className="mt-1.5 text-xs sm:text-sm text-ink">
              Manual classification and priority triage slow down response workflows for high-value leads.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-4">
            <span className="text-amber-400 font-mono text-xs font-semibold">Challenge 03</span>
            <p className="mt-1.5 text-xs sm:text-sm text-ink">
              Routing enquiries to the appropriate business team requires manual interpretation and coordination.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-4">
            <span className="text-amber-400 font-mono text-xs font-semibold">Challenge 04</span>
            <p className="mt-1.5 text-xs sm:text-sm text-ink">
              External AI and notification services may experience intermittent outages or rate limits.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-cyan/20 bg-cyan/5 p-4 text-xs sm:text-sm text-cyan leading-relaxed">
          <strong>Project Objective:</strong> Develop an integrated corporate platform that captures enquiries, stores them reliably, uses AI to assist with enquiry triage, and supports automated notification workflows.
        </div>
      </section>

      {/* 3. My Role & Individual Contributions */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          03 · My Role &amp; Individual Contributions
        </h2>
        <p className="mt-2 text-xs font-mono text-mute">
          Backend &amp; AI/ML Developer | Two Registers (Collaborative Industry Project)
        </p>
        <p className="mt-3 text-sm text-mute leading-relaxed">
          I contributed to the backend and AI integration work as part of a collaborative industry project team. My technical responsibilities covered four core areas:
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {/* Backend Development */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Server size={18} className="text-blue" />
              <h3 className="text-sm font-medium text-ink">Backend Development</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Developed backend functionality using Python and FastAPI.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Worked on REST API development for enquiry-related operations.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented structured request and response validation using Pydantic.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Contributed to backend application logic and API integration.</span>
              </li>
            </ul>
          </SpotlightCard>

          {/* Database Engineering */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Database size={18} className="text-cyan" />
              <h3 className="text-sm font-medium text-ink">Database Engineering</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Worked with PostgreSQL and Supabase for persistent data storage.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Used SQLAlchemy for structured database interaction.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Contributed to storing and managing enquiry records.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Worked on a save-first approach to protect original enquiry records from external AI service failures.</span>
              </li>
            </ul>
          </SpotlightCard>

          {/* AI / LLM Integration */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Sparkles size={18} className="text-violet" />
              <h3 className="text-sm font-medium text-ink">AI / LLM Integration</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Integrated Groq Llama 3.1 8B Instant into the enquiry processing workflow.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented AI-assisted enquiry classification.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Integrated priority assessment and enquiry summarization.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Supported team-routing recommendations through LLM-generated analysis.</span>
              </li>
            </ul>
          </SpotlightCard>

          {/* Workflow Automation */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Workflow size={18} className="text-emerald" />
              <h3 className="text-sm font-medium text-ink">Workflow Automation</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Connected backend application workflows with n8n webhooks.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Integrated Gmail-based notification workflows.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Contributed to connecting enquiry processing events with automated notifications.</span>
              </li>
            </ul>
          </SpotlightCard>
        </div>
      </section>

      {/* 4. Technology Stack */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          04 · Technology Stack
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface-card">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-line bg-surface text-cyan font-mono">
              <tr>
                <th className="px-5 py-3.5 font-medium">Architecture Layer</th>
                <th className="px-5 py-3.5 font-medium">Technologies Applied</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {techStackLayers.map((row) => (
                <tr key={row.layer} className="transition hover:bg-surface/50">
                  <td className="px-5 py-3 font-medium text-ink whitespace-nowrap">
                    {row.layer}
                  </td>
                  <td className="px-5 py-3 font-mono text-mute">{row.technologies}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. System Architecture (Visual Diagram) */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="flex items-center gap-2 mb-2">
          <Layers className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            05 · System Architecture
          </h2>
        </div>
        <p className="text-sm text-mute leading-relaxed">
          The platform follows a frontend-backend architecture with database persistence and decoupled external AI and automation integrations.
        </p>

        {/* Visual Flow Representation */}
        <div className="mt-8 rounded-2xl border border-line bg-surface-card p-6 sm:p-8">
          <div className="flex flex-col items-center gap-4 max-w-xl mx-auto">
            {/* Box 1: Frontend */}
            <div className="w-full rounded-xl border border-line bg-surface p-4 text-center">
              <span className="text-[10px] uppercase font-mono tracking-wider text-mute">Layer 01 · Client</span>
              <p className="text-sm font-medium text-ink mt-0.5">Next.js / React Corporate Website</p>
              <p className="text-xs text-mute">Enquiry submission form &amp; user interface</p>
            </div>

            <ArrowDown size={18} className="text-cyan" />

            {/* Box 2: Backend API */}
            <div className="w-full rounded-xl border border-blue/30 bg-blue/5 p-4 text-center">
              <span className="text-[10px] uppercase font-mono tracking-wider text-blue">Layer 02 · Service</span>
              <p className="text-sm font-medium text-ink mt-0.5">Python &amp; FastAPI Backend Services</p>
              <p className="text-xs text-mute">Request routing, application logic &amp; Pydantic validation</p>
            </div>

            <ArrowDown size={18} className="text-cyan" />

            {/* Box 3: Save-First Persistence (HIGHLIGHTED) */}
            <div className="w-full rounded-xl border-2 border-emerald/50 bg-emerald/10 p-5 text-center shadow-lg shadow-emerald/5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald/20 px-3 py-0.5 text-[10px] font-mono font-semibold text-emerald uppercase mb-1">
                <ShieldCheck size={12} />
                Save-First Persistence (Primary Path)
              </div>
              <p className="text-sm font-semibold text-ink mt-1">PostgreSQL &amp; Supabase Database (SQLAlchemy)</p>
              <p className="text-xs text-emerald-300/80 mt-1">
                The original enquiry record is committed here first, ensuring data is preserved even if downstream AI services fail.
              </p>
            </div>

            <ArrowDown size={18} className="text-cyan" />

            {/* Fork/Execution Layer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {/* Box 4: AI Layer */}
              <div className="rounded-xl border border-violet/30 bg-violet/5 p-4 text-center">
                <span className="text-[10px] uppercase font-mono tracking-wider text-violet">AI Processing Layer</span>
                <p className="text-xs font-semibold text-ink mt-1">Groq Llama 3.1 8B Instant</p>
                <p className="text-[11px] text-mute mt-1">Classification, priority, summary &amp; routing triage</p>
              </div>

              {/* Box 5: Automation Layer */}
              <div className="rounded-xl border border-cyan/30 bg-cyan/5 p-4 text-center">
                <span className="text-[10px] uppercase font-mono tracking-wider text-cyan">Automation Layer</span>
                <p className="text-xs font-semibold text-ink mt-1">n8n Webhook &amp; Gmail</p>
                <p className="text-[11px] text-mute mt-1">Automated email notifications to internal teams</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-line/60 pt-4 text-xs font-mono text-mute text-center">
            Note: Database persistence is explicitly separated from external AI processing. Downstream AI or notification failures do not impede original record storage.
          </div>
        </div>
      </section>

      {/* 6. End-to-End Execution Workflow */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          06 · End-to-End Execution Workflow
        </h2>
        <div className="mt-6 space-y-3">
          {workflowSteps.map((step) => (
            <div
              key={step.num}
              className={`flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border p-4 transition ${
                step.highlight
                  ? "border-emerald/40 bg-emerald/5"
                  : "border-line bg-surface-card"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                  step.highlight
                    ? "bg-emerald/20 text-emerald"
                    : "bg-surface text-cyan"
                }`}
              >
                {step.num}
              </span>
              <div className="flex-1">
                <h3 className="text-sm font-medium text-ink flex items-center gap-2">
                  <span>{step.title}</span>
                  {step.highlight && (
                    <span className="text-[10px] text-emerald font-mono font-semibold uppercase">
                      (Reliability Safeguard)
                    </span>
                  )}
                </h3>
                <p className="mt-0.5 text-xs text-mute leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Key Technical Implementations */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          07 · Key Technical Implementations
        </h2>
        <div className="mt-6 space-y-6">
          <div className="rounded-2xl border border-line bg-surface-card p-6">
            <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
              <span className="text-cyan">A.</span> Save-First Database Architecture
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-mute leading-relaxed">
              One important engineering decision was to separate original enquiry persistence from external AI processing. Instead of making successful AI processing a prerequisite for saving an enquiry, the system stores the original enquiry first.
            </p>
            <p className="mt-2 text-xs text-cyan/90 font-mono">
              → Reliability benefit: The original enquiry remains persisted even if external AI processing fails.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface-card p-6">
            <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
              <span className="text-cyan">B.</span> LLM-Based Enquiry Intelligence
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-mute leading-relaxed">
              Integrated Groq Llama 3.1 8B Instant to support automated enquiry analysis. The workflow helps transform unstructured enquiry text into structured information such as classification, priority, summaries, and suggested team routing.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface-card p-6">
            <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
              <span className="text-cyan">C.</span> Structured API Validation
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-mute leading-relaxed">
              Used Pydantic for structured request and response validation, helping maintain consistent, type-safe data exchange between client applications and backend service layers.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface-card p-6">
            <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
              <span className="text-cyan">D.</span> Database Integration
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-mute leading-relaxed">
              Worked with SQLAlchemy and PostgreSQL/Supabase to connect backend services with persistent enquiry data models, providing structured relational access.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface-card p-6">
            <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
              <span className="text-cyan">E.</span> Workflow Automation
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-mute leading-relaxed">
              Integrated n8n webhooks and Gmail to connect application events with automated email notification workflows, alerting stakeholders upon incoming enquiries.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Engineering Challenges & Decisions */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          08 · Engineering Challenges &amp; Decisions
        </h2>
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 font-mono">
              <AlertTriangle size={14} />
              <span>Challenge 1: Protecting enquiry data against external failures</span>
            </div>
            <p className="mt-2 text-xs text-mute">
              External AI processing can fail independently of the main application due to third-party outages or rate limits.
            </p>
            <div className="mt-3 border-t border-line/60 pt-2 text-xs text-cyan">
              <strong>Engineering Decision:</strong> Persist the original enquiry to the database before initiating external AI processing.
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 font-mono">
              <AlertTriangle size={14} />
              <span>Challenge 2: Processing unstructured enquiry information</span>
            </div>
            <p className="mt-2 text-xs text-mute">
              Incoming enquiries contain diverse language, business intents, and unstructured text formats.
            </p>
            <div className="mt-3 border-t border-line/60 pt-2 text-xs text-cyan">
              <strong>Engineering Decision:</strong> Integrate an LLM-based workflow to assist with classification, priority assessment, and summarization.
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 font-mono">
              <AlertTriangle size={14} />
              <span>Challenge 3: Connecting independent services</span>
            </div>
            <p className="mt-2 text-xs text-mute">
              The application requires coordinated communication between the backend API, persistence store, AI provider, and notification service.
            </p>
            <div className="mt-3 border-t border-line/60 pt-2 text-xs text-cyan">
              <strong>Engineering Decision:</strong> Use structured REST APIs, SQLAlchemy database integration, and webhook-based automation to connect components.
            </div>
          </div>
        </div>
      </section>

      {/* 9. Engineering Concepts Demonstrated */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          09 · Engineering Concepts Demonstrated
        </h2>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {concepts.map((concept) => (
            <Badge key={concept} variant="default" className="text-xs py-1.5 px-3">
              {concept}
            </Badge>
          ))}
        </div>
      </section>

      {/* 10. Project Outcome & Learning */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          10 · Project Outcomes &amp; Learning
        </h2>
        <div className="mt-4 rounded-2xl border border-line bg-surface-card p-6 text-sm text-mute leading-relaxed space-y-3">
          <p>
            The project provided practical experience in developing an integrated software platform combining backend engineering, database management, AI integration, and workflow automation.
          </p>
          <p className="text-ink font-medium">It strengthened my understanding of:</p>
          <ul className="space-y-1.5 text-xs sm:text-sm pl-2">
            <li className="flex items-start gap-2">
              <ChevronRight size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Designing backend services for real application workflows.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Connecting frontend applications with backend APIs.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Managing persistent data reliably with PostgreSQL and Supabase.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Integrating external AI services into software applications.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Designing application workflows that account for external service failures.</span>
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Working collaboratively on an industry-oriented software project.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 11. Project Repository & Navigation */}
      <footer className="mt-16 border-t border-line pt-8">
        <div className="rounded-2xl border border-line bg-surface-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-ink">Project Repository</h3>
            <p className="text-xs text-mute mt-1">
              Organization: Two Registers · August 2026 – November 2026
            </p>
          </div>
          <a
            href="https://github.com/prasadnikam2005/nextgen-corporate-platform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90 self-start sm:self-auto"
          >
            <Github size={15} />
            <span>GitHub Repository</span>
          </a>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs font-medium">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-mute hover:text-cyan transition"
          >
            <ArrowLeft size={14} />
            <span>All Projects</span>
          </Link>

          <Link
            href="/projects/securecode-ai"
            className="inline-flex items-center gap-1.5 text-cyan hover:underline"
          >
            <span>Next Project: SecureCode AI</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </footer>
    </article>
  );
}
