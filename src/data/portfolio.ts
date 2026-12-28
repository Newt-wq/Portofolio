export interface ExperiencePhoto {
  src: string;
  alt: string;
  caption?: string;
  fit?: "cover" | "contain";
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  description?: string;
  tasks: string[];
  photos: ExperiencePhoto[];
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
      { label: "About Me", href: "#about" },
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
      { label: "Fokus", value: "Fullstack & Mobile Developer" },
      { label: "Proyek Unggulan", value: "Proyek Temu Kopling" },
    ],
    hint: "Gerakkan kursor / sentuh foto untuk efek cair",
  },

  about: {
    sectionLabel: "01 / ABOUT ME",
    heading: "ABOUT ME",
    bio: "Saya merupakan mahasiswa S1 Teknik Informatika Universitas Paramadina yang tertarik pada pengembangan website, aplikasi mobile, serta dukungan teknis komputer. Berpengalaman mengerjakan proyek dengan Next.js dan Flutter, termasuk sistem berbasis IoT dan Location-Based Service (LBS), serta aktif dalam perakitan PC, upgrade komponen, perawatan perangkat, dan troubleshooting laptop maupun komputer.",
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
    sectionLabel: "03 / WORK EXPERIENCE",
    heading: "WORK EXPERIENCE",
    timeline: [
      {
        id: "freelance-technician",
        role: "Freelance Computer & Laptop Technician",
        organization: "Independen",
        period: "Sep 2026 - sekarang",
        description:
          "Perawatan, upgrade komponen, rakit PC, dan troubleshooting laptop maupun komputer.",
        tasks: [
          "Melakukan perawatan rutin laptop dan PC, termasuk cleaning debu dan penggantian thermal paste (repasting).",
          "Membantu penggantian dan upgrade komponen hardware seperti baterai, kipas (fan), dan SSD.",
          "Melakukan perakitan PC kustom sesuai kebutuhan kerja maupun kuliah pengguna.",
          "Membantu diagnosa kerusakan, troubleshooting software/hardware, serta instalasi sistem operasi (OS).",
        ],
        photos: [
          {
            src: "/images/exp-tech-repaste.jpg",
            alt: "Cleaning dan repasting motherboard laptop",
            caption: "Cleaning kipas & penggantian thermal paste (repasting) prosesor laptop",
          },
          {
            src: "/images/exp-tech-ram.jpg",
            alt: "Upgrade RAM Samsung DDR4 laptop",
            caption: "Pengecekan & upgrade modul RAM Samsung 8GB DDR4",
          },
          {
            src: "/images/exp-tech-battery.jpg",
            alt: "Penggantian baterai dan perawatan laptop",
            caption: "Penggantian baterai & pembersihan komponen internal laptop",
          },
        ],
      },
      {
        id: "co-trainer-rss",
        role: "Co Trainer",
        organization: "CV Rizky Sukses Sejahtera",
        period: "Agu 2026",
        description:
          "Setup alat barrel cleaner di PT Pindad, Bandung dan mendampingi pelatihan peserta.",
        tasks: [
          "Membantu teknisi dalam persiapan dan pemasangan alat Barrel Cleaner di PT Pindad, Bandung.",
          "Mendukung pelaksanaan pelatihan operasional alat, mulai dari persiapan perlengkapan hingga pendampingan praktik peserta.",
          "Membantu administrasi dan pencatatan kehadiran peserta pelatihan.",
        ],
        photos: [
          {
            src: "/images/exp-placeholder.svg",
            alt: "Dokumentasi Co Trainer CV Rizky Sukses Sejahtera",
            caption: "Placeholder — kirim foto dokumentasi pelatihan kamu untuk ditampilkan di sini",
          },
        ],
      },
      {
        id: "intern-mzm-tour",
        role: "Magang Web Developer",
        organization: "MZM Tour",
        period: "Feb - Apr 2026",
        description:
          "Membangun website perusahaan dari awal, maintenance, dan optimasi performa.",
        tasks: [
          "Mengembangkan website perusahaan travel Umroh & Haji dari awal hingga siap digunakan.",
          "Melakukan pemeliharaan (maintenance) dan perbaikan bug pada website.",
          "Mengoptimalkan performa tampilan desktop maupun mobile agar berjalan lancar.",
          "Bekerja sama dengan tim dalam pengembangan fitur sesuai kebutuhan bisnis.",
        ],
        photos: [
          {
            src: "/images/exp-mzm-cert.jpg",
            alt: "Sertifikat Kompetensi Magang MZM Tour",
            caption:
              "Sertifikat Kompetensi Magang — PT. Aliya Zaini Berkah Wisata (MZM Tour), 12 Feb – 17 Apr 2026",
            fit: "contain",
          },
          {
            src: "/images/exp-mzm-web.jpg",
            alt: "Tampilan website MZM Tour",
            caption: "Halaman utama website travel Umroh & Haji MZM Tour",
            fit: "contain",
          },
          {
            src: "/images/exp-mzm-team.jpg",
            alt: "Dokumentasi bersama tim MZM Tour",
            caption: "Kebersamaan bersama tim selama program magang di MZM Tour",
            fit: "cover",
          },
        ],
      },
      {
        id: "freelance-data-entry",
        role: "Freelance Data Entry",
        organization: "Kumu Ground",
        period: "Jan 2025 - Jul 2026",
        description:
          "Input, pengolahan, dan verifikasi data transaksi bulanan dengan Excel.",
        tasks: [
          "Melakukan input dan pengelolaan data struk transaksi bulanan menggunakan Microsoft Excel.",
          "Mengolah data secara terstruktur untuk menjaga akurasi dan konsistensi laporan.",
          "Melakukan pengecekan ulang (verifikasi) guna meminimalkan kesalahan input data.",
        ],
        photos: [
          {
            src: "/images/exp-placeholder.svg",
            alt: "Dokumentasi Freelance Data Entry Kumu Ground",
            caption: "Placeholder — kirim foto dokumentasi pekerjaan kamu untuk ditampilkan di sini",
          },
        ],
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
        href: "https://instagram.com/dienariel",
        handle: "@dienariel",
      },
      {
        label: "GitHub",
        href: "https://github.com/",
        handle: "github.com",
      },
    ],
  },
};
