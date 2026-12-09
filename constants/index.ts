// ==========================================
// 🌟 ALL PORTFOLIO CONSTANTS & CONFIGURATION
// Edit this single file to customize all personal data,
// projects, skills, socials, experience, and tools.
// ==========================================

export interface SocialLink {
  username?: string;
  url: string;
  address?: string;
}

export interface SiteConfig {
  name: string;
  handle: string;
  title: string;
  bio: string;
  location: string;
  status: string;
  avatar: string;
  resumeUrl: string;
  resumeFileName: string;
  rotatingWords: string[];
  socials: {
    github: SocialLink;
    x: SocialLink;
    linkedin: SocialLink;
    email: SocialLink;
    discord: SocialLink;
    medium?: SocialLink;
    instagram?: SocialLink;
  };
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    devops: string[];
  };
}

export interface ProjectItem {
  image: string;
  title: string;
  description: string;
  url: string;
  live?: string;
  tech: string[];
  category: string[];
}

export interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  type: string;
  duration: string;
  location?: string;
  technologies: string[];
  description: string[];
  links?: {
    website?: string;
  };
}

export interface AchievementItem {
  id: number;
  title: string;
  subtitle: string;
  organizer?: string;
  year: string;
  type: string;
  link?: string;
  technologies: string[];
  description: string[];
}

// ------------------------------------------
// 👤 1. PERSONAL PROFILE & SITE CONFIG
// ------------------------------------------
export const siteConfig: SiteConfig = {
  name: "Aditya",
  handle: "@lonecoder1",
  title: "Full-Stack Engineer",
  bio: "Full-Stack Engineer building modern, performant web applications and scalable backend systems.",
  location: "India",
  status: "Available for work",
  avatar: "/favicon.png",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Aditya_Resume.pdf",
  rotatingWords: [
    "backends",
    "frontends",
    "scalable-systems",
    "AI applications",
  ],

  socials: {
    github: {
      username: "lonecoder1",
      url: "https://github.com/lonecoder1",
    },
    x: {
      username: "Aditya Gupta",
      url: "https://x.com/adityag51580955",
    },
    linkedin: {
      url: "http://www.linkedin.com/in/aditya-gupta-iiitbh",
    },
    email: {
      address: "adityagupta1112004vns@gmail.com",
      url: "mailto:adityagupta1112004vns@gmail.com",
    },
    discord: {
      url: "https://discord.com/users/1220399255752015989",
    },
    medium: {
      username: "Aditya Gupta",
      url: "https://medium.com/@adityagupta1112004vns",
    },
    instagram: {
      username: "adityagupta_v1",
      url: "https://www.instagram.com/adityagupta_v1?stkn=NnpxanVydXk3MDN4",
    },
  },

  skills: {
    languages: ["TypeScript", "JavaScript", "Python", "C++", "Go", "SQL"],
    frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
    backend: ["Node.js", "Express", "FastAPI", "NestJS", "PostgreSQL", "MongoDB", "Redis", "Prisma"],
    devops: ["Docker", "Linux", "Git", "Cloudflare Workers", "AWS"],
  },
};

