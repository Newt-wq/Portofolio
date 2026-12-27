export interface ExperienceEntry {
  role: string;
  organization: string;
  period: string;
  description?: string;
}

export interface OrganizationEntry {
  role: string;
  detail: string;
}

export interface SkillColumn {
  id: string;
  title: string;
  iconName: "code" | "database" | "cpu" | "palette" | "users";
  items: string[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  summary: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  label: string;
  summary: string;
  thumbnail: string;
  details: string[];
}

export interface ServiceEntry {
  title: string;
  subtitle: string;
  iconName: "sparkles" | "battery" | "monitor" | "wrench";
}

export const portfolioData = {
  brand: "Ariel Dien",
  navbar: {
    links: [
      { label: "About", href: "#about" },
      { label: "Achievements", href: "#achievements" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
    ],
    cta: { label: "Contact", href: "#contact" },
  },

  hero: {
    titleLine1: "MUHAMMAD",
    titleLine2: "ARIEL DIEN",
    normalImage: "/images/foto-normal.png",
    alterImage: "/images/foto-alter.png",
    leftInfo: [
      { icon: "mapPin" as const, text: "Jakarta Selatan" },
      {
        icon: "graduationCap" as const,
        text: "Teknik Informatika, Universitas Paramadina",
      },
      { icon: "layers" as const, text: "Web, Mobile & UI/UX" },
    ],
    rightInfo: [
      { label: "Organisasi", value: "Kepala Divisi Digital DKM" },
      { label: "Proyek Unggulan", value: "Proyek Temu Kopling" },
    ],
    hint: "Gerakkan kursor / sentuh foto untuk efek cair",
  },

  about: {
    sectionLabel: "01 / ABOUT",
    heading: "ABOUT",
    bio: "Mahasiswa S1 Teknik Informatika Universitas Paramadina dengan pengalaman dalam pengembangan website dan aplikasi mobile, UI/UX design, integrasi API, serta dukungan teknis perangkat komputer. Berpengalaman di proyek web, Flutter, IoT, dan Location-Based Service. Aktif di organisasi kampus bidang humas, teknologi, dan kreatif.",
    educationTitle: "PENDIDIKAN",
    education: [
      {
        degree: "S1 Teknik Informatika",
        institution: "Universitas Paramadina",
        period: "Okt 2023 - sekarang",
      },
      {
        degree: "SMA",
        institution: "SMA 17 Agustus 1945 Jakarta",
        period: "Lulus",
      },
    ],
    certificationsTitle: "SERTIFIKASI & LISENSI",
    certificationsSubtitle: "Tap lembaran sertifikat untuk mengganti",
    certifications: [
      {
        id: "cert-dicoding-fe",
        title: "Belajar Membuat Front-End Web untuk Pemula",
        issuer: "Dicoding Indonesia · 0LZ0J20GQX65",
        date: "30 Sep 2026",
        image: "/images/cert-dicoding-fe.jpg",
        summary: "Sertifikat kompetensi kelulusan kelas Front-End Web untuk Pemula.",
      },
      {
        id: "cert-dicoding-js",
        title: "Belajar Dasar Pemrograman JavaScript",
        issuer: "Dicoding Indonesia · GRX50QRLRZ0M",
        date: "30 Sep 2026",
        image: "/images/cert-dicoding-js.jpg",
        summary: "Sertifikat kompetensi kelulusan kelas Dasar Pemrograman JavaScript.",
      },
      {
        id: "cert-dicoding-web",
        title: "Belajar Dasar Pemrograman Web",
        issuer: "Dicoding Indonesia · RVZKMK16EXD5",
        date: "05 Sep 2026",
        image: "/images/cert-dicoding-web.jpg",
        summary: "Sertifikat kompetensi kelulusan kelas Dasar Pemrograman Web.",
      },
      {
        id: "cert-dicoding-finlit",
        title: "Introduction to Financial Literacy",
        issuer: "Dicoding Indonesia · MRZMVKQ13ZYQ",
        date: "24 Agu 2026",
        image: "/images/cert-dicoding-finlit.jpg",
        summary: "Sertifikat kompetensi kelulusan kelas Introduction to Financial Literacy.",
      },
      {
        id: "cert-myskill-html",
        title: "Browser, HTTP, DNS, and Hosting",
        issuer: "MySkill · Frontend - HTML",
        date: "09 Mei 2024",
        image: "/images/cert-myskill-html.jpg",
        summary: "Sertifikat penyelesaian kursus Frontend HTML (Browser, HTTP, DNS, dan Hosting).",
      },
    ] satisfies CertificationEntry[],
  },

  achievements: {
    sectionLabel: "02 / ACHIEVEMENTS",
    heading: "ACHIEVEMENTS",
    image: "/images/achievement-cert.jpg",
    imageAlt: "Sertifikat Juara 1 Lomba IoT IT FEST 6.0",
    images: [
      {
        src: "/images/achievement-cert.jpg",
        alt: "Sertifikat Penghargaan Juara 1 Lomba Internet of Things — IT FEST 6.0",
        caption: "Sertifikat Penghargaan",
        fit: "contain" as const,
        position: "50% 50%",
      },
      {
        src: "/images/achievement-photo.jpg",
        alt: "Muhammad Ariel Dien memegang sertifikat Juara 1 IoT IT FEST 6.0",
        caption: "Dokumentasi Individu",
        fit: "cover" as const,
        position: "15% 44%",
      },
      {
        src: "/images/achievement-team.jpg",
        alt: "Tim Juara 1 Lomba Internet of Things IT FEST 6.0",
        caption: "Dokumentasi Tim",
        fit: "cover" as const,
        position: "50% 18%",
      },
    ],
    badge: "JUARA 1",
    title: "Lomba Internet of Things",
    event: "IT FEST 6.0",
    description:
      "Meraih Juara 1 pada kompetisi Internet of Things dalam ajang IT FEST 6.0 bertema “Human-Centered AI: Transforming the World with Integrity” yang diselenggarakan oleh HIMTI Universitas Paramadina.",
    fieldLabel: "Bidang",
    fieldValue: "IoT",
    facts: [
      { label: "Ajang", value: "IT FEST 6.0" },
      { label: "Penyelenggara", value: "HIMTI Univ. Paramadina" },
      { label: "Tanggal", value: "12 Oktober 2026" },
    ],
  },

  experience: {
    sectionLabel: "03 / EXPERIENCE",
    heading: "EXPERIENCE",
    timeline: [
      {
        role: "Freelance Computer & Laptop Technician",
        organization: "Independen",
        period: "Sep 2026 - sekarang",
      },
      {
        role: "Co Trainer",
        organization: "CV Rizky Sukses Sejahtera",
        period: "Agu 2026",
        description:
          "Setup alat barrel cleaner dan mendampingi pelatihan klien.",
      },
      {
        role: "Magang Web Developer",
        organization: "MZM Tour",
        period: "Feb - Apr 2026",
        description:
          "Membangun website perusahaan dari awal, maintenance, perbaikan bug, optimasi performa.",
      },
      {
        role: "Freelance Data Entry",
        organization: "Kumu Ground",
        period: "Jan 2025 - Jul 2026",
        description:
          "Input dan verifikasi data transaksi dengan Excel.",
      },
    ] satisfies ExperienceEntry[],
    organizationTitle: "Organisasi — DKM Universitas Paramadina",
    organizationRoles: [
      {
        role: "Kepala Divisi Digital",
        detail:
          "Website company profile, sistem registrasi, konten dan dokumentasi.",
      },
      {
        role: "Anggota Humas & Sosialisasi",
        detail: "Sosialisasi program dan komunikasi organisasi.",
      },
      {
        role: "Ketua Pelaksana Qurban 1445 H",
        detail: "Koordinasi operasional dan pelaksanaan kegiatan.",
      },
    ] satisfies OrganizationEntry[],
  },

  skills: {
    sectionLabel: "04 / SKILLS",
    heading: "SKILLS",
    columns: [
      {
        id: "prog-web",
        title: "Fullstack & Mobile",
        iconName: "code",
        items: [
          "HTML",
          "CSS",
          "JavaScript",
          "Next.js",
          "Flutter",
          "GitHub",
          "Vercel",
          "Supabase",
          "MongoDB",
        ],
      },
      {
        id: "it-hardware",
        title: "IT Support & Hardware",
        iconName: "cpu",
        items: [
          "PC Assembly",
          "Cleaning",
          "Repasting",
          "Penggantian baterai/fan/SSD",
          "Troubleshooting",
          "OS Installation",
        ],
      },
      {
        id: "design-creative",
        title: "Design & Creative",
        iconName: "palette",
        items: ["Figma", "Canva", "CapCut", "Video Editing"],
      },
      {
        id: "soft-skills",
        title: "Soft Skills",
        iconName: "users",
        items: [
          "Teamwork",
          "Collaboration",
          "Communication",
          "Problem Solving",
          "Critical Thinking",
          "Attention to Detail",
        ],
      },
    ] satisfies SkillColumn[],
  },

  projects: {
    sectionLabel: "05 / PROJECTS",
    heading: "PROJECTS",
    items: [
      {
        id: "temu-kopling",
        title: "Temu Kopling",
        label: "Web & Mobile · LBS",
        summary:
          "Platform pencarian kopi keliling real-time dengan tracking barista & rider di peta.",
        thumbnail: "/images/project-temu-kopling.jpg",
        details: [
          "Pembeli: cari penjual kopi keliling terdekat, cek rute di peta digital, dan hubungi via WhatsApp.",
          "Rider: portal login dan pengelolaan status ngetem secara real-time (desktop & mobile).",
        ],
      },
      {
        id: "paramaflood",
        title: "ParamaFlood",
        label: "Flutter · IoT & AI",
        summary:
          "Sistem peringatan dini banjir berbasis IoT & AI untuk kampus Universitas Paramadina.",
        thumbnail: "/images/project-paramaflood.jpg",
        details: [
          "Aplikasi mobile Flutter dengan Google Auth khusus sivitas kampus (@students.paramadina.ac.id / @paramadina.ac.id).",
          "Dashboard pemantauan sensor IoT real-time (status Aman/Siaga), grafik ketinggian air, peta lokasi, dan notifikasi peringatan dini.",
        ],
      },
      {
        id: "rilcinema",
        title: "RilCinema",
        label: "Flutter · Mobile App",
        summary:
          "Aplikasi streaming, informasi, rating, dan ulasan film berbasis API.",
        thumbnail: "/images/project-rilcinema.jpg",
        details: [
          "Beranda film dengan kategori genre, rating popularitas, dan rilis terbaru dari API.",
          "Halaman detail film lengkap dengan durasi, tahun, trailer video, ulasan komunitas, dan rekomendasi film serupa.",
        ],
      },
      {
        id: "quizzyai",
        title: "QuizzyAI",
        label: "AI Web Application",
        summary:
          "Platform kuis & bank soal otomatis berbasis AI dengan Portal Admin dan Siswa.",
        thumbnail: "/images/project-quizzyai.jpg",
        details: [
          "Portal Admin: unggah PDF/materi pelajaran dan AI otomatis membuat 100 soal ujian.",
          "Portal Siswa: mulai belajar, lihat daftar materi ujian, dan kerjakan kuis pilihan ganda interaktif.",
        ],
      },
      {
        id: "mzm-tour",
        title: "MZM Tour",
        label: "Web Design & Dev",
        summary: "Platform website travel Umroh, Haji & wisata Islami.",
        thumbnail: "/images/project-mzm-tour.jpg",
        details: [
          "Membangun website perusahaan travel Umroh & Haji dari awal (desktop & mobile responsive).",
          "Maintenance, perbaikan bug, optimasi performa, serta integrasi CTA konsultasi WhatsApp.",
        ],
      },
      {
        id: "venueeasy",
        title: "VenueEasy",
        label: "UI/UX",
        summary: "Desain website pemesanan venue desktop & mobile.",
        thumbnail: "/images/project-venueeasy.jpg",
        details: [
          "Perancangan UI/UX website layanan sewa & pemesanan venue (meeting room, ballroom, outdoor).",
          "Fokus pada struktur navigasi yang jelas dan pengalaman pengguna yang nyaman di desktop maupun mobile.",
        ],
      },
    ] satisfies ProjectEntry[],
  },

  services: {
    sectionLabel: "06 / SERVICES",
    heading: "LAYANAN TEKNIS",
    items: [
      {
        title: "Cleaning & Repasting",
        subtitle: "Pembersihan debu menyeluruh dan penggantian thermal paste.",
        iconName: "sparkles",
      },
      {
        title: "Ganti Baterai, Fan & SSD",
        subtitle: "Upgrade penyimpanan serta penggantian komponen kipas & baterai.",
        iconName: "battery",
      },
      {
        title: "Rakit PC",
        subtitle: "Perakitan PC kustom sesuai kebutuhan kerja maupun kuliah.",
        iconName: "monitor",
      },
      {
        title: "Troubleshooting",
        subtitle: "Diagnosa masalah software/hardware dan instalasi OS.",
        iconName: "wrench",
      },
    ] satisfies ServiceEntry[],
  },

  contact: {
    sectionLabel: "06 / CONTACT",
    heading: "LET'S WORK",
    subtitle:
      "Terbuka untuk kolaborasi proyek web, mobile, UI/UX, maupun layanan teknis perangkat komputer.",
    email: "dienariel3@gmail.com",
    socials: [
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/",
        handle: "Muhammad Ariel Dien",
      },
      {
        label: "Instagram",
        href: "https://instagram.com/",
        handle: "@arieldien",
      },
      {
        label: "GitHub",
        href: "https://github.com/",
        handle: "github.com",
      },
    ],
  },
};
