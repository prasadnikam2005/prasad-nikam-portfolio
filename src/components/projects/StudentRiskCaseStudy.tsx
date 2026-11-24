import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  BarChart3,
  Layers,
  Database,
  Cpu,
  Sliders,
  ShieldAlert,
  ChevronRight,
  TrendingUp,
  FileText,
  Lightbulb,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function StudentRiskCaseStudy() {
  const modelComparisons = [
    { model: "Logistic Regression", accuracy: "0.49", f1: "0.48", recall: "0.35", isFinal: false },
    { model: "Decision Tree", accuracy: "0.46", f1: "0.45", recall: "0.35", isFinal: false },
    { model: "DT Controlled", accuracy: "0.48", f1: "0.46", recall: "0.35", isFinal: false },
    { model: "KNN", accuracy: "0.42", f1: "0.38", recall: "0.19", isFinal: false },
    { model: "XGBoost", accuracy: "0.51", f1: "0.48", recall: "0.35", isFinal: false },
    { model: "Random Forest", accuracy: "0.51", f1: "0.45", recall: "0.19", isFinal: false },
    { model: "Random Forest Tuned", accuracy: "0.47", f1: "0.46", recall: "0.62", isFinal: true },
  ];

  const pipelineSteps = [
    {
      num: "01",
      title: "Data Preprocessing & Encoding",
      desc: "Cleans categorical demographic features, applies ordinal mapping, and standardizes continuous predictor variables.",
    },
    {
      num: "02",
      title: "Data Leakage Prevention",
      desc: "Strictly removed intermediate and final grade attributes (G1, G2, G3) from input feature sets so predictions rely solely on pre-evaluation indicators.",
      highlight: true,
    },
    {
      num: "03",
      title: "Stratified 5-Fold Cross-Validation",
      desc: "Preserves exact class proportions across all five validation folds, safeguarding against optimistic variance on a 395-record dataset.",
    },
    {
      num: "04",
      title: "Model Benchmarking & Class Imbalance",
      desc: "Trained and benchmarked 6 classifier families against accuracy, weighted F1, and minority high-risk recall.",
    },
    {
      num: "05",
      title: "Decision Threshold Optimization",
      desc: "Calibrated the high-risk decision boundary to 0.30 (from default 0.50), prioritizing recall on at-risk students over general accuracy.",
      highlight: true,
    },
    {
      num: "06",
      title: "Streamlit Application Deployment",
      desc: "Serialized pipeline with Joblib and deployed an interactive cloud application providing real-time risk predictions and probability scores.",
    },
  ];

  const techStack = [
    { name: "Python", category: "Core Language" },
    { name: "Scikit-learn", category: "ML Pipelines & CV" },
    { name: "XGBoost", category: "Gradient Boosting" },
    { name: "Pandas", category: "Data Manipulation" },
    { name: "NumPy", category: "Numerical Operations" },
    { name: "Streamlit", category: "Web Interface & Cloud" },
    { name: "Joblib", category: "Model Serialization" },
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
          <Badge variant="cyan">Machine Learning</Badge>
          <Badge variant="blue">Predictive Analytics</Badge>
          <Badge variant="emerald">Threshold Optimization</Badge>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-normal text-ink tracking-tight">
          Student Academic Risk Prediction System
        </h1>

        <p className="mt-4 text-base sm:text-lg text-mute leading-relaxed max-w-3xl">
          An end-to-end machine learning application that classifies students into Low, Medium and High Academic Risk categories using the UCI Student Performance dataset containing 395 records.
        </p>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="https://student-academic-risk-prediction-iheuopuzngcocm77g5bx4j.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>Launch Live Streamlit Demo</span>
          </a>

          <a
            href="https://github.com/prasadnikam2005/student-academic-risk-prediction"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-5 py-2.5 text-xs font-medium text-mute transition hover:border-cyan/40 hover:text-cyan"
          >
            <Github size={14} aria-hidden="true" />
            <span>View Source on GitHub</span>
          </a>
        </div>

        {/* Quick Facts Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-surface-card/90 p-4 sm:grid-cols-4 sm:gap-4 text-xs font-mono">
          <div>
            <span className="text-mute block text-[11px]">Dataset</span>
            <span className="text-ink font-semibold mt-0.5 block">UCI Student Perf.</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Sample Size</span>
            <span className="text-ink font-semibold mt-0.5 block">395 Student Records</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Target Objective</span>
            <span className="text-cyan font-semibold mt-0.5 block">High-Risk Recall</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Hosting Platform</span>
            <span className="text-emerald font-semibold mt-0.5 block">Streamlit Cloud</span>
          </div>
        </div>
      </header>

      {/* 2. Problem Statement & My Contribution */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <SpotlightCard className="p-6 bg-surface-card">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/10 text-xs font-bold text-amber-400">
              ?
            </span>
            <h2 className="text-sm font-semibold text-ink">Problem Statement</h2>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-mute leading-relaxed">
            Educational institutions often identify struggling students only after academic performance has declined. This project explores how machine learning can support earlier identification of students who may need academic intervention.
          </p>
          <div className="mt-3 rounded-lg border border-cyan/20 bg-cyan/5 p-3 text-xs text-cyan leading-snug">
            <strong>Core Optimization Criterion:</strong> Missing an at-risk student is significantly more costly than generating a false positive.
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-6 bg-surface-card">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <CheckCircle2 size={18} className="text-emerald" />
            <h2 className="text-sm font-semibold text-ink">My Contribution</h2>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-mute leading-relaxed">
            Individual machine learning project covering exploratory data analysis, feature engineering, data leakage prevention, cross-validated model benchmarking, decision threshold optimization, and cloud deployment via Streamlit.
          </p>
        </SpotlightCard>
      </section>

      {/* 3. Key Achievement — Threshold Optimization (MAIN VISUAL HIGHLIGHT) */}
      <section className="mt-12">
        <div className="rounded-3xl border-2 border-cyan/40 bg-gradient-to-br from-surface-card via-surface-card to-cyan/10 p-6 sm:p-8 shadow-xl shadow-cyan/5">
          <div className="flex items-center gap-2">
            <Sparkles className="text-cyan" size={20} />
            <span className="text-xs uppercase tracking-widest text-cyan font-mono font-bold">
              Key Engineering Achievement · Decision Threshold Optimization
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-normal text-ink">
            High-Risk Recall: <span className="text-cyan font-semibold">0.19 → 0.62</span>
          </h2>

          <p className="mt-3 text-sm text-mute leading-relaxed max-w-2xl">
            The Random Forest model used a tuned high-risk decision threshold of 0.30. Instead of relying only on default classification decisions (0.50), threshold optimization prioritized identifying more genuinely high-risk students, accepting the possibility of additional false positives.
          </p>

          {/* Before & After Visual Comparison Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {/* Before Card */}
            <div className="rounded-2xl border border-line bg-surface/70 p-5">
              <span className="text-xs font-mono uppercase tracking-wider text-mute">Default Classification (Threshold 0.50)</span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-mono text-slate-400">0.19</span>
                <span className="text-xs text-mute font-mono">High-Risk Recall</span>
              </div>
              <div className="mt-3 h-2 w-full rounded-full bg-line overflow-hidden">
                <div className="h-full bg-slate-500 rounded-full" style={{ width: "19%" }} />
              </div>
              <p className="mt-3 text-xs text-mute">
                Default 0.50 decision boundary missed 81% of students in the critical at-risk category.
              </p>
            </div>

            {/* After Card (HIGHLIGHTED) */}
            <div className="rounded-2xl border-2 border-cyan/50 bg-cyan/10 p-5 shadow-lg shadow-cyan/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan font-bold">Tuned Model (Threshold 0.30)</span>
                <span className="rounded-full bg-cyan/20 px-2 py-0.5 text-[10px] font-mono text-cyan font-bold">+226% Recall Gain</span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-mono text-cyan">0.62</span>
                <span className="text-xs text-cyan/90 font-mono font-semibold">High-Risk Recall</span>
              </div>
              <div className="mt-3 h-2 w-full rounded-full bg-line overflow-hidden">
                <div className="h-full bg-cyan rounded-full transition-all duration-500" style={{ width: "62%" }} />
              </div>
              <p className="mt-3 text-xs text-cyan/90">
                Tuned 0.30 decision threshold successfully identified 62% of all actual high-risk students.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-line/60 bg-surface/50 p-4 text-xs font-mono text-mute">
            <strong>Important Statistical Context:</strong> Recall is not accuracy. Threshold tuning deliberately accepts a slight drop in overall accuracy (0.51 → 0.47) to substantially boost recall on the minority at-risk class where false negatives are costliest.
          </div>
        </div>
      </section>

      {/* 4. Model Comparison Table */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="flex items-center gap-2 mb-2">
          <BarChart3 className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            Model Benchmarking &amp; Comparison
          </h2>
        </div>
        <p className="text-sm text-mute leading-relaxed">
          Stratified 5-Fold cross-validation results across benchmarked classifier families:
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface-card">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-line bg-surface text-cyan font-mono">
              <tr>
                <th className="px-5 py-3.5 font-medium">Model</th>
                <th className="px-5 py-3.5 font-medium text-right">Accuracy</th>
                <th className="px-5 py-3.5 font-medium text-right">Weighted F1</th>
                <th className="px-5 py-3.5 font-medium text-right">High-Risk Recall</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60 font-mono text-xs">
              {modelComparisons.map((row) => (
                <tr
                  key={row.model}
                  className={`transition ${
                    row.isFinal
                      ? "bg-cyan/10 font-bold text-cyan border-l-4 border-l-cyan"
                      : "hover:bg-surface/50 text-ink"
                  }`}
                >
                  <td className="px-5 py-3 font-medium whitespace-nowrap flex items-center gap-2">
                    <span>{row.model}</span>
                    {row.isFinal && (
                      <span className="rounded bg-cyan/20 px-2 py-0.5 text-[10px] text-cyan uppercase font-semibold">
                        Final Selected
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-right">{row.accuracy}</td>
                  <td className="px-5 py-3 text-right">{row.f1}</td>
                  <td className={`px-5 py-3 text-right ${row.isFinal ? "text-cyan text-sm font-bold" : "text-mute"}`}>
                    {row.recall}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-mute font-mono">
          Note: Random Forest Tuned was selected as the operational deployment model due to its commanding 0.62 recall on the high-risk student cohort.
        </p>
      </section>

      {/* 5. Dataset Overview & Data Leakage Prevention */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          Dataset Overview &amp; Leakage Prevention
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 text-xs sm:text-sm">
          <div className="rounded-2xl border border-line bg-surface-card p-5">
            <h3 className="font-semibold text-ink flex items-center gap-2">
              <Database size={16} className="text-cyan" />
              <span>UCI Student Performance Dataset</span>
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs text-mute leading-relaxed">
              <li>• Total Sample: <strong>395 student records</strong>.</li>
              <li>• Attributes: Demographic, social, family, and study habits.</li>
              <li>• Target Variable: Three academic risk tiers derived from final grade (G3):
                <ul className="pl-4 mt-1 space-y-0.5 font-mono text-[11px] text-ink">
                  <li>- High Risk: G3 ≤ 9</li>
                  <li>- Medium Risk: 10 ≤ G3 ≤ 13</li>
                  <li>- Low Risk: G3 ≥ 14</li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald/30 bg-emerald/5 p-5">
            <h3 className="font-semibold text-ink flex items-center gap-2">
              <ShieldAlert size={16} className="text-emerald" />
              <span>Strict Data Leakage Prevention</span>
            </h3>
            <p className="mt-2 text-xs text-mute leading-relaxed">
              Many academic prediction papers mistakenly include intermediate exam grades (G1 and G2) as predictors, creating trivial correlation and severe data leakage.
            </p>
            <p className="mt-2 text-xs text-emerald-300/90 font-mono">
              In this project, G1, G2, and G3 were completely removed from model inputs. The model predicts risk early using only background, behavioral, and attendance signals.
            </p>
          </div>
        </div>
      </section>

      {/* 6. System Architecture & Execution Pipeline */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="flex items-center gap-2 mb-2">
          <Layers className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            System Architecture &amp; Execution Pipeline
          </h2>
        </div>
        <p className="text-sm text-mute leading-relaxed">
          The end-to-end workflow follows six structured execution phases:
        </p>

        <div className="mt-6 space-y-3">
          {pipelineSteps.map((step) => (
            <div
              key={step.num}
              className={`flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border p-4 transition ${
                step.highlight
                  ? "border-cyan/40 bg-cyan/5"
                  : "border-line bg-surface-card"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                  step.highlight
                    ? "bg-cyan/20 text-cyan"
                    : "bg-surface text-mute"
                }`}
              >
                {step.num}
              </span>
              <div className="flex-1">
                <h3 className="text-xs sm:text-sm font-medium text-ink flex items-center gap-2">
                  <span>{step.title}</span>
                  {step.highlight && (
                    <span className="text-[10px] text-cyan font-mono font-semibold uppercase">
                      (Key Methodology)
                    </span>
                  )}
                </h3>
                <p className="mt-0.5 text-xs text-mute leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Application & Deployment (With Actual Screenshot) */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          Application &amp; Streamlit Cloud Deployment
        </h2>
        <div className="mt-4 space-y-4 text-sm text-mute leading-relaxed">
          <p>
            The production model and preprocessing pipelines were serialized using <code className="text-ink">Joblib</code> and integrated into an interactive web application built with Streamlit, deployed publicly on Streamlit Community Cloud.
          </p>
          <p>
            Educators and counselors can enter academic indicators (failures, study time, absences, family support) and receive:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono text-ink">
            <li className="rounded-lg border border-line bg-surface p-3">• Predicted Academic Risk Tier</li>
            <li className="rounded-lg border border-line bg-surface p-3">• Risk Probability Distribution</li>
            <li className="rounded-lg border border-line bg-surface p-3">• Explanatory Risk Insights</li>
          </ul>
        </div>

        {/* Actual Application Screenshot */}
        <div className="mt-8 rounded-2xl border border-line bg-surface-card overflow-hidden shadow-2xl">
          <div className="relative aspect-[16/9] w-full bg-surface">
            <Image
              src="/images/projects/student_risk_ui.png"
              alt="Student Academic Risk Prediction System — Streamlit Web Interface"
              fill
              sizes="(max-width: 1024px) 100vw, 850px"
              className="object-cover object-top"
            />
          </div>
          <div className="p-4 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-mute">
            <span className="font-mono">Live Interface: Risk assessment dashboard with probability scoring.</span>
            <a
              href="https://student-academic-risk-prediction-iheuopuzngcocm77g5bx4j.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cyan hover:underline font-medium"
            >
              <span>Test Live Application</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </section>

      {/* 8. Technology Stack */}
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
          Technologies Applied
        </h2>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {techStack.map((t) => (
            <div
              key={t.name}
              className="flex items-center gap-2 rounded-xl border border-line bg-surface-card px-4 py-2 text-xs"
            >
              <span className="font-semibold text-ink font-mono">{t.name}</span>
              <span className="text-mute text-[11px]">({t.category})</span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Limitations (Prominent Callout) */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm font-mono">
            <AlertTriangle size={18} />
            <span>Methodological &amp; Practical Limitations</span>
          </div>

          <ul className="mt-3 space-y-2 text-xs sm:text-sm text-mute leading-relaxed pl-2">
            <li>• <strong>Relatively Small Dataset:</strong> 395 student records limits statistical power across sub-demographics.</li>
            <li>• <strong>Derived Target Variable:</strong> Target categories were calculated from final academic grades (G3) rather than longitudinal observations.</li>
            <li>• <strong>No Time-Series Modeling:</strong> Evaluates static historical features without temporal progress dynamics.</li>
            <li>• <strong>No External Dataset Validation:</strong> The model has not been validated across diverse geographical school districts.</li>
            <li>• <strong>Decision Support Tool:</strong> Predictions are intended to assist and guide educators, not replace holistic human judgment or counseling.</li>
          </ul>
        </div>
      </section>

      {/* 10. Future Improvements */}
      <section className="mt-14 border-t border-line pt-10">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="text-cyan" size={18} />
          <h2 className="text-xs uppercase tracking-widest text-cyan font-mono font-semibold">
            Future Research &amp; Improvements
          </h2>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-mute">
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="font-medium text-ink">Larger Multi-Institutional Datasets</h3>
            <p className="mt-1 text-xs text-mute">Evaluate generalization across larger, multi-district student cohorts.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="font-medium text-ink">Longitudinal Tracking</h3>
            <p className="mt-1 text-xs text-mute">Incorporate temporal trend features to observe trajectory shifts over semesters.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="font-medium text-ink">SHAP-Based Explainability</h3>
            <p className="mt-1 text-xs text-mute">Integrate SHAP values to explain individual feature contributions for each prediction.</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="font-medium text-ink">Institutional Analytics Dashboard</h3>
            <p className="mt-1 text-xs text-mute">Develop cohort-level administrative dashboards for department-wide intervention tracking.</p>
          </div>
        </div>
      </section>

      {/* 11. Repository & Navigation Footer */}
      <footer className="mt-16 border-t border-line pt-8">
        <div className="rounded-2xl border border-line bg-surface-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-ink">Live Project Resources</h3>
            <p className="text-xs text-mute mt-1">
              Streamlit Cloud deployment and full Scikit-learn modeling source code.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://student-academic-risk-prediction-iheuopuzngcocm77g5bx4j.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue px-4 py-2 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
            >
              <ExternalLink size={13} />
              <span>Streamlit App</span>
            </a>
            <a
              href="https://github.com/prasadnikam2005/student-academic-risk-prediction"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-mute transition hover:border-cyan/40 hover:text-cyan"
            >
              <Github size={13} />
              <span>GitHub Repo</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs font-medium">
          <Link
            href="/projects/securecode-ai"
            className="inline-flex items-center gap-1.5 text-mute hover:text-cyan transition"
          >
            <ArrowLeft size={14} />
            <span>Previous: SecureCode AI</span>
          </Link>

          <Link
            href="/projects/customer-shopping-behavior-analytics"
            className="inline-flex items-center gap-1.5 text-cyan hover:underline"
          >
            <span>Next Project: Customer Shopping Behavior</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </footer>
    </article>
  );
}
