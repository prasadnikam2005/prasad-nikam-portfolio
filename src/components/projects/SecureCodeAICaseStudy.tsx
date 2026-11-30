"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Server,
  FileCode,
  Sparkles,
  Workflow,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Layers,
  Terminal,
  Bug,
  Eye,
  Camera,
  CheckSquare,
  FileText,
  AlertCircle,
  Clock,
  Code2,
  Lock,
  ShieldAlert,
  Cpu,
  Box,
  HardDrive,
  RefreshCw,
  XCircle,
  Info,
  Folder,
  File,
  ListFilter,
  Check,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function SecureCodeAICaseStudy() {
  // Collapsible repo tree state
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    modules: true,
    utils: true,
    tests: false,
    docs: false,
    github: false,
  });

  const toggleFolder = (folderKey: string) => {
    setOpenFolders((prev) => ({
      ...prev,
      [folderKey]: !prev[folderKey],
    }));
  };

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 pt-24 pb-28 sm:pt-28 font-sans">
      {/* Back button */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-mute transition hover:text-cyan focus-visible:outline-cyan"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to all projects</span>
        </Link>
      </nav>

      {/* =========================================================================
          SECTION 01 — Project Hero
          ========================================================================= */}
      <header className="rounded-3xl border border-line bg-surface-card p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div
          className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-blue/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10">
          {/* Category badges */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant="cyan">Software Engineering</Badge>
            <Badge variant="blue">LLM Tooling</Badge>
            <Badge variant="default">Code Security &amp; SAST</Badge>
            <Badge variant="default">Docker Sandbox</Badge>
          </div>

          {/* Project Title & Subtitle */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-ink">
              SecureCode AI
            </h1>
            <p className="text-lg sm:text-xl text-cyan font-medium leading-relaxed">
              AI-Assisted Python Code Engineering, Security Analysis &amp; Docker Sandbox Verification
            </p>
          </div>

          {/* Slogan pill */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-line bg-bg/80 px-4 py-2 font-mono text-xs sm:text-sm text-mute">
            <Sparkles size={15} className="text-cyan shrink-0" />
            <span className="text-ink font-semibold">
              &ldquo;Generate code. Analyze risks. Debug failures. Test solutions. Verify results.&rdquo;
            </span>
          </div>

          {/* Value proposition & full descriptive subtitle */}
          <p className="mt-4 text-sm sm:text-base text-mute leading-relaxed max-w-3xl">
            A developer-focused engineering framework that integrates LLM code synthesis with complementary
            static analyzers (Bandit, Pylint, Semgrep), containerized execution within a local unprivileged
            Docker sandbox, runtime error diagnosis with AST context, and automated Pytest test generation
            for execution- and test-backed verification.
          </p>

          {/* Metadata Grid */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-line/60 pt-6 text-xs">
            <div className="space-y-1">
              <span className="text-mute block uppercase tracking-wider font-mono text-[10px]">
                Organization
              </span>
              <span className="font-semibold text-ink">MyWebRide Technologies</span>
            </div>
            <div className="space-y-1">
              <span className="text-mute block uppercase tracking-wider font-mono text-[10px]">
                Role
              </span>
              <span className="font-semibold text-ink">AI/ML Project Intern</span>
            </div>
            <div className="space-y-1">
              <span className="text-mute block uppercase tracking-wider font-mono text-[10px]">
                Project Type
              </span>
              <span className="font-semibold text-ink">Industry Project</span>
            </div>
            <div className="space-y-1">
              <span className="text-mute block uppercase tracking-wider font-mono text-[10px]">
                Timeline
              </span>
              <span className="font-semibold text-ink">January 2026 – April 2026</span>
            </div>
          </div>

          {/* CTAs and Repository Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/prasadnikam2005/securecode-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue/20 transition hover:bg-blue/90"
            >
              <Github size={16} />
              <span>GitHub Repository</span>
            </a>
            <a
              href="https://securecode-ai-3mrnr5hapmjstxniau6u5a.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan/40 bg-cyan/10 px-5 py-2.5 text-xs sm:text-sm font-semibold text-cyan transition hover:bg-cyan/20"
            >
              <ExternalLink size={16} />
              <span>Live Application (Cloud Demo)</span>
            </a>
            <span className="text-xs font-mono text-mute sm:ml-auto">
              Public GitHub Repository
            </span>
          </div>
        </div>
      </header>

      {/* =========================================================================
          SECTION 02 — Project at a Glance
          ========================================================================= */}
      <section className="mt-14">
        <div className="flex items-center gap-2 mb-2">
          <ListFilter className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            02 · Project at a Glance
          </h2>
        </div>
        <p className="text-sm text-mute leading-relaxed max-w-3xl">
          High-level operational overview summarizing the repository test suite structure, static analysis
          tooling, sandbox isolation controls, and verification state transitions.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="text-2xl font-bold font-mono text-cyan">248 Test Items</div>
            <div className="text-xs font-semibold text-ink mt-1">Repository Test Suite</div>
            <p className="text-xs text-mute mt-2 leading-relaxed">
              239 passed unit &amp; mock tests, 8 skipped Docker integration tests, and 1 environment timeout under load. Excludes runtime-generated Pytests.
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="text-2xl font-bold font-mono text-emerald">3 SAST Tools</div>
            <div className="text-xs font-semibold text-ink mt-1">Complementary Static Analysis</div>
            <p className="text-xs text-mute mt-2 leading-relaxed">
              Bandit (AST security risks), Pylint (code quality &amp; bug patterns), and Semgrep (local pattern rules). Tool execution depends on local availability.
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="text-2xl font-bold font-mono text-blue">15 Sandbox Controls</div>
            <div className="text-xs font-semibold text-ink mt-1">Security Controls &amp; Restrictions</div>
            <p className="text-xs text-mute mt-2 leading-relaxed">
              Container networking restricted (`--network=none`), non-root UID 65534, read-only rootfs, 256MB RAM cap, 1 CPU quota, 64 PIDs limit.
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="text-2xl font-bold font-mono text-violet">6 States</div>
            <div className="text-xs font-semibold text-ink mt-1">Verification State Machine</div>
            <p className="text-xs text-mute mt-2 leading-relaxed">
              Explicit verification states based on available execution and test results; invalid or unverified fixes never replace original code.
            </p>
          </SpotlightCard>
        </div>
      </section>

      {/* =========================================================================
          SECTION 03 — The Problem
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          03 · The Problem: Risks of Unvetted AI-Generated Code
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            Large Language Models predict statistically probable token sequences based on training corpora, but they
            do not parse abstract syntax trees, guarantee execution safety, or evaluate runtime invariants.
            Treating raw AI-generated Python code as immediately trustworthy introduces tangible software engineering risks.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5">
            <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
              <AlertCircle size={16} />
              <span>Common Security Flaws</span>
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Models may synthesize insecure patterns such as unescaped SQL queries, insecure deserialization (`pickle.loads`),
              unfiltered command execution (`os.system`), weak random number generators, or hardcoded API keys.
            </p>
          </div>

          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5">
            <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
              <Bug size={16} />
              <span>Unresolved &amp; Mismatched Dependencies</span>
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              LLMs frequently confuse Python module import names with PyPI distribution package names
              (e.g., importing <code className="text-ink">cv2</code> when the package is <code className="text-ink">opencv-python</code>),
              or attempt to import non-standard packages without checking environment availability.
            </p>
          </div>

          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5">
            <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
              <XCircle size={16} />
              <span>Runtime &amp; Edge-Case Breakdowns</span>
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Syntactically valid code often fails upon real execution: unhandled `ZeroDivisionError`,
              `IndexError` on empty collections, unhandled `NoneType` attribute lookups, or unconstrained loops.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
              <Lock size={16} />
              <span>Host Execution Hazards</span>
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Executing unvetted code directly on a bare developer workstation risks file overwrites,
              accidental network socket creation, environment variable inspection, or runaway resource consumption.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
              <RefreshCw size={16} />
              <span>Superficial &amp; Ambiguous Fixes</span>
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              When prompted to fix an error, models frequently produce patches that silence exceptions
              (e.g., bare `except: pass` or returning default `0.0` on invalid inputs) without satisfying original contract intent.
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
              <ShieldAlert size={16} />
              <span>Absence of Empirical Evidence</span>
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Standard coding assistants declare generated snippets &ldquo;ready&rdquo; without executing static analysis,
              checking syntax with an AST compiler, or running an automated test suite against the output.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 04 — The Solution
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          04 · The Solution: Multi-Tier Verification &amp; Sandbox Execution
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            SecureCode AI implements an engineering workflow that treats generated code as untrusted input.
            Instead of presenting unvetted code directly to developers, the framework routes code through
            AST syntax validation, static security and quality analyzers, local containerized execution,
            and automated test suite generation.
          </p>
          <p>
            When static analysis or execution identifies issues, diagnostic tracebacks and finding messages are
            passed to the LLM for targeted remediation. Generated fixes are re-analyzed and tested; fixes that
            fail or introduce ambiguous boundary behavior are rejected rather than replacing working code.
          </p>
        </div>

        {/* Operational Scope Notice */}
        <div className="mt-6 rounded-2xl border border-cyan/20 bg-cyan/5 p-5 flex items-start gap-3">
          <Info size={18} className="text-cyan shrink-0 mt-0.5" />
          <div className="text-xs text-mute leading-relaxed space-y-1">
            <span className="font-semibold text-ink block">Operational Scope Notice</span>
            <span>
              SecureCode AI was engineered and evaluated as a <strong>local, single-user developer tool and demonstration framework</strong>.
              It demonstrates container isolation and testing patterns for local workstations and controlled CI environments.
              It is an engineering demonstration, not a certified production security platform or multi-tenant cloud execution SaaS.
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05 — My Role & Contributions
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          05 · My Role &amp; Contributions
        </h2>
        <p className="mt-2 text-sm text-ink font-medium">
          Independently developed application modules within the MyWebRide Technologies industry project team.
        </p>
        <p className="mt-2 text-xs text-mute leading-relaxed">
          Technical contributions focused on Python application architecture, LLM API client integration,
          AST-based code analysis, static analyzer orchestration, Docker sandbox configuration,
          automated Pytest generation, and Streamlit user interface development.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Sparkles size={18} className="text-cyan" />
              <h3 className="text-sm font-semibold text-ink">1. Python Application &amp; LLM Integration</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented <code className="text-ink">modules/llm_core.py</code> integrating the Groq Cloud API with timeout and exponential backoff.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Structured prompts using <code className="text-ink">&lt;untrusted_data&gt;</code> delimiters to isolate untrusted error tracebacks and code inputs.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented post-generation markdown code block stripping and pre-execution AST syntax verification.</span>
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <ShieldCheck size={18} className="text-emerald" />
              <h3 className="text-sm font-semibold text-ink">2. Static Analysis Tool Integration</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Developed <code className="text-ink">modules/static_analysis.py</code> orchestrating Bandit, Pylint, and optional local Semgrep scans.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Normalized diverse analyzer outputs into structured JSON finding records with severity and line information.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Supported structured execution statuses (<code className="text-ink">success</code>, <code className="text-ink">partial</code>, <code className="text-ink">error</code>, <code className="text-ink">skipped</code>).</span>
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Box size={18} className="text-blue" />
              <h3 className="text-sm font-semibold text-ink">3. Docker Sandbox Integration &amp; Controls</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Configured <code className="text-ink">Dockerfile.sandbox</code> using Debian Bookworm and non-root user UID <code className="text-ink">65534:65534</code>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented 15 container isolation flags in <code className="text-ink">utils/sandbox.py</code> (no networking, read-only rootfs, resource caps).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented fail-closed Docker preflight checks and symlink-safe file staging using <code className="text-ink">O_NOFOLLOW</code>.</span>
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Bug size={18} className="text-rose-400" />
              <h3 className="text-sm font-semibold text-ink">4. Debugging &amp; Verification State Machine</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Built 6-state verification state machine in <code className="text-ink">modules/debugger.py</code> tracking fix lifecycle transitions.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Extracted runtime tracebacks and relevant source lines to construct focused LLM debugging prompts.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Ensured unverified or ambiguous candidate fixes are flagged and not applied as confirmed solutions.</span>
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <CheckSquare size={18} className="text-violet" />
              <h3 className="text-sm font-semibold text-ink">5. Automated Pytest Generation &amp; Testing</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Developed <code className="text-ink">modules/test_generator.py</code> prompting the LLM for standard, boundary, and error tests.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Validated synthesized test suites with <code className="text-ink">ast.parse</code> prior to sandbox execution.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented containerized Pytest execution under a 30-second bounded timeout with assertion summary parsing.</span>
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <FileCode size={18} className="text-cyan" />
              <h3 className="text-sm font-semibold text-ink">6. AST Dependency Intelligence &amp; OCR Input</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Developed <code className="text-ink">utils/dependency_manager.py</code> parsing imports via AST against Python standard library records.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented dictionary-based translation mapping common import names to PyPI packages (<code className="text-ink">PIL</code> &rarr; <code className="text-ink">Pillow</code>, etc.).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Integrated Pillow image preprocessing and Tesseract OCR spatial layout parsing in <code className="text-ink">utils/image_processor.py</code>.</span>
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card md:col-span-2">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Terminal size={18} className="text-emerald" />
              <h3 className="text-sm font-semibold text-ink">7. Pipeline Orchestration &amp; User Interface</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Authored <code className="text-ink">modules/pipeline.py</code> coordinating state flow, skip conditions, and data handoffs across stages.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Built Streamlit interface (<code className="text-ink">app.py</code>) supporting natural language input, raw code submission, and image uploads.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Created repository test files verifying AST discovery, sandbox options, and prompt parsing under Pytest.</span>
              </li>
            </ul>
          </SpotlightCard>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06 — Core Capabilities
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          06 · Core Capabilities
        </h2>
        <p className="mt-2 text-sm text-mute leading-relaxed">
          Ten core technical capabilities implemented across the SecureCode AI architecture:
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="rounded-xl border border-line bg-surface p-4">
            <Code2 size={18} className="text-cyan mb-2" />
            <h4 className="text-xs font-semibold text-ink">Natural Code Synthesis</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Generates modular Python code from natural language prompts using Groq API LLM integration.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <Camera size={18} className="text-violet mb-2" />
            <h4 className="text-xs font-semibold text-ink">Multimodal OCR Input</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Extracts code from uploaded image screenshots with bounding box and indentation parsing.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <ShieldCheck size={18} className="text-emerald mb-2" />
            <h4 className="text-xs font-semibold text-ink">Multi-Tool SAST</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Orchestrates Bandit, Pylint, and Semgrep to detect static security risks and quality issues.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <RefreshCw size={18} className="text-blue mb-2" />
            <h4 className="text-xs font-semibold text-ink">Remediation Feedback</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Supplies static analysis finding details to the LLM for targeted fix suggestions and re-analysis.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <FileCode size={18} className="text-amber-400 mb-2" />
            <h4 className="text-xs font-semibold text-ink">AST Import Discovery</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Traverses Python AST to categorize imports and map known module names to PyPI packages.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <Box size={18} className="text-rose-400 mb-2" />
            <h4 className="text-xs font-semibold text-ink">Docker Isolation</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Executes code inside a local non-root container with networking disabled and cgroup resource caps.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <Bug size={18} className="text-cyan mb-2" />
            <h4 className="text-xs font-semibold text-ink">Traceback Diagnosis</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Captures runtime tracebacks to supply targeted error context for AI-assisted debugging.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <CheckSquare size={18} className="text-emerald mb-2" />
            <h4 className="text-xs font-semibold text-ink">Automated Pytests</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Synthesizes unit tests for standard behaviors, boundary values, and exception cases.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <Lock size={18} className="text-blue mb-2" />
            <h4 className="text-xs font-semibold text-ink">Verification States</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Classifies verification status based on available test runs; rejects unverified patches.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <FileText size={18} className="text-violet mb-2" />
            <h4 className="text-xs font-semibold text-ink">Structured Reporting</h4>
            <p className="text-[11px] text-mute mt-1 leading-normal">
              Aggregates AST metadata, SAST finding records, and test outcomes into structured JSON and UI views.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 07 — System Architecture
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="flex items-center gap-2 mb-2">
          <Layers className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            07 · System Architecture
          </h2>
        </div>
        <p className="text-sm text-mute leading-relaxed max-w-3xl">
          Visual multi-tier architecture diagram illustrating separation of concerns between user input handling,
          LLM synthesis, static code inspection, containerized execution, and test-based verification.
        </p>

        {/* Custom Responsive Architecture Diagram */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-6 overflow-hidden">
          <div className="w-full overflow-x-auto pb-2">
            <div className="min-w-[680px]">
              <div className="space-y-4 font-mono text-xs">
                {/* 1. Presentation & Input Routing Layer */}
                <div className="rounded-xl border border-cyan/30 bg-cyan/5 p-4">
                  <div className="flex items-center justify-between border-b border-cyan/20 pb-2 mb-3">
                    <span className="font-bold text-cyan text-sm flex items-center gap-2">
                      <Terminal size={15} /> 1. User Interface &amp; Input Classification
                    </span>
                    <span className="text-[10px] text-mute">Streamlit UI · `app.py` &amp; `utils/input_router.py`</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Natural Language Prompt</span>
                      <span className="text-[10px] text-mute">Text description of feature/function</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Raw Python Source</span>
                      <span className="text-[10px] text-mute">Directly submitted code snippet</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Code Screenshot</span>
                      <span className="text-[10px] text-mute">Pillow &amp; Tesseract OCR extraction</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center -my-2">
                  <ChevronDown className="text-cyan" size={20} />
                </div>

                {/* 2. Orchestration & LLM Synthesis Layer */}
                <div className="rounded-xl border border-blue/30 bg-blue/5 p-4">
                  <div className="flex items-center justify-between border-b border-blue/20 pb-2 mb-3">
                    <span className="font-bold text-blue text-sm flex items-center gap-2">
                      <Cpu size={15} /> 2. Pipeline Orchestration &amp; LLM Synthesis
                    </span>
                    <span className="text-[10px] text-mute">`modules/pipeline.py` &amp; `modules/llm_core.py`</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Groq Cloud Client</span>
                      <span className="text-[10px] text-mute">openai/gpt-oss-120b</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Delimiter Boundary</span>
                      <span className="text-[10px] text-mute">&lt;untrusted_data&gt; tags</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">AST Syntax Gate</span>
                      <span className="text-[10px] text-mute">`ast.parse` syntax verification</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center -my-2">
                  <ChevronDown className="text-cyan" size={20} />
                </div>

                {/* 3. Static Security & Dependency Inspection Layer */}
                <div className="rounded-xl border border-emerald/30 bg-emerald/5 p-4">
                  <div className="flex items-center justify-between border-b border-emerald/20 pb-2 mb-3">
                    <span className="font-bold text-emerald text-sm flex items-center gap-2">
                      <ShieldCheck size={15} /> 3. Static Analysis &amp; Dependency Inspection
                    </span>
                    <span className="text-[10px] text-mute">`modules/static_analysis.py` &amp; `utils/dependency_manager.py`</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Bandit</span>
                      <span className="text-[10px] text-mute">AST security flaws</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Pylint</span>
                      <span className="text-[10px] text-mute">Quality &amp; lint warnings</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Semgrep (Optional)</span>
                      <span className="text-[10px] text-mute">Local pattern rules</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">PyPI Map</span>
                      <span className="text-[10px] text-mute">Known import mapping</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center -my-2">
                  <ChevronDown className="text-cyan" size={20} />
                </div>

                {/* 4. Execution & Hardened Docker Sandbox Layer */}
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4">
                  <div className="flex items-center justify-between border-b border-rose-500/20 pb-2 mb-3">
                    <span className="font-bold text-rose-400 text-sm flex items-center gap-2">
                      <Box size={15} /> 4. Local Container Sandbox Execution
                    </span>
                    <span className="text-[10px] text-mute">`utils/sandbox.py` &amp; `Dockerfile.sandbox`</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Network Restriction</span>
                      <span className="text-[10px] text-mute">`--network=none`</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Non-Root User</span>
                      <span className="text-[10px] text-mute">UID 65534:65534 (nobody)</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Resource Limits</span>
                      <span className="text-[10px] text-mute">256MB RAM · 1 CPU · 64 PIDs</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center -my-2">
                  <ChevronDown className="text-cyan" size={20} />
                </div>

                {/* 5. Verification & State Machine Layer */}
                <div className="rounded-xl border border-violet/30 bg-violet/5 p-4">
                  <div className="flex items-center justify-between border-b border-violet/20 pb-2 mb-3">
                    <span className="font-bold text-violet text-sm flex items-center gap-2">
                      <CheckSquare size={15} /> 5. Pytest Generation &amp; Verification States
                    </span>
                    <span className="text-[10px] text-mute">`modules/test_generator.py` &amp; `modules/debugger.py`</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Automated Pytest Generation</span>
                      <span className="text-[10px] text-mute">Standard, boundary &amp; exception test cases</span>
                    </div>
                    <div className="rounded-lg bg-surface border border-line p-2">
                      <span className="text-ink font-semibold block">Verification State Machine</span>
                      <span className="text-[10px] text-mute">Transitions based on available execution &amp; test results</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 08 — End-to-End Workflow
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="flex items-center gap-2 mb-2">
          <Workflow className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            08 · End-to-End Execution Workflow
          </h2>
        </div>
        <p className="text-sm text-mute leading-relaxed max-w-3xl">
          The pipeline coordinates 14 distinct stages with branch handling for input types, static remediation,
          runtime failure capture, and fail-closed preflight checks.
        </p>

        <div className="mt-6 space-y-2.5 font-mono text-xs">
          {[
            { step: "01", name: "Input Ingestion & Classification", desc: "Routes prompt, source code, or image through `utils/input_router.py`.", branch: "normal" },
            { step: "02", name: "OCR Extraction (If Image)", desc: "Pillow preprocessing, Tesseract OCR character extraction, and indentation reconstruction.", branch: "branch" },
            { step: "03", name: "LLM Code Synthesis (If Prompt)", desc: "Groq API synthesis with system prompt guards and markdown stripping.", branch: "branch" },
            { step: "04", name: "AST Syntax Validation", desc: "Pre-execution `ast.parse` syntax verification. Rejects malformed Python syntax before further processing.", branch: "gate" },
            { step: "05", name: "AST Dependency Inspection", desc: "Extracts imports, identifies third-party packages, and maps known import names to PyPI distributions.", branch: "normal" },
            { step: "06", name: "Multi-Tool Static Scan #1", desc: "Runs Bandit, Pylint, and optional Semgrep to detect static security risks and quality issues.", branch: "normal" },
            { step: "07", name: "Static Remediation Loop", desc: "If security findings exist, constructs structured diagnostic prompt and requests targeted LLM repair.", branch: "remediation" },
            { step: "08", name: "Multi-Tool Static Scan #2", desc: "Re-analyzes candidate fix to confirm whether reported static issues were resolved.", branch: "remediation" },
            { step: "09", name: "Docker Preflight Check", desc: "Verifies Docker engine availability. Fails closed with `sandbox_unavailable` if Docker is missing.", branch: "gate" },
            { step: "10", name: "Containerized Code Execution", desc: "Runs code inside local non-root container with 10s timeout, 256MB RAM limit, and no network access.", branch: "sandbox" },
            { step: "11", name: "Runtime Failure Branch (If Crash)", desc: "Captures exception traceback, extracts AST context, and updates state to `suggested_failed_execution`.", branch: "failure" },
            { step: "12", name: "Automated Pytest Generation", desc: "Synthesizes unit tests asserting standard behavior, boundary inputs, and expected exceptions.", branch: "testing" },
            { step: "13", name: "Sandbox Pytest Execution", desc: "Executes test suite inside container under 30s timeout and records assertion statistics.", branch: "testing" },
            { step: "14", name: "Unified Report Compilation", desc: "Aggregates AST metadata, SAST finding tables, execution stdout, and verification state into JSON.", branch: "final" },
          ].map((item) => {
            const isFailure = item.branch === "failure";
            const isRemediation = item.branch === "remediation";
            const isGate = item.branch === "gate";

            return (
              <div
                key={item.step}
                className={`flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl border transition ${
                  isFailure
                    ? "border-rose-500/40 bg-rose-500/5 text-rose-300"
                    : isRemediation
                    ? "border-amber-500/40 bg-amber-500/5 text-amber-200"
                    : isGate
                    ? "border-cyan/40 bg-cyan/5 text-cyan"
                    : "border-line bg-surface text-ink"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-xs opacity-75">{item.step}</span>
                  <span className="font-semibold text-xs sm:text-sm">{item.name}</span>
                </div>
                <span className="text-[11px] text-mute sm:text-right mt-1 sm:mt-0 font-sans max-w-md">
                  {item.desc}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 09 — Multimodal Input & OCR
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          09 · Multimodal Input &amp; OCR Pipeline
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            When developers submit code screenshots, SecureCode AI uses Pillow for image preprocessing
            and Tesseract OCR for text extraction, with spatial layout analysis to approximate Python indentation.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-6">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 font-mono text-xs">
            <div className="rounded-xl border border-line bg-surface p-3 text-center">
              <span className="text-cyan font-bold block mb-1">1. Classification</span>
              <span className="text-[11px] text-mute">Identifies image upload MIME type</span>
            </div>
            <div className="rounded-xl border border-line bg-surface p-3 text-center">
              <span className="text-cyan font-bold block mb-1">2. Preprocessing</span>
              <span className="text-[11px] text-mute">Grayscale, Otsu thresholding, contrast</span>
            </div>
            <div className="rounded-xl border border-line bg-surface p-3 text-center">
              <span className="text-cyan font-bold block mb-1">3. Tesseract OCR</span>
              <span className="text-[11px] text-mute">`image_to_data` character &amp; block parsing</span>
            </div>
            <div className="rounded-xl border border-line bg-surface p-3 text-center">
              <span className="text-cyan font-bold block mb-1">4. Indentation</span>
              <span className="text-[11px] text-mute">Spatial coordinate indentation estimation</span>
            </div>
            <div className="rounded-xl border border-emerald/40 bg-emerald/5 p-3 text-center">
              <span className="text-emerald font-bold block mb-1">5. AST Gating</span>
              <span className="text-[11px] text-mute">`ast.parse` syntax validation check</span>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs text-amber-300 leading-relaxed">
            <span className="font-semibold block mb-1">OCR Limitations &amp; Review Safeguard:</span>
            OCR engines frequently introduce character ambiguities (e.g., confusing <code className="text-white">O</code> with <code className="text-white">0</code>,
            or <code className="text-white">l</code> with <code className="text-white">1</code>). SecureCode AI flags candidate extractions with a confidence
            estimate and requires user review of extracted source code before downstream execution.
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 10 — LLM Engineering & Code Synthesis
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          10 · LLM Engineering &amp; Prompt Architecture
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            SecureCode AI integrates with the Groq Cloud API, configured with the <code className="text-ink">openai/gpt-oss-120b</code> model.
            The integration applies structured prompt engineering and defensive output validation without assuming that LLM output is inherently safe.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <h4 className="text-sm font-semibold text-ink flex items-center gap-2">
              <Lock size={16} className="text-cyan" /> Input Separation with Delimiters
            </h4>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Untrusted user inputs, error tracebacks, and external code snippets are wrapped inside
              explicit <code className="text-ink">&lt;untrusted_data&gt;</code> tags. System instructions direct the model
              to treat enclosed strings as data rather than operational instructions.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h4 className="text-sm font-semibold text-ink flex items-center gap-2">
              <RefreshCw size={16} className="text-cyan" /> Timeouts &amp; Exponential Backoff
            </h4>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              API requests are wrapped with a 30-second timeout and retry logic with jittered exponential
              backoff to handle rate limits (HTTP 429) and transient network disconnects gracefully.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h4 className="text-sm font-semibold text-ink flex items-center gap-2">
              <FileCode size={16} className="text-cyan" /> Deterministic Output Extraction
            </h4>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Responses are stripped of conversational preamble and markdown formatting fences (<code className="text-ink">```python</code>).
              The extracted string is immediately passed to <code className="text-ink">ast.parse</code> to verify valid Python syntax.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h4 className="text-sm font-semibold text-ink flex items-center gap-2">
              <ShieldAlert size={16} className="text-cyan" /> Bounded Remediation Prompts
            </h4>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Fix prompts supply specific line numbers and finding descriptions rather than asking for general rewrites.
              Candidate fixes that fail subsequent static analysis passes are discarded.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 11 — Dependency Intelligence
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          11 · AST Dependency Intelligence &amp; PyPI Mapping
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            SecureCode AI uses Python&rsquo;s native <code className="text-ink">ast</code> module to inspect import statements
            by traversing <code className="text-ink">ast.Import</code> and <code className="text-ink">ast.ImportFrom</code> nodes.
            It compares imports against Python standard library records and maps known import aliases to canonical PyPI distribution names.
          </p>
        </div>

        {/* PyPI Mapping Table */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card overflow-hidden">
          <div className="p-4 border-b border-line">
            <h4 className="text-xs font-semibold text-ink uppercase tracking-wider font-mono">
              Module-to-PyPI Distribution Mapping Examples
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-surface border-b border-line text-mute">
                <tr>
                  <th className="py-2.5 px-4">Imported Module Name</th>
                  <th className="py-2.5 px-4">Canonical PyPI Package</th>
                  <th className="py-2.5 px-4">Category</th>
                  <th className="py-2.5 px-4">Container Availability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-ink">
                <tr>
                  <td className="py-2.5 px-4 text-cyan font-bold">PIL</td>
                  <td className="py-2.5 px-4">Pillow</td>
                  <td className="py-2.5 px-4 text-mute font-sans">Computer Vision</td>
                  <td className="py-2.5 px-4 text-amber-400 font-sans">Requires Host Pre-install</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-cyan font-bold">cv2</td>
                  <td className="py-2.5 px-4">opencv-python</td>
                  <td className="py-2.5 px-4 text-mute font-sans">Image Processing</td>
                  <td className="py-2.5 px-4 text-amber-400 font-sans">Requires Host Pre-install</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-cyan font-bold">yaml</td>
                  <td className="py-2.5 px-4">PyYAML</td>
                  <td className="py-2.5 px-4 text-mute font-sans">Configuration</td>
                  <td className="py-2.5 px-4 text-amber-400 font-sans">Requires Host Pre-install</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-cyan font-bold">sklearn</td>
                  <td className="py-2.5 px-4">scikit-learn</td>
                  <td className="py-2.5 px-4 text-mute font-sans">Machine Learning</td>
                  <td className="py-2.5 px-4 text-amber-400 font-sans">Requires Host Pre-install</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-cyan font-bold">bs4</td>
                  <td className="py-2.5 px-4">beautifulsoup4</td>
                  <td className="py-2.5 px-4 text-mute font-sans">HTML Parsing</td>
                  <td className="py-2.5 px-4 text-amber-400 font-sans">Requires Host Pre-install</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-3 bg-surface text-[11px] text-mute border-t border-line">
            <strong>Detection Limitations:</strong> AST inspection evaluates static import statements only. It cannot detect dynamic imports
            constructed via <code className="text-ink">__import__()</code>, <code className="text-ink">importlib.import_module()</code>,
            or environment-specific dynamic loading. Policy modes: <code className="text-ink">strict</code>, <code className="text-ink">fallback</code>, and <code className="text-ink">install</code>.
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 12 — Static Analysis & Remediation
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          12 · Complementary Static Analysis &amp; Remediation
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            SecureCode AI orchestrates three separate static analysis tools, treating them as complementary lenses
            rather than a single unified engine. Each tool addresses a different dimension of code quality and security:
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="text-sm font-semibold text-emerald flex items-center gap-2">
              <ShieldCheck size={16} /> Bandit (AST Security)
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Scans the Python AST for known security weaknesses: hardcoded credentials, command injection via `subprocess`,
              unsafe deserialization (`pickle`), weak cryptographic hashes, and permissive file modes.
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="text-sm font-semibold text-blue flex items-center gap-2">
              <FileCode size={16} /> Pylint (Quality &amp; Bugs)
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Identifies syntax issues, undefined variables, unused imports, unreachable blocks, and adherence
              to standard Python style conventions.
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-5 bg-surface-card">
            <div className="text-sm font-semibold text-violet flex items-center gap-2">
              <Sparkles size={16} /> Semgrep (Pattern Rules)
            </div>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Optional pattern matching tool for framework-specific vulnerability patterns and injection flaws.
              Runs with local rules offline; marked <code className="text-ink">skipped</code> if not installed in the environment.
            </p>
          </SpotlightCard>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
          <div className="text-xs font-semibold text-ink uppercase tracking-wider font-mono mb-3">
            Closed-Loop Remediation Sequence
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink">
            <span className="rounded-lg bg-surface-card px-3 py-1.5 border border-line">Initial Code</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-surface-card px-3 py-1.5 border border-line">Scan #1 (Findings)</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-surface-card px-3 py-1.5 border border-line">LLM Diagnostic Patch</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-surface-card px-3 py-1.5 border border-line">Scan #2 (Re-analysis)</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-emerald/10 text-emerald border border-emerald/30 px-3 py-1.5 font-bold">
              Status: Verified Fix or Retained Original
            </span>
          </div>
          <p className="mt-3 text-[11px] text-mute font-sans">
            Static analysis tools do not guarantee the absence of all vulnerabilities or logic flaws.
            They identify matching static patterns; candidate fixes that fail the second scan are discarded.
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 13 — Docker Sandbox & Security Architecture
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="flex items-center gap-2 mb-2">
          <Box className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            13 · 15 Sandbox Security Controls and Restrictions
          </h2>
        </div>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            When executed locally with a running Docker daemon, code is placed inside an isolated container
            built from <code className="text-ink">Dockerfile.sandbox</code>. The sandbox configuration applies 15 specific
            security controls and restrictions designed to reduce the risk of host system contamination:
          </p>
        </div>

        {/* Visual Trust Boundary Diagram */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-6">
          <div className="text-xs font-semibold text-ink uppercase tracking-wider font-mono mb-4">
            Visual Trust Boundary Architecture
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono text-xs">
            {/* Host Environment */}
            <div className="rounded-xl border border-cyan/40 bg-cyan/5 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-cyan/20 pb-2">
                <span className="font-bold text-cyan flex items-center gap-2">
                  <Server size={15} /> Host Machine (Trusted)
                </span>
                <span className="text-[10px] text-mute">Developer Workstation / CI Runner</span>
              </div>
              <ul className="space-y-1.5 text-mute text-[11px]">
                <li className="flex items-center gap-2 text-ink">
                  <Check size={12} className="text-cyan" />
                  <span>Maintains <code className="text-cyan">GROQ_API_KEY</code> &amp; system secrets</span>
                </li>
                <li className="flex items-center gap-2 text-ink">
                  <Check size={12} className="text-cyan" />
                  <span>Runs Streamlit UI &amp; pipeline coordination</span>
                </li>
                <li className="flex items-center gap-2 text-ink">
                  <Check size={12} className="text-cyan" />
                  <span>Stages code files with <code className="text-cyan">O_NOFOLLOW</code> symlink check</span>
                </li>
              </ul>
            </div>

            {/* Container Environment */}
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/5 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-rose-500/20 pb-2">
                <span className="font-bold text-rose-400 flex items-center gap-2">
                  <Box size={15} /> Container Sandbox (Restricted)
                </span>
                <span className="text-[10px] text-mute">UID 65534:65534 (nobody:nogroup)</span>
              </div>
              <ul className="space-y-1.5 text-mute text-[11px]">
                <li className="flex items-center gap-2 text-rose-300">
                  <XCircle size={12} className="text-rose-400" />
                  <span><strong>External Networking Restricted</strong> (`--network=none`)</span>
                </li>
                <li className="flex items-center gap-2 text-rose-300">
                  <XCircle size={12} className="text-rose-400" />
                  <span><strong>Read-Only Root Filesystem</strong> (`--read-only`)</span>
                </li>
                <li className="flex items-center gap-2 text-rose-300">
                  <XCircle size={12} className="text-rose-400" />
                  <span><strong>Secrets Excluded</strong>: Host API keys never mounted</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 15 Docker Sandbox Controls Table */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card overflow-hidden">
          <div className="p-4 border-b border-line">
            <h4 className="text-xs font-semibold text-ink uppercase tracking-wider font-mono">
              The 15 Sandbox Security Controls and Restrictions
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-surface border-b border-line text-mute">
                <tr>
                  <th className="py-2.5 px-4">#</th>
                  <th className="py-2.5 px-4">Control / Parameter</th>
                  <th className="py-2.5 px-4">Configured Value</th>
                  <th className="py-2.5 px-4">Technical Objective</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-ink">
                <tr>
                  <td className="py-2 px-4 text-cyan">01</td>
                  <td className="py-2 px-4 font-bold">Network restriction</td>
                  <td className="py-2 px-4 text-emerald">--network=none</td>
                  <td className="py-2 px-4 text-mute font-sans">Container external networking restricted using `--network=none`; blocks socket creation and data exfiltration.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">02</td>
                  <td className="py-2 px-4 font-bold">Read-only root filesystem</td>
                  <td className="py-2 px-4 text-emerald">--read-only</td>
                  <td className="py-2 px-4 text-mute font-sans">Prevents container filesystem modifications or binary persistence.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">03</td>
                  <td className="py-2 px-4 font-bold">Non-root user</td>
                  <td className="py-2 px-4 text-emerald">--user 65534:65534</td>
                  <td className="py-2 px-4 text-mute font-sans">Runs the container as a non-root user with restricted privileges (`nobody:nogroup`).</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">04</td>
                  <td className="py-2 px-4 font-bold">Dropped Linux capabilities</td>
                  <td className="py-2 px-4 text-emerald">--cap-drop=ALL</td>
                  <td className="py-2 px-4 text-mute font-sans">Drops all standard kernel capabilities to restrict privileged operations.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">05</td>
                  <td className="py-2 px-4 font-bold">No-new-privileges</td>
                  <td className="py-2 px-4 text-emerald">no-new-privileges:true</td>
                  <td className="py-2 px-4 text-mute font-sans">Prevents setuid executables from gaining additional process privileges.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">06</td>
                  <td className="py-2 px-4 font-bold">Memory limit</td>
                  <td className="py-2 px-4 text-emerald">--memory=256m</td>
                  <td className="py-2 px-4 text-mute font-sans">Memory limit: 256 MB; resource limits reduce resource-exhaustion risk.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">07</td>
                  <td className="py-2 px-4 font-bold">CPU limit</td>
                  <td className="py-2 px-4 text-emerald">--cpus=1.0</td>
                  <td className="py-2 px-4 text-mute font-sans">CPU limit: 1 CPU; bounds single-core compute consumption.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">08</td>
                  <td className="py-2 px-4 font-bold">Process limit</td>
                  <td className="py-2 px-4 text-emerald">--pids-limit=64</td>
                  <td className="py-2 px-4 text-mute font-sans">Process limit: 64; process limits reduce process-exhaustion risk.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">09</td>
                  <td className="py-2 px-4 font-bold">Restricted tmpfs</td>
                  <td className="py-2 px-4 text-emerald">/tmp:noexec,nosuid,size=64m</td>
                  <td className="py-2 px-4 text-mute font-sans">Provides ephemeral scratchpad with binary execution explicitly disabled.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">10</td>
                  <td className="py-2 px-4 font-bold">Python execution timeout</td>
                  <td className="py-2 px-4 text-emerald">10 seconds</td>
                  <td className="py-2 px-4 text-mute font-sans">Terminates standalone Python execution if it exceeds the 10-second budget.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">11</td>
                  <td className="py-2 px-4 font-bold">Pytest timeout</td>
                  <td className="py-2 px-4 text-emerald">30 seconds</td>
                  <td className="py-2 px-4 text-mute font-sans">Bounds containerized Pytest test suite execution to 30 seconds.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">12</td>
                  <td className="py-2 px-4 font-bold">Output limit</td>
                  <td className="py-2 px-4 text-emerald">65,536 bytes</td>
                  <td className="py-2 px-4 text-mute font-sans">Caps stdout and stderr capture buffers to protect host memory.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">13</td>
                  <td className="py-2 px-4 font-bold">Symlink-safe file staging</td>
                  <td className="py-2 px-4 text-emerald">O_NOFOLLOW staging flags</td>
                  <td className="py-2 px-4 text-mute font-sans">Mitigates symlink-related staging risks during host file preparation.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">14</td>
                  <td className="py-2 px-4 font-bold">Secrets exclusion</td>
                  <td className="py-2 px-4 text-emerald">GROQ_API_KEY omitted</td>
                  <td className="py-2 px-4 text-mute font-sans">Application secrets and host API keys are excluded from the execution environment.</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-cyan">15</td>
                  <td className="py-2 px-4 font-bold">Fail-closed Docker preflight</td>
                  <td className="py-2 px-4 text-emerald">Preflight validation</td>
                  <td className="py-2 px-4 text-mute font-sans">Fails closed immediately if Docker daemon is unreachable; does not fall back to host execution.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-3 bg-surface text-[11px] text-mute border-t border-line">
            <strong>Security Boundary Notice:</strong> Docker isolation and resource restrictions reduce execution risks, but they do not constitute
            an unbreakable security boundary or formal security certification. Kernel vulnerabilities or misconfigurations can theoretically weaken container isolation.
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 14 — Debugging & Verification State Machine
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          14 · Debugging &amp; Verification State Machine
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            SecureCode AI implements a 6-state verification state machine in <code className="text-ink">modules/debugger.py</code>.
            The terminal state <code className="text-emerald">verified_by_execution</code> means the code passed the application&rsquo;s available execution
            and test checks. It does not mean mathematical proof, complete correctness, or guaranteed production safety.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
          <div className="rounded-xl border border-line bg-surface p-4">
            <span className="text-mute block text-[10px]">STATE 1</span>
            <span className="text-ink font-bold block mt-1">suggested_unverified</span>
            <p className="mt-2 text-mute text-[11px] font-sans leading-normal">
              A patch has been proposed by the LLM, but has not yet undergone container execution or unit test checks.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4">
            <span className="text-rose-400 block text-[10px]">STATE 2</span>
            <span className="text-rose-300 font-bold block mt-1">suggested_failed_execution</span>
            <p className="mt-2 text-mute text-[11px] font-sans leading-normal">
              The proposed patch failed during initial execution (threw an uncaught runtime exception or syntax error).
            </p>
          </div>

          <div className="rounded-xl border border-blue/30 bg-blue/5 p-4">
            <span className="text-blue block text-[10px]">STATE 3</span>
            <span className="text-blue font-bold block mt-1">executed_pending_tests</span>
            <p className="mt-2 text-mute text-[11px] font-sans leading-normal">
              Code executed cleanly without raising exceptions, but generated unit test assertions have not yet been evaluated.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
            <span className="text-amber-400 block text-[10px]">STATE 4</span>
            <span className="text-amber-300 font-bold block mt-1">executed_ambiguous_unverified</span>
            <p className="mt-2 text-mute text-[11px] font-sans leading-normal">
              Code runs, but modifies boundary handling (e.g., returning default 0.0 on empty inputs) without explicit contract confirmation.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-4">
            <span className="text-rose-400 block text-[10px]">STATE 5</span>
            <span className="text-rose-300 font-bold block mt-1">executed_failed_tests</span>
            <p className="mt-2 text-mute text-[11px] font-sans leading-normal">
              Code ran without crashing, but one or more assertions in the generated Pytest suite failed.
            </p>
          </div>

          <div className="rounded-xl border border-emerald/40 bg-emerald/5 p-4">
            <span className="text-emerald block text-[10px]">STATE 6</span>
            <span className="text-emerald font-bold block mt-1">verified_by_execution</span>
            <p className="mt-2 text-mute text-[11px] font-sans leading-normal">
              Code executed cleanly and all generated Pytest assertions passed during the verification run.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 15 — Automated Testing & Quality
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          15 · Automated Testing &amp; Test Suite Results
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            Testing within SecureCode AI operates on two distinct levels: the <strong>repository test suite</strong> used to validate
            application modules during development and CI, and the <strong>runtime-generated Pytest test suites</strong> synthesized
            dynamically by the LLM to verify synthesized Python code.
          </p>
        </div>

        {/* Test Suite Results Breakdown */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-6">
          <div className="flex items-center justify-between border-b border-line pb-4 mb-4">
            <div>
              <h4 className="text-sm font-semibold text-ink">Repository Test Suite Session Results</h4>
              <p className="text-xs text-mute font-mono mt-0.5">Reported from local pytest test session (Python 3.12.4, pytest 9.0.3)</p>
            </div>
            <Badge variant="cyan">248 Collected Items</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-center">
            <div className="rounded-xl border border-emerald/30 bg-emerald/5 p-4">
              <span className="text-2xl font-bold text-emerald">239</span>
              <span className="text-xs text-ink block mt-1 font-semibold">Passed Unit &amp; Mock Tests</span>
              <span className="text-[10px] text-mute font-sans block mt-1">
                Unit and mock tests covering AST parsing, OCR preprocessing, and pipeline routing.
              </span>
            </div>

            <div className="rounded-xl border border-line bg-surface p-4">
              <span className="text-2xl font-bold text-cyan">8</span>
              <span className="text-xs text-ink block mt-1 font-semibold">Skipped Integration Tests</span>
              <span className="text-[10px] text-mute font-sans block mt-1">
                `@pytest.mark.docker` integration tests skipped in sessions without an active local Docker daemon.
              </span>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
              <span className="text-2xl font-bold text-amber-400">1</span>
              <span className="text-xs text-ink block mt-1 font-semibold">Subprocess Timeout</span>
              <span className="text-[10px] text-mute font-sans block mt-1">
                `test_llm_core.py` Windows subprocess startup latency exceeded the strict 10s budget under high system load.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 16 — Engineering Decisions & Trade-offs
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          16 · Key Engineering Decisions &amp; Trade-offs
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            Designing developer security tooling requires practical compromises between safety, developer experience,
            and execution latency:
          </p>
        </div>

        <div className="mt-6 space-y-4 text-xs font-mono">
          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center justify-between text-ink font-bold text-sm mb-2">
              <span>Decision: Local Container Sandbox vs. In-Process Python Exec</span>
              <span className="text-cyan text-xs">Isolation Over Startup Latency</span>
            </div>
            <p className="text-mute font-sans text-xs leading-relaxed">
              <strong>Rationale:</strong> In-process sandboxing (`exec` or RestrictedPython) is susceptible to Python bytecode
              manipulation and namespace escapes. Local containerization provides kernel-level namespace separation and resource
              controls despite the small container startup overhead.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center justify-between text-ink font-bold text-sm mb-2">
              <span>Decision: Fail-Closed Preflight vs. Insecure Permissive Fallback</span>
              <span className="text-cyan text-xs">Safety Over Silent Execution</span>
            </div>
            <p className="text-mute font-sans text-xs leading-relaxed">
              <strong>Rationale:</strong> When the Docker daemon is unavailable, the system reports `sandbox_unavailable`
              and refuses to execute untrusted code on the bare host system. It deliberately does not fall back to unisolated host execution.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center justify-between text-ink font-bold text-sm mb-2">
              <span>Decision: AST Traversal vs. Regular Expressions for Imports</span>
              <span className="text-cyan text-xs">AST-based syntax validation for valid Python syntax</span>
            </div>
            <p className="text-mute font-sans text-xs leading-relaxed">
              <strong>Rationale:</strong> Regex matching on import statements often breaks on comments, multi-line blocks,
              or conditional statements. Traversing the Python AST ensures reliable identification of static import statements.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center justify-between text-ink font-bold text-sm mb-2">
              <span>Decision: Local Offline SAST vs. Remote Cloud Security APIs</span>
              <span className="text-cyan text-xs">Privacy &amp; Offline Capability</span>
            </div>
            <p className="text-mute font-sans text-xs leading-relaxed">
              <strong>Rationale:</strong> Bandit and Pylint execute locally without transmitting source code to third-party
              security platforms during analysis passes.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center justify-between text-ink font-bold text-sm mb-2">
              <span>Decision: Explicit Verification States vs. Presumed Fix Validity</span>
              <span className="text-cyan text-xs">Explicit verification states and reported limitations</span>
            </div>
            <p className="text-mute font-sans text-xs leading-relaxed">
              <strong>Rationale:</strong> Rather than assuming an LLM-suggested fix works, the system preserves distinct states
              and retains original code unless candidate fixes pass static and execution checks.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center justify-between text-ink font-bold text-sm mb-2">
              <span>Decision: Local Developer Scope vs. Multi-Tenant Cloud Architecture</span>
              <span className="text-cyan text-xs">Focused Engineering Domain</span>
            </div>
            <p className="text-mute font-sans text-xs leading-relaxed">
              <strong>Rationale:</strong> Multi-tenant cloud execution requires hypervisor-level isolation (e.g., Firecracker microVMs).
              SecureCode AI deliberately focuses on local single-developer workflows.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 17 — Validation, Deployment & Explicit Limitations
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          17 · Validation, Deployment Environments &amp; Limitations
        </h2>

        {/* Subsection A: CI Pipeline */}
        <div className="mt-4 space-y-3">
          <h3 className="text-sm font-semibold text-ink">A. Continuous Integration (CI) Workflow</h3>
          <p className="text-xs text-mute leading-relaxed font-sans">
            The repository includes a GitHub Actions CI workflow (<code className="text-ink">.github/workflows/ci.yml</code>) that
            runs on commits to main branches. The workflow runs <code className="text-ink">py_compile</code> across all modules,
            executes the non-Docker test suite with <code className="text-ink">pytest -m "not docker"</code>, and runs a Bandit security scan.
          </p>
        </div>

        {/* Subsection B: Local vs Cloud Comparison Table */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card overflow-hidden">
          <div className="p-4 border-b border-line">
            <h4 className="text-xs font-semibold text-ink uppercase tracking-wider font-mono">
              B. Deployment Environment Comparison: Local Workstation vs. Streamlit Cloud
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-surface border-b border-line text-mute">
                <tr>
                  <th className="py-2.5 px-4">Feature / Capability</th>
                  <th className="py-2.5 px-4">Local Environment (Docker Available)</th>
                  <th className="py-2.5 px-4">Streamlit Cloud Demo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-ink">
                <tr>
                  <td className="py-2.5 px-4 font-bold">Streamlit User Interface</td>
                  <td className="py-2.5 px-4 text-emerald">Available</td>
                  <td className="py-2.5 px-4 text-emerald">Available</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold">AST Import &amp; Dependency Analysis</td>
                  <td className="py-2.5 px-4 text-emerald">Available</td>
                  <td className="py-2.5 px-4 text-emerald">Available</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold">Static Analysis (Bandit, Pylint)</td>
                  <td className="py-2.5 px-4 text-emerald">Available</td>
                  <td className="py-2.5 px-4 text-emerald">Available</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold">Docker-Dependent Code Execution</td>
                  <td className="py-2.5 px-4 text-emerald">Available (15 security controls)</td>
                  <td className="py-2.5 px-4 text-rose-400">Unavailable (`sandbox_unavailable`)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold">Sandboxed Pytest Execution</td>
                  <td className="py-2.5 px-4 text-emerald">Available inside container</td>
                  <td className="py-2.5 px-4 text-rose-400">Unavailable (Requires Docker)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold">Host Execution Fallback</td>
                  <td className="py-2.5 px-4 text-mute">Disabled (Fail-closed design)</td>
                  <td className="py-2.5 px-4 text-mute">Disabled (Fail-closed design)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-3 bg-surface text-[11px] text-mute border-t border-line">
            <strong>Streamlit Cloud Notice:</strong> The hosted Streamlit Cloud environment does not provide a Docker daemon.
            Consequently, code execution and containerized Pytest runs return <code className="text-ink">sandbox_unavailable</code>.
            There is no host-execution fallback; the system fails closed to prevent unisolated execution.
          </div>
        </div>

        {/* Subsection C: 8 Explicit Technical Limitations */}
        <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
          <h4 className="text-xs font-semibold text-cyan uppercase tracking-wider font-mono mb-3">
            C. Explicit Technical Limitations &amp; Scope Boundaries
          </h4>
          <ol className="space-y-2 text-xs text-mute list-decimal pl-4 leading-relaxed font-sans">
            <li><strong>Docker Prerequisite:</strong> Sandboxed code execution requires a functioning local Docker daemon; execution is unavailable in cloud environments lacking Docker.</li>
            <li><strong>No Formal Proof of Correctness:</strong> Static analysis and test execution reduce defects but do not constitute mathematical proof or complete bug-freedom.</li>
            <li><strong>Static Analysis Detection Limits:</strong> Static analysis tools cannot identify complex runtime business logic flaws or zero-day vulnerabilities.</li>
            <li><strong>AST Dynamic Import Boundaries:</strong> Static AST inspection cannot resolve dynamically constructed module imports (`importlib`, `__import__`).</li>
            <li><strong>Network Isolation Impact:</strong> Because external networking is disabled (`--network=none`), code requiring runtime third-party package installation cannot run.</li>
            <li><strong>Execution Time &amp; Resource Limits:</strong> Code exceeding 10 seconds execution time or 256MB memory usage is terminated.</li>
            <li><strong>OCR Imperfections:</strong> Tesseract OCR extractions may introduce character errors; human review is required before execution.</li>
            <li><strong>Local Scope:</strong> The project is an engineering demonstration of sandbox patterns, not a certified multi-tenant cloud security platform.</li>
          </ol>
        </div>
      </section>

      {/* =========================================================================
          SECTION 18 — Technology Stack, Learning & Repository
          ========================================================================= */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          18 · Technology Stack, Learnings &amp; Repository Structure
        </h2>

        {/* Tech Stack Chips Grouped by Domain */}
        <div className="mt-6 space-y-4">
          <h3 className="text-xs font-semibold text-ink uppercase tracking-wider font-mono">
            Categorized Technology Stack
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-line bg-surface-card p-4 space-y-2">
              <span className="text-xs font-bold text-cyan block font-mono">Core Application</span>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="default">Python 3.12</Badge>
                <Badge variant="default">Streamlit</Badge>
                <Badge variant="default">ast module</Badge>
                <Badge variant="default">python-dotenv</Badge>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface-card p-4 space-y-2">
              <span className="text-xs font-bold text-blue block font-mono">LLM &amp; OCR</span>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="default">Groq Cloud API</Badge>
                <Badge variant="default">gpt-oss-120b</Badge>
                <Badge variant="default">Pillow</Badge>
                <Badge variant="default">pytesseract</Badge>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface-card p-4 space-y-2">
              <span className="text-xs font-bold text-emerald block font-mono">Static Analysis &amp; QA</span>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="default">Bandit</Badge>
                <Badge variant="default">Pylint</Badge>
                <Badge variant="default">Semgrep</Badge>
                <Badge variant="default">Pytest 9.0.3</Badge>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface-card p-4 space-y-2">
              <span className="text-xs font-bold text-violet block font-mono">Containerization &amp; CI</span>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="default">Docker</Badge>
                <Badge variant="default">Debian Bookworm</Badge>
                <Badge variant="default">GitHub Actions</Badge>
                <Badge variant="default">Linux cgroups</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Repository File Tree */}
        <div className="mt-8 rounded-2xl border border-line bg-surface-card overflow-hidden">
          <div className="p-4 border-b border-line flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Folder size={16} className="text-cyan" />
              <h4 className="text-xs font-semibold text-ink uppercase tracking-wider font-mono">
                Repository File Architecture (`mywebride-securecode`)
              </h4>
            </div>
            <span className="text-[11px] text-mute font-mono">Click folders to toggle</span>
          </div>

          <div className="p-4 font-mono text-xs space-y-2 text-ink">
            {/* Root files */}
            <div className="flex items-center gap-2 text-mute">
              <File size={14} className="text-cyan" />
              <span className="text-ink font-semibold">app.py</span>
              <span className="text-[10px] text-mute">— Streamlit web application &amp; user interface</span>
            </div>
            <div className="flex items-center gap-2 text-mute">
              <File size={14} className="text-cyan" />
              <span className="text-ink font-semibold">Dockerfile.sandbox</span>
              <span className="text-[10px] text-mute">— Minimal Bookworm container image with UID 65534 &amp; pytest 9.0.3</span>
            </div>
            <div className="flex items-center gap-2 text-mute">
              <File size={14} className="text-cyan" />
              <span className="text-ink font-semibold">requirements.txt</span>
              <span className="text-[10px] text-mute">— Application dependencies</span>
            </div>

            {/* modules/ folder */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleFolder("modules")}
                className="flex items-center gap-2 text-cyan font-bold hover:underline focus:outline-none"
              >
                {openFolders.modules ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <Folder size={14} />
                <span>modules/</span>
              </button>
              {openFolders.modules && (
                <div className="pl-6 pt-1.5 space-y-1.5 border-l border-line/60 ml-2">
                  <div className="text-mute"><span className="text-ink">pipeline.py</span> — Multi-stage stateful pipeline coordinator</div>
                  <div className="text-mute"><span className="text-ink">llm_core.py</span> — Groq API client abstraction &amp; backoff</div>
                  <div className="text-mute"><span className="text-ink">code_synthesis.py</span> — Prompt-to-code generation &amp; auto-fixing</div>
                  <div className="text-mute"><span className="text-ink">debugger.py</span> — Traceback diagnosis &amp; verification state machine</div>
                  <div className="text-mute"><span className="text-ink">dynamic_analysis.py</span> — Subprocess execution with timeout watchdog</div>
                  <div className="text-mute"><span className="text-ink">static_analysis.py</span> — Bandit, Pylint &amp; Semgrep orchestrator</div>
                  <div className="text-mute"><span className="text-ink">test_generator.py</span> — Automated Pytest suite generator</div>
                </div>
              )}
            </div>

            {/* utils/ folder */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleFolder("utils")}
                className="flex items-center gap-2 text-cyan font-bold hover:underline focus:outline-none"
              >
                {openFolders.utils ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <Folder size={14} />
                <span>utils/</span>
              </button>
              {openFolders.utils && (
                <div className="pl-6 pt-1.5 space-y-1.5 border-l border-line/60 ml-2">
                  <div className="text-mute"><span className="text-ink">input_router.py</span> — Multimodal classification (prompt / code / image)</div>
                  <div className="text-mute"><span className="text-ink">image_processor.py</span> — Pillow filters &amp; Tesseract OCR parser</div>
                  <div className="text-mute"><span className="text-ink">dependency_manager.py</span> — AST import inspection &amp; PyPI mapping</div>
                  <div className="text-mute"><span className="text-ink">dependency_policy.py</span> — Policy rules (strict / fallback / install)</div>
                  <div className="text-mute"><span className="text-ink">sandbox.py</span> — Docker container execution wrapper (15 controls)</div>
                  <div className="text-mute"><span className="text-ink">report_builder.py</span> — Structured JSON &amp; UI report generator</div>
                </div>
              )}
            </div>

            {/* tests/ folder */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleFolder("tests")}
                className="flex items-center gap-2 text-cyan font-bold hover:underline focus:outline-none"
              >
                {openFolders.tests ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <Folder size={14} />
                <span>tests/ (248 items total)</span>
              </button>
              {openFolders.tests && (
                <div className="pl-6 pt-1.5 space-y-1.5 border-l border-line/60 ml-2">
                  <div className="text-mute"><span className="text-ink">test_sandbox.py</span> — Unit &amp; container integration tests</div>
                  <div className="text-mute"><span className="text-ink">test_llm_core.py</span> — API retry, token budgeting &amp; parser tests</div>
                  <div className="text-mute"><span className="text-ink">test_static_analysis.py</span> — SAST parsing &amp; severity triage tests</div>
                  <div className="text-mute"><span className="text-ink">test_dependency_manager.py</span> — AST traversal &amp; PyPI lookup tests</div>
                  <div className="text-mute"><span className="text-ink">test_image_processor.py</span> — OCR preprocessing &amp; bounding box tests</div>
                  <div className="text-mute"><span className="text-ink">test_debugger.py</span> — Verification state machine transition tests</div>
                </div>
              )}
            </div>

            {/* docs/ folder */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleFolder("docs")}
                className="flex items-center gap-2 text-cyan font-bold hover:underline focus:outline-none"
              >
                {openFolders.docs ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <Folder size={14} />
                <span>docs/</span>
              </button>
              {openFolders.docs && (
                <div className="pl-6 pt-1.5 space-y-1.5 border-l border-line/60 ml-2">
                  <div className="text-mute"><span className="text-ink">ARCHITECTURE.md</span> — System architecture &amp; module design</div>
                  <div className="text-mute"><span className="text-ink">SECURITY.md</span> — Threat model, isolation controls &amp; boundaries</div>
                  <div className="text-mute"><span className="text-ink">DEMO_GUIDE.md</span> — Walkthrough scripts &amp; verification examples</div>
                </div>
              )}
            </div>

            {/* .github/ folder */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleFolder("github")}
                className="flex items-center gap-2 text-cyan font-bold hover:underline focus:outline-none"
              >
                {openFolders.github ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                <Folder size={14} />
                <span>.github/workflows/</span>
              </button>
              {openFolders.github && (
                <div className="pl-6 pt-1.5 space-y-1.5 border-l border-line/60 ml-2">
                  <div className="text-mute"><span className="text-ink">ci.yml</span> — GitHub Actions: py_compile, Pytest non-docker &amp; Bandit scan</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Key Engineering Learnings Summary */}
        <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
          <h4 className="text-xs font-semibold text-cyan uppercase tracking-wider font-mono mb-3">
            Key Engineering Learnings
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-mute font-sans leading-relaxed">
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Modular Python architecture separating UI, pipeline coordination, and execution engines.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Applying Linux container restrictions: cgroups resource limits, read-only root filesystems, and non-root UIDs.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Static Application Security Testing (SAST) orchestration across Bandit, Pylint, and Semgrep.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Designing state machines that prevent ambiguous or unverified LLM fixes from replacing working code.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Abstract Syntax Tree (AST) analysis for import discovery and syntax safety gating.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-cyan shrink-0 mt-0.5" />
              <span>Configuring continuous integration pipelines with GitHub Actions for automated static checking.</span>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-mute transition hover:text-cyan"
          >
            <ArrowLeft size={14} />
            <span>Return to Portfolio Projects</span>
          </Link>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/prasadnikam2005/securecode-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue/90"
            >
              <Github size={14} />
              <span>View Source on GitHub</span>
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
