export const site = {
  name: "Ruthika Aliminati",
  role: "Business Intelligence Analyst",
  tagline:
    "I build dashboards that help move teams faster and measure what matters.",
  skills: [
    "Business Intelligence",
    "Data Visualization",
    "SQL & Analytics",
    "Dashboard Design",
  ],
  email: "hello@ruthikaaliminati.com",
  linkedin: "https://linkedin.com/in/ruthikaaliminati",
  github: "https://github.com/ruthikaaliminati",
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  impact: string;
  tags: string[];
  featured?: boolean;
  category: string;
};

export const projects: Project[] = [
  {
    slug: "executive-kpi-dashboard",
    title: "Executive KPI Dashboard",
    description:
      "Designed a real-time executive dashboard consolidating revenue, retention, and operational metrics into a single source of truth for leadership.",
    impact: "Reduced reporting time by 80% across 4 departments",
    tags: ["Tableau", "SQL", "dbt"],
    featured: true,
    category: "Dashboard Design",
  },
  {
    slug: "customer-churn-model",
    title: "Customer Churn Prediction Pipeline",
    description:
      "Built an end-to-end analytics pipeline that surfaces at-risk accounts weekly, giving account teams actionable insights before churn happens.",
    impact: "Identified 200+ at-risk accounts in first quarter",
    tags: ["Python", "Looker", "BigQuery"],
    featured: true,
    category: "Predictive Analytics",
  },
  {
    slug: "self-serve-analytics",
    title: "Self-Serve Analytics Portal",
    description:
      "Created a governed self-serve layer so business teams could explore data independently without waiting on analyst requests.",
    impact: "Cut ad-hoc request backlog by 60%",
    tags: ["Power BI", "Semantic Layer", "Governance"],
    category: "Analytics Engineering",
  },
  {
    slug: "marketing-attribution",
    title: "Multi-Touch Attribution Model",
    description:
      "Developed a attribution framework connecting marketing spend to pipeline, giving the growth team clarity on channel ROI.",
    impact: "Reallocated $150K budget to top-performing channels",
    tags: ["SQL", "dbt", "Looker"],
    category: "Marketing Analytics",
  },
  {
    slug: "ops-efficiency-tracker",
    title: "Operations Efficiency Tracker",
    description:
      "Automated daily ops reporting with anomaly detection alerts, replacing manual spreadsheet workflows across three teams.",
    impact: "Saved 15+ hours per week in manual reporting",
    tags: ["Tableau", "Airflow", "PostgreSQL"],
    category: "Operations Analytics",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: "Intuitive Surgical",
    role: "Business Intelligence Analyst Intern",
    period: "Jun 2025 – Aug 2025",
    location: "Sunnyvale, CA",
    highlights: [
      "Analyzed 2M+ device testing records with SQL in Snowflake, detecting process anomalies 3× faster",
      "Validated BOM and supplier data for 1,000+ parts, surfacing over $1M in weekly production risk",
      "Built dashboards tracking 3,000+ change orders, highlighting workloads and bottlenecks for leadership",
    ],
  },
  {
    company: "University of Massachusetts Boston",
    role: "NLP Research Assistant",
    period: "Oct 2024 – May 2025",
    location: "Boston, MA",
    highlights: [
      "Cleaned and validated unstructured datasets with Python for statistical analysis and modeling",
      "Built Logistic Regression and Naive Bayes models to identify misinformation, achieving 85% accuracy",
      "Tested whether embedded links and images predicted misinformation using hypothesis tests",
    ],
  },
  {
    company: "Supraja Healthcare Group",
    role: "Healthcare Data Analyst",
    period: "Feb 2022 – Dec 2023",
    location: "Hyderabad, India",
    highlights: [
      "Analyzed patient and appointment data with Excel and Power Query to assess operational performance",
      "Built Power BI dashboards for patient volume, occupancy, and revenue, cutting manual reporting by 10%",
      "Resolved KPI discrepancies across sources to improve reporting accuracy and consistency",
    ],
  },
  {
    company: "The Indian Conclave",
    role: "Policy Data Intern",
    period: "Sep 2021 – Jan 2022",
    location: "Hyderabad, India",
    highlights: [
      "Analyzed data from 10+ districts to evaluate a public health program’s effectiveness",
      "Presented recommendations projected to improve beneficiary coverage by 15%",
    ],
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];
