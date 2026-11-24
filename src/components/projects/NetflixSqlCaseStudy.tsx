"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  Database,
  Terminal,
  Code2,
  Table,
  Layers,
  FileCode,
  CheckCircle2,
  Copy,
  Check,
  FolderTree,
  FileText,
  Filter,
  ExternalLink,
  Sparkles,
  HelpCircle,
  Lightbulb,
  Globe,
  Film,
  Tv,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function NetflixSqlCaseStudy() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activeCodeTab, setActiveCodeTab] = useState<number>(0);

  const handleCopy = (code: string, index: number) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  const schemaColumns = [
    { name: "show_id", type: "VARCHAR(5)", desc: "Unique identifier for each show/movie" },
    { name: "type", type: "VARCHAR(10)", desc: "Content format ('Movie' or 'TV Show')" },
    { name: "title", type: "VARCHAR(250)", desc: "Title of the media catalogue entry" },
    { name: "director", type: "VARCHAR(550)", desc: "Director names (comma-separated or single)" },
    { name: "casts", type: "VARCHAR(1050)", desc: "Featured actors and cast members" },
    { name: "country", type: "VARCHAR(550)", desc: "Production countries of origin" },
    { name: "date_added", type: "VARCHAR(55)", desc: "Catalogue ingestion date string" },
    { name: "release_year", type: "INT", desc: "Calendar release year of media item" },
    { name: "rating", type: "VARCHAR(15)", desc: "Audience maturity rating (e.g., TV-MA, PG-13)" },
    { name: "duration", type: "VARCHAR(15)", desc: "Runtime in minutes or season count" },
    { name: "listed_in", type: "VARCHAR(250)", desc: "Genres and descriptive category tags" },
    { name: "description", type: "VARCHAR(550)", desc: "Brief storyline summary and synopsis" },
  ];

  const pipelineStages = [
    {
      num: "01",
      title: "Dataset Loading & Schema Definition",
      desc: "Inspect the raw Kaggle Netflix dataset and construct the relational table structure in PostgreSQL with appropriate data types and constraints.",
    },
    {
      num: "02",
      title: "PostgreSQL Data Ingestion",
      desc: "Ingest the media catalogue into PostgreSQL for fast indexing, relational integrity, and structured SQL analytical execution.",
    },
    {
      num: "03",
      title: "Analytical SQL Query Development",
      desc: "Engineer 15 business-oriented SQL queries employing Common Table Expressions (CTEs), window functions, string unnesting, and aggregation logic.",
    },
    {
      num: "04",
      title: "Business Insight Extraction",
      desc: "Interpret relational query results to uncover global content distribution, ratings, release trends, regional patterns, and text-based categories.",
    },
  ];

  const advancedTechniques = [
    {
      name: "Common Table Expressions (CTEs)",
      desc: "Used `WITH new_table AS (...)` to structure multi-step keyword classification queries cleanly.",
    },
    {
      name: "Window Functions",
      desc: "Employed `RANK() OVER (PARTITION BY type ORDER BY count(*) DESC)` to determine top ratings per content type.",
    },
    {
      name: "Aggregate & Window Grouping",
      desc: "Utilized `COUNT(*)`, `ROUND()`, `AVG`, and arithmetic percentage computations on country subsets.",
    },
    {
      name: "String Manipulation & Array Unnesting",
      desc: "Applied `STRING_TO_ARRAY()`, `UNNEST()`, `TRIM()`, and `SPLIT_PART()` to parse comma-separated cast and country fields.",
    },
    {
      name: "Conditional Logic & Pattern Matching",
      desc: "Implemented `CASE WHEN ... THEN ... ELSE` alongside `ILIKE` for case-insensitive keyword categorization.",
    },
    {
      name: "Date Parsing & Interval Arithmetic",
      desc: "Used `TO_DATE()`, `CURRENT_DATE`, `INTERVAL '5 years'`, and `EXTRACT(YEAR FROM ...)` for temporal queries.",
    },
  ];

  const businessProblemGroups = [
    {
      category: "Content Distribution",
      badge: "3 Queries",
      queries: [
        {
          num: "01",
          question: "Count the number of Movies vs TV Shows",
          logic: "Groups by content type to calculate relative distribution across the global catalogue.",
        },
        {
          num: "02",
          question: "Find the most common rating for movies and TV shows",
          logic: "Applies RANK() window partition over types ordered by count descending to identify top rating per format.",
        },
        {
          num: "03",
          question: "List all movies released in a specific year (e.g., 2020)",
          logic: "Filters catalogue records where type = 'Movie' and release_year matches the target calendar year.",
        },
      ],
    },
    {
      category: "Geographical Analysis",
      badge: "3 Queries",
      queries: [
        {
          num: "04",
          question: "Find the top 5 countries with the most content on Netflix",
          logic: "Unnests comma-separated country strings into individual rows, trims whitespace, and groups by country.",
        },
        {
          num: "10",
          question: "Find each year and average numbers of content release in India",
          logic: "Calculates yearly Indian content volume and percentage share relative to India's total catalogue presence.",
        },
        {
          num: "14",
          question: "Top 10 actors who appeared in the highest number of movies in India",
          logic: "Unnests casts array for Indian titles to aggregate appearance frequencies across leading performers.",
        },
      ],
    },
    {
      category: "Content Duration & Trends",
      badge: "3 Queries",
      queries: [
        {
          num: "05",
          question: "Identify the longest movie",
          logic: "Queries maximum duration value among Movie titles using subquery matching.",
        },
        {
          num: "06",
          question: "Find content added in the last 5 years",
          logic: "Parses string date_added to native SQL dates and compares against current_date - interval '5 years'.",
        },
        {
          num: "08",
          question: "List all TV shows with more than 5 seasons",
          logic: "Splits duration text by space delimiter and casts season counter to numeric for threshold comparison.",
        },
      ],
    },
    {
      category: "Directors, Actors & Genres",
      badge: "4 Queries",
      queries: [
        {
          num: "07",
          question: "Find all movies/TV shows by director 'Rajiv Chilaka'",
          logic: "Filters exact matches on director field to extract complete creative filmography.",
        },
        {
          num: "09",
          question: "Count the number of content items in each genre",
          logic: "Splits listed_in category strings to aggregate title distributions across unique genre tags.",
        },
        {
          num: "11",
          question: "List all movies that are documentaries",
          logic: "Performs case-insensitive pattern matching with ILIKE '%documentaries%' on genre listings.",
        },
        {
          num: "13",
          question: "Find how many movies actor 'Salman Khan' appeared in last 10 years",
          logic: "Combines ILIKE cast filter with relative temporal extraction over the preceding decade.",
        },
      ],
    },
    {
      category: "Data Quality & Categorization",
      badge: "2 Queries",
      queries: [
        {
          num: "12",
          question: "Find all content records without a director",
          logic: "Audits dataset completeness by filtering records where director IS NULL.",
        },
        {
          num: "15",
          question: "Categorize content as Good or Bad using description keywords",
          logic: "Uses a CTE with CASE WHEN testing for 'kill' or 'violence' keywords, grouping aggregate counts per label.",
        },
      ],
    },
  ];

  const showcaseSnippets = [
    {
      title: "Relational Schema Definition",
      filename: "Schemas.sql",
      desc: "PostgreSQL DDL script establishing table structure, primary field sizes, and column constraints.",
      code: `-- SCHEMAS of Netflix
DROP TABLE IF EXISTS netflix;
CREATE TABLE netflix
(
    show_id      VARCHAR(5),
    type         VARCHAR(10),
    title        VARCHAR(250),
    director     VARCHAR(550),
    casts        VARCHAR(1050),
    country      VARCHAR(550),
    date_added   VARCHAR(55),
    release_year INT,
    rating       VARCHAR(15),
    duration     VARCHAR(15),
    listed_in    VARCHAR(250),
    description  VARCHAR(550)
);

SELECT * FROM netflix;`,
    },
    {
      title: "Q2: Most Common Rating via Window Functions",
      filename: "Solutions of 15 business problems.sql",
      desc: "Uses RANK() window function partitioned by content type to locate dominant maturity ratings.",
      code: `-- 2. Find the most common rating for movies and TV shows
SELECT type, rating
FROM (
    SELECT 
        type, 
        rating, 
        COUNT(*),
        RANK() OVER (PARTITION BY type ORDER BY COUNT(*) DESC) AS ranking
    FROM netflix
    GROUP BY type, rating
) AS t1
WHERE ranking = 1;`,
    },
    {
      title: "Q4: Country Extraction with UNNEST & STRING_TO_ARRAY",
      filename: "Solutions of 15 business problems.sql",
      desc: "Expands comma-separated country attributes into normalized tabular rows for accurate aggregation.",
      code: `-- 4. Find the top 5 countries with the most content on Netflix
SELECT 
    TRIM(UNNEST(STRING_TO_ARRAY(country, ','))) AS new_country,
    COUNT(show_id) AS total_content
FROM netflix 
GROUP BY 1
ORDER BY 2 DESC 
LIMIT 5;`,
    },
    {
      title: "Q10: India Release Trends & Percentage Calculation",
      filename: "Solutions of 15 business problems.sql",
      desc: "Calculates annual content release volume in India and computes relative percentage share.",
      code: `-- 10. Find each year and the average numbers of content release in India on Netflix.
-- Return top 5 years with highest avg content release!
SELECT 
    release_year AS year,
    COUNT(*) AS yearly_content,
    ROUND(COUNT(*)::numeric / (SELECT COUNT(*) FROM netflix WHERE country = 'India')::numeric * 100, 2) AS avg_content
FROM netflix
WHERE country = 'India'
GROUP BY 1;`,
    },
    {
      title: "Q15: CTE Keyword Categorization (Rule-Based Exercise)",
      filename: "Solutions of 15 business problems.sql",
      desc: "Demonstrates Common Table Expression (CTE) usage to classify content descriptions into 'Bad' vs 'Good'.",
      code: `-- 15. Categorize the content based on the presence of keywords 'kill' and 'violence'
-- Label content containing these keywords as 'Bad' and all other content as 'Good'
WITH new_table AS (
    SELECT 
        *, 
        CASE
            WHEN description ILIKE '%kill%' OR description ILIKE '%violence%' THEN 'Bad'
            ELSE 'Good'
        END AS category
    FROM netflix        
)
SELECT category, COUNT(*) 
FROM new_table
GROUP BY category;`,
    },
  ];

  const findings = [
    {
      title: "Content Diversity",
      tag: "Catalogue Breadth",
      desc: "Netflix's catalogue encompasses a wide range of movies and TV shows across diverse maturity ratings and genre classifications, catering to multi-demographic global viewership.",
      icon: Film,
    },
    {
      title: "Regional Insights",
      tag: "India Focus",
      desc: "The analysis explores India's content contribution, release-year growth trajectories, and identifies frequently appearing actors across Indian film and series productions.",
      icon: Globe,
    },
    {
      title: "Content Categorization",
      tag: "Keyword Rules",
      desc: "Keyword-based categorization demonstrates how descriptive synopsis text can be parsed using SQL string pattern matching to classify catalogue entries based on selected terms.",
      icon: Terminal,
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
          <Badge variant="cyan">Database Engineering</Badge>
          <Badge variant="blue">SQL Analytics</Badge>
          <Badge variant="violet">PostgreSQL</Badge>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-5xl font-normal text-ink tracking-tight">
              Netflix Movies and TV Shows Data Analysis
            </h1>
          </div>
          <div className="relative h-12 w-28 shrink-0 overflow-hidden rounded-lg border border-line bg-surface-card p-1">
            <Image
              src="/images/projects/netflix_logo.png"
              alt="Netflix SQL Project Logo"
              fill
              className="object-contain p-1"
              sizes="112px"
            />
          </div>
        </div>

        <p className="mt-4 text-base sm:text-lg text-mute leading-relaxed max-w-3xl">
          A PostgreSQL-based SQL analytics project using 15 business-oriented queries to explore Netflix's global content catalogue, including content distribution, ratings, genres, release trends and regional patterns.
        </p>

        {/* Action Button */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/prasadnikam2005/Netflix_SQL_Project"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
          >
            <Github size={14} aria-hidden="true" />
            <span>View Source Code on GitHub</span>
          </a>
        </div>

        {/* Quick Facts Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-surface-card/90 p-4 sm:grid-cols-4 sm:gap-4 text-xs font-mono">
          <div>
            <span className="text-mute block text-[11px]">Project Type</span>
            <span className="text-ink font-semibold mt-0.5 block">Individual SQL Project</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Database Engine</span>
            <span className="text-cyan font-semibold mt-0.5 block">PostgreSQL</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Query Suite</span>
            <span className="text-ink font-semibold mt-0.5 block">15 Business Queries</span>
          </div>
          <div>
            <span className="text-mute block text-[11px]">Techniques</span>
            <span className="text-emerald font-semibold mt-0.5 block">CTEs · Windows · Unnest</span>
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
            Netflix's global content catalogue contains rich metadata about movies, TV shows, ratings, directors, actors, countries, and release years.
          </p>
          <div className="mt-4 space-y-2">
            <span className="text-[11px] font-mono text-cyan block font-semibold uppercase tracking-wider">
              Core Business Questions:
            </span>
            <ul className="space-y-1.5 text-xs text-mute">
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>What is the distribution of Movies and TV Shows?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>Which ratings are most common across content types?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>Which countries contribute the most content?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>What are the historical release trends over time?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>Which actors and directors appear frequently in Indian content?</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan mt-0.5">·</span>
                <span>How can content be categorized using descriptive keywords?</span>
              </li>
            </ul>
          </div>
          <p className="mt-4 text-xs text-mute/90 leading-relaxed border-t border-line/60 pt-3 italic">
            Objective: Use relational SQL analysis to extract meaningful insights about content distribution, ratings, regional trends, genres, and catalogue characteristics.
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
            Individual SQL Project
          </div>
          <p className="mt-3 text-xs text-mute leading-relaxed">
            Independently designed the relational database schema, loaded the Netflix dataset into PostgreSQL and developed 15 structured SQL queries to extract business-oriented insights.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-mute">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Architected the PostgreSQL table schema with appropriate VARCHAR and INT data types matching catalogue metadata requirements.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Loaded raw CSV records into PostgreSQL, validating row counts, missing values, and data type compatibility.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Authored 15 analytical SQL queries covering content distribution, regional trends, window ranking, and array unnesting.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={13} className="text-emerald shrink-0 mt-0.5" />
              <span>Documented complete problem formulations, query explanations, and reproducible PostgreSQL scripts in GitHub.</span>
            </li>
          </ul>
        </SpotlightCard>
      </section>

      {/* 3. Dataset Overview */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">01 · Data Profile</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Dataset Overview
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Sourced from Kaggle (Shivam Bansal's Netflix Movies and TV Shows dataset) and structured in PostgreSQL.
        </p>

        {/* Dataset Meta Banner */}
        <div className="mt-6 rounded-xl border border-line bg-surface-card p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
          <div>
            <span className="font-semibold text-ink">Source:</span>{" "}
            <span className="text-mute">Kaggle — Shivam Bansal&apos;s Netflix Movies and TV Shows</span>
          </div>
          <a
            href="https://www.kaggle.com/datasets/shivamb/netflix-shows"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-cyan hover:underline"
          >
            <span>View Dataset on Kaggle</span>
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Columns Grid */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {schemaColumns.map((col) => (
            <div
              key={col.name}
              className="rounded-xl border border-line bg-surface-card p-3.5 transition hover:border-cyan/30"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan">{col.name}</span>
                <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-mute border border-line">
                  {col.type}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-mute leading-normal">{col.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-line bg-surface-card p-4 text-xs text-mute">
          <p>
            <strong className="text-ink">Relational Architecture:</strong> The project uses a structured relational schema in PostgreSQL to store and index the Netflix catalogue, enabling flexible multi-dimensional aggregations without data distortion.
          </p>
        </div>
      </section>

      {/* 4. System Architecture & Execution Pipeline */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">02 · Pipeline</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          System Architecture & Execution Pipeline
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Relational database analysis and SQL-based business intelligence workflow.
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

        <div className="mt-4 text-center">
          <span className="font-mono text-xs text-mute">
            Relational database analysis and SQL-based business intelligence workflow.
          </span>
        </div>
      </section>

      {/* 5. Key Implementation Details & Advanced SQL Techniques */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">03 · Technical Highlights</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Key Implementation Details
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Database schema design and analytical SQL techniques implemented across the repository scripts.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {advancedTechniques.map((tech) => (
            <div
              key={tech.name}
              className="rounded-xl border border-line bg-surface-card p-4 transition hover:border-cyan/30"
            >
              <div className="flex items-center gap-2 text-cyan font-mono text-xs font-semibold">
                <Code2 size={14} />
                <span>{tech.name}</span>
              </div>
              <p className="mt-2 text-xs text-mute leading-relaxed">{tech.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Business Problems Analyzed (15 Queries Grouped) */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">04 · Problem Directory</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          15 Business Problems Analyzed
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Analytical questions formulated and solved to investigate Netflix catalogue characteristics across 5 operational dimensions.
        </p>

        <div className="mt-6 space-y-6">
          {businessProblemGroups.map((group) => (
            <div key={group.category} className="rounded-2xl border border-line bg-surface-card p-5">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <h3 className="text-sm font-semibold text-ink flex items-center gap-2">
                  <Database size={15} className="text-cyan" />
                  <span>{group.category}</span>
                </h3>
                <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan">
                  {group.badge}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {group.queries.map((q) => (
                  <div
                    key={q.num}
                    className="flex items-start gap-3 rounded-lg border border-line/60 bg-surface/60 p-3 text-xs"
                  >
                    <span className="font-mono font-bold text-cyan shrink-0 mt-0.5">
                      Q{q.num}
                    </span>
                    <div>
                      <h4 className="font-medium text-ink">{q.question}</h4>
                      <p className="mt-1 text-[11px] text-mute">{q.logic}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. SQL Code Showcase (Interactive) */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">05 · Source Code</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          SQL Code Showcase
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Selected authentic SQL queries directly from the repository illustrating table creation, window ranking, string unnesting, and CTE filtering.
        </p>

        {/* Tab Selector */}
        <div className="mt-6 flex flex-wrap gap-2">
          {showcaseSnippets.map((snip, idx) => (
            <button
              key={snip.title}
              type="button"
              onClick={() => setActiveCodeTab(idx)}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono transition ${
                activeCodeTab === idx
                  ? "border border-cyan/40 bg-cyan/10 text-cyan font-semibold shadow-sm"
                  : "border border-line bg-surface-card text-mute hover:text-ink hover:border-line/80"
              }`}
            >
              {snip.title.split(":")[0]}
            </button>
          ))}
        </div>

        {/* Active Snippet Display */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-[#050814] shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-line/80 bg-surface-card/90 px-4 py-3 gap-2">
            <div>
              <div className="text-xs font-semibold text-ink">
                {showcaseSnippets[activeCodeTab].title}
              </div>
              <div className="font-mono text-[11px] text-mute">
                File: {showcaseSnippets[activeCodeTab].filename}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(showcaseSnippets[activeCodeTab].code, activeCodeTab)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-mono text-mute transition hover:border-cyan/40 hover:text-cyan"
              >
                {copiedIndex === activeCodeTab ? (
                  <>
                    <Check size={12} className="text-emerald" />
                    <span className="text-emerald">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy SQL</span>
                  </>
                )}
              </button>

              <a
                href="https://github.com/prasadnikam2005/Netflix_SQL_Project"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-mute hover:text-cyan transition"
              >
                <span>Full Repo</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </div>

          <div className="p-4 text-xs text-mute/90 border-b border-line/40 bg-surface/30">
            {showcaseSnippets[activeCodeTab].desc}
          </div>

          <pre className="overflow-x-auto p-4 text-xs font-mono text-emerald/90 leading-relaxed">
            <code>{showcaseSnippets[activeCodeTab].code}</code>
          </pre>
        </div>
      </section>

      {/* 8. Key Findings */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">06 · Insights</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Key Findings
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Core insights derived from relational querying without extrapolated statistical claims.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {findings.map((f) => {
            const Icon = f.icon;
            return (
              <SpotlightCard key={f.title} className="p-5 bg-surface-card">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                      <Icon size={14} />
                    </span>
                    <h3 className="text-sm font-semibold text-ink">{f.title}</h3>
                  </div>
                </div>
                <div className="mt-2">
                  <span className="rounded-full border border-line bg-surface px-2 py-0.5 text-[10px] font-mono text-cyan">
                    {f.tag}
                  </span>
                </div>
                <p className="mt-3 text-xs text-mute leading-relaxed">{f.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* 9. Technology Stack */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">07 · Stack</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Technology Stack
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Classified under Database Engineering and SQL Analytics.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan">
              Relational Database Engine
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="cyan" className="text-xs">PostgreSQL</Badge>
            </div>
            <p className="mt-2 text-xs text-mute">
              Used for database creation, table DDL, indexing, and executing structured analytics.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-card p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan">
              Query Language & Techniques
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="default" className="text-xs">SQL</Badge>
              <Badge variant="blue" className="text-xs">CTEs</Badge>
              <Badge variant="emerald" className="text-xs">Window Functions</Badge>
              <Badge variant="violet" className="text-xs">Array Operations</Badge>
            </div>
            <p className="mt-2 text-xs text-mute">
              Common table expressions, window ranking, string parsing, and conditional aggregations.
            </p>
          </div>
        </div>
      </section>

      {/* 10. Repository Structure */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan uppercase tracking-wider">08 · Project Structure</span>
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-normal text-ink tracking-tight">
          Repository Structure
        </h2>
        <p className="mt-2 text-xs text-mute max-w-2xl">
          Clean repository structure reflecting the actual GitHub directory organization.
        </p>

        <div className="mt-6 rounded-2xl border border-line bg-surface-card p-5 font-mono text-xs">
          <div className="flex items-center gap-2 text-cyan border-b border-line pb-3 font-semibold">
            <FolderTree size={14} />
            <span>Netflix_SQL_Project/</span>
          </div>
          <div className="mt-3 space-y-1.5 text-mute">
            <div className="text-ink">├── Business Problems Netflix.sql</div>
            <div className="text-ink">├── README.md</div>
            <div className="text-ink">├── Schemas.sql</div>
            <div className="text-ink">├── Solutions of 15 business problems.sql</div>
            <div className="text-ink">├── logo.png</div>
            <div className="text-ink">└── netflix_titles.csv</div>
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
            This individual project demonstrates practical SQL and relational database skills through structured schema design, PostgreSQL data ingestion and 15 business-oriented analytical queries.
          </p>
          <p className="text-xs sm:text-sm text-mute leading-relaxed">
            It showcases the application of SQL techniques to explore real-world media catalogue data and extract useful insights.
          </p>
        </div>
      </section>

      {/* 12. Repository & Navigation Footer */}
      <footer className="mt-16 border-t border-line pt-8">
        <div className="rounded-2xl border border-line bg-surface-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-ink">Project Source Code & SQL Scripts</h3>
            <p className="text-xs text-mute mt-1">
              Full PostgreSQL DDL schemas and complete 15 business problem solutions on GitHub.
            </p>
          </div>
          <div>
            <a
              href="https://github.com/prasadnikam2005/Netflix_SQL_Project"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-xs font-medium text-white shadow-md shadow-blue/20 transition hover:bg-blue/90"
            >
              <Github size={13} />
              <span>View Source Code on GitHub</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between text-xs font-medium">
          <Link
            href="/projects/customer-shopping-behavior-analytics"
            className="inline-flex items-center gap-1.5 text-mute hover:text-cyan transition"
          >
            <ArrowLeft size={14} />
            <span>Previous: Customer Shopping Analytics</span>
          </Link>

          <Link
            href="/projects/federated-learning-qa"
            className="inline-flex items-center gap-1.5 text-cyan hover:underline"
          >
            <span>Next Project: Federated Learning for QA</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </footer>
    </article>
  );
}
