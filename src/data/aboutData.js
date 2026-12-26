// src/data/aboutData.js

import graduationImg from "../assets/about/graduation.jpg";
import honorsImg from "../assets/about/honors.jpg";
import leadershipSsgImg from "../assets/about/leadership-ssg.jpg";
import leadershipJpcsImg from "../assets/about/leadership-jpcs.jpg";
import researchIsrcImg from "../assets/about/research-isrc.jpg";
import womenInTechImg from "../assets/about/women-in-tech.jpg";

export const skillCategories = [
  {
    id: "web",
    label: "Web Development",
    emoji: "💻",
    description:
      "Building responsive, minimalist, and editorial web applications and portals.",
    skills: [
      {
        name: "React.js",
        level: 90,
        description:
          "Component-driven SPAs, hooks, routing, and interactive UI state.",
      },
      {
        name: "Tailwind CSS",
        level: 92,
        description:
          "Responsive layouts, custom design tokens, and dark-mode theming.",
      },
      {
        name: "JavaScript / HTML / CSS",
        level: 88,
        description:
          "Core web fundamentals, DOM handling, and vanilla CSS styling.",
      },
      {
        name: "PHP",
        level: 78,
        description:
          "Backend scripting and server-side integration for web systems.",
      },
    ],
  },
  {
    id: "data",
    label: "Data & Backend",
    emoji: "📊",
    description:
      "Managing databases, APIs, and exploratory data analysis workflows.",
    skills: [
      {
        name: "Python (pandas, seaborn, matplotlib)",
        level: 85,
        description:
          "Data cleaning, analysis, visualization, and FastAPI scripting.",
      },
      {
        name: "PostgreSQL & MySQL",
        level: 84,
        description:
          "Relational schema design, queries, pgvector, and SQLite.",
      },
      {
        name: "Supabase",
        level: 86,
        description:
          "Auth, real-time databases, storage, and backend integration.",
      },
      {
        name: "Flutter & Dart",
        level: 80,
        description:
          "Cross-platform mobile and web interfaces for civic and campus apps.",
      },
    ],
  },
  {
    id: "design",
    label: "Design & Tools",
    emoji: "🎨",
    description:
      "Turning ideas into polished interfaces, prototypes, and digital content.",
    skills: [
      {
        name: "Figma & Google Stitch",
        level: 85,
        description:
          "UI wireframing, color systems, and interactive prototyping.",
      },
      {
        name: "Git & GitHub",
        level: 88,
        description:
          "Version control, branching, collaboration, and deployment workflows.",
      },
      {
        name: "Copywriting",
        level: 86,
        description:
          "Clear editorial copy, documentation, and organizational reports.",
      },
      {
        name: "Video Editing",
        level: 80,
        description:
          "Visual storytelling and content editing for campus and creative projects.",
      },
    ],
  },
];

export const gallerySlides = [

{
    src: womenInTechImg,
    tag: "Tech Community",
    title: "Women in Tech – Cambridge University Press & Assessment Hackathon/Ideathon",
    caption:
      "Participating in a collaborative hackathon/ideathon event focused on technology and innovation.",
  },
  
  {
    src: leadershipSsgImg,
    tag: "Leadership",
    title: "Supreme Student Government",
    caption:
      "Serving as VP for External Affairs and former Secretary of the College SSG.",
  },
  {
    src: leadershipJpcsImg,
    tag: "Tech Community",
    title: "Junior Philippine Computer Society",
    caption:
      "Organizing IT Days seminars and representing BSIT students at SSCRdC.",
  },
  {
    src: researchIsrcImg,
    tag: "Research",
    title: "22nd International Students' Research Conference",
    caption:
      "Presenting our ICT productivity tool literacy study at the University of Latvia.",
  },
];

export const leadershipTimeline = [
  {
    role: "Vice President for External Affairs",
    org: "Supreme Student Government (SSCRdC)",
    period: "2026 – Present",
  },
  {
    role: "Hackathon / Ideathon Participant",
    org: "Women in Tech – Cambridge University Press & Assessment, Makati City",
    period: "March 2026",
  },
  {
    role: "Secretary",
    org: "Supreme Student Government (SSCRdC)",
    period: "2025 – 2026",
  },
  {
    role: "Vice President for External Affairs",
    org: "Junior Philippine Computer Society (JPCS)",
    period: "2024 – 2025",
  },
  {
    role: "1st Year Representative",
    org: "Junior Philippine Computer Society (JPCS)",
    period: "2023 – 2024",
  },
  {
    role: "Member",
    org: "Robotics Club (SSCRdC)",
    period: "College",
  },
];

export const experienceItems = [
  {
    role: "English as a Second Language (ESL) Teacher",
    type: "Teaching & Communication",
    description:
      "Delivered structured English lessons focused on grammar, pronunciation, and conversational fluency while adapting instruction to individual student goals.",
  },
  {
    role: "Full-Stack & Student Project Developer",
    type: "Web, Mobile & Data",
    description:
      "Designed and built academic and civic systems including KAISA, UEMSSP, E-TALA, RecoLink, and the SSG Official Portal using React, Flutter, PHP, Python, and SQL.",
  },
];

export const currentlyExploring = [
  "Data Analytics & Visualization",
  "Machine Learning Fundamentals",
  "UI/UX Design Systems",
  "Cloud Deployment & CI/CD",
  "API Design & FastAPI",
  "Advanced SQL & pgvector",
];

export const resumeHighlights = [
  "Data Analysis",
  "Web Design & Development",
  "Copywriting",
  "Video Editing",
  "Git & GitHub",
  "Figma & Google Stitch",
  "PostgreSQL & MySQL",
  "Python (pandas, seaborn, matplotlib)",
];