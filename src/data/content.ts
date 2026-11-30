export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prasadnikam.vercel.app";
export const profile = {
  name: "Prasad Nikam",
  headline: "Building Intelligent Systems Through AI, Machine Learning & Software Engineering.",
  intro: "CSE (AI & ML) engineering student focused on practical AI applications, intelligent systems, backend development and data-driven solutions.",
  areas: ["Python", "Machine Learning", "NLP", "Generative AI", "FastAPI", "SQL"],
  facts: ["B.Tech CSE (AI & ML)", "Vishwakarma Institute of Information Technology, Pune", "CGPA 9.54/10"],
  email: "prashunikam2005@gmail.com",
  phone: "+91 9021819026",
  linkedin: "https://www.linkedin.com/in/prasad-nikam-a968a3290/",
  github: "https://github.com/prasadnikam2005",
  location: "Pune, Maharashtra, India",
  about: [
    "I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Vishwakarma Institute of Information Technology, Pune, with a current CGPA of 9.54/10.",
    "My technical experience spans software development, Python backend engineering, machine learning, NLP, generative AI and data analytics. I have worked on industry-oriented applications, database-backed APIs, LLM integrations and applied machine learning workflows.",
    "Beyond academics, I have presented research on Hinglish sentiment analysis at CSMA 2026 and contributed to student communities through the Google Student Ambassador program, college organizations and a student mentorship and engineering admission guidance initiative, EduPulse Guidance.",
    "I enjoy solving engineering problems, learning new technologies and turning ideas into practical, usable software.",
  ],
};
export const skills = [
  {
    group: "Programming Languages",
    items: ["Python", "SQL", "Java (Basic)"],
  },
  {
    group: "Backend & Software Development",
    items: ["FastAPI", "REST APIs", "SQLAlchemy", "Pydantic", "API Integration", "Streamlit"],
  },
  {
    group: "Machine Learning & Data Science",
    items: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "PyTorch",
      "XGBoost",
      "Feature Engineering",
      "Model Evaluation",
      "Classification",
    ],
  },
  {
    group: "AI, NLP & Generative AI",
    items: [
      "Natural Language Processing",
      "Large Language Models",
      "Groq API",
      "LangChain",
      "Hugging Face",
      "Prompt Engineering",
      "Bi-LSTM",
      "RAG Fundamentals",
    ],
  },
  {
    group: "Databases & Data Analytics",
    items: [
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "SQL Analytics",
      "Power BI",
      "Tableau",
      "Exploratory Data Analysis",
    ],
  },
  {
    group: "Development, Testing & Tools",
    items: ["Git", "GitHub", "Docker", "Pytest", "Bandit", "Pylint", "Semgrep", "n8n", "Gmail API"],
  },
];
export type ExpLink = {
  label: string;
  url: string;
  type: "website" | "repo" | "verify-offer" | "verify-cert" | "linkedin";
};

export type Exp = {
  org: string;
  role: string;
  period: string;
  type: string;
  project: string;
  summary: string;
  points: string[];
  stack: string;
  links: ExpLink[];
};

