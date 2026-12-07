// All site content lives here. Edit this file and redeploy to update the site.

export type Link = { label: string; href: string };

export type Experience = {
  start: string;
  end: string;
  role: string;
  org: string;
  href?: string;
  highlight?: string;
  bullets: string[];
  tags: string[];
};

export type Project = {
  title: string;
  date: string;
  href?: string;
  summary: string;
  tags: string[];
};

export type Honor = {
  title: string;
  org: string;
  date: string;
};

export const profile = {
  name: "Yingxuan Wang",
  title: "CS & Statistics @ University of Waterloo",
  tagline:
    "I research robot learning and LLM steering, and build AI agents that hold up in the real world.",
  avatar: "/me.png",
  email: "y4472wan@uwaterloo.ca",
  location: "Waterloo, Ontario",
  socials: {
    github: "https://github.com/magicalcatboss",
    linkedin: "https://www.linkedin.com/in/yingxuan-wang-87b34529b/",
  },
  focus: [
    "Part-aware simulation & VLM planning",
    "VLA post-training",
    "Robustness of LLM steering vectors",
    "RAG & agentic systems",
  ],
};

export const about: string[] = [
  "I'm a Computer Science and Statistics student at the University of Waterloo with a 4.0 GPA, and I spend most of my time on research at the intersection of machine learning, robotics, and language models.",
  "Right now I'm working with the University of Cambridge and UBC on part-aware simulation and VLM-based planning for objects whose parts behave differently, with Shanghai Jiao Tong University on VLA post-training, and with uOttawa and Waterloo on how data poisoning breaks optimization-based LLM steering vectors.",
  "On the engineering side, I'm an AI Engineer Intern at OpenText, where I work on OpenText Aviator: RAG citations with deep linking, AI-powered document generation, and the logging infrastructure that keeps it all traceable.",
];

export const experience: Experience[] = [
  {
    start: "Dec 2026",
    end: "Present",
    role: "Research Assistant",
    org: "University of Cambridge & University of British Columbia",
    highlight: "Targeting RSS 2027",
    bullets: [
      "Researching part-aware simulation and VLM-based planning for objects whose parts have different physical properties.",
      "Built a coupled FEM–rigid-body simulation with per-part materials on Newton/MuJoCo, plus a 22-task manipulation suite (cable, tool use, plush toy) comparing heterogeneous vs. homogeneous object models.",
    ],
    tags: ["Robotics", "MuJoCo", "Newton", "FEM", "VLM"],
  },
  {
    start: "Sep 2026",
    end: "Present",
    role: "AI Engineer Intern",
    org: "OpenText",
    href: "https://www.opentext.com/products/opentext-aviator",
    bullets: [
      "Enhanced RAG citations in OpenText Aviator with deep linking, so users can trace AI-generated answers straight to the source passage.",
      "Developed and integrated AI-powered document generation into Aviator's generative AI workflows.",
      "Refactored Aviator's logging infrastructure for better organization, traceability, and auditability.",
    ],
    tags: ["RAG", "LLM", "Python", "Observability"],
  },
  {
    start: "Aug 2026",
    end: "Present",
    role: "Research Assistant",
    org: "Shanghai Jiao Tong University",
    bullets: ["Focused on post-training for Vision-Language-Action (VLA) models."],
    tags: ["VLA", "Post-training", "Robot Learning"],
  },
  {
    start: "Apr 2026",
    end: "Present",
    role: "Research Assistant",
    org: "University of Ottawa & University of Waterloo",
    bullets: [
      "Independent research on the data-poisoning robustness of optimization-based LLM steering vectors (BiPO) on Llama-2-7b-chat.",
      "Identified a catastrophic vector-rotation failure mode under label-flip attacks — qualitatively distinct from the scale-only degradation seen in mean-based steering (CAA) — validated via parallel/perpendicular decomposition across 12 poison rates × 3 attack variants.",
      "Designed a σ-loss ablation to isolate the underlying mechanism.",
    ],
    tags: ["LLM Steering", "BiPO", "Llama-2", "PyTorch", "AI Safety"],
  },
  {
    start: "Jun 2025",
    end: "Aug 2025",
    role: "Data Analyst Intern",
    org: "OpenText (China)",
    bullets: [
      "Formulated data-driven sales recommendations from macro-environmental analysis for the business development team.",
      "Authored a strategic report on how COVID-19 and US–China trade dynamics affect the domestic software sector.",
    ],
    tags: ["Data Analysis", "Market Research", "Excel"],
  },
  {
    start: "Jan 2023",
    end: "Feb 2024",
    role: "Research Assistant",
    org: "Institute of Physics, Chinese Academy of Sciences",
    highlight: "Patent co-author",
    bullets: [
      "Engineered a new algorithm for estimating lithium-ion battery internal resistance in EVs using phase correlation and recursive methods — a 20% improvement over the traditional DC-circuit approach.",
      "Implemented AC-circuit models and co-authored a patent application for the method (No. DND232015).",
    ],
    tags: ["Signal Processing", "Modeling", "Batteries"],
  },
];

