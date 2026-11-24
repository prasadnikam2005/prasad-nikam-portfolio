import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Shield,
  Server,
  Cpu,
  Layers,
  Database,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  BookOpen,
  Network,
  RefreshCw,
  GitBranch,
  Bot,
  Brain,
  Workflow,
  Sparkles,
  ArrowDown,
  ArrowUp,
  FileText,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function FederatedLearningCaseStudy() {
  const pipelineStages = [
    {
      num: "01",
      title: "Dataset Partitioning",
      desc: "Partition the SQuAD v1.1 question-answering dataset across multiple simulated clients to emulate decentralized data silos.",
    },
    {
      num: "02",
      title: "Local Model Fine-Tuning",
      desc: "Each client locally fine-tunes its DistilBERT model on extractive question answering using its assigned data partition.",
    },
    {
      num: "03",
      title: "Flower Server Coordination",
      desc: "The Flower server coordinates federated training rounds, broadcasts global weights, and manages client availability.",
    },
    {
      num: "04",
      title: "FedAvg Parameter Aggregation",
      desc: "The server aggregates client model weight updates using the Federated Averaging (FedAvg) algorithm to construct the new global model.",
    },
    {
      num: "05",
      title: "Global Model Evaluation",
      desc: "Evaluate the aggregated global question-answering model on unseen validation contexts to assess decentralized learning quality.",
    },
  ];

  const implementationCards = [
    {
      title: "Federated Client Simulation",
      desc: "Simulated multiple clients participating in distributed training. Each client independently trains using exclusively its own assigned data partition, preventing cross-client data exposure.",
      icon: Network,
    },
    {
      title: "Local Model Training",
      desc: "Used DistilBERT for extractive question answering. Fine-tuned the model locally on client partitions utilizing PyTorch and Hugging Face Transformers with sequence-length tokenization.",
      icon: Cpu,
    },
    {
      title: "Federated Server Coordination",
      desc: "Configured Flower (flwr) server orchestration to initialize global model parameters, configure round hyperparameters, and coordinate communication across participating clients.",
      icon: Server,
    },
    {
      title: "Global Parameter Aggregation",
      desc: "Applied Federated Averaging (FedAvg) strategy on the central server, performing coordinate-wise weighted averaging of client weight updates to update the global model state.",
      icon: RefreshCw,
    },
    {
      title: "Question Answering",
      desc: "Demonstrated extractive question answering using the trained global model, evaluating start and end token predictions on unseen question-context pairs.",
      icon: Bot,
    },
  ];

  const coreComponents = [
    { label: "Federated Learning Framework", value: "Flower (flwr)" },
    { label: "Question Answering Model", value: "DistilBERT" },
    { label: "Benchmark Dataset", value: "SQuAD v1.1" },
    { label: "Aggregation Strategy", value: "Federated Averaging (FedAvg)" },
    { label: "Deep Learning Framework", value: "PyTorch" },
    { label: "Model & Tokenizer Library", value: "Hugging Face Transformers" },
  ];

  const outcomes = [
    "Successfully demonstrated federated model training using Flower.",
    "Demonstrated global model training through federated aggregation.",
    "Explored extractive question answering using DistilBERT.",
    "Demonstrated client-server coordination and decentralized training workflow.",
    "Explored the concept of sharing model updates instead of directly transferring raw client training data.",
  ];

  const futureImprovements = [
    {
      title: "Scale Client Cohorts & Rounds",
      desc: "Increase the number of participating clients and federated training rounds to observe convergence over larger distributed topologies.",
    },
    {
      title: "Differential Privacy Integration",
      desc: "Introduce Differential Privacy (DP) techniques like DP-SGD or gradient noise injection to provide theoretical privacy guarantees.",
    },
    {
      title: "Non-IID Data Distribution Experiments",
      desc: "Experiment with non-Identically and Independently Distributed (non-IID) dataset splits to simulate real-world domain heterogeneity.",
    },
    {
      title: "Larger Language Model Architectures",
      desc: "Explore parameter-efficient fine-tuning (PEFT/LoRA) with larger language models for federated question answering.",
    },
  ];

  const techStack = [
    { category: "Programming", items: ["Python"] },
    { category: "Federated Learning", items: ["Flower (flwr)", "FedAvg"] },
    { category: "Deep Learning", items: ["PyTorch", "DistilBERT"] },
    { category: "NLP & Dataset", items: ["Hugging Face Transformers", "SQuAD v1.1", "Datasets"] },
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
          <Badge variant="cyan">Academic Machine Learning</Badge>
          <Badge variant="blue">Natural Language Processing</Badge>
          <Badge variant="emerald">Federated Learning</Badge>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-normal text-ink tracking-tight">
          Federated Learning for Question Answering
        </h1>

        <p className="mt-4 text-base sm:text-lg text-mute leading-relaxed max-w-3xl">
          An academic federated learning demonstration exploring privacy-preserving question-answering model training across decentralized clients using Flower, DistilBERT, SQuAD v1.1 and Federated Averaging (FedAvg).
        </p>

        {/* Action Button: Colab */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="https://colab.research.google.com/drive/1PQflKwu4FDxe5x800lBfaGZkZE589M4t#scrollTo=2DSu3DS3-Vzu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>Open in Google Colab</span>
          </a>
        </div>

        {/* Quick Facts Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-surface-card/90 p-4 sm:grid-cols-4 sm:gap-4 text-xs font-mono">
          <div>
            <span className="text-mute block text-[11px]">Project Type</span>
            <span className="text-ink font-semibold mt-0.5 block">Academic ML Course</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">FL Framework</span>
            <span className="text-cyan font-semibold mt-0.5 block">Flower (flwr)</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">QA Backbone</span>
            <span className="text-ink font-semibold mt-0.5 block">DistilBERT</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Aggregation</span>
            <span className="text-emerald font-semibold mt-0.5 block">FedAvg Strategy</span>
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
          <p className="mt-4 text-xs text-mute leading-relaxed">
            Traditional centralized machine learning requires training data to be collected in one central location, posing privacy, governance, and security concerns when handling proprietary or sensitive text.
          </p>
          <p className="mt-3 text-xs text-mute leading-relaxed">
            This project demonstrates an alternative approach in which multiple simulated clients train locally and participate in global model training through federated aggregation.
          </p>
          <div className="mt-4 rounded-xl border border-line bg-surface p-3 text-center">
            <span className="text-[11px] font-mono font-semibold text-cyan uppercase tracking-wider block">
              Core Architectural Concept:
            </span>
            <span className="mt-1 font-mono text-xs text-ink font-medium block">
              Local Data + Distributed Training + Shared Model Updates
            </span>
          </div>
          <p className="mt-4 text-xs text-mute/90 leading-relaxed border-t border-line/60 pt-3 italic">
            Objective: Demonstrate privacy-conscious question-answering model training without directly transferring raw client training data to the central server.
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-6 bg-surface-card">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue/10 text-xs font-bold text-cyan">
              ✓
            </span>
            <h2 className="text-sm font-semibold text-ink">Project Type & My Contribution</h2>
          </div>
          <div className="mt-3 inline-block rounded-full border border-blue/30 bg-blue/10 px-2.5 py-0.5 text-[10px] font-mono text-cyan">
            Academic Course Project — Advanced Machine Learning
          </div>
          <p className="mt-3 text-xs text-mute leading-relaxed">
            Implemented an academic demonstration covering client-server federated orchestration, local DistilBERT fine-tuning, client-side training and global model weight aggregation.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-mute">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Configured simulated decentralized client environments using Flower and SQuAD v1.1 partitions.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Adapted DistilBERT for extractive question answering with PyTorch training loops on local partitions.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Orchestrated multi-round federated training using Federated Averaging (FedAvg) aggregation.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Documented end-to-end execution notebook in Google Colab for reproducible evaluation.</span>
            </li>
          </ul>
          <div className="mt-4 rounded-lg border border-line/60 bg-surface/50 p-2 text-[11px] text-mute">
            <strong>Scope Note:</strong> This was an academic simulation demonstration, not an industry production deployment.
          </div>
        </SpotlightCard>
      </section>

      {/* 3. Project Overview & Component Breakdown */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">01 · Framework Overview</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Project Overview
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Core building blocks orchestrating client-side local learning with server-side global parameter aggregation.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {coreComponents.map((comp) => (
            <div
              key={comp.label}
              className="rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/30"
            >
              <div className="text-[11px] font-mono text-cyan">{comp.label}</div>
              <div className="mt-1 text-sm font-semibold text-ink">{comp.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-line bg-surface-card p-4 text-xs text-mute leading-relaxed">
          <p>
            <strong className="text-ink">How Client-Server Coordination Works:</strong> In each federated round, the central Flower server selects available clients and sends them the current global model weights. Each client trains DistilBERT locally on its isolated SQuAD data partition and communicates only parameter updates (weights/gradients) back to the server. The server executes Federated Averaging (FedAvg) to compute the updated global model for the subsequent training cycle.
          </p>
        </div>
      </section>

      {/* 4. Federated Learning Architecture Visualization (Prominent) */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">02 · Architecture</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Federated Learning Architecture
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Decentralized client-server topology illustrating parameter flow while raw SQuAD data remains localized.
        </p>

        {/* Visual Architecture Diagram */}
        <div className="mt-6 rounded-2xl border border-line bg-[#040816] p-5 sm:p-8">
          {/* Central Server Box */}
          <div className="mx-auto max-w-md rounded-2xl border-2 border-cyan/40 bg-surface-card p-5 text-center shadow-lg shadow-cyan/5">
            <div className="inline-flex items-center gap-2 rounded-full bg-cyan/10 px-3 py-1 text-xs font-mono font-semibold text-cyan">
              <Server size={14} />
              <span>CENTRAL SERVER</span>
            </div>
            <h3 className="mt-2 text-base font-bold text-ink">Flower Orchestration Server</h3>
            <div className="mt-3 grid grid-cols-2 gap-2 text-left text-xs font-mono">
              <div className="rounded-lg border border-line bg-surface p-2 text-mute">
                <span className="text-cyan block text-[10px]">Round Manager</span>
                Client Coordination
              </div>
              <div className="rounded-lg border border-line bg-surface p-2 text-mute">
                <span className="text-emerald block text-[10px]">Aggregator</span>
                FedAvg Strategy
              </div>
            </div>
            <div className="mt-2 rounded-lg border border-line bg-surface/70 p-2 text-xs text-mute font-mono">
              <span className="text-ink font-semibold">Global Model:</span> DistilBERT (SQuAD v1.1 QA)
            </div>
          </div>

          {/* Bi-directional Communication Channels */}
          <div className="my-6 flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-6 text-[11px] font-mono">
              <div className="flex items-center gap-1.5 text-cyan">
                <ArrowDown size={14} className="animate-bounce" />
                <span>Global Model Weights Broadcast</span>
              </div>
              <div className="h-4 w-px bg-line" />
              <div className="flex items-center gap-1.5 text-emerald">
                <ArrowUp size={14} className="animate-bounce" />
                <span>Local Model Updates (Gradients) Upload</span>
              </div>
            </div>

            <div className="mt-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-[11px] font-mono text-amber-300 flex items-center gap-2">
              <Shield size={13} />
              <span>Zero Raw Data Transfer: SQuAD text remains within client silos</span>
            </div>
          </div>

          {/* Decentralized Clients Grid */}
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((clientNum) => (
              <div
                key={clientNum}
                className="rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/40"
              >
                <div className="flex items-center justify-between border-b border-line pb-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-cyan">
                    <Cpu size={13} />
                    <span>CLIENT {clientNum}</span>
                  </div>
                  <span className="rounded bg-surface px-1.5 py-0.5 text-[10px] font-mono text-mute border border-line">
                    Simulated
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-xs">
                  <div className="rounded-lg border border-line/60 bg-surface/80 p-2">
                    <span className="text-[10px] font-mono text-mute block">Data Partition:</span>
                    <span className="font-medium text-ink">Local SQuAD v1.1 Split</span>
                  </div>

                  <div className="rounded-lg border border-line/60 bg-surface/80 p-2">
                    <span className="text-[10px] font-mono text-mute block">Local Engine:</span>
                    <span className="font-medium text-ink">DistilBERT QA Fine-Tuning</span>
                  </div>

                  <div className="rounded-lg border border-emerald/30 bg-emerald/10 p-2 text-emerald">
                    <span className="text-[10px] font-mono block">Transmitted:</span>
                    <span className="font-mono text-[11px] font-semibold">Trained Model Weights</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-line/60 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-mute">
            <span className="font-mono">Decentralized federated training demonstration using Flower and DistilBERT.</span>
            <span className="font-mono text-cyan">Simulation Mode · Academic Scope</span>
          </div>
        </div>

        {/* Boundary Notice */}
        <div className="mt-4 rounded-xl border border-line bg-surface-card p-4 text-xs text-mute flex items-start gap-3">
          <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-ink">Academic Simulation Boundaries:</strong> This architecture demonstrates the principles of sharing model weight updates instead of raw datasets. In an academic simulation, client processes run concurrently on compute environments. Standard federated learning reduces centralized raw data aggregation, but does not provide formal differential privacy guarantees without explicit DP mechanisms.
          </p>
        </div>
      </section>

      {/* 5. System Architecture & Execution Pipeline */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">03 · Execution Flow</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          System Architecture & Execution Pipeline
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Five-stage workflow executing decentralized question-answering fine-tuning and weight aggregation.
        </p>

        <div className="mt-6 space-y-3">
          {pipelineStages.map((stage) => (
            <div
              key={stage.num}
              className="flex items-start gap-4 rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/30"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 font-mono text-xs font-bold text-cyan">
                {stage.num}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink">{stage.title}</h3>
                <p className="mt-1 text-xs text-mute leading-relaxed">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Key Implementation Details */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">04 · Technical Scope</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Key Implementation Details
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Structured implementation highlights across client simulation, local model adaptation, and server aggregation.
        </p>

        <div className="mt-6 space-y-3">
          {implementationCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex items-start gap-3 rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/30"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                  <Icon size={14} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                  <p className="mt-1 text-xs text-mute leading-relaxed">{card.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Results & Learning Outcomes */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">05 · Outcomes</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Results & Learning Outcomes
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Verified conceptual and architectural milestones demonstrated during project execution.
        </p>

        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-5">
          <ul className="space-y-3 text-xs text-mute">
            {outcomes.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 size={15} className="text-cyan shrink-0 mt-0.5" />
                <span className="leading-relaxed">{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Technology Stack */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">06 · Stack</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Technology Stack
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Distributed machine learning and deep natural language processing toolchain.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {techStack.map((group) => (
            <div key={group.category} className="rounded-xl border border-line bg-surface-card p-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-cyan">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <Badge key={tech} variant="default" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Future Improvements */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">07 · Next Steps</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Future Improvements
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Prospective research extensions to evolve the academic demonstration into more robust federated pipelines.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {futureImprovements.map((imp) => (
            <div
              key={imp.title}
              className="rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/30"
            >
              <div className="flex items-center gap-2 text-ink">
                <Lightbulb size={14} className="text-amber-400 shrink-0" />
                <h3 className="text-xs font-semibold">{imp.title}</h3>
              </div>
              <p className="mt-2 text-xs text-mute leading-relaxed pl-5">{imp.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 text-[11px] text-mute font-mono">
          * Clearly categorized as planned academic extensions, not completed implementations.
        </div>
      </section>

      {/* 10. Academic Context */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">08 · Attribution</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Academic Context
        </h2>

        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-5 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono">
          <div>
            <span className="text-mute block text-[11px]">Project Domain</span>
            <span className="text-ink font-semibold mt-0.5 block">Advanced Machine Learning</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Application Area</span>
            <span className="text-ink font-semibold mt-0.5 block">Natural Language Processing</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Project Focus</span>
            <span className="text-cyan font-semibold mt-0.5 block">Federated Learning for QA</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Author</span>
            <span className="text-ink font-semibold mt-0.5 block">Prasad Nikam</span>
          </div>
          <div className="col-span-2">
            <span className="text-mute block text-[11px]">Project Type</span>
            <span className="text-emerald font-semibold mt-0.5 block">Academic Course Project</span>
          </div>
        </div>
      </section>

      {/* 11. Conclusion */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">09 · Summary</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Conclusion
        </h2>

        <div className="mt-4 rounded-2xl border border-line bg-surface-card p-6 space-y-3">
          <p className="text-xs sm:text-sm text-mute leading-relaxed">
            This academic project demonstrates the fundamentals of federated learning applied to extractive question answering.
          </p>
          <p className="text-xs sm:text-sm text-mute leading-relaxed">
            By combining Flower, DistilBERT, SQuAD v1.1 and FedAvg, the project explores decentralized client training, server coordination and global model aggregation.
          </p>
          <p className="text-xs sm:text-sm text-mute leading-relaxed">
            It provided practical exposure to distributed machine learning architecture and privacy-conscious NLP workflows.
          </p>
        </div>
      </section>

      {/* 12. Footer & Navigation */}
      <footer className="mt-16 border-t border-line pt-8">
        <div className="rounded-2xl border border-line bg-surface-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-ink">Interactive Execution Notebook</h3>
            <p className="text-xs text-mute mt-1">
              Full Google Colab walkthrough covering dataset partitioning, client simulation, and FedAvg rounds.
            </p>
          </div>
          <div>
            <a
              href="https://colab.research.google.com/drive/1PQflKwu4FDxe5x800lBfaGZkZE589M4t#scrollTo=2DSu3DS3-Vzu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
            >
              <ExternalLink size={13} />
              <span>Open in Google Colab</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs font-medium">
          <Link
            href="/projects/netflix-sql-analysis"
            className="inline-flex items-center gap-1.5 text-mute hover:text-cyan transition"
          >
            <ArrowLeft size={14} />
            <span>Previous: Netflix SQL Analysis</span>
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-cyan hover:underline"
          >
            <span>Back to All Projects</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </footer>
    </article>
  );
}
