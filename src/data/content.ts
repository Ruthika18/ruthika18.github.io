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
  status: string;
  logo: string;
  category: string;
  tags: string[];
  details: { title: string; body: string }[];
  github?: string;
};

export const projects: Project[] = [
  {
    slug: "avail",
    title: "Avail",
    subtitle: "Find the benefits you might be missing.",
    description:
      "There are so many public benefits and free opportunities that people never hear about, even when they may qualify. I built Avail to make those opportunities easier to find. It takes a few details about a person, researches relevant programs in their state, and explains the eligibility requirements with links to official sources.",
    status: "Personal project · Proof of concept",
    logo: "/projects/avail.png",
    category: "AI for Social Good",
    tags: ["Python", "Streamlit", "Tavily", "OpenAI", "Pydantic"],
    details: [
      {
        title: "The problem",
        body: "Finding out what support is available can mean searching across dozens of government websites, reading complicated eligibility criteria, and still not knowing where to start. I wanted to make that discovery process more approachable for people looking for healthcare, financial assistance, education, career support, and other local opportunities.",
      },
      {
        title: "How I built it",
        body: "Avail uses an LLM to plan searches, Tavily to research current program information, and structured extraction to turn official sources into comparable eligibility criteria. I added source-authority ranking and rule-based checks to verify quotes, numbers, and links before matching programs to a person's profile. It is designed to cover all 50 states and Washington, DC without relying on a static benefits database.",
      },
      {
        title: "Designing for trust",
        body: "I wanted the app to be honest about what it does not know. It distinguishes between likely eligibility, potential eligibility, missing information, and unmet requirements, instead of pretending to make an official determination. It does not ask for an SSN or store personal profiles. Avail is a discovery prototype, not an official eligibility or application service.",
      },
    ],
  },
  {
    slug: "clarity",
    title: "Clarity",
    subtitle: "A sales and marketing assistant for small businesses.",
    description:
      "What if a small business owner had someone helping them find their next customer, even when they couldn't afford a sales team? My team and I built Clarity to do just that. It uses live web research to discover local events, understand the competition, and draft personalized outreach, giving owners more time to focus on running their businesses.",
    status: "Hackathon team project · 5th of 29 teams",
    logo: "/projects/clarity.png",
    category: "Agentic AI",
    tags: ["Python", "Claude", "Tavily", "Streamlit"],
    github: "https://github.com/maherjames89/Clarity",
    details: [
      {
        title: "The problem",
        body: "A one-person business rarely has a dedicated sales or marketing team. Owners can miss a neighborhood market, pop-up, or partnership simply because they do not have time to look for it. Clarity started as a way to make the research that larger teams take for granted accessible to those owners.",
      },
      {
        title: "My contribution",
        body: "At the Claude × Tavily Seattle Build Day on December 12, 2026, I owned the Events feature. I worked on finding relevant upcoming local events, ranking opportunities by business fit and budget, and presenting dates, fees, deadlines, application information, and source links so owners could decide what to pursue without doing the research from scratch.",
      },
      {
        title: "What we built together",
        body: "The hackathon prototype brought together event discovery, competitor research, business feasibility, and outreach drafting using Claude, Tavily, Python, and Streamlit. We designed it to rely on retrieved sources rather than invented dates or prices. Our team finished 5th out of 29 teams, and the public project has since evolved into a React and FastAPI application.",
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
