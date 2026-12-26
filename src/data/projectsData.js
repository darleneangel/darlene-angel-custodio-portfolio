import etalaCover from "../assets/projects/etala/cover.png";
import etala1 from "../assets/projects/etala/screenshot-1.png";
import etala2 from "../assets/projects/etala/screenshot-2.png";
import etala3 from "../assets/projects/etala/screenshot-3.png";
import etala4 from "../assets/projects/etala/screenshot-4.png";
import etala5 from "../assets/projects/etala/screenshot-5.png";

import uemsCover from "../assets/projects/uems/cover.png";
import uems1 from "../assets/projects/uems/screenshot-1.png";
import uems2 from "../assets/projects/uems/screenshot-2.png";
import uems3 from "../assets/projects/uems/screenshot-3.png";
import uems4 from "../assets/projects/uems/screenshot-4.png";
import uems5 from "../assets/projects/uems/screenshot-5.png";

import recolinkCover from "../assets/projects/recolink/cover.png";
import recolink1 from "../assets/projects/recolink/screenshot-1.png";
import recolink2 from "../assets/projects/recolink/screenshot-2.png";
import recolink3 from "../assets/projects/recolink/screenshot-3.png";
import recolink4 from "../assets/projects/recolink/screenshot-4.png";
import recolink5 from "../assets/projects/recolink/screenshot-5.png";

import ssgCover from "../assets/projects/ssg/cover.png";
import ssg1 from "../assets/projects/ssg/screenshot-1.png";
import ssg2 from "../assets/projects/ssg/screenshot-2.png";
import ssg3 from "../assets/projects/ssg/screenshot-3.png";
import ssg4 from "../assets/projects/ssg/screenshot-4.png";
import ssg5 from "../assets/projects/ssg/screenshot-5.png";