export const experience: Exp[] = [
  {
    org: "Two Registers",
    role: "Backend & AI Integration Developer",
    period: "August 2026 – November 2026",
    type: "Industry-Sponsored Project",
    project: "NextGen Corporate Platform — Next-Generation Corporate Website for Technology Companies with Automated Enquiry Management and Analytics Dashboard.",
    summary: "Selected for a collaborative industry-sponsored project developing an AI-powered corporate website with automated enquiry management and analytics capabilities.",
    points: [
      "Developed backend services and REST APIs using Python and FastAPI.",
      "Integrated PostgreSQL, Supabase, SQLAlchemy and Pydantic for database operations and request validation.",
      "Integrated Groq LLM APIs for enquiry classification, priority assessment, summarization and suggested team routing.",
      "Implemented automated email notification workflows using n8n webhooks and Gmail API.",
      "Designed a save-first enquiry processing flow to preserve submitted enquiry data even when external AI processing fails.",
    ],
    stack: "Python, FastAPI, SQLAlchemy, Pydantic, PostgreSQL, Supabase, Groq, n8n, Gmail API, Next.js, React, Tailwind CSS",
    links: [
      {
        label: "Visit Organization",
        url: "https://www.tworegisters.com/",
        type: "website",
      },
      {
        label: "View Project Repository",
        url: "https://github.com/prasadnikam2005/nextgen-corporate-platform",
        type: "repo",
      },
      {
        label: "Verify Project Offer",
        url: "https://verify.tworegisters.com/v/TR1.RlhqvxQuo2YY.lZJLbxpBEIT_SqsOOQ1ol5ejuWFsrZDAsgxKDhaHhm2YYdmZzcxsMIry36MlysPcfG19VV1d6h_4Dp0r2BIa65fe4yQfP8ygkKARoVBBw0OBobFqvIs-SEnPwR9ll6gI7BItJCUJUHiDxpO8pV4hTgIn6x3NfGh84CT0VbbRJqG9D7SWnXH-5A8Xmvm6YWcl0tkmQ9M2-ZqTlPTovrU2XGjJjg9Si0vErqSp49Ml2V2kB45m6zmUfSh4aHyx0Zy54lAzzV1MNrVJyO9p7vY-1L8D_VsNhe7sQTaY9LLPvWwIhXg7kD-DPO8Ns07SQGM6_7RcQKE5QOO-33l24gT9-ornwJG7oI4jG9nSk624hvqrGgyGeZaN77BRV_p45hOtTLBVV-fM-IZLecePBlk-mlz56dbYaKSiFbsjX6hgW525vLHPJ6Psii-4iubCVLRN4ltofDfBZqNwuOZehtinIthoaqZ7vzWc_k_x0XY74xoaL200tpJoaM2uinzqTMO--5Upfv4C.ymhPP4yHzUwMb8hDNshxmCc7ew9RFLH8g6uwdpFPAkJSzkvoBqicOv58UpxCAPYquXKUqTE3mjMkYtA5f8c3Bg",
        type: "verify-offer",
      },
      {
        label: "Verify Completion Certificate",
        url: "https://verify.tworegisters.com/v/TR1.RlhqvxQuo2YY.lZJNbxoxEIb_yug99GTQLp-Rb0AjhBSiKKDmEHEY2AGbZe2tbUpWVf97taC0KrdeR8_7zKuxf-IHdK5gC2isXzvT8cMwf4RCgkaEQgmNHRQYGqvau-iDFPQS_FF2iWa-qk-SrHc0k5Ds3u44CRQ-oPEsH6kzFyeBb4QPtQ-chN5kG20S2vtAa9kZ50_-0Fxt7KxEuthkaHJOvuIkBT2672cbGlqy44NU4hKxK2ji-NQku4v0laPZeg5FFwoeGt9sNBcuOVRMCxeTTeck5Pe0cHsfqluhv6uh0B6gl_VGnTzv9DMoxM9B9tDJ-lCQe6KooTFZfFk-QaE-QGPabZ1tOEG_v-MlcOS2qOPIRrb0bEuuoP6ker1-nmXDMTbqSh8vfKKVCbZkl2hmfM2F_MMPelk-GF35ydbYaKSkFbsjNzRnW164uNPno0F2xZ-4jKZhmp_rxPfQcDzCZqNwuPZehtilebDRVExTvzW3V_1M_O91W3EFjddzNLaUaGjNrox8aqVh3_6VCX79Bg.2Zk8Vtoj5F-mPtx7RO_UOLeGEBSReVR1I2bLk_AfCmAJOxoFG6zAQQFmJ8vzAD3jk7-akUn9xqxiGwsnjFAoCw",
        type: "verify-cert",
      },
    ],
  },
  {
    org: "MyWebRide Technologies",
    role: "AI/ML Project Trainee",
    period: "15 January 2026 – 30 April 2026",
    type: "Industry-Sponsored Project",
    project: "Multimodal LLM Driven Secure Code Synthesis and Explainable Debugging Framework with Static and Dynamic Analysis Integration.",
    summary: "Contributed to SecureCode AI, an LLM-driven code synthesis, debugging, testing and static-analysis framework. Developed most application modules independently within the project team.",
    points: [
      "Developed LLM-assisted code synthesis and automated code remediation workflows.",
      "Integrated Bandit, Pylint and Semgrep for static code analysis.",
      "Implemented automated test generation and Pytest validation workflows.",
      "Developed AI-assisted debugging and runtime error analysis capabilities.",
      "Contributed to modular application architecture and backend pipeline orchestration.",
    ],
    stack: "Python, Streamlit, Groq API, Pytest, Bandit, Pylint, Semgrep, Pillow, Tesseract OCR",
    links: [
      {
        label: "Visit Organization",
        url: "https://mywebride.com/",
        type: "website",
      },
      {
        label: "View Project Repository",
        url: "https://github.com/prasadnikam2005/securecode-ai",
        type: "repo",
      },
    ],
  },
  {
    org: "SimpleSight Solutions Private Limited",
    role: "Project Trainee",
    period: "July 2025 – November 2025",
    type: "Industry-Sponsored Academic Project",
    project: "Clinic Management System (CMS)",
    summary: "Contributed to a collaborative Clinic Management System project at Vishwakarma Institute of Information Technology under the guidance of an industrial mentor and faculty mentor, focusing on Python backend development and database integration.",
    points: [
      "Contributed to backend module development using Python.",
      "Worked with PostgreSQL and Supabase for database management and application data integration.",
      "Worked on SQL queries and query optimization to improve database query efficiency.",
      "Supported database schema design, data operations and backend workflows.",
      "Assisted with application testing and project documentation.",
    ],
    stack: "Python, PostgreSQL, Supabase, SQL",
    links: [
      {
        label: "Organization LinkedIn",
        url: "https://www.linkedin.com/company/simplesight-solutions-private-limited",
        type: "linkedin",
      },
    ],
  },
];
export type LeadStage = {
  stage: string;
  period: string;
  desc: string;
};

