// src/data/certificationData.js

// IT Days 2025 Certificate Images (in src/assets/certificates/)
import supersetImg from "../assets/certificates/apache-superset.jpg";
import pygameImg from "../assets/certificates/pygame.jpg";
import hardwareGamesImg from "../assets/certificates/hardware-games.jpg";
import copilotImg from "../assets/certificates/copilot-m365.jpg";
import phGameDevImg from "../assets/certificates/ph-game-dev.jpg";
import arVrImg from "../assets/certificates/ar-vr-gaming.jpg";
import internshipImg from "../assets/certificates/internship-platform.jpg";
import womenInTechImg from "../assets/certificates/women-in-tech.jpg";

export const certificationFilters = [
  "All",
  "Cisco",
  "Hackathons",
  "IT Days 2025",
  "2024 Seminars",
];

export const certificatesData = [
  // Cisco Networking & Programming Certifications (PDFs placed in public/certificates/)
  {
    id: 1,
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    date: "Issued July 2025",
    category: "Cisco",
    description:
      "Intermediate routing, VLANs, switching architectures, and wireless LAN configuration.",
    file: "/certificates/ccna-srwe.pdf",
    credlyUrl:
      "https://www.credly.com/earner/earned/badge/8c0b072d-428b-4857-83bf-20b11a20e5ab",
  },
  {
    id: 2,
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "Issued April 2025",
    category: "Cisco",
    description:
      "Core networking, IPv4/IPv6 addressing, Ethernet, and router/switch setup.",
    file: "/certificates/ccna-intro.pdf",
    credlyUrl:
      "https://www.credly.com/earner/earned/badge/f3e5e033-ff8d-4d44-b3ee-84f63205d17f",
  },
  {
    id: 3,
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "Issued April 2025",
    category: "Cisco",
    description:
      "Python syntax, data types, control flow, functions, and core problem solving.",
    file: "/certificates/python-1.pdf",
    credlyUrl:
      "https://www.credly.com/earner/earned/badge/356f55dd-c3da-47f3-9c5e-23e4993d3594",
  },
  {
    id: 4,
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    date: "Issued April 2025",
    category: "Cisco",
    description:
      "OOP, modules, exceptions, file handling, and advanced Python scripting.",
    file: "/certificates/python-2.pdf",
    credlyUrl:
      "https://www.credly.com/earner/earned/badge/61e1c43d-e9c3-454f-9bde-67da60ddf9c7",
  },
  {
    id: 5,
    title: "Linux Unhatched",
    issuer: "Cisco Networking Academy",
    date: "Issued November 2023",
    category: "Cisco",
    description:
      "Linux CLI navigation, file permissions, basic administration, and open-source tools.",
    file: "/certificates/linux-unhatched.pdf",
    credlyUrl:
      "https://www.credly.com/earner/earned/badge/5a1b2c3d-4e5f-6g7h-8i9j-0k1l2m3n4o5p",
  },
  {
    id: 6,
    title: "Operating Systems Basics",
    issuer: "Cisco Networking Academy",
    date: "Issued November 2023",
    category: "Cisco",
    description:
      "OS fundamentals covering Windows, Linux, mobile systems, and memory management.",
    file: "/certificates/os-basics.pdf",
    credlyUrl:
      "https://www.credly.com/earner/earned/badge/fc2249e7-3a06-4301-99d0-33ea1bc83272",
  },

  // IT Days 2025 Seminar Certificates (Images in src/assets/certificates/)
  {
    id: 7,
    title: "Data Science and AI Using Apache Superset",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "February 20, 2025",
    category: "IT Days 2025",
    description:
      "Interactive dashboards and AI-assisted data visualization using Apache Superset.",
    file: supersetImg,
  },
  {
    id: 8,
    title: "Python Game Development Using Pygame",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "February 20, 2025",
    category: "IT Days 2025",
    description:
      "2D game loops, sprites, collision logic, and interactive mechanics in Python.",
    file: pygameImg,
  },
  {
    id: 9,
    title: "Software and Hardware Interface for Games",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "February 20, 2025",
    category: "IT Days 2025",
    description:
      "Connecting input hardware and controllers with game software for responsive play.",
    file: hardwareGamesImg,
  },
  {
    id: 10,
    title:
      "Empowering Your Studies: Copilot's Role in Modern Windows and Microsoft 365",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "February 19, 2025",
    category: "IT Days 2025",
    description:
      "AI productivity workflows across Windows and Microsoft 365 apps.",
    file: copilotImg,
  },
  {
    id: 11,
    title: "Overview and Opportunities in Philippine Game Development Industry",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "February 19, 2025",
    category: "IT Days 2025",
    description:
      "Career paths, studio ecosystems, and indie trends in Philippine game dev.",
    file: phGameDevImg,
  },
  {
    id: 12,
    title: "AR and VR in Gaming",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "February 19, 2025",
    category: "IT Days 2025",
    description:
      "Spatial design and emerging augmented and virtual reality game experiences.",
    file: arVrImg,
  },
  {
    id: 13,
    title: "Introduction to the Internship Platform",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "February 19, 2025",
    category: "IT Days 2025",
    description:
      "Portfolio readiness, placement prep, and navigating internship workflows.",
    file: internshipImg,
  },

  // 2024 Seminar Certificates (PDFs in public/certificates/)
  {
    id: 14,
    title: "Data Analytics and Visualization Tool: Apache Superset",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "May 3, 2024",
    category: "2024 Seminars",
    description:
      "Dataset exploration and visual analytics reporting with Apache Superset.",
    file: "/certificates/apache-superset-2024.pdf",
  },
  {
    id: 15,
    title: "SMS and Machine-to-Machine Integration: GSM Modems",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "May 3, 2024",
    category: "2024 Seminars",
    description:
      "Automated SMS alerts and hardware messaging via GSM modems.",
    file: "/certificates/sms-gsm-modems.pdf",
  },
  {
    id: 16,
    title: "GUI Development with HID Control Using PyGame",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "May 3, 2024",
    category: "2024 Seminars",
    description:
      "Building Python GUIs driven by Human Interface Devices in PyGame.",
    file: "/certificates/gui-hid-pygame.pdf",
  },
  {
    id: 17,
    title: "ITpreneurship: Ideas to Startup and Challenges",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "April 26, 2024",
    category: "2024 Seminars",
    description:
      "Turning tech ideas into startups and overcoming early-stage challenges.",
    file: "/certificates/itpreneurship.pdf",
  },
  {
    id: 18,
    title: "Data Architecture",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "April 26, 2024",
    category: "2024 Seminars",
    description:
      "Designing scalable databases, pipelines, and enterprise data models.",
    file: "/certificates/data-architecture.pdf",
  },
  {
    id: 19,
    title: "Dev Ops",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "April 26, 2024",
    category: "2024 Seminars",
    description:
      "Uniting development and IT operations for faster, reliable deployments.",
    file: "/certificates/devops.pdf",
  },
  {
    id: 20,
    title: "Server Virtualization and Disaster Recovery",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "April 26, 2024",
    category: "2024 Seminars",
    description:
      "Virtual machines, backups, and business continuity planning.",
    file: "/certificates/server-virtualization.pdf",
  },
  {
    id: 21,
    title: "Service Now and BizDevOps",
    issuer: "JPCS • San Sebastian College–Recoletos de Cavite",
    date: "April 26, 2024",
    category: "2024 Seminars",
    description:
      "Aligning business goals, service management, and DevOps with ServiceNow.",
    file: "/certificates/servicenow-bizdevops.pdf",
  },
  {
    id: 22,
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "Issued December 2025",
    category: "Cisco",
    description:
      "Introduction to cybersecurity principles and practices.",
    file: "/certificates/intro-cybersecurity.pdf",
    credlyUrl:
      "https://www.credly.com/earner/earned/badge/1d8d2816-2a77-43dc-9f89-a9b0e16ff6b9",
  },
  {
    id: 23,
    title: "Women in Tech: Cambridge University Press & Assessment Hackathon/Ideathon",
    issuer: "Cambridge University Press & Assessment",
    date: "Issued March 2026",
    category: "Hackathons",
    description:
      "Participated in the Women in Tech hackathon, applying technical skills to solve real-world problems.",
    file: womenInTechImg,
  },
];