export const projects: Project[] = [
  {
    title: "Career Launch Agent",
    date: "2026",
    href: "https://github.com/magicalcatboss/Career-Launch-Agent",
    summary:
      "A stateful, autonomous job-search agent built with LangGraph and Gemini. It semantically matches resumes to scraped postings through a concurrent Tavily search pipeline, refines its own queries with a self-reflecting evaluation node, and runs as a Discord bot with SQLite for cross-session deduplication.",
    tags: ["LangGraph", "Gemini", "Tavily", "Discord", "SQLite"],
  },
  {
    title: "RAG-Based C Programming Assistant",
    date: "2026",
    href: "https://github.com/magicalcatboss/RAG-based-C-language-tutor",
    summary:
      "A retrieval-augmented tutor that answers C questions strictly from the official C standard documentation. ChromaDB vector search plus tuned chunking and embeddings cut hallucinations on technical syntax.",
    tags: ["RAG", "ChromaDB", "FastAPI", "LLM"],
  },
  {
    title: "Financial Market Monitor",
    date: "2026",
    summary:
      "An automated market-monitoring system that aggregates real-time financial news and scores sentiment with FinBERT to make market signals readable for novice investors.",
    tags: ["Python", "FinBERT", "Pandas", "Scraping"],
  },
  {
    title: "Handwritten Digit Recognizer",
    date: "2025",
    href: "https://github.com/magicalcatboss/digit-recognizer",
    summary:
      "An end-to-end web app: draw a digit on a canvas and a PyTorch model served from a Flask API predicts it in real time. Backend on Render, frontend on GitHub Pages.",
    tags: ["PyTorch", "Flask", "JavaScript", "Render"],
  },
];

export const education = {
  school: "University of Waterloo",
  degree: "Bachelor of Mathematics — Computer Science & Statistics",
  date: "2025 — 2030 (expected)",
  details: [
    "Cumulative GPA 4.0 · Term Distinction every term",
    "Linear Algebra, Calculus, Probability, Logic & Computation, Object-Oriented Software Development",
  ],
};

export const honors: Honor[] = [
  {
    title: "President's Scholarship of Distinction",
    org: "University of Waterloo",
    date: "2026",
  },
  {
    title: "Second Prize",
    org: "40th Chinese Physics Olympiad (CPhO)",
    date: "2023",
  },
  {
    title: "National Gold Award — Team Lead",
    org: "Chinese National Youth AI Innovation Competition",
    date: "2023",
  },
];

export const skills: string[] = [
  "Python",
  "C/C++",
  "PyTorch",
  "LangGraph",
  "LangChain",
  "RAG",
  "MuJoCo",
  "SQL",
  "Linux",
  "Git",
];
