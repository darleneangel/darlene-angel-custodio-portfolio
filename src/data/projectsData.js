// src/data/projectsData.js

// Existing images from src/assets/projects/
import etalaCover from "../assets/projects/etala/cover.png";
import etala1 from "../assets/projects/etala/screenshot-1.png";
import etala2 from "../assets/projects/etala/screenshot-2.png";
import etala3 from "../assets/projects/etala/screenshot-3.png";
import etala4 from "../assets/projects/etala/screenshot-4.png";
import etala5 from "../assets/projects/etala/screenshot-5.png";

import recolinkCover from "../assets/projects/recolink/cover.png";
import recolink1 from "../assets/projects/recolink/screenshot-1.png";
import recolink2 from "../assets/projects/recolink/screenshot-2.png";
import recolink3 from "../assets/projects/recolink/screenshot-3.png";
import recolink4 from "../assets/projects/recolink/screenshot-4.png";

// Add these folders to src/assets/projects/ once you export screenshots:
// import kaisaCover from "../assets/projects/kaisa/cover.png";
// import uemsspCover from "../assets/projects/uemssp/cover.png";
// import ssgCover from "../assets/projects/ssg/cover.png";

export const projectsData = [
  {
    id: "kaisa",
    title: "KAISA – Civic Engagement & Volunteer Management Platform",
    shortTitle: "KAISA Platform",
    category: "Mobile & Web",
    year: "2026",
    role: "Full-Stack & Mobile UI Developer",
    description:
      "Connects Cavite City residents, local organizations, and LGU administrators in one cross-platform system to streamline volunteer participation—featuring 2-tier KYC verification, offline-capable QR attendance syncing, batch filing, and redesigned e-certificate generation and issuance.",
    tech: ["Flutter", "Dart", "Supabase", "PostgreSQL"],
    image: null, // Replace with kaisaCover once added to src/assets/projects/kaisa/cover.png
    gallery: [], // Add screenshot imports here
    github: "https://github.com/darleneangel",
    live: null,
  },
  {
    id: "uemssp",
    title: "UEMSSP – Unified Education Management System & Student Portal",
    shortTitle: "UEMSSP",
    category: "Desktop & Web",
    year: "2026",
    role: "Full-Stack Developer",
    description:
      "Connects school administrators, HR staff, and university personnel on a unified desktop and web platform to manage employee records and campus events with real-time database integration.",
    tech: ["Flutter", "Dart", "Supabase", "PostgreSQL"],
    image: null, // Replace with uemsspCover once added to src/assets/projects/uemssp/cover.png
    gallery: [],
    github: "https://github.com/darleneangel",
    live: null,
  },
  {
    id: "ssg-portal",
    title: "SSG Official Portal – Interactive Student Government Website",
    shortTitle: "SSG Official Portal",
    category: "Web",
    year: "2026",
    role: "Frontend & UI Developer",
    description:
      "Connects college students directly with the Supreme Student Government of SSC-R de Cavite as a centralized hub for event calendars, officer directories, galleries, and database-connected raffle and commissioner application forms.",
    tech: ["React.js", "Tailwind CSS", "Supabase"],
    image: null, // Replace with ssgCover once added to src/assets/projects/ssg/cover.png
    gallery: [],
    github: "https://github.com/darleneangel",
    live: null,
  },
  {
    id: "etala",
    title: "E-TALA – Barangay Information System",
    shortTitle: "E-TALA",
    category: "Web",
    year: "2025",
    role: "Full-Stack Developer",
    description:
      "Bridges barangay residents and local officials through a digital records and document request portal aligned with SDG 11, making community services faster and more transparent.",
    tech: ["React.js", "PHP", "MySQL"],
    image: etalaCover,
    gallery: [etalaCover, etala1, etala2, etala3, etala4, etala5],
    github: "https://github.com/darleneangel",
    live: null,
  },
  {
    id: "recolink",
    title: "RecoLink – Academic Resource Sharing Platform",
    shortTitle: "RecoLink",
    category: "Web",
    year: "2025",
    role: "Frontend & UI Developer",
    description:
      "Connects San Sebastian College–Recoletos de Cavite students in a collaborative academic space to organize, discover, and share study materials seamlessly.",
    tech: ["React.js", "Tailwind CSS"],
    image: recolinkCover,
    gallery: [recolinkCover, recolink1, recolink2, recolink3, recolink4],
    github: "https://github.com/darleneangel",
    live: null,
  },
];