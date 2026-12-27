export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
  accent: string;
}

export interface OrganizationItem {
  role: string;
  organization: string;
  summary: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const cvData = {
  name: "Muhammad Ariel Dien",
  shortName: "Ariel Dien",
  headline: "Informatics Student & Web / Mobile Developer",
  location: "Setiabudi, Jakarta Selatan",
  phone: "085888770484",
  email: "dienariel3@gmail.com",
  summary:
    "S1 Teknik Informatika student at Universitas Paramadina with hands-on experience in web & mobile development, UI/UX design, API integration, and computer hardware support. Experienced in building web platforms, Flutter apps, IoT monitoring interfaces, and Location-Based Services, while actively leading digital & creative initiatives on campus.",
  education: [
    {
      degree: "S1 Teknik Informatika",
      institution: "Universitas Paramadina",
      period: "Oktober 2023 – Sekarang",
    },
    {
      degree: "Sekolah Menengah Atas (SMA)",
      institution: "SMA 17 Agustus 1945 Jakarta",
      period: "Lulus",
    },
  ],
  experiences: [
    {
      role: "Freelance Computer & Laptop Technician",
      company: "Independent",
      period: "September 2026 – Sekarang",
      highlights: [
        "Laptop & PC maintenance including deep cleaning and thermal paste repasting.",
        "Hardware component replacement (battery, cooling fan, and SSD upgrades).",
        "Custom PC assembly tailored to user requirements and troubleshooting.",
      ],
    },
    {
      role: "Co Trainer",
      company: "CV Rizky Sukses Sejahtera",
      period: "Agustus 2026",
      highlights: [
        "Assisted with setup and installation of barrel cleaner equipment.",
        "Guided clients through hands-on operational training sessions.",
      ],
    },
    {
      role: "Magang Web Developer",
      company: "MZM Tour",
      period: "Feb 2026 – Apr 2026",
      highlights: [
        "Built the company website from scratch through production launch.",
        "Performed ongoing maintenance, bug fixing, and performance optimization.",
        "Collaborated with the team to deliver business-driven features.",
      ],
    },
    {
      role: "Freelance Data Entry",
      company: "Kumu Ground",
      period: "Jan 2025 – Juli 2026",
      highlights: [
        "Managed monthly transaction receipt data using Microsoft Excel.",
        "Structured and verified datasets to maintain high accuracy and consistency.",
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      title: "Temu Kopling",
      category: "Web & LBS",
      description:
        "Web-based information system for locating mobile coffee vendors in real time using Location-Based Service (LBS) on an interactive digital map.",
      tags: ["Web Development", "LBS", "Digital Map"],
      accent: "Maps & Location",
    },
    {
      title: "Movie Rating Application",
      category: "Mobile · Flutter",
      description:
        "Cross-platform Flutter mobile app integrating external film APIs to browse movie details and submit user ratings dynamically.",
      tags: ["Flutter", "REST API", "Mobile UI"],
      accent: "API Integration",
    },
    {
      title: "Flood Detection System",
      category: "IoT Application",
      description:
        "Companion monitoring application for an IoT-based flood detection system, presenting real-time water level and condition status clearly.",
      tags: ["IoT", "Monitoring UI", "Real-time Data"],
      accent: "Smart Sensor",
    },
    {
      title: "VenueEasy",
      category: "UI/UX Design",
      description:
        "End-to-end website UI/UX design for a venue booking platform, focused on intuitive navigation and seamless reservation flows.",
      tags: ["Figma", "UI/UX", "Prototyping"],
      accent: "Product Design",
    },
  ] satisfies ProjectItem[],
  organizations: [
    {
      role: "Kepala Divisi Digital",
      organization: "DKM Universitas Paramadina",
      summary:
        "Led the technology & creative division, built the DKM company profile website & event registration system, and directed photography, social media design, and video editing.",
    },
    {
      role: "Ketua Pelaksana Qurban 1445 H",
      organization: "DKM Universitas Paramadina",
      summary:
        "Coordinated end-to-end event execution, operational logistics, and cross-committee task delegation.",
    },
    {
      role: "Anggota Divisi Humas & Sosialisasi",
      organization: "DKM Universitas Paramadina",
      summary:
        "Managed public outreach, program communications, and stakeholder coordination across campus and local communities.",
    },
  ] satisfies OrganizationItem[],
  skillGroups: [
    {
      title: "Programming & Web",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "Next.js",
        "Flutter",
        "Web Development",
        "API Integration",
      ],
    },
    {
      title: "Design & Creative",
      items: ["Figma", "UI/UX Design", "Canva", "CapCut", "Video Editing"],
    },
    {
      title: "Data & Productivity",
      items: [
        "Microsoft Excel",
        "Word & PowerPoint",
        "Web Crawling",
        "Data Cleaning",
        "Data Processing",
      ],
    },
    {
      title: "IT Support & Hardware",
      items: [
        "PC Assembly",
        "Laptop & PC Cleaning",
        "Thermal Repasting",
        "SSD / Fan / Battery Upgrade",
        "OS Installation",
        "Troubleshooting",
      ],
    },
  ] satisfies SkillGroup[],
};
