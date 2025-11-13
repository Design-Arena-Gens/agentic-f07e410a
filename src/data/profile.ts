export const profile = {
  name: "Gautham Krishna",
  tagline: "Data science storyteller crafting human-centered AI experiences.",
  location: "India",
  bio: [
    "Learner at IIT Madras' Data Science program and SEC's Machine Learning track, obsessed with turning raw data into decisions people can feel.",
    "I prototype relentlessly — from AI copilots to full-stack analytics dashboards — and obsess over the bridge between research and real-world reliability.",
  ],
  stats: [
    { label: "Public Repos", value: "204" },
    { label: "Certifications Earned", value: "20+" },
    { label: "AI Products Shipped", value: "4 flagship" },
    { label: "Years Exploring ML", value: "2" },
  ],
  focusAreas: [
    "Predictive Analytics",
    "Applied Generative AI",
    "Human-in-the-loop Design",
    "End-to-End Product Thinking",
  ],
  quote:
    "The future is built by people who can make complex systems feel inevitable.",
  avatar:
    "https://avatars.githubusercontent.com/u/146015011?v=4",
};

export const timeline = [
  {
    year: "2025",
    title: "Agentic analytics for disasters",
    description:
      "Led Earthquake Report — an agentic platform blending real-time feeds, ML forecasts, and immersive 3D visualizations for disaster readiness.",
  },
  {
    year: "2024",
    title: "AI productivity copilots",
    description:
      "Shipped SmartTasker, an AI-first task system with Gemini-powered prioritization, calendar sync, and natural-language planning.",
  },
  {
    year: "2024",
    title: "Industry-grade ML pipelines",
    description:
      "Built a PySpark predictive maintenance pipeline processing 2M sensor records to forecast failures 7 days ahead with high-precision Random Forests.",
  },
  {
    year: "2023",
    title: "Deep dive into data science",
    description:
      "Enrolled in IIT Madras' BSc Data Science program and Machine Learning specialization at SEC — doubling down on math, modeling, and product craft.",
  },
];

export const projects = [
  {
    title: "Predictive Maintenance System",
    headline: "PySpark pipeline that predicts industrial failures 7 days early.",
    description:
      "Engineered a distributed ML workflow across 2M+ equipment records — 1,150 rolling features, PCA compression, and precision-first Random Forests deployed for proactive maintenance.",
    metrics: [
      { label: "Machines monitored", value: "1,900" },
      { label: "Features engineered", value: "1,150" },
      { label: "Dataset size", value: "1.3 GB" },
    ],
    tech: [
      "PySpark",
      "Spark MLlib",
      "Azure DSVM",
      "Parquet",
    ],
    link: "https://github.com/heyitsgautham/predictive-maintenance-system",
  },
  {
    title: "Earthquake Report",
    headline: "Agentic seismic intelligence for disaster teams.",
    description:
      "Combined live USGS feeds, historical pattern mining, and ARIMA/XGBoost ensembles to forecast impact zones. Delivered immersive heatmaps and 3D simulations for decision-makers.",
    metrics: [
      { label: "Data sources", value: "3 global feeds" },
      { label: "Visualization layers", value: "20+" },
      { label: "Collaboration", value: "2-person team" },
    ],
    tech: [
      "Python",
      "GeoPandas",
      "XGBoost",
      "Folium",
    ],
    link: "https://github.com/heyitsgautham/Earthquake-Data-Analysis",
  },
  {
    title: "SmartTasker",
    headline: "Gemini-powered task orchestration for relentless builders.",
    description:
      "Designed a productivity cockpit with AI-driven prioritization, natural language date parsing, real-time Firebase sync, and Google Calendar automation.",
    metrics: [
      { label: "AI suggestions", value: "100% realtime" },
      { label: "Calendar sync", value: "Bi-directional" },
      { label: "Platform", value: "Next.js 15" },
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Firebase",
      "Google Gemini",
    ],
    link: "https://github.com/heyitsgautham/smart-tasker",
  },
  {
    title: "AcademiaSync",
    headline: "Microservice LMS with zero-compromise access control.",
    description:
      "Architected Google OAuth onboarding, RBAC, and analytics dashboards across Dockerized Next.js and Node services. Hardened developer experience with automated CI and shippable containers.",
    metrics: [
      { label: "Services orchestrated", value: "3" },
      { label: "OAuth provider", value: "Google" },
      { label: "Deployment", value: "Docker Compose" },
    ],
    tech: [
      "Next.js",
      "PostgreSQL",
      "Node.js",
      "Docker",
    ],
    link: "https://github.com/heyitsgautham/AcademiaSync",
  },
];

export const certifications = [
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    link: "https://www.coursera.org/account/accomplishments/verify/M907VLW65L3L",
  },
  {
    title: "CS50: Introduction to Computer Science",
    issuer: "Harvard University",
    link: "https://certificates.cs50.io/4fabb28f-532b-4ffa-b88f-aba762f93f3f.pdf?size=letter",
  },
  {
    title: "Goldman Sachs Software Engineering Virtual Experience",
    issuer: "Forage",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Goldman%20Sachs/NPdeQ43o8P9HJmJzg_Goldman%20Sachs_79KLHB2neaMdZg4g9_1727427529566_completion_certificate.pdf",
  },
  {
    title: "Google Cloud Adventures Level 3",
    issuer: "Google Cloud Skills Boost",
    link: "https://www.cloudskillsboost.google/public_profiles/d80160d2-86d8-4b55-82e1-c02fcedf7e3b/badges/12437213",
  },
  {
    title: "Prompt Design in Vertex AI",
    issuer: "Google Cloud Skills Boost",
    link: "https://www.cloudskillsboost.google/public_profiles/d80160d2-86d8-4b55-82e1-c02fcedf7e3b/badges/12869465",
  },
  {
    title: "Introduction to IoT",
    issuer: "NPTEL",
    link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL24CS35S85340239230506012",
  },
];

export const connections = {
  email: "heyitsgautham@gmail.com",
  socials: [
    {
      label: "GitHub",
      handle: "@heyitsgautham",
      url: "https://github.com/heyitsgautham",
    },
    {
      label: "LinkedIn",
      handle: "@heyitsgautham",
      url: "https://linkedin.com/in/heyitsgautham",
    },
  ],
};

export const skillCategories = [
  {
    label: "Data & Intelligence",
    items: ["PySpark", "Pandas", "MLflow", "Vertex AI", "TensorFlow"],
  },
  {
    label: "Product Engineering",
    items: ["Next.js", "TypeScript", "Firebase", "Node.js", "Docker"],
  },
  {
    label: "Experience Design",
    items: ["Figma", "UX Research", "Storytelling Dashboards", "Motion Design"],
  },
  {
    label: "Ops & Reliability",
    items: ["CI/CD", "Observability", "PostgreSQL", "Cloud Architecture"],
  },
];
