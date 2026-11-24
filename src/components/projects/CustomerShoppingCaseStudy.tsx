import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  BarChart3,
  Layers,
  Database,
  PieChart,
  TrendingUp,
  ShoppingBag,
  Users,
  CheckCircle2,
  Sparkles,
  FolderTree,
  FileText,
  Filter,
  DollarSign,
  Award,
  Truck,
  Tag,
  AlertCircle,
  Lightbulb,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function CustomerShoppingCaseStudy() {
  const datasetKpis = [
    { label: "Transaction Records", value: "3,900", detail: "Cleaned retail transactions" },
    { label: "Total Features", value: "18", detail: "Demographic, purchase & behavior" },
    { label: "Missing Values", value: "37", detail: "Detected in initial quality audit" },
    { label: "Missing-Value Columns", value: "1", detail: "Confined to Review Rating" },
  ];

  const objectives = [
    {
      num: "01",
      title: "Demographic & Category Patterns",
      desc: "Understand customer purchasing behavior across demographics, product categories, and seasonal shifts.",
    },
    {
      num: "02",
      title: "Discount & Shipping Dynamics",
      desc: "Analyze how discount applications and shipping preferences correlate with transaction size and frequency.",
    },
    {
      num: "03",
      title: "Customer Segmentation",
      desc: "Segment retail customers into New, Returning, and Loyal cohorts based on historical purchasing frequency.",
    },
    {
      num: "04",
      title: "Product Performance & Sensitivity",
      desc: "Identify top-selling merchandise and distinguish items that show strong discount dependency.",
    },
    {
      num: "05",
      title: "Interactive BI Dashboard",
      desc: "Build an interactive Power BI dashboard with dynamic filtering to communicate insights to non-technical stakeholders.",
    },
  ];

  const pipelineStages = [
    {
      num: "01",
      title: "Data Cleaning & Validation",
      desc: "Inspect missing values (37 in Review Rating), validate data types, handle inconsistencies, and prepare clean tabular transaction records in Python.",
    },
    {
      num: "02",
      title: "Exploratory Data Analysis",
      desc: "Analyze customer demographics, product category distributions, spending behavior, and seasonal variations using Pandas and NumPy.",
    },
    {
      num: "03",
      title: "PostgreSQL Business Analysis",
      desc: "Execute structured SQL aggregations, groupings, and analytical queries to examine revenue contribution, discount impacts, and shipping choices.",
    },
    {
      num: "04",
      title: "Customer Segmentation & Insights",
      desc: "Classify consumers into New, Returning, and Loyal groups to identify repeat purchasing drivers and commercial behavioral trends.",
    },
    {
      num: "05",
      title: "Power BI Dashboard Development",
      desc: "Synthesize findings into an interactive executive dashboard with KPI cards, category breakdowns, demographic charts, and dynamic slicers.",
    },
  ];

  const dashboardFeatures = [
    {
      title: "Total Customers KPI",
      desc: "Monitors aggregate customer count and transaction volume across the complete dataset.",
      icon: Users,
    },
    {
      title: "Average Purchase Amount KPI",
      desc: "Tracks baseline transaction value to benchmark basket size changes across categories.",
      icon: DollarSign,
    },
    {
      title: "Average Rating KPI",
      desc: "Displays overall customer satisfaction barometer across products and service tiers.",
      icon: Award,
    },
    {
      title: "Revenue & Sales by Category",
      desc: "Compares revenue performance and transaction volume across apparel, footwear, accessories, and outerwear.",
      icon: BarChart3,
    },
    {
      title: "Customer Segmentation Overview",
      desc: "Visualizes the distribution of New, Returning, and Loyal customer cohorts and their purchasing activity.",
      icon: PieChart,
    },
    {
      title: "Revenue by Age Group",
      desc: "Stratifies revenue contribution across age brackets to identify high-value consumer demographics.",
      icon: TrendingUp,
    },
    {
      title: "Interactive Dynamic Filters",
      desc: "Multi-parameter slicers for Season, Category, Shipping Type, and Subscription status for ad-hoc exploration.",
      icon: Filter,
    },
  ];

  const businessInsights = [
    {
      title: "Customer Loyalty",
      tag: "Segment Share",
      desc: "Loyal customers form the largest segment in the analyzed transaction records and contribute substantially to repeat purchasing activity, underscoring the commercial value of retention.",
      icon: Award,
      variant: "cyan",
    },
    {
      title: "Shipping Behavior",
      tag: "Basket Value",
      desc: "Express shipping users spend more per transaction in the analyzed dataset, suggesting that delivery speed is correlated with higher purchase willingness.",
      icon: Truck,
      variant: "blue",
    },
    {
      title: "Discount Dependency",
      tag: "Price Sensitivity",
      desc: "Certain product categories and specific items show higher dependency on discount promotions, indicating noticeable price sensitivity among deal-seeking buyers.",
      icon: Tag,
      variant: "amber",
    },
    {
      title: "Subscription Behavior",
      tag: "Revenue Engine",
      desc: "Subscribed customers contribute significantly to overall revenue, demonstrating that recurring membership models foster sustained customer engagement.",
      icon: ShoppingBag,
      variant: "emerald",
    },
    {
      title: "Customer Demographics",
      tag: "Demographics",
      desc: "Young and middle-aged customer groups generate the highest revenue within the dataset, providing a clear demographic target for product positioning.",
      icon: Users,
      variant: "purple",
    },
  ];

  const recommendations = [
    {
      title: "Boost Subscriptions",
      desc: "Promote exclusive subscriber perks, early access, and free shipping benefits to encourage casual shoppers to convert into recurring subscribers.",
    },
    {
      title: "Customer Loyalty Programs",
      desc: "Reward repeat buyers with tiered milestone perks, points, or personalized member benefits to strengthen long-term customer retention.",
    },
    {
      title: "Optimize Discount Strategy",
      desc: "Curtail blanket price reductions on high-demand staple items; reserve targeted promotions for price-sensitive categories to preserve operating margins.",
    },
    {
      title: "Strategic Product Positioning",
      desc: "Highlight top-rated and best-selling items prominently on digital storefronts, leveraging positive social proof to drive conversions.",
    },
    {
      title: "Targeted Marketing Campaigns",
      desc: "Focus campaigns and personalized promotional communications on high-revenue young and middle-aged customer segments for maximum marketing efficiency.",
    },
  ];

  const techStack = [
    {
      category: "Programming & Analysis",
      items: ["Python", "Pandas", "NumPy"],
    },
    {
      category: "Database & Querying",
      items: ["PostgreSQL", "SQL"],
    },
    {
      category: "Business Intelligence",
      items: ["Power BI"],
    },
    {
      category: "Development & Documentation",
      items: ["Jupyter Notebook", "Git", "GitHub"],
    },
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
          <Badge variant="cyan">Data Analytics</Badge>
          <Badge variant="blue">Business Intelligence</Badge>
          <Badge variant="emerald">PostgreSQL & Power BI</Badge>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-normal text-ink tracking-tight">
          Customer Shopping Behavior Analytics
        </h1>

        <p className="mt-4 text-base sm:text-lg text-mute leading-relaxed max-w-3xl">
          An end-to-end data analytics case study analyzing 3,900+ retail transaction records to uncover customer purchasing patterns, loyalty trends, discount effectiveness and revenue drivers.
        </p>

        {/* Action Button */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/prasadnikam2005/customer-shopping-behavior-analysis"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
          >
            <Github size={14} aria-hidden="true" />
            <span>View Repository on GitHub</span>
          </a>
        </div>

        {/* Quick Facts Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-surface-card/90 p-4 sm:grid-cols-4 sm:gap-4 text-xs font-mono">
          <div>
            <span className="text-mute block text-[11px]">Project Type</span>
            <span className="text-ink font-semibold mt-0.5 block">Individual Analytics</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Dataset Scope</span>
            <span className="text-ink font-semibold mt-0.5 block">3,900 Records · 18 Cols</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Core Tech</span>
            <span className="text-cyan font-semibold mt-0.5 block">Python · SQL · Power BI</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Analysis Focus</span>
            <span className="text-emerald font-semibold mt-0.5 block">Segmentation & Drivers</span>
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
            <h2 className="text-sm font-semibold text-ink">Business Problem Statement</h2>
          </div>
          <p className="mt-4 text-xs text-mute leading-relaxed">
            Retail businesses collect large volumes of customer transaction data, but without structured analysis, important purchasing patterns remain difficult to identify.
          </p>
          <div className="mt-4 space-y-2">
            <span className="text-[11px] font-mono text-cyan block font-semibold uppercase tracking-wider">
              Core Questions Investigated:
            </span>
            <ul className="space-y-1.5 text-xs text-mute">
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>Which customer segments contribute most to revenue?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>How do discounts influence purchasing behavior?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>How do subscription and shipping preferences relate to spending?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>Which products and categories perform best?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>How can customer loyalty and repeat purchasing be understood?</span>
              </li>
            </ul>
          </div>
          <p className="mt-4 text-xs text-mute/90 leading-relaxed border-t border-line/60 pt-3 italic">
            Objective: Convert transactional data into actionable business insights that support customer retention, promotional strategy, and product decisions.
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
            Individual Analytics Project
          </div>
          <p className="mt-3 text-xs text-mute leading-relaxed">
            Independently performed data cleaning, exploratory data analysis, SQL-based business analysis, customer segmentation and Power BI dashboard development.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-mute">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Conducted end-to-end data cleaning, type validation, and missing value audits in Python across 3,900 transaction records.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Authored PostgreSQL analytical queries covering revenue distribution, discount impacts, and customer purchasing frequencies.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Developed segmentation logic dividing customers into New, Returning, and Loyal cohorts based on historical purchasing history.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Designed and built an interactive Power BI executive dashboard with dynamic filtering and stakeholder-oriented visual reporting.</span>
            </li>
          </ul>
        </SpotlightCard>
      </section>

      {/* 3. Project Objectives */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">01 · Strategic Goals</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Project Objectives
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Five analytical objectives established to transform granular retail transactions into actionable decision support.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {objectives.map((obj, idx) => (
            <div
              key={obj.num}
              className={`rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/30 ${
                idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan font-semibold">{obj.num}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-cyan/60" />
              </div>
              <h3 className="mt-2 text-sm font-semibold text-ink">{obj.title}</h3>
              <p className="mt-1.5 text-xs text-mute leading-relaxed">{obj.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Dataset Overview & Schema Categories */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">02 · Data Profile</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Dataset Overview
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Structured evaluation of retail transaction records used for commercial profiling and business intelligence.
        </p>

        {/* KPI Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {datasetKpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-line bg-surface-card p-4 text-center transition hover:border-cyan/40"
            >
              <div className="font-mono text-2xl sm:text-3xl font-bold text-ink">{kpi.value}</div>
              <div className="mt-1 text-xs font-medium text-cyan">{kpi.label}</div>
              <div className="mt-1 text-[11px] text-mute">{kpi.detail}</div>
            </div>
          ))}
        </div>

        {/* Dataset Categories Breakdown */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center gap-2 text-ink">
              <Users size={16} className="text-cyan" />
              <h3 className="text-sm font-semibold">Customer Demographics</h3>
            </div>
            <p className="mt-2 text-xs text-mute">
              Key consumer identity and geographic characteristics:
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Age", "Gender", "Location", "Subscription Status"].map((f) => (
                <span
                  key={f}
                  className="rounded-md border border-line bg-surface px-2 py-1 text-[11px] font-mono text-mute"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center gap-2 text-ink">
              <ShoppingBag size={16} className="text-blue" />
              <h3 className="text-sm font-semibold">Purchase Details</h3>
            </div>
            <p className="mt-2 text-xs text-mute">
              Transactional basket items and product attributes:
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Item", "Category", "Purchase Amount", "Season", "Size", "Color"].map((f) => (
                <span
                  key={f}
                  className="rounded-md border border-line bg-surface px-2 py-1 text-[11px] font-mono text-mute"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-5">
            <div className="flex items-center gap-2 text-ink">
              <TrendingUp size={16} className="text-emerald" />
              <h3 className="text-sm font-semibold">Behavioral Metrics</h3>
            </div>
            <p className="mt-2 text-xs text-mute">
              Engagement patterns, incentive usage, and review scores:
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                "Discount Applied",
                "Previous Purchases",
                "Purchase Frequency",
                "Ratings",
                "Shipping Type",
              ].map((f) => (
                <span
                  key={f}
                  className="rounded-md border border-line bg-surface px-2 py-1 text-[11px] font-mono text-mute"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. System Architecture & Execution Pipeline */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">03 · Pipeline</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          System Architecture & Execution Pipeline
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          End-to-end data analytics and business intelligence workflow from raw CSV ingestion to interactive stakeholder reporting.
        </p>

        {/* Workflow Visual Banner */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface-card p-3 sm:p-5">
          <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl border border-line/60 bg-surface">
            <Image
              src="/images/projects/customer_workflow.png"
              alt="Customer Shopping Behavior Analytics Workflow Architecture"
              fill
              className="object-contain p-2"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
          <p className="mt-3 text-center text-xs text-mute font-mono">
            End-to-end data analytics and business intelligence workflow.
          </p>
        </div>

        {/* 5-Stage Step-by-Step Breakdown */}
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
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">04 · Implementation</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Key Implementation Details
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Core technical and analytical deliverables executed across data preparation, relational querying, and dashboard design.
        </p>

        <div className="mt-6 space-y-3">
          <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-card p-4">
            <CheckCircle2 size={16} className="text-cyan shrink-0 mt-0.5" />
            <p className="text-xs text-mute leading-relaxed">
              Performed data cleaning and exploratory analysis across 3,900+ transaction records using <strong className="text-ink">Pandas</strong> and <strong className="text-ink">NumPy</strong>.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-card p-4">
            <CheckCircle2 size={16} className="text-cyan shrink-0 mt-0.5" />
            <p className="text-xs text-mute leading-relaxed">
              Used <strong className="text-ink">PostgreSQL</strong> analytical queries to examine revenue contribution across product categories, seasons and subscription statuses.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-card p-4">
            <CheckCircle2 size={16} className="text-cyan shrink-0 mt-0.5" />
            <p className="text-xs text-mute leading-relaxed">
              Analyzed discount effectiveness and customer purchase frequencies to evaluate promotional sensitivity.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-card p-4">
            <CheckCircle2 size={16} className="text-cyan shrink-0 mt-0.5" />
            <p className="text-xs text-mute leading-relaxed">
              Segmented customers into <strong className="text-ink">New</strong>, <strong className="text-ink">Returning</strong> and <strong className="text-ink">Loyal</strong> groups based on purchase volume and history.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-card p-4">
            <CheckCircle2 size={16} className="text-cyan shrink-0 mt-0.5" />
            <p className="text-xs text-mute leading-relaxed">
              Developed an interactive <strong className="text-ink">Power BI</strong> executive dashboard with KPI cards, category analysis, customer segmentation and dynamic filters.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Power BI Dashboard Section (Prominent) */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">05 · Visualization</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Power BI Executive Dashboard
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Visual reporting layer designed to translate complex relational SQL queries into intuitive decision-making tools for non-technical stakeholders.
        </p>

        {/* Dashboard Preview Image */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface-card p-3 sm:p-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line/60 bg-surface shadow-2xl">
            <Image
              src="/images/projects/customer_dashboard_preview.png"
              alt="Customer Shopping Behavior Power BI Executive Dashboard Preview"
              fill
              className="object-contain p-1"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-line/60 pt-3 text-xs text-mute">
            <span className="font-mono text-cyan">Power BI Executive Dashboard Preview</span>
            <span>Analyzed 3,900 retail transactions across multiple categories</span>
          </div>
        </div>

        {/* Dashboard Features Grid */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/30"
              >
                <div className="flex items-center gap-2 text-ink">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                    <Icon size={14} />
                  </span>
                  <h3 className="text-xs font-semibold">{feat.title}</h3>
                </div>
                <p className="mt-2 text-xs text-mute leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-line bg-surface-card p-4">
          <p className="text-xs text-mute leading-relaxed">
            <strong className="text-ink">Stakeholder Accessibility:</strong> The dashboard is designed to make analytical findings accessible to non-technical stakeholders, providing dynamic slicing by season, category, subscription status, and shipping preference without requiring manual SQL queries.
          </p>
        </div>
      </section>

      {/* 8. Key Business Insights */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">06 · Discoveries</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Key Business Insights
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Core commercial findings derived from exploratory analysis and relational SQL aggregations.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {businessInsights.map((insight, idx) => {
            const Icon = insight.icon;
            return (
              <SpotlightCard
                key={insight.title}
                className={`p-5 bg-surface-card ${idx === 4 ? "sm:col-span-2" : ""}`}
              >
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                      <Icon size={14} />
                    </span>
                    <h3 className="text-sm font-semibold text-ink">{insight.title}</h3>
                  </div>
                  <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-[10px] font-mono text-cyan">
                    {insight.tag}
                  </span>
                </div>
                <p className="mt-3 text-xs text-mute leading-relaxed">{insight.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* 9. Business Recommendations */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">07 · Actionable Strategy</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Business Recommendations
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Strategic commercial recommendations derived from customer purchasing analysis to guide business decisions.
        </p>

        <div className="mt-6 space-y-3">
          {recommendations.map((rec) => (
            <div
              key={rec.title}
              className="rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/30"
            >
              <div className="flex items-center gap-2 text-ink">
                <Lightbulb size={15} className="text-amber-400 shrink-0" />
                <h3 className="text-sm font-semibold">{rec.title}</h3>
              </div>
              <p className="mt-1.5 text-xs text-mute leading-relaxed pl-6">{rec.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-line/70 bg-surface/50 p-3.5 text-xs text-mute">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan shrink-0" />
            <span>
              <strong className="text-ink">Note:</strong> These items represent strategic recommendations derived directly from transactional data analysis, not implemented business changes.
            </span>
          </p>
        </div>
      </section>

      {/* 10. Technology Stack */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">08 · Toolkit</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Technology Stack
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Technologies and tools utilized throughout data wrangling, SQL modeling, dashboard creation, and version control.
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

      {/* 11. Repository Structure */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">09 · Project Organization</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Repository Structure
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Clean directory hierarchy organizing raw data, exploratory notebooks, SQL scripts, dashboard files, and reports.
        </p>

        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-5 font-mono text-xs">
          <div className="flex items-center gap-2 text-cyan border-b border-line pb-3 font-semibold">
            <FolderTree size={14} />
            <span>customer-shopping-behavior-analysis/</span>
          </div>
          <div className="mt-3 space-y-1.5 text-mute">
            <div className="text-ink">├── dataset/</div>
            <div className="pl-6 text-mute">└── customer_shopping_data.csv</div>
            <div className="text-ink">├── notebooks/</div>
            <div className="pl-6 text-mute">└── eda_analysis.ipynb</div>
            <div className="text-ink">├── sql/</div>
            <div className="pl-6 text-mute">└── business_queries.sql</div>
            <div className="text-ink">├── dashboard/</div>
            <div className="pl-6 text-mute">└── customer_behavior_dashboard.pbix</div>
            <div className="text-ink">├── report/</div>
            <div className="pl-6 text-mute">└── Customer_Shopping_Behavior_Analysis.pdf</div>
            <div className="text-ink">├── presentation/</div>
            <div className="pl-6 text-mute">└── Customer_Shopping_Behavior_Analysis.pptx</div>
            <div className="text-ink">├── images/</div>
            <div className="pl-6 text-mute">├── dashboard_preview.png</div>
            <div className="pl-6 text-mute">└── project_workflow.png</div>
            <div className="text-ink">└── README.md</div>
          </div>
        </div>
      </section>

      {/* 12. Conclusion */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">10 · Summary</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Conclusion
        </h2>

        <div className="mt-4 rounded-2xl border border-line bg-surface-card p-6 space-y-3">
          <p className="text-xs sm:text-sm text-mute leading-relaxed">
            This individual project demonstrates an end-to-end data analytics workflow, transforming retail transaction data into meaningful business insights using Python, SQL and Power BI.
          </p>
          <p className="text-xs sm:text-sm text-mute leading-relaxed">
            It highlights practical skills in data preparation, exploratory analysis, SQL querying, customer segmentation, business intelligence and insight-driven recommendations.
          </p>
        </div>
      </section>

      {/* 13. Repository & Navigation Footer */}
      <footer className="mt-16 border-t border-line pt-8">
        <div className="rounded-2xl border border-line bg-surface-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-ink">Project Resources & Source Code</h3>
            <p className="text-xs text-mute mt-1">
              Full SQL queries, Jupyter analysis notebooks, and Power BI PBIX model on GitHub.
            </p>
          </div>
          <div>
            <a
              href="https://github.com/prasadnikam2005/customer-shopping-behavior-analysis"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
            >
              <Github size={13} />
              <span>GitHub Repository</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs font-medium">
          <Link
            href="/projects/student-academic-risk-prediction"
            className="inline-flex items-center gap-1.5 text-mute hover:text-cyan transition"
          >
            <ArrowLeft size={14} />
            <span>Previous: Student Academic Risk Prediction</span>
          </Link>

          <Link
            href="/projects/netflix-sql-analysis"
            className="inline-flex items-center gap-1.5 text-cyan hover:underline"
          >
            <span>Next Project: Netflix SQL Analysis</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </footer>
    </article>
  );
}