export type LeadMetric = {
  label: string;
  value: string;
};

export type Lead = {
  org: string;
  role: string;
  period: string;
  progression?: { from: string; to: string };
  desc: string;
  points: string[];
  stages?: LeadStage[];
  metrics?: LeadMetric[];
  note?: string;
};

export const leadership: Lead[] = [
  {
    org: "Google Student Ambassador Program",
    role: "Senior Ambassador – AI & Community Lead",
    period: "August 2025 – August 2026",
    progression: {
      from: "Student Ambassador",
      to: "Senior Ambassador",
    },
    desc: "Selected for the Google Student Ambassador Program and progressed to Senior Ambassador, leading campus-wide AI initiatives, outreach, and technical workshops.",
    stages: [
      {
        stage: "Stage 1",
        period: "August 2025 – March 2026",
        desc: "Selected as a Google Student Ambassador, contributing to AI awareness and campus outreach. Conducted 5+ workshops and reached 300+ students.",
      },
      {
        stage: "Stage 2",
        period: "April 2026 – August 2026",
        desc: "Re-selected for the 2026 program and progressed to Senior Ambassador. Led campus engagement activities and workshops focused on Google Gemini and emerging AI tools.",
      },
    ],
    points: [
      "Conducted 5+ technical workshops introducing generative AI, prompt engineering, and Google Gemini.",
      "Engaged 300+ students across campus outreach initiatives and developer community sessions.",
      "Mentored student peers on leveraging emerging Google AI technologies and developer tools.",
    ],
  },
  {
    org: "EduPulse Guidance",
    role: "Program & Operations Lead",
    period: "July 2023 – August 2026",
    desc: "Led an engineering admission guidance initiative focused on helping students make informed college and admission decisions through MHT-CET and JEE counselling.",
    points: [
      "Established and developed the initiative.",
      "Led student counselling and admission guidance activities.",
      "Coordinated team operations and resource management.",
      "Contributed to branding and student engagement.",
    ],
    metrics: [
      { label: "Students Guided", value: "1,000+" },
      { label: "Paid Users", value: "300+" },
      { label: "Team Members", value: "10+" },
      { label: "Counselling Interactions", value: "500+" },
    ],
    note: "Program leadership and active operational involvement concluded in August 2026.",
  },
  {
    org: "Artificial Intelligence and Machine Learning Student Society (AIMSS), VIT Pune",
    role: "Head of Finance",
    period: "March 2025 – May 2026",
    desc: "Handled finance-related responsibilities and supported the financial planning and execution of student society activities.",
    points: [
      "Financial planning and budgeting for society activities.",
      "Expense tracking and budget management.",
      "Sponsorship and financial coordination.",
      "Supporting financial decisions for events and initiatives.",
    ],
  },
  {
    org: "Entrepreneurship Development Cell (EDC), VIT Pune",
    role: "Associate Start-up Executive",
    period: "September 2024 – September 2025",
    desc: "Contributed to entrepreneurship initiatives and student engagement activities promoting innovation and startup awareness.",
    points: [
      "Supported startup-related events and initiatives.",
      "Assisted in entrepreneurship and innovation activities.",
      "Coordinated with student teams and participants.",
      "Contributed to campus entrepreneurship engagement.",
    ],
  },
];
export type Project = {
  slug: string;
  title: string;
  category: string;
  filterCategories: string[];
  org?: string;
  overview: string;
  highlight: string;
  problem: string;
  contribution: string;
  flow: string[];
  flowNote: string;
  stack: string[];
  details: string[];
  result?: string;
  caveat?: string;
  github?: string;
  demo?: string;
  colab?: string;
};

