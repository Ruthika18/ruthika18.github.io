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
  subtitle: string;
  description: string;
  introduction: string[];
  status: string;
  logo: string;
  category: string;
  tags: string[];
  details: { title: string; paragraphs: string[] }[];
  photo?: { src: string; alt: string; caption: string; width: number; height: number };
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "avail",
    title: "Avail",
    subtitle: "Helping people discover benefits and opportunities they might be missing.",
    description:
      "I've always found it interesting how much useful information is available online, yet finding something relevant to your own situation can be surprisingly difficult. That was the idea behind Avail.",
    introduction: [
      "I've always found it interesting how much useful information is available online, yet finding something relevant to your own situation can be surprisingly difficult.",
      "That was the idea behind Avail. I wanted to build something where people could share a little about themselves and discover government benefits, healthcare assistance, educational programs, and other opportunities they might not have known about.",
    ],
    status: "Personal project · Proof of concept",
    logo: "/projects/avail.png",
    category: "AI for Social Good",
    tags: ["Python", "Streamlit", "Tavily", "OpenAI", "Pydantic"],
    details: [
      {
        title: "What I worked on",
        paragraphs: [
          "One of the most interesting parts of building Avail was figuring out how to make its recommendations reliable. I didn't want an AI model simply telling someone they qualified for a program without any evidence.",
          "I used live web research, official sources, and eligibility validation to help people understand what they might qualify for and where they could learn more.",
        ],
      },
      {
        title: "What I took away",
        paragraphs: [
          "For me, Avail was an opportunity to experiment with AI while working on a problem that could genuinely be useful to someone.",
        ],
      },
    ],
  },
  {
    slug: "clarity",
    title: "Clarity",
    subtitle: "An AI-powered sales and marketing assistant for small businesses.",
    description:
      "I built Clarity with my team at the Claude × Tavily Build Day in Seattle. We wanted to explore how AI could help small business owners who don't necessarily have the time or resources for a dedicated sales and marketing team.",
    introduction: [
      "I built Clarity with my team at the Claude × Tavily Build Day in Seattle. We wanted to explore how AI could help small business owners who don't necessarily have the time or resources for a dedicated sales and marketing team.",
      "Clarity helps them find local events, research competitors, and draft outreach messages.",
    ],
    status: "Hackathon team project · 5th of 29 teams",
    logo: "/projects/clarity.png",
    category: "Agentic AI",
    tags: ["Python", "Claude", "Tavily", "Streamlit"],
    github: "https://github.com/maherjames89/Clarity",
    demo: "https://github.com/maherjames89/Clarity#demo",
    photo: {
      src: "/projects/clarity-team.jpg",
      alt: "Clarity team together at the Seattle Build Day hackathon",
      caption: "With my team at the Claude × Tavily Build Day in Seattle, December 2026.",
      width: 1024,
      height: 768,
    },
    details: [
      {
        title: "What I worked on",
        paragraphs: [
          "I was responsible for building the Events feature. Finding events was one thing, but figuring out whether an event was actually relevant to a particular business was a much more interesting problem. I considered factors like the business's target audience, budget, vendor fees, and application deadlines.",
        ],
      },
      {
        title: "Building together",
        paragraphs: [
          "It was a really fun experience working with people from different technical backgrounds, and we ended up placing 5th out of 29 teams!",
        ],
      },
    ],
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
