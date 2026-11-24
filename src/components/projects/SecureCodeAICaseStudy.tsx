import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  CheckCircle2,
  AlertTriangle,
  Server,
  FileCode,
  Sparkles,
  Workflow,
  ShieldCheck,
  ChevronRight,
  Layers,
  ArrowDown,
  Building2,
  Calendar,
  UserCheck,
  Briefcase,
  Terminal,
  Bug,
  Eye,
  Camera,
  CheckSquare,
  FileText,
  AlertCircle,
  Clock,
  Code2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function SecureCodeAICaseStudy() {
  const modulesList = [
    { name: "app.py", role: "Streamlit user interface and application entry point" },
    { name: "modules/pipeline.py", role: "Multi-stage pipeline orchestration and state coordination" },
    { name: "modules/llm_core.py", role: "LLM client abstraction and Groq API communication" },
    { name: "modules/code_synthesis.py", role: "Natural-language-to-code generation and automated fixing" },
    { name: "modules/debugger.py", role: "Runtime error analysis and LLM-assisted debugging" },
    { name: "modules/dynamic_analysis.py", role: "Controlled code execution with timeout monitoring" },
    { name: "modules/static_analysis.py", role: "Static security scanning orchestration (Bandit, Pylint, Semgrep)" },
    { name: "modules/test_generator.py", role: "Automated Pytest generation and test suite execution" },
    { name: "utils/input_router.py", role: "Input classification (natural language prompt, source code, image)" },
    { name: "utils/image_processor.py", role: "Image preprocessing and Tesseract OCR candidate code extraction" },
    { name: "utils/dependency_manager.py", role: "AST-based import inspection and dependency classification" },
    { name: "utils/dependency_policy.py", role: "Dependency handling policies and installation recommendations" },
    { name: "utils/sandbox.py", role: "Subprocess execution wrapper with configurable timeout controls" },
    { name: "utils/report_builder.py", role: "Unified structured JSON and Streamlit report compilation" },
  ];

  const executionPipeline = [
    { num: "01", title: "Input Routing", desc: "Determines whether user provided a text prompt, raw source code, or screenshot." },
    { num: "02", title: "Code Synthesis / Extraction", desc: "Generates Python code via Groq LLM, parses submitted code, or extracts text via OCR." },
    { num: "03", title: "Dependency Analysis", desc: "Inspects imports and classifies standard library vs third-party dependencies using Python AST." },
    { num: "04", title: "Multi-Tool Static Analysis", desc: "Runs Bandit, Pylint, and Semgrep to detect security vulnerabilities, bad patterns, and lint issues." },
    { num: "05", title: "Automated Remediation", desc: "Passes findings to LLM for security & quality fixing, followed by an immediate static re-analysis pass." },
    { num: "06", title: "Controlled Subprocess Execution", desc: "Executes Python code in a controlled subprocess with a strict 10-second timeout limit." },
    { num: "07", title: "Runtime Debugging (Failure Branch)", desc: "Captures tracebacks from execution failures; LLM diagnoses errors and proposes targeted fixes." },
    { num: "08", title: "Automated Pytest Generation", desc: "Synthesizes unit test suite targeting edge cases, functions, and expected behaviors." },
    { num: "09", title: "Test Suite Validation", desc: "Executes the generated Pytests within a 30-second timeout and records pass/fail assertions." },
    { num: "10", title: "Unified Reporting", desc: "Consolidates all metadata, findings, fixes, test outputs, and notes into structured JSON." },
  ];

  const techStack = [
    { category: "Core Language", tech: "Python" },
    { category: "Application Interface", tech: "Streamlit" },
    { category: "LLM Integration", tech: "Groq API (Documented model: openai/gpt-oss-120b)" },
    { category: "Static Security & QA", tech: "Bandit, Pylint, Semgrep" },
    { category: "Unit Testing", tech: "Pytest" },
    { category: "Computer Vision & OCR", tech: "Pillow, pytesseract, Tesseract OCR engine" },
    { category: "Code AST Analysis", tech: "Python ast module" },
    { category: "Environment Config", tech: "python-dotenv" },
  ];

  const engineeringLearnings = [
    "Modular Python application architecture and pipeline decoupling",
    "LLM API integration, client abstractions, and prompt engineering for code repair",
    "Static Application Security Testing (SAST) orchestration and rule parsing",
    "Closed-loop automated code remediation with multi-pass static re-analysis",
    "AST-based dependency analysis and third-party package identification",
    "Multimodal input handling: image preprocessing and Tesseract OCR extraction",
    "Automated runtime error capture and LLM-assisted diagnostic reasoning",
    "LLM-generated unit test suites and automated Pytest execution",
    "Controlled subprocess execution with timeout monitors and resource boundaries",
    "Structured data aggregation into unified developer security reports",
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
          <Badge variant="cyan">Software Engineering</Badge>
          <Badge variant="blue">LLM Tooling</Badge>
          <Badge variant="violet">Code Security</Badge>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-normal text-ink tracking-tight">
          SecureCode AI
        </h1>

        <p className="mt-3 text-base sm:text-xl text-cyan font-medium leading-relaxed">
          Multimodal LLM-Driven Secure Code Synthesis, Debugging, Testing &amp; Static Analysis Framework
        </p>

        {/* Metadata Strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-surface-card/90 p-4 sm:grid-cols-4 sm:gap-4 text-xs">
          <div className="flex flex-col">
            <span className="text-mute font-mono flex items-center gap-1">
              <Building2 size={13} className="text-cyan shrink-0" />
              Organization
            </span>
            <span className="mt-1 font-medium text-ink">MyWebRide Technologies</span>
          </div>

          <div className="flex flex-col">
            <span className="text-mute font-mono flex items-center gap-1">
              <Calendar size={13} className="text-cyan shrink-0" />
              Duration
            </span>
            <span className="mt-1 font-medium text-ink">Jan 2026 – Apr 2026</span>
          </div>

          <div className="flex flex-col">
            <span className="text-mute font-mono flex items-center gap-1">
              <UserCheck size={13} className="text-cyan shrink-0" />
              Role
            </span>
            <span className="mt-1 font-medium text-ink">AI/ML Project Intern</span>
          </div>

          <div className="flex flex-col">
            <span className="text-mute font-mono flex items-center gap-1">
              <Briefcase size={13} className="text-cyan shrink-0" />
              Project Type
            </span>
            <span className="mt-1 font-medium text-cyan">Industry Project</span>
          </div>
        </div>

        {/* Action Button & Disclaimer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <a
            href="https://github.com/prasadnikam2005/securecode-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
          >
            <Github size={15} />
            <span>View Source on GitHub</span>
          </a>

          <span className="text-xs font-mono text-mute">
            Independently developed application modules within industry project team
          </span>
        </div>
      </header>

      {/* 01. Project Overview */}
      <section className="mt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          01 · Project Overview
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base text-mute leading-relaxed">
          <p>
            SecureCode AI is a Python-based developer security and code-analysis framework that combines Large Language Models with traditional static-analysis and testing tools.
          </p>
          <p>
            It brings code synthesis, security analysis, debugging, automated remediation, dependency inspection, controlled execution and test generation into a unified developer workflow.
          </p>
          <p>
            The application provides a Streamlit interface supporting natural-language programming requests, existing source-code input and screenshot-based code extraction through OCR.
          </p>
          <p className="rounded-xl border border-cyan/20 bg-cyan/5 p-4 text-xs sm:text-sm text-cyan leading-relaxed">
            <strong>Core Engineering Philosophy:</strong> Utilize LLMs for generative synthesis, diagnostic reasoning, and repair, while grounding them with deterministic developer tools (Bandit, Pylint, Semgrep) and controlled subprocess execution validation.
          </p>
        </div>
      </section>

      {/* 02. Problem Statement */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          02 · Problem Statement
        </h2>
        <p className="mt-3 text-sm text-mute leading-relaxed">
          Modern software developers frequently context-switch across disconnected, fragmented tooling:
        </p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-ink font-mono">
          <div className="rounded-lg border border-line bg-surface-card p-3">1. Code generation &amp; synthesis</div>
          <div className="rounded-lg border border-line bg-surface-card p-3">2. Security vulnerability scanning</div>
          <div className="rounded-lg border border-line bg-surface-card p-3">3. Code-quality linting</div>
          <div className="rounded-lg border border-line bg-surface-card p-3">4. Dependency inspection</div>
          <div className="rounded-lg border border-line bg-surface-card p-3">5. Debugging &amp; error correction</div>
          <div className="rounded-lg border border-line bg-surface-card p-3">6. Unit-test generation &amp; run</div>
        </div>
        <p className="mt-4 text-xs sm:text-sm text-mute leading-relaxed">
          This fragmentation makes it difficult to consolidate development feedback and validation activities into a single actionable report.
        </p>
        <div className="mt-4 rounded-xl border border-blue/20 bg-blue/5 p-4 text-xs sm:text-sm text-ink leading-relaxed">
          <strong>Objective:</strong> Build an integrated application that connects LLM-assisted development with static analysis, dependency inspection, controlled execution, and automated testing.
        </div>
      </section>

      {/* 03. My Role & Contributions */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          03 · My Role &amp; Contributions
        </h2>
        <p className="mt-2 text-xs font-mono text-mute">
          AI/ML Project Intern — MyWebRide Technologies
        </p>
        <p className="mt-3 text-sm text-mute leading-relaxed">
          I developed application modules independently within the industry project team, focusing on Python development, LLM integration, and the code-analysis pipeline across six technical areas:
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {/* 1. LLM Integration */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Sparkles size={18} className="text-blue" />
              <h3 className="text-sm font-medium text-ink">LLM Integration &amp; Code Synthesis</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Natural-language-to-code generation workflows.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Integrated Groq API through reusable <code className="text-ink">modules/llm_core.py</code>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Developed code-generation and LLM-assisted code-fixing workflows.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Engineered prompts for code analysis and automated remediation.</span>
              </li>
            </ul>
          </SpotlightCard>

          {/* 2. Static Analysis */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <ShieldCheck size={18} className="text-cyan" />
              <h3 className="text-sm font-medium text-ink">Static Analysis &amp; Remediation</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Integrated Bandit (security AST), Pylint (linting), and Semgrep (rule-based).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Connected scanner findings directly into LLM prompt context for targeted repair.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Implemented an automatic re-analysis pass to verify fixes against fresh scans.</span>
              </li>
            </ul>
          </SpotlightCard>

          {/* 3. Dependency Analysis */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <FileCode size={18} className="text-violet" />
              <h3 className="text-sm font-medium text-ink">Dependency Analysis</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Built Python AST-based module import parsing in <code className="text-ink">utils/dependency_manager.py</code>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Classified standard-library vs third-party module imports.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Flagged missing dependencies and formatted installation suggestions.</span>
              </li>
            </ul>
          </SpotlightCard>

          {/* 4. Debugging & Execution */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Bug size={18} className="text-rose-400" />
              <h3 className="text-sm font-medium text-ink">Debugging &amp; Execution</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Developed runtime error analysis and LLM-assisted debugging in <code className="text-ink">modules/debugger.py</code>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Controlled subprocess execution with configurable 10-second timeouts.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Fed execution tracebacks back to the LLM for explanations and patch suggestions.</span>
              </li>
            </ul>
          </SpotlightCard>

          {/* 5. Automated Testing & Reporting */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <CheckSquare size={18} className="text-emerald" />
              <h3 className="text-sm font-medium text-ink">Automated Testing &amp; Reporting</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Developed LLM-assisted Pytest generation in <code className="text-ink">modules/test_generator.py</code>.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Integrated controlled test suite execution with a 30-second timeout limit.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Built consolidated JSON report generator in <code className="text-ink">utils/report_builder.py</code>.</span>
              </li>
            </ul>
          </SpotlightCard>

          {/* 6. Multimodal Input */}
          <SpotlightCard className="p-5 bg-surface-card">
            <div className="flex items-center gap-2 border-b border-line pb-3">
              <Camera size={18} className="text-amber-400" />
              <h3 className="text-sm font-medium text-ink">Multimodal Input &amp; OCR</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs text-mute leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Integrated image preprocessing with Pillow (contrast, grayscale, thresholding).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Extracted code text using pytesseract and the Tesseract OCR engine.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>Connected extracted candidate code into the downstream analysis pipeline.</span>
              </li>
            </ul>
          </SpotlightCard>
        </div>
      </section>

      {/* 04. Key Features */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          04 · Key Features
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">1. Multimodal Code Input</h3>
            <p className="mt-1 text-xs text-mute">Natural-language prompt, raw Python paste, or screenshot OCR upload.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">2. LLM-Assisted Code Synthesis</h3>
            <p className="mt-1 text-xs text-mute">Converts natural-language programming requests into code using Groq API.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">3. Screenshot-to-Code OCR</h3>
            <p className="mt-1 text-xs text-mute">Pillow &amp; Tesseract extract candidate source code from code images.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">4. Multi-Tool Static Analysis</h3>
            <p className="mt-1 text-xs text-mute">Parallel Bandit (security), Pylint (quality), and Semgrep (rules) analysis.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">5. Automated Remediation</h3>
            <p className="mt-1 text-xs text-mute">Uses scan findings as feedback for LLM fixes, followed by static re-analysis.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">6. Dependency Inspection</h3>
            <p className="mt-1 text-xs text-mute">Python AST inspects imports and identifies third-party requirements.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">7. Runtime Debugging</h3>
            <p className="mt-1 text-xs text-mute">Captures runtime execution errors and prompts LLM for diagnostic fixes.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">8. Automated Test Generation</h3>
            <p className="mt-1 text-xs text-mute">Synthesizes Pytest suites and executes them with a 30s timeout.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-semibold text-ink font-mono text-cyan">9. Unified Reporting</h3>
            <p className="mt-1 text-xs text-mute">Combines code, fixes, findings, dependencies, and test results into JSON.</p>
          </div>
        </div>
      </section>

      {/* 05. System Architecture */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          05 · System Architecture
        </h2>
        <p className="mt-2 text-sm text-mute">
          Seven decoupled architectural layers connect user inputs to analysis engines and reporting:
        </p>
        <div className="mt-6 space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-line bg-surface-card p-3 text-xs">
            <span className="font-semibold text-ink font-mono">1. Presentation Layer</span>
            <span className="text-mute">Streamlit UI · Text prompt, code input, image upload, interactive reports</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-line bg-surface-card p-3 text-xs">
            <span className="font-semibold text-ink font-mono">2. Input Processing Layer</span>
            <span className="text-mute">Input router · Image preprocessing, Pillow thresholding &amp; Tesseract OCR</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-line bg-surface-card p-3 text-xs">
            <span className="font-semibold text-ink font-mono">3. LLM Layer</span>
            <span className="text-mute">Groq API client (<code className="text-cyan">modules/llm_core.py</code>) · Synthesis, remediation, debugging, tests</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-line bg-surface-card p-3 text-xs">
            <span className="font-semibold text-ink font-mono">4. Static Analysis Layer</span>
            <span className="text-mute">Deterministic analyzers · Bandit (AST security), Pylint (linting), Semgrep (rules)</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-line bg-surface-card p-3 text-xs">
            <span className="font-semibold text-ink font-mono">5. Dependency Analysis Layer</span>
            <span className="text-mute">Python AST import inspection · Module classification &amp; missing package suggestions</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-line bg-surface-card p-3 text-xs">
            <span className="font-semibold text-ink font-mono">6. Execution &amp; Testing Layer</span>
            <span className="text-mute">Subprocess execution (10s timeout) · Automated Pytest runner (30s timeout)</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-line bg-surface-card p-3 text-xs">
            <span className="font-semibold text-ink font-mono">7. Reporting Layer</span>
            <span className="text-mute">Report builder · Unified JSON report export and Streamlit visualization</span>
          </div>
        </div>
      </section>

      {/* 06. End-to-End Execution Pipeline (With Failure Branch) */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="flex items-center gap-2 mb-2">
          <Layers className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            06 · End-to-End Execution Pipeline
          </h2>
        </div>
        <p className="text-sm text-mute leading-relaxed">
          The pipeline orchestrates 10 distinct stages with a dedicated runtime debugging branch for execution failures:
        </p>

        {/* Visual Pipeline with Failure Branch */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-6 sm:p-8">
          <div className="space-y-3">
            {executionPipeline.map((step) => {
              const isFailureBranch = step.num === "07";

              return (
                <div
                  key={step.num}
                  className={`flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border p-3.5 transition ${
                    isFailureBranch
                      ? "border-rose-500/40 bg-rose-500/5"
                      : "border-line bg-surface"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      isFailureBranch
                        ? "bg-rose-500/20 text-rose-400"
                        : "bg-surface-card text-cyan"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-xs sm:text-sm font-medium text-ink flex items-center gap-2">
                      <span>{step.title}</span>
                      {isFailureBranch && (
                        <span className="text-[10px] text-rose-400 font-mono font-semibold uppercase">
                          (Runtime Failure Branch)
                        </span>
                      )}
                    </h3>
                    <p className="mt-0.5 text-xs text-mute leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-t border-line/60 pt-4 text-xs font-mono text-mute text-center">
            Branching Logic: If code execution fails at Step 06, the traceback routes into Step 07 (Runtime Debugging) for diagnosis before proceeding to test generation.
          </div>
        </div>
      </section>

      {/* 07. Static Analysis & Automated Remediation */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          07 · Static Analysis &amp; Automated Remediation
        </h2>
        <p className="mt-3 text-sm text-mute leading-relaxed">
          Three complementary static analysis tools evaluate candidate source code. Their findings are unified and fed into the LLM remediation prompt:
        </p>

        {/* 3 Static Analysis Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-blue/30 bg-blue/5 p-4">
            <div className="flex items-center gap-2 text-blue font-semibold text-xs font-mono">
              <ShieldCheck size={16} />
              <span>Bandit</span>
            </div>
            <p className="mt-2 text-xs text-ink font-medium">Security-Oriented SAST</p>
            <p className="mt-1 text-xs text-mute leading-relaxed">
              Builds an AST to identify Python security issues such as hardcoded credentials, insecure subprocess calls, shell injection, and unsafe imports.
            </p>
          </div>

          <div className="rounded-xl border border-cyan/30 bg-cyan/5 p-4">
            <div className="flex items-center gap-2 text-cyan font-semibold text-xs font-mono">
              <CheckSquare size={16} />
              <span>Pylint</span>
            </div>
            <p className="mt-2 text-xs text-ink font-medium">Code Quality &amp; Linting</p>
            <p className="mt-1 text-xs text-mute leading-relaxed">
              Analyzes Python style conventions, syntax errors, unreachable code, unassigned variables, and refactoring opportunities.
            </p>
          </div>

          <div className="rounded-xl border border-violet/30 bg-violet/5 p-4">
            <div className="flex items-center gap-2 text-violet font-semibold text-xs font-mono">
              <FileCode size={16} />
              <span>Semgrep</span>
            </div>
            <p className="mt-2 text-xs text-ink font-medium">Rule-Based Scanning</p>
            <p className="mt-1 text-xs text-mute leading-relaxed">
              Pattern-matching scanner operating directly on source code syntax trees to detect known anti-patterns, framework flaws, and misconfigurations.
            </p>
          </div>
        </div>

        {/* Conceptual Loop Box */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-5">
          <span className="text-xs uppercase font-mono font-semibold text-cyan">
            Closed-Loop Remediation Workflow:
          </span>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-mono text-ink">
            <span className="rounded bg-surface px-2.5 py-1 border border-line">Source Code</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded bg-surface px-2.5 py-1 border border-line">Bandit / Pylint / Semgrep</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded bg-surface px-2.5 py-1 border border-line">Aggregated Findings</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded bg-surface px-2.5 py-1 border border-line text-cyan font-bold">LLM Remediation</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded bg-surface px-2.5 py-1 border border-line text-emerald font-bold">Static Re-Analysis</span>
          </div>
          <p className="mt-3 text-xs text-mute">
            <strong>Important Reality Check:</strong> While these tools provide complementary coverage across security and code quality, their findings do not prove that code is completely secure or bug-free.
          </p>
        </div>
      </section>

      {/* 08. Multimodal Input & OCR */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          08 · Multimodal Input &amp; OCR
        </h2>
        <p className="mt-3 text-sm text-mute leading-relaxed">
          The framework allows developers to capture screenshots of code snippets and extract them into the analysis engine:
        </p>

        {/* OCR Visual Flow */}
        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink">
            <span className="rounded-lg bg-surface px-3 py-1.5 border border-line">Image Upload</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-surface px-3 py-1.5 border border-line">Pillow Preprocessing</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-surface px-3 py-1.5 border border-line">Tesseract OCR</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-surface px-3 py-1.5 border border-line">Text Cleanup</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-surface px-3 py-1.5 border border-line">Code-Likeness Check</span>
            <ChevronRight size={14} className="text-cyan" />
            <span className="rounded-lg bg-emerald/10 text-emerald border border-emerald/30 px-3 py-1.5 font-bold">Candidate Code</span>
          </div>

          <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs text-amber-300/90 leading-relaxed">
            <strong>OCR Limitation Note:</strong> OCR text extraction from screenshots is susceptible to character noise, special character substitution (e.g. quotes, brackets), and indentation distortion. Python syntax is sensitive to indentation; therefore, candidate code extracted via OCR may require manual developer review before execution.
          </div>
        </div>
      </section>

      {/* 09. AST-Based Dependency Inspection */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          09 · AST-Based Dependency Inspection
        </h2>
        <div className="mt-4 rounded-2xl border border-line bg-surface-card p-6 text-sm text-mute leading-relaxed space-y-3">
          <p>
            Rather than relying on naive regex matching, <code className="text-ink">utils/dependency_manager.py</code> parses source code into a Python Abstract Syntax Tree (<code className="text-ink">ast</code>).
          </p>
          <p>
            It recursively inspects <code className="text-ink">Import</code> and <code className="text-ink">ImportFrom</code> nodes to extract module names, differentiates Python standard-library packages from external packages, and flags potential missing dependencies with pip installation suggestions.
          </p>
        </div>
      </section>

      {/* 10. Runtime Debugging & Controlled Execution */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          10 · Runtime Debugging &amp; Controlled Execution
        </h2>
        <div className="mt-4 rounded-2xl border border-line bg-surface-card p-6 text-sm text-mute leading-relaxed space-y-3">
          <p>
            Controlled dynamic execution is managed in <code className="text-ink">utils/sandbox.py</code> using Python subprocess invocation.
          </p>
          <div className="flex flex-wrap gap-4 py-2">
            <div className="rounded-xl border border-line bg-surface px-4 py-2 text-xs font-mono">
              <span className="text-mute">Code Execution Limit: </span>
              <span className="text-cyan font-bold">10 Seconds</span>
            </div>
            <div className="rounded-xl border border-line bg-surface px-4 py-2 text-xs font-mono">
              <span className="text-mute">Pytest Execution Limit: </span>
              <span className="text-cyan font-bold">30 Seconds</span>
            </div>
          </div>
          <p>
            When code execution fails (e.g. ZeroDivisionError, IndexError, SyntaxError), <code className="text-ink">modules/debugger.py</code> captures the standard error and traceback, presents the failure to the Groq LLM, and produces a diagnostic explanation alongside suggested remediation patches.
          </p>
        </div>
      </section>

      {/* 11. Pytest Test Generation & Validation */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          11 · Pytest Test Generation &amp; Validation
        </h2>
        <div className="mt-4 rounded-2xl border border-line bg-surface-card p-6 text-sm text-mute leading-relaxed space-y-3">
          <p>
            <code className="text-ink">modules/test_generator.py</code> prompts the LLM to inspect function signatures, docstrings, and logic to synthesize automated unit test suites using the Pytest framework.
          </p>
          <p>
            The generated test file is executed in a controlled environment with a 30-second timeout. Results (passed assertions, failed tests, execution durations) are parsed and embedded into the final report.
          </p>
        </div>
      </section>

      {/* 12. Unified Reporting */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          12 · Unified Reporting
        </h2>
        <p className="mt-3 text-sm text-mute leading-relaxed">
          Pipeline outputs are consolidated by <code className="text-ink">utils/report_builder.py</code> into an interactive Streamlit dashboard and structured JSON export containing:
        </p>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono text-mute">
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Input metadata</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Original source code</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• LLM-fixed code</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Generated Pytests</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• LLM &amp; model config</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Bandit findings</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Pylint findings</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Semgrep findings</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Dependency inspection</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Subprocess output</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Pytest test results</div>
          <div className="rounded-lg border border-line bg-surface-card p-2.5">• Debugger analysis</div>
        </div>
      </section>

      {/* 13. Project Structure & Module Responsibilities */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          13 · Project Structure &amp; Module Responsibilities
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface-card">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-line bg-surface text-cyan font-mono">
              <tr>
                <th className="px-5 py-3 font-medium">Module File</th>
                <th className="px-5 py-3 font-medium">Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60 font-mono text-xs">
              {modulesList.map((m) => (
                <tr key={m.name} className="transition hover:bg-surface/50">
                  <td className="px-5 py-2.5 text-cyan font-semibold whitespace-nowrap">
                    {m.name}
                  </td>
                  <td className="px-5 py-2.5 text-mute font-sans">{m.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 14. Security Design & Limitations (PROMINENT WARNING) */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="rounded-2xl border-2 border-amber-500/30 bg-amber-500/5 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm font-mono">
            <AlertTriangle size={18} />
            <span>14 · Security Design &amp; Architectural Limitations</span>
          </div>

          <p className="mt-3 text-xs sm:text-sm text-ink leading-relaxed">
            The framework uses multi-layered analysis rather than trusting an LLM blindly. However, technical limitations must be explicitly recognized:
          </p>

          <ul className="mt-4 space-y-2 text-xs sm:text-sm text-mute leading-relaxed pl-2">
            <li className="flex items-start gap-2">
              <span className="text-amber-400 font-bold">•</span>
              <span><strong>No Hardened OS/Container Sandbox:</strong> Subprocess execution with timeouts is a basic execution guard, not a secure container or isolated kernel sandbox.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-400 font-bold">•</span>
              <span><strong>No Guaranteed Vulnerability Elimination:</strong> Static analysis tools identify known pattern violations; they cannot prove that software is vulnerability-free.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-400 font-bold">•</span>
              <span><strong>LLM Output Requires Independent Review:</strong> Code synthesis, automated patches, and generated unit tests may contain hallucinations or subtle logical errors.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-400 font-bold">•</span>
              <span><strong>OCR Indentation Sensitivity:</strong> Tesseract extraction can produce imperfect indentation and formatting requiring human review before running Python scripts.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-400 font-bold">•</span>
              <span><strong>Production Requirement:</strong> Running untrusted code safely in production would require ephemeral Docker containers, gVisor, or MicroVM environments (e.g. Firecracker).</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 15. Technologies Applied */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          15 · Technologies Applied
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface-card">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-line bg-surface text-cyan font-mono">
              <tr>
                <th className="px-5 py-3 font-medium">Domain</th>
                <th className="px-5 py-3 font-medium">Technology &amp; Tooling</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {techStack.map((t) => (
                <tr key={t.category} className="transition hover:bg-surface/50">
                  <td className="px-5 py-2.5 font-medium text-ink whitespace-nowrap text-xs">
                    {t.category}
                  </td>
                  <td className="px-5 py-2.5 font-mono text-mute text-xs">{t.tech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 16. Engineering Experience & Learning */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          16 · Engineering Experience &amp; Learning
        </h2>
        <div className="mt-4 rounded-2xl border border-line bg-surface-card p-6 text-sm text-mute leading-relaxed space-y-3">
          <p className="text-ink font-medium">
            This industry project at MyWebRide Technologies strengthened my practical engineering understanding across 10 areas:
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm pl-2">
            {engineeringLearnings.map((l) => (
              <li key={l} className="flex items-start gap-2">
                <ChevronRight size={14} className="text-cyan shrink-0 mt-0.5" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 17. Project Repository & Navigation */}
      <footer className="mt-16 border-t border-line pt-8">
        <div className="rounded-2xl border border-line bg-surface-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-ink">Project Repository</h3>
            <p className="text-xs text-mute mt-1">
              Organization: MyWebRide Technologies · January 2026 – April 2026
            </p>
          </div>
          <a
            href="https://github.com/prasadnikam2005/securecode-ai"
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
            href="/projects/nextgen-corporate-platform"
            className="inline-flex items-center gap-1.5 text-mute hover:text-cyan transition"
          >
            <ArrowLeft size={14} />
            <span>Previous: NextGen Corporate Platform</span>
          </Link>

          <Link
            href="/projects/student-academic-risk-prediction"
            className="inline-flex items-center gap-1.5 text-cyan hover:underline"
          >
            <span>Next Project: Student Academic Risk Prediction</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </footer>
    </article>
  );
}
