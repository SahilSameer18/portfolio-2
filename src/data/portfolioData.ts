import { PortfolioData } from "../types/portfolio";
import heroPhoto from "../../public/assets/sahil-hero.webp";
import aboutPhoto from "../../public/assets/sahil-about.png";
import prepstackImage from "../../public/assets/prepstack.png";
import inforgeImage from "../../public/assets/inforge.png";
import vaultdriveImage from "../../public/assets/vaultdrive.png";

export const portfolioData: PortfolioData = {
  personal: {
    name: "Sahil",
    surname: "SAMEER",
    monogram: "ss.",
    email: "sahilsameer.dev18@gmail.com",
    location: "DELHI, INDIA / BACKEND & SYSTEMS",
    role: "Backend-Focused Full Stack Developer",
    subrole: "NODE.JS / POSTGRESQL / MONGODB / REACT / AI",
    heroHeadline: "Backend-first full-stack developer.",
    heroItalic: "APIs, data, and AI that behave.",
    heroBio:
      "Full-stack developer who likes the backend best. I build APIs, databases and background jobs, and I add AI features carefully, with validation and a human in the loop.",
    availability: "OPEN TO OPPORTUNITIES",
    asideCopy: "From database schema to finished interface.",
    aboutHeadline: "Architecture first.",
    aboutItalic: "Driven by precision.",
    aboutParagraphs: [
      "I'm Sahil Sameer Siddique, a full-stack developer who likes the backend best: APIs, databases, sign-in and security, and the background work that keeps an app dependable.",
      "I like projects where the engineering behind the interface matters: secure authentication, uploads that don't overload the server, job queues for background work, and AI features that are checked before they touch real data.",
      "I also build the React interface, because a fast API only helps if the product around it feels good. I graduated in 2025 with a B.Tech in Computer Science, I'm based in Delhi, and I'm looking for backend or full-stack roles.",
    ],
    resumePdf: "/assets/sameer-resume.pdf",
    heroPhoto,
    aboutPhoto,
  },
  projects: [
    {
      id: "prepstack",
      number: "01",
      kicker: "INTERVIEW PREP & STUDY PLANNING",
      badge: "React 19 · Express 5 · MongoDB",
      title: "PrepStack",
      subtitle: "A study planner for software engineering interviews",
      problem:
        "Interview prep is scattered across problem lists and notes. The harder part is deciding what to study today.",
      description:
        "I built a planner that fits coding practice, CS notes, and reviews around a learner’s schedule. Plan changes preserve completed work and offer a preview before saving. The Role Analyzer checks AI-cited résumé evidence, calculates a score from job requirements, and connects recommendations to study tasks.",
      image: prepstackImage,
      imageAlt: "PrepStack homepage in dark mode with its study planner and placement timeline",
      metrics: [
        {
          value: "5.1×",
          label: "throughput: 24 → 122 requests/sec in a local load test",
        },
        {
          value: "80%",
          label: "lower median latency: 3,457 → 679 ms at 100 concurrent requests, local load test",
        },
      ],
      tags: ["React", "Node.js / Express", "MongoDB", "Redis", "Gemini AI", "Zod"],
      wide: true,
      link: "https://prepstack-ss.vercel.app/",
      github: "https://github.com/SahilSameer18/prepstack",
    },
    {
      id: "inforge",
      number: "02",
      kicker: "RULES-BASED GMAIL TRIAGE",
      badge: "Node.js · BullMQ · PostgreSQL · Gemini",
      title: "InForge",
      subtitle: "AI suggestions with rules, approval, and undo",
      problem: "Inbox automation can make a mess when a model misreads an important email.",
      description:
        "Gemini suggests Gmail actions, and a rules engine decides whether to allow, block, or request approval. BullMQ workers process sync and actions with retries and duplicate notification checks. An audit log stores previous labels so users can undo supported changes such as archiving.",
      image: inforgeImage,
      imageAlt:
        "InForge landing page: The AI proposes. The Safety Engine disposes.",
      metrics: [
        {
          value: "~2.3 sec",
          label: "AI reply draft generation in a recorded live test, Oct 2026",
        },
        {
          value: "41 suites",
          label: "automated tests covering rules, rollback, queues, and security",
        },
      ],
      tags: [
        "React",
        "Node.js / Express",
        "PostgreSQL / Prisma",
        "Redis / BullMQ",
        "Gemini AI",
        "Gmail API",
      ],
      link: "https://inforge-s.vercel.app/",
      note: "Code available on request. The first load can take about 30 seconds while the server wakes up.",
    },
    {
      id: "vaultdrive",
      number: "03",
      kicker: "CLOUD STORAGE & SECURITY",
      badge: "React · Node.js · PostgreSQL · Cloudinary",
      title: "VaultDrive",
      subtitle:
        "Direct-to-cloud uploads, nested folders and secure file sharing",
      problem:
        "Storing and sharing files securely, without the server handling large uploads or exposing raw storage links.",
      description:
        "Files upload directly to Cloudinary after the server reserves storage quota. The server verifies the stored asset before confirming the upload, with confirmation safe to retry. Folder restoration preserves separately trashed items, while failed permanent deletions stay available for retry.",
      image: vaultdriveImage,
      imageAlt: "VaultDrive redesigned homepage with folder artwork and cloud storage workspace preview",
      metrics: [
        {
          value: "100 MB",
          label: "maximum file upload size",
        },
        {
          value: "70 tests",
          label: "server tests passed in the recorded verification run",
        },
      ],
      tags: [
        "React",
        "Node.js / Express",
        "PostgreSQL / Prisma",
        "Cloudinary",
        "JWT",
        "Google OAuth",
      ],
      link: "https://vaultdrive-s.vercel.app/",
      github: "https://github.com/SahilSameer18/vaultDrive",
    },
  ],
  skills: [
    {
      number: "01",
      title: "Languages",
      items: ["JavaScript", "TypeScript", "C++"],
    },
    {
      number: "02",
      title: "Backend & APIs",
      items: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Zod validation",
        "Rate limiting",
      ],
    },
    {
      number: "03",
      title: "Databases & Caching",
      items: [
        "PostgreSQL (Neon)",
        "MongoDB",
        "Prisma ORM",
        "Redis",
        "Schema design & indexing",
      ],
    },
    {
      number: "04",
      title: "Auth & Security",
      items: [
        "JWT refresh-token rotation",
        "Google OAuth 2.0",
        "HTTP-only cookies",
        "AES-256-GCM encryption",
      ],
    },
    {
      number: "05",
      title: "Queues & Real-time",
      items: ["BullMQ", "Socket.IO", "Google Pub/Sub"],
    },
    {
      number: "06",
      title: "AI Features",
      items: ["Gemini API", "Structured output", "Zod-validated responses"],
    },
    {
      number: "07",
      title: "Frontend",
      items: ["React.js", "Tailwind CSS", "HTML", "CSS"],
    },
    {
      number: "08",
      title: "Tools & Deployment",
      items: ["Git", "GitHub", "Postman", "Vercel", "Render", "Cloudinary"],
    },
  ],
  strengths: [
    {
      number: "01",
      label: "Database Design",
      detail: "Indexes, migrations and safe cascading deletes",
    },
    {
      number: "02",
      label: "Reliable APIs",
      detail: "Validation, rate limiting and clear errors",
    },
    {
      number: "03",
      label: "Auth & Security",
      detail: "Rotating refresh tokens and Google sign-in",
    },
    {
      number: "04",
      label: "AI Features",
      detail: "Structured, validated AI responses",
    },
  ],
  education: [
    {
      meta: "DEGREE · 2021 – 2025",
      title: "B.Tech in Computer Science & Engineering",
      organization:
        "International Institute of Technology and Management, Sonipat",
      location: "SONIPAT, HARYANA",
      highlights: [
        "Data Structures & Algorithms",
        "Database Management",
        "Full Stack Web Dev",
      ],
      description:
        "Comprehensive education in Data Structures & Algorithms, Relational & NoSQL Database Management, Operating Systems, and Distributed Web Engineering.",
    },
    {
      meta: "FOUNDATIONS · 2018 – 2020",
      title: "Senior Secondary (Class XII - Science)",
      organization: "Dr Zakir Hussain High School, Patna",
      location: "PATNA, BIHAR",
      highlights: ["Physics", "Chemistry", "Mathematics"],
      description:
        "Rigorous foundation in Mathematics, Physics, and Chemistry, cultivating strong analytical and algorithmic problem-solving capabilities.",
    },
  ],
};