// ------------------------------------------
// 💻 2. PROJECTS DATA
// ------------------------------------------
export const projectData: ProjectItem[] = [
  {
    image: "/insightEdge.png",
    title: "Multi-Agent Financial LLM",
    description:
      "Architected a hierarchical multi-agent LLM system using LangGraph and Groq APIs, orchestrating 8 specialized AI agents to process real-time financial data, reducing research cycle times by 85% while maintaining a 7,000-token per-run efficiency cap. Engineered a scalable 3-layer memory architecture using ChromaDB, SQLite, and state graphs, implementing a Conditional Value at Risk (CVaR) gating mechanism to filter high-risk trades with 95% confidence. Designed a high-throughput adversarial reasoning pipeline utilizing Qwen 3.8 (27B), consolidating 5-stage deliberations into a single-pass API call that reduced inference latency by 40% and lowered decision variance.",
    url: "",
    tech: ["LangGraph", "Groq API", "ChromaDB", "SQLite", "Python", "Qwen 3.8"],
    category: ["ai"],
  },
  {
    image: "/NexusFlows.png",
    title: "NexusFlows",
    description:
      "Architected a serverless workflow engine using Next.js 15, Inngest, and Neon PostgreSQL running an O(V + E) Topological Sort DAG resolver with isolated concurrency locks, executing complex branching pipelines with <250ms cold-start execution and zero circular-dependency deadlocks. Engineered an interactive workflow canvas using React 19, @xyflow/react, and Jotai atomic state, combined with @inngest/realtime WebSocket channels to stream step-by-step telemetry under <80ms latency while maintaining a steady 60 FPS across 100+ visual nodes by eliminating re-render cascades. Optimized the frontend with Next.js App Router Server Components, Geist font preloading, dynamic metadata generation, and zero-layout-shift theming, scoring 98+ on Google Lighthouse with an LCP of <0.9s, TTFB of <120ms, and INP under 50ms for maximum search discoverability. Implemented an orchestration layer across 17+ modular executors (Vercel AI SDK for OpenAI, Anthropic, Gemini, Groq, Stripe, Resend) featuring deterministic step memoization and 3x exponential-backoff retries—reducing duplicate LLM API costs by ~40% and securing secrets via AES-256 encryption and 100% end-to-end tRPC v11 type safety.",
    url: "https://github.com/LONECODER1/NexusFlows",
    live: "https://nexus-flows-pi.vercel.app",
    tech: [
      "Next.js",
      "React Flow",
      "Inngest",
      "tRPC",
      "Prisma",
      "Neon PostgreSQL",
      "Better Auth",
      "Jotai",
    ],
    category: ["web"],
  },
  {
    image: "",
    title: "Online Examination Platform",
    description:
      "Architected a Dockerized Node.js microservices backend with an 8-worker RabbitMQ pool for asynchronous test evaluation, sustaining 2,000+ concurrent submissions with <50ms API response latency. Built a real-time analytics engine using Prisma ORM across a 20+ entity schema, utilizing optimized SQL aggregations to instantly compute chapter weaknesses and pace metrics across 100+ exams. Slashed primary database read load by 85% via Redis in-memory caching and O(1) bitmaps for streaks and dashboards, accelerating media delivery to the edge with Cloudflare Workers and Backblaze B2. Hardened APIs against DDoS and scraping by developing custom Redis rate limiters (Token Bucket and Sliding Window), paired with dual-token (Access/Refresh) JWT authentication and AES-256 payload encryption.",
    url: "",
    tech: ["Next.js", "Docker", "Node.js", "PostgreSQL", "Redis", "RabbitMQ"],
    category: ["web", "fullstack"],
  },
  {
    image: "/amazonCSA.png",
    title: "Customer Support Agent",
    description:
      "Created a Corrective RAG pipeline in LangGraph with Qdrant, HyDE query expansion, and strip-level document scoring, achieving a 0.635 RAG score (+9.5% vs. naive RAG, +67% vs. regex baseline) with 0.540 faithfulness and 0.627 answer relevance. Designed a 25-intent support classifier with 1–10 severity gating and deterministic human escalation using Pydantic v2 and LangSmith tracing, reaching 80% intent accuracy and escalating 100% of critical security and fraud test cases. Constructed a data pipeline filtering 1M+ records (500 MB) into 374K tweets across 82,557 threads, building an 850-thread knowledge base and a 200-sample golden benchmark (17 edge-case classes) for LLM-as-judge evaluation; shipped a Streamlit chat app with SQLite-persisted sessions and dual-tier memory.",
    url: "",
    tech: [
      "Python",
      "LangGraph",
      "LangChain",
      "LangSmith",
      "Qdrant",
      "Groq",
      "Streamlit",
      "Pydantic",
      "SQLite",
    ],
    category: ["ai"],
  },
  {
    image: "/MultiModal_AI_Assistant.png",
    title: "Multimodal AI Assistant",
    description:
      "Full-stack multimodal AI assistant built with FastAPI, LangGraph, LangChain, Pinecone, MongoDB, Redis, RabbitMQ, Next.js, Anam AI WebRTC SDK, and ElevenLabs STT/TTS.",
    url: "",
    tech: [
      "FastAPI",
      "LangGraph",
      "LangChain",
      "OpenRouter",
      "Pinecone",
      "Hugging Face Tokenizers",
      "FastMCP",
      "Redis",
      "RabbitMQ",
      "PyJWT",
      "Bcrypt",
      "Brevo SMTP",
      "BeautifulSoup4",
      "Anam AI WebRTC SDK",
      "ElevenLabs STT/TTS",
    ],
    category: ["ai", "web"],
  },
  {
    image: "/Vector.png",
    title: "VectorUI Component Library",
    description: "A premium, production-ready React component library built with TypeScript, Tailwind CSS, and Framer Motion. VectorUI provides high-quality, accessible UI primitives and layout systems for modern web applications.",
    url: "https://github.com/LONECODER1/VectorUI_Client",
    live: "https://vector-ui-client.vercel.app",
    tech: ["React", "TypeScript", "Tailwind CSS","Storybook","npm"],
    category: ["web"],
  },
  {
    image: "/chatterverse.png",
    title: "ChatterVerse",
    description: "Intelligent diagnostic assistant for analyzing radiological scans and generating clinical summaries.",
    url: "https://github.com/LONECODER1/ChatterVerse",
    live: "https://chatterverse-mxuz.onrender.com",
    tech: ["Python", "FastAPI", "React", "PyTorch", "Tailwindcss"],
    category: ["web"],
  },
];