export const projectsData = [
  {
    id: "etala",

    title: "E-Tala Barangay Services Portal",

    tagline:
      "A digital community platform designed to make barangay services more accessible.",

    category: "Web Development",

    year: "2025",

    cover: etalaCover,

    images: [
      etala1,
      etala2,
      etala3,
      etala4,
      etala5,
    ],

    technologies: [
      "React",
      "PHP",
      "Tailwind CSS",
      "MySQL",
    ],

    overview: {
      about:
        "E-Tala is a community-oriented web application designed to centralize barangay services, information, and citizen interactions in one accessible platform.",

      problem:
        "Traditional service requests and information distribution can require residents to physically visit offices or rely on fragmented communication channels.",

      role:
        "System analysis, interface development, database design, and feature implementation.",

      solution:
        "The platform provides a centralized digital environment where residents can access services, submit requests, and interact with important community information.",
    },

    features: [
      "Digital barangay service requests",
      "Resident information management",
      "Administrative management interface",
      "Centralized announcements",
      "Structured database records",
      "Responsive web interface",
    ],

    architecture: [
      "React Frontend",
      "PHP Backend",
      "MySQL Database",
      "REST-style Communication",
      "Responsive UI",
      "Role-based Access",
    ],

    // 🚀 ADD YOUR VERCEL AND GITHUB LINKS HERE:
    live: "#", // Replace with your live Vercel URL
    github: "https://github.com/darleneangel/etala_website", // Replace with your GitHub URL
  },

    {
    id: "ssg-website",

    title: "Supreme Student Government - College Department",

    tagline:
      "A digital community platform designed for the Supreme Student Government - College Department as it represents the student body of the San Sebastian College Recoletos de Cavite.",

    category: "Web Development",

    year: "2026",

    cover: ssgCover,

    images: [
      ssg1,
      ssg2,
      ssg3,
      ssg4,
      ssg5,
    ],

    technologies: [
      "React",
      "PHP",
      "Tailwind CSS",
      "MySQL",
    ],

    overview: {
      about:
        "The Supreme Student Government -  College Department website is a community-oriented web platform designed to centralize the announcement, information about the Student Body.",

      problem:
        "Traditional service requests and information distribution can require residents to physically visit offices or rely on fragmented communication channels.",

      role:
        "System analysis, interface development, database design, and feature implementation.",

      solution:
        "The platform provides a centralized digital environment where residents can access services, submit requests, and interact with important community information.",
    },

    features: [
      "Events Information",
      "Calendar Viewing",
      "Administrative management interface",
      "Centralized announcements",
      "Structured database records",
      "Responsive web interface",
    ],

    architecture: [
      "React Frontend",
      "MySQL Database",
      "REST-style Communication",
      "Responsive UI",
    ],

    // 🚀 ADD YOUR VERCEL AND GITHUB LINKS HERE:
    live: "https://sscr-supreme-student-government.vercel.app/", // Replace with your live Vercel URL
    github: "https://github.com/darleneangel/sebastino-raffle", // Replace with your GitHub URL
  },


{
    id: "uems",

    title: "UEMSSP – Unified Education Management System & Student Portal",

    tagline:
      "Connects school administrators, HR staff, and university personnel on a unified desktop and web platform to manage employee records and campus events with real-time database integration.",

    category: "Desktop & Web",

    year: "2026",

    cover: uemsCover,

    images: [
      uems1,
      uems2,
      uems3,
      uems4,
      uems5,
    ],

    technologies: [
      "Flutter",
      "Dart",
      "Supabase",
      "PostgreSQL",
    ],

    overview: {
      about:
        "A unified desktop and web education management system built to connect school administrators, HR staff, and university personnel—streamlining employee records, campus events, and portal workflows in one platform.",

      problem:
        "University administrators and staff often deal with fragmented spreadsheets and separate tools when managing HR employee records, campus events, and institutional data.",

      role:
        "Full-stack application development, UI/UX design, Supabase backend integration, PostgreSQL schema setup, and system testing.",

      solution:
        "Built a cross-platform Flutter desktop and web system backed by Supabase and PostgreSQL, unifying HR management panels and campus event operations with real-time data synchronization.",
    },

    features: [
      "HR employee management panels",
      "Unified desktop and web interface",
      "Campus event management",
      "Student portal integration",
      "Real-time database synchronization",
      "Role-based authentication & access",
    ],

    architecture: [
      "Flutter (Desktop & Web)",
      "Dart",
      "Supabase",
      "PostgreSQL",
      "Authentication",
      "Real-Time Cloud Backend",
    ],

    live: "#", // Replace with live Vercel URL if deployed
    github: "https://github.com/darleneangel/uems_project",
  },

{
    id: "recolink",

    title: "RecoLink – Academic Resource Sharing Platform",

    tagline:
      "Connects San Sebastian College–Recoletos de Cavite students in a collaborative academic space to organize, discover, and share study materials seamlessly.",

    category: "Web",

    year: "2025",

    cover: recolinkCover,

    images: [
      recolink1,
      recolink2,
      recolink3,
      recolink4,
    ],

    technologies: [
      "React.js",
      "Tailwind CSS",
      "JavaScript",
      "Responsive UI",
    ],

    overview: {
      about:
        "A collaborative academic resource sharing platform designed for San Sebastian College–Recoletos de Cavite students to easily upload, organize, and access study materials.",

      problem:
        "Students often rely on scattered group chats and unorganized drives to share notes, reviewers, and course resources, making them hard to find when needed.",

      role:
        "Frontend & UI Development, component architecture, responsive layout design, and deployment.",

      solution:
        "Built a centralized React.js web application with clean navigation and structured resource browsing so students can discover and share study materials seamlessly.",
    },

    features: [
      "Collaborative academic resource sharing",
      "Organized study material browsing",
      "Clean, student-friendly interface",
      "Responsive design across desktop and mobile",
      "Fast client-side navigation",
      "Deployed and accessible online",
    ],

    architecture: [
      "React.js",
      "Tailwind CSS",
      "Component-Based UI",
      "React Router",
      "Vite Build",
      "Vercel Hosting",
    ],

    live: "https://recolink-app.vercel.app/",
    github: "https://github.com/darleneangel/RECOLINK---APP",
  },
];

export default projectsData;