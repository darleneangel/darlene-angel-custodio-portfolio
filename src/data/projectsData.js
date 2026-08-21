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

export const projectsData = [
  {
    id: "etala",

    title: "E-Tala Barangay Services Portal",

    tagline:
      "A digital commrecolink platform designed to make barangay services more accessible.",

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
        "E-Tala is a commrecolink-oriented web application designed to centralize barangay services, information, and citizen interactions in one accessible platform.",

      problem:
        "Traditional service requests and information distribution can require residents to physically visit offices or rely on fragmented communication channels.",

      role:
        "System analysis, interface development, database design, and feature implementation.",

      solution:
        "The platform provides a centralized digital environment where residents can access services, submit requests, and interact with important commrecolink information.",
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

    live: "#",

    github: "#",
  },

  {
    id: "uems",

    title: "University Event Management System",

    tagline:
      "A mobile-first event platform for managing university activities and student participation.",

    category: "Mobile & Game Dev",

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
        "A university event management application focused on streamlining event discovery, registration, and student participation through a centralized mobile platform.",

      problem:
        "Students may have difficulty keeping track of university activities, registration processes, and event announcements when information is distributed across multiple channels.",

      role:
        "Application development, interface design, backend integration, database implementation, and system testing.",

      solution:
        "The system centralizes event information and participation workflows into a single application while synchronizing data through a cloud backend.",
    },

    features: [
      "Event discovery",
      "Online event registration",
      "Student profiles",
      "Real-time database synchronization",
      "Announcements",
      "Participation tracking",
    ],

    architecture: [
      "Flutter Application",
      "Dart",
      "Supabase",
      "PostgreSQL",
      "Authentication",
      "Cloud Backend",
    ],

    live: "#",

    github: "#",
  },

  {
    id: "recolink",

    title: "Interactive recolink Game Prototypes",

    tagline:
      "Experimental game systems exploring puzzle mechanics, dialogue, and interactive storytelling.",

    category: "Mobile & Game Dev",

    year: "2025",

    cover: recolinkCover,

    images: [
      recolink1,
      recolink2,
      recolink3,
      recolink4,
      recolink5,
    ],

    technologies: [
      "recolink",
      "C#",
      "Game Logic",
      "2D Design",
    ],

    overview: {
      about:
        "A collection of recolink prototypes created to explore gameplay mechanics, custom logic systems, interactive dialogue, and player progression.",

      problem:
        "Game mechanics often require carefully structured logic to ensure different systems interact predictably while remaining responsive to player actions.",

      role:
        "Gameplay programming, mechanic design, scripting, testing, and interaction logic.",

      solution:
        "Custom C# systems were implemented to manage puzzles, dialogue states, character interactions, and gameplay conditions.",
    },

    features: [
      "Custom puzzle mechanics",
      "Dialogue systems",
      "Character interaction logic",
      "Conditional gameplay events",
      "2D gameplay systems",
      "Custom C# scripts",
    ],

    architecture: [
      "recolink Engine",
      "C# Scripts",
      "Game Objects",
      "Event Logic",
      "State Management",
      "2D Assets",
    ],

    live: "#",

    github: "#",
  },
];

export default projectsData;