// ------------------------------------------
// 💼 3. EXPERIENCE DATA
// ------------------------------------------
export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    title: "Software Development Engineer",
    company: "Uzence Design Studio",
    type: "Completed",
    duration: "August 2025 – December 2025",
    technologies: ["React.js", "Tailwind CSS", "Storybook", "Jest", "ESLint"],
    description: [
      "Developed a production-grade React.js design system with 13+ reusable, WCAG-aligned UI components using Tailwind CSS across 5+ cross-functional teams and standardizing a cohesive component library.",
      "Implemented extensible, stateless components using component-driven development, separation of concerns, and DRY principles across the entire component library.",
      "Authored unit and integration tests (Jest, React Testing Library) across 30+ scenarios for 95% coverage, documented all components in Storybook, and streamlined ESLint rules to improve CI/CD code health.",
    ],
  },
];

// ------------------------------------------
// 🏆 4. ACHIEVEMENTS & HACKATHONS DATA
// ------------------------------------------
export const achievementsData: AchievementItem[] = [
  {
    id: 1,
    title: "Hacktopia 24-Hour Hackathon",
    subtitle: "1st Position Winner",
    organizer: "Training & Placement Cell",
    year: "2025",
    type: "Winner",
    link: "https://drive.google.com/file/d/12nGgaR1rW2O4CIU5M6Sxd1zQzK0PLZug/view",
    technologies: ["Next.js", "TypeScript", "Node.js", "Full Stack", "Agentic AI", "Blockchain"],
    description: [
      "Led team BUILDANYTHING and secured 1st position among 90+ participating teams.",
    ],
  },
  {
    id: 2,
    title: "Shaastra Programming Contest",
    subtitle: "National Level Finalist",
    organizer: "IIT Madras",
    year: "2024",
    type: "Finalist",
    link: "https://drive.google.com/file/d/1XEzsRA5P9DpS9KPpWll7Y5O2B7MD2XbC/view",
    technologies: ["C++", "DSA", "Algorithms", "Optimization"],
    description: [
      "Finalist at national level; ranked in top 1% among 15,000+ participants.",
    ],
  },
  {
    id: 3,
    title: "OPCODE Open Spring Fest",
    subtitle: "Rank 7 - Open Source Contribution",
    organizer: "IIIT Bhagalpur Open Source Community",
    year: "2025",
    type: "Contributor",
    link: "https://drive.google.com/file/d/1dFc8RyfkQLqzSQGdlOXFd3cl7xZBqxhq/view",
    technologies: ["Git", "GitHub", "Full Stack", "Gen AI"],
    description: [
      "Secured Rank 7 among 400+ participants.",
      "Contributed to 4 projects with 14 accepted PRs.",
    ],
  },

  {
    id: 4,
    title: "A2Z DSA Challenge",
    subtitle: "AlgoZenith Challenge",
    organizer: "AlgoZenith",
    year: "2024",
    type: "Finalist",
    link: "https://drive.google.com/file/d/1Pl_BzvhJ5E8VHfQloRqZdjbrQaRKn9B2/view",
    technologies: ["C++", "DSA", "Algorithms", "Problem Solving"],
    description: [
      "Achieved 6th rank among 20+ participants in AlgoZenith's A2Z DSA Challenge.",
    ],
  },
];

// Aliases for convenient importing
export const SITE_CONFIG = siteConfig;
export const PROJECTS_DATA = projectData;
export const EXPERIENCE_DATA = experienceData;
export const ACHIEVEMENTS_DATA = achievementsData;