export const projects: Project[] = [
  {
    slug: "nextgen-corporate-platform",
    title: "NextGen Corporate Platform",
    category: "Full-Stack · Applied AI · Backend Engineering",
    filterCategories: ["Software & Backend", "AI & Machine Learning"],
    org: "Two Registers",
    overview: "AI-powered corporate website with an automated enquiry management and analytics system.",
    highlight: "Save-first enquiry architecture · Python & FastAPI backend · Groq LLM integration · n8n & Gmail automation",
    problem: "Incoming business enquiries need to be stored reliably, triaged and routed to the right team quickly without data loss if AI processing fails.",
    contribution: "Backend & AI/ML Developer within a collaborative team project: FastAPI services, database persistence, Groq LLM integration and automated notification workflows.",
    flow: ["Enquiry submitted", "Saved to PostgreSQL database first", "Groq AI analysis (triage & priority)", "Team recommendation & summary", "n8n webhook + Gmail notification"],
    flowNote: "System execution pipeline diagram.",
    stack: ["FastAPI", "Python", "SQLAlchemy", "Pydantic", "PostgreSQL", "Supabase", "Groq LLM", "n8n", "Next.js", "Tailwind CSS"],
    details: [
      "Designed a save-first flow where the original enquiry remains persisted even if external AI processing fails.",
      "Integrated Groq Llama 3.1 8B Instant for enquiry classification, priority assessment, summarization, and team routing recommendations.",
      "Connected backend workflows with n8n webhooks and Gmail-based automated email notifications.",
      "Implemented structured request and response validation using Pydantic and database interaction using SQLAlchemy.",
    ],
    github: "https://github.com/prasadnikam2005/nextgen-corporate-platform",
  },
  {
    slug: "securecode-ai",
    title: "SecureCode AI",
    category: "Software Engineering · LLM Tooling · Code Security",
    filterCategories: ["Software & Backend", "AI & Machine Learning"],
    org: "MyWebRide Technologies",
    overview: "AI-powered Python code generation, security analysis, debugging and Docker-based sandbox verification framework.",
    highlight: "Docker-isolated execution · Multi-tool static security analysis · AST-based dependency inspection · Evidence-based debugging and automated Pytest verification",
    problem: "Developers frequently switch between separate tools for code synthesis, security vulnerability scanning, linting, debugging, and unit test generation. This tool consolidates them into a unified pipeline.",
    contribution: "Developed application modules independently within the industry project team: generation pipelines, security scanners, debugging engine, and test orchestrator.",
    flow: ["Code input / prompt", "Dependency analysis", "Static security scan (Bandit, Pylint, Semgrep)", "AI-assisted debugging", "Pytest generation & controlled run", "Unified report"],
    flowNote: "Multi-stage analysis and validation pipeline.",
    stack: ["Python", "Streamlit", "Groq API", "Docker", "Pytest", "Bandit", "Pylint", "Semgrep", "Tesseract OCR"],
    details: [
      "Modular workflows for secure code generation, dependency review, and vulnerability pattern detection.",
      "Static analysis orchestration combining Bandit (security AST), Pylint (code quality), and Semgrep (rule-based scanning).",
      "Automated unit test generation using Pytest with controlled execution and test execution timeout limits.",
      "Unified reporting dashboard aggregating quality scores, vulnerabilities, and test results.",
    ],
    caveat: "Subprocess execution with timeouts is not a hardened OS- or container-level sandbox, and the tool does not guarantee vulnerability detection or vulnerability-free code.",
    github: "https://github.com/prasadnikam2005/securecode-ai",
  },
  {
    slug: "student-academic-risk-prediction",
    title: "Student Academic Risk Prediction",
    category: "Machine Learning · Predictive Analytics",
    filterCategories: ["AI & Machine Learning"],
    overview: "Machine learning model predicting student academic risk using the UCI Student Performance dataset containing 395 records.",
    highlight: "High-risk recall improved from 0.19 to 0.62 through threshold optimization",
    problem: "Early identification of students needing academic intervention, where missing a truly high-risk student is significantly more costly than a false positive.",
    contribution: "Individual project covering exploratory data analysis, feature engineering, cross-validated model benchmarking, and threshold optimization.",
    flow: ["Data preprocessing & encoding", "Data leakage prevention", "Stratified 5-fold CV across 6 algorithms", "Class imbalance management", "Decision threshold optimization", "Streamlit deployment"],
    flowNote: "Cross-validation and evaluation pipeline.",
    stack: ["Python", "Scikit-learn", "XGBoost", "Pandas", "NumPy", "Streamlit"],
    details: [
      "Benchmarked Logistic Regression, Decision Tree, Random Forest, KNN, and XGBoost using Stratified 5-Fold Cross-Validation.",
      "Addressed class imbalance by tuning decision thresholds specifically to maximize high-risk recall rather than overall accuracy.",
      "Built an interactive Streamlit application allowing educators to input student academic indicators and receive risk classifications.",
    ],
    result: "High-risk recall improved from 0.19 to 0.62 through threshold optimization. Recall is not accuracy; it specifically measures the proportion of actual at-risk students correctly identified.",
    demo: "https://student-academic-risk-prediction-iheuopuzngcocm77g5bx4j.streamlit.app/",
    github: "https://github.com/prasadnikam2005/student-academic-risk-prediction",
  },
  {
    slug: "customer-shopping-behavior-analytics",
    title: "Customer Shopping Behavior Analytics",
    category: "Data Analytics · Business Intelligence",
    filterCategories: ["Data & SQL"],
    overview: "Analytics case study covering more than 3,900 retail transactions to uncover purchasing patterns and revenue drivers.",
    highlight: "3,900+ retail transactions analyzed with Python, PostgreSQL, and an interactive Power BI dashboard",
    problem: "Retailers need actionable segmentation and purchasing pattern insights to optimize promotional discounts, shipping methods, and product categories.",
    contribution: "Individual analytics case study covering data cleaning, exploratory analysis, SQL aggregations, and business intelligence dashboard design.",
    flow: ["Data cleaning & validation", "Exploratory data analysis (EDA)", "PostgreSQL analytical queries", "Customer segmentation", "Interactive Power BI dashboard"],
    flowNote: "Data analysis and reporting workflow.",
    stack: ["Python", "Pandas", "NumPy", "PostgreSQL", "Power BI", "SQL"],
    details: [
      "Conducted exploratory data analysis across 3,900+ transaction records using Pandas and NumPy.",
      "Engineered PostgreSQL analytical queries to analyze revenue contribution across product categories, seasons, and subscription statuses.",
      "Evaluated discount effectiveness and customer purchase frequencies.",
      "Designed an interactive Power BI executive dashboard with dynamic filtering and KPI cards.",
    ],
    github: "https://github.com/prasadnikam2005/customer-shopping-behavior-analysis",
  },
  {
    slug: "netflix-sql-analysis",
    title: "Netflix SQL Analysis",
    category: "Database Engineering · SQL Analytics",
    filterCategories: ["Data & SQL"],
    overview: "SQL analysis using 15 business-oriented queries to explore the Netflix global catalogue.",
    highlight: "15 business-oriented analytical SQL queries executed on PostgreSQL",
    problem: "Extract practical business insights regarding content categorization, release trends, ratings, and regional distributions using pure relational SQL.",
    contribution: "Individual project designing database schema, loading raw data, and authoring 15 structured analytical queries.",
    flow: ["Dataset loading & schema definition", "PostgreSQL data ingestion", "Authoring 15 analytical SQL queries", "Insight extraction"],
    flowNote: "Relational database analysis flow.",
    stack: ["PostgreSQL", "SQL"],
    details: [
      "Imported raw media catalogue into a structured PostgreSQL database with appropriate data types and constraints.",
      "Authored 15 analytical SQL queries covering content type distributions, top-producing countries, rating breakdowns, and release year trends.",
      "Utilized window functions, CTEs, aggregation filters, and string manipulation in SQL.",
    ],
    github: "https://github.com/prasadnikam2005/Netflix_SQL_Project",
  },
  {
    slug: "federated-learning-qa",
    title: "Federated Learning for Question Answering",
    category: "Academic Machine Learning · NLP",
    filterCategories: ["AI & Machine Learning"],
    org: "Academic Project",
    overview: "Academic federated learning demonstration using Flower, DistilBERT, SQuAD v1.1 and FedAvg.",
    highlight: "Decentralized client/server training demonstration with Flower & FedAvg aggregation on DistilBERT",
    problem: "Demonstrate privacy-preserving natural language question-answering training across decentralized clients without centralizing sensitive text datasets.",
    contribution: "Academic demonstration exploring client/server federated orchestration, local model training, and global weight aggregation. This was an academic demonstration, not an industry deployment.",
    flow: ["Partition SQuAD v1.1 across clients", "Local DistilBERT fine-tuning", "Flower server coordination", "FedAvg parameter aggregation", "Global model evaluation"],
    flowNote: "Decentralized federated training demonstration.",
    stack: ["Python", "Flower", "DistilBERT", "PyTorch", "Hugging Face", "SQuAD v1.1", "FedAvg"],
    details: [
      "Simulated multi-client federated training on the SQuAD v1.1 question-answering dataset.",
      "Configured Flower server to orchestrate decentralized training rounds using the Federated Averaging (FedAvg) algorithm.",
      "Fine-tuned DistilBERT locally on client partitions to demonstrate parameter sharing without raw data transfer.",
    ],
    colab: "https://colab.research.google.com/drive/1PQflKwu4FDxe5x800lBfaGZkZE589M4t#scrollTo=2DSu3DS3-Vzu",
  },
];
export const research = {
  title: "Sentiment Analysis of Hinglish Tweets Related to Kumbh Mela Using Bi-LSTM",
  conference: "CSMA 2026 – International Conference on Complex Systems Modeling, Analysis & Applications",
  institution: "CHRIST (Deemed to be University)",
  location: "Pune Lavasa, India",
  date: "13 February 2026",
  status: "Presented at CSMA 2026",
  domain: "Natural Language Processing · Deep Learning · Sentiment Analysis",
  venue: "CSMA 2026",
  summary: "Developed a deep learning-based NLP model for sentiment classification of Hinglish (Hindi-English code-mixed) tweets related to Kumbh Mela using a Bidirectional Long Short-Term Memory (Bi-LSTM) architecture.",
  overviewExtended: "The research explores challenges associated with processing informal code-mixed social media text, including multilingual tokenization, inconsistent spelling, vocabulary variation and language switching.",
  takeaway: "This research provided practical exposure to deep learning-based NLP, sequential modeling and the challenges of sentiment classification in code-mixed languages. It explored how bidirectional contextual representations can be applied to informal Hinglish social media text.",
  paperUrl: null as string | null,
};
export type SemesterScore = {
  semester: string;
  sgpa: string;
};

export type EducationItem = {
  institution: string;
  clarification?: string;
  qualification: string;
  branch?: string;
  period: string;
  scoreHighlight: string;
  scoreLabel: string;
  secondaryScores?: { label: string; value: string }[];
  semesters?: SemesterScore[];
  areas?: string[];
  recognition?: { title: string; desc: string };
  activities?: string[];
};

export const education: EducationItem[] = [
  {
    institution: "Vishwakarma Institute of Information Technology , Pune",
    clarification: "Now merged with Vishwakarma Institute of Technology (VIT), Pune.",
    qualification: "Bachelor of Technology (B.Tech)",
    branch: "Computer Science and Engineering – Artificial Intelligence and Machine Learning (CSE – AI & ML)",
    period: "August 2023 – May 2027",
    scoreHighlight: "9.54 / 10",
    scoreLabel: "CGPA (till Sem 6)",
    semesters: [
      { semester: "Semester 1", sgpa: "8.95" },
      { semester: "Semester 2", sgpa: "9.43" },
      { semester: "Semester 3", sgpa: "9.67" },
      { semester: "Semester 4", sgpa: "9.33" },
      { semester: "Semester 5", sgpa: "9.77" },
      { semester: "Semester 6", sgpa: "10.00" },
    ],
    areas: [
      "Machine Learning",
      "Natural Language Processing",
      "Generative AI",
      "Deep Learning",
      "Data Science",
      "Software Engineering",
      "Database Management Systems",
    ],
  },
  {
    institution: "Gokhale Education Society's H.A.L. College of Science, Ozar Township, Nashik",
    qualification: "Higher Secondary Certificate (HSC) – Class XII, Science",
    period: "June 2022 – May 2023",
    scoreHighlight: "85.67%",
    scoreLabel: "HSC Board Percentage",
    secondaryScores: [
      { label: "MHT-CET Percentile", value: "98.27" },
      { label: "Class XI Percentage", value: "86%" },
    ],
    recognition: {
      title: "Merit Recognition – Physics & Chemistry",
      desc: "Recognized for overall proficiency and merit in Physics and Chemistry for academic performance during HSC 2022–23.",
    },
  },
  {
    institution: "Vainateya Vidyalaya, Niphad, Nashik",
    qualification: "Secondary School Certificate (SSC) – Class X",
    period: "June 2020 – May 2021",
    scoreHighlight: "96.80%",
    scoreLabel: "SSC Board Percentage",
    activities: ["Music", "Handwriting Competitions"],
  },
];
export type CertificationItem = {
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  category:
    | "Cloud Computing"
    | "Data Analytics & Business Intelligence"
    | "Artificial Intelligence & Machine Learning"
    | "Programming & Computer Science";
  skills?: string[];
  isRecent?: boolean;
};

export const certifications: CertificationItem[] = [
  {
    title: "AWS Solutions Architect_FSP",
    issuer: "NASSCOM",
    issueDate: "November 2026",
    category: "Cloud Computing",
    isRecent: true,
  },
  {
    title: "Tableau Business Intelligence Analyst",
    issuer: "Coursera",
    issueDate: "April 2026",
    credentialId: "RPR8PN4I6K8M",
    category: "Data Analytics & Business Intelligence",
  },
  {
    title: "Fundamentals of Natural Language Processing",
    issuer: "University of Colorado Boulder",
    issueDate: "April 2026",
    credentialId: "OB2BXVOB80FZ",
    category: "Artificial Intelligence & Machine Learning",
    skills: ["Natural Language Processing (NLP)"],
  },
  {
    title: "Generative AI: Introduction and Applications",
    issuer: "IBM",
    issueDate: "March 2026",
    credentialId: "H0R2IVMKBMES",
    category: "Artificial Intelligence & Machine Learning",
    skills: ["Generative AI"],
  },
  {
    title: "Data Structures and Algorithms in Java (Intermediate Level)",
    issuer: "Great Learning",
    issueDate: "April 2024",
    category: "Programming & Computer Science",
    skills: ["Java", "Data Structures"],
  },
];
