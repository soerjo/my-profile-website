export const SUPPORTED_LANGS = ["en", "id"] as const;

export type Lang = (typeof SUPPORTED_LANGS)[number];

/** Default language for first-time visitors (no stored preference). */
export const DEFAULT_LANG: Lang = "en";

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    about: string;
    skills: string;
    projects: string;
    contact: string;
    contactCta: string;
    contactCtaShort: string;
  };
  hero: {
    badge: string;
    greetingLead: string;
    intro: string;
    viewCv: string;
    downloadCv: string;
    emailMe: string;
    profileAlt: string;
    years: string;
    users: string;
    reliability: string;
  };
  about: { eyebrow: string; heading: string; p1: string; p2: string };
  experiences: { period: string; highlights: string[] }[];
  education: { degree: string; period: string };
  skills: {
    eyebrow: string;
    heading: string;
    intro: string;
    groups: string[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  contact: { eyebrow: string; heading: string; para: string; emailCta: string };
  footer: { builtWith: string; backToTop: string };
  theme: { light: string; system: string; dark: string };
}

export const dictionaries: Record<Lang, Dictionary> = {
  en: {
    meta: {
      title: "Suryo Hastomo | Software Engineer",
      description:
        "Portfolio of Suryo Hastomo — Software Engineer (Backend Engineer) building scalable, high-availability systems for healthcare, fintech, GIS, and IoT with TypeScript, .NET, Java, and Go.",
    },
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      contactCta: "Contact Me",
      contactCtaShort: "Contact",
    },
    hero: {
      badge: "Open to Remote / Relocation",
      greetingLead: "Hello, I'm",
      intro:
        "A Backend Engineer building scalable, high-availability systems across healthcare, fintech, GIS, and IoT — focused on API design, system architecture, microservices, and database optimization with TypeScript, .NET, Java, and Go.",
      viewCv: "View CV",
      downloadCv: "Download CV",
      emailMe: "Email Me",
      profileAlt: "Profile photo of Suryo Hastomo",
      years: "Years Experience",
      users: "Users",
      reliability: "Reliability",
    },
    about: {
      eyebrow: "About Me",
      heading: "Building scalable, reliable, and maintainable systems.",
      p1: "I am a Backend Engineer with experience building scalable, high-availability systems across healthcare, fintech, GIS, and IoT industries. My core expertise covers API design, system architecture, microservices, and database optimization using TypeScript, .NET, Java, and Go.",
      p2: "I am used to working in remote environments and am a strong advocate for code quality through unit & integration testing — from architecture design and backend implementation to making sure every feature delivers real value to users.",
    },
    experiences: [
      {
        period: "Sep 2024 – Present",
        highlights: [
          "Developed backend services with Node.js and .NET for hospital operations serving 100,000+ users.",
          "Owned the Unit & Integration Testing lifecycle with debugging tools, ensuring 99%+ system reliability.",
          "Integrated secure payment gateways for efficient and safe hospital service transactions.",
          "Optimized RESTful APIs for seamless data sharing across hospital systems.",
        ],
      },
      {
        period: "Oct 2023 – Sep 2024",
        highlights: [
          "Built a scalable TypeScript and NestJS microservices backend for the Indonesian Navy (TNI AL), meeting strict government standards.",
          "Developed a real-time IoT backend with MQTT and Socket.IO for instant sensor data updates.",
          "Integrated geospatial data services for the BP Batam GIS Web App.",
          "Automated data processing with batch jobs, significantly reducing manual workload.",
        ],
      },
      {
        period: "Jun 2023 – Nov 2023",
        highlights: [
          "Developed backend services with NestJS, Go, and MySQL to manage complex transactions and customer data.",
          "Automated system updates and resolved critical issues with batch jobs, ensuring 24/7 system stability.",
        ],
      },
      {
        period: "Jul 2022 – Jun 2023",
        highlights: [
          "Digitized payroll and attendance for 500+ employees by building the Dhita Management HRIS with ReactJS and Node.js.",
          "Engineered the Anoa Crypto Wallet backend, integrating blockchain technology for secure asset transactions.",
          "Developed the Anoa Web Game Review platform, managing reviews, payments, and real-time crypto price scraping.",
          "Reduced manual effort by 40% through scraping automation and batch jobs.",
        ],
      },
    ],
    education: {
      degree: "Bachelor of Computer Science",
      period: "Graduated June 2024",
    },
    skills: {
      eyebrow: "Skills",
      heading: "Technologies I use every day.",
      intro:
        "Backend-first: languages, frameworks, infrastructure, to testing — the technology I use daily to build scalable and reliable systems.",
      groups: [
        "Languages",
        "Frameworks",
        "Cloud & Infrastructure",
        "Database & Communication",
        "Testing & Tools",
      ],
    },
    projects: {
      eyebrow: "Selected Projects",
      heading: "Some things I have built.",
      intro:
        "Projects I have worked on across healthcare, government, GIS, IoT, fintech, and HRIS.",
      items: [
        {
          title: "Hospital Operations Platform",
          description:
            "Node.js and .NET backend services for hospital operations serving 100,000+ users, complete with payment gateway integration and RESTful APIs across hospital systems.",
        },
        {
          title: "TNI AL Microservices",
          description:
            "A scalable TypeScript and NestJS microservices backend for the Indonesian Navy, meeting strict government standards.",
        },
        {
          title: "BP Batam GIS Web App",
          description:
            "Geospatial data service integration for better data visualization for BP Batam stakeholders.",
        },
        {
          title: "Dhita HRIS",
          description:
            "Digitized payroll and attendance for 500+ employees with ReactJS and Node.js at Dewatic.",
        },
        {
          title: "Anoa Crypto Wallet",
          description:
            "Crypto wallet backend with blockchain integration for secure asset transactions.",
        },
        {
          title: "Anoa Web Game Review",
          description:
            "Game review platform with review management, payments, and real-time crypto price scraping.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let's build something meaningful together.",
      para: "Feel free to reach out to discuss products, collaboration, or backend and full-stack needs. My CV is also available to view or download right here.",
      emailCta: "Send Email",
    },
    footer: {
      builtWith: "Built with Next.js & shadcn/ui.",
      backToTop: "Back to top",
    },
    theme: {
      light: "Light",
      system: "Follow system",
      dark: "Neon dark",
    },
  },
  id: {
    meta: {
      title: "Suryo Hastomo | Software Engineer",
      description:
        "Profil profesional Suryo Hastomo — Software Engineer (Backend Engineer) yang membangun sistem scalable dan high-availability untuk healthcare, fintech, GIS, dan IoT dengan TypeScript, .NET, Java, dan Go.",
    },
    nav: {
      about: "Tentang",
      skills: "Keahlian",
      projects: "Proyek",
      contact: "Kontak",
      contactCta: "Hubungi Saya",
      contactCtaShort: "Kontak",
    },
    hero: {
      badge: "Terbuka untuk Remote / Relocation",
      greetingLead: "Halo, saya",
      intro:
        "Backend Engineer yang membangun sistem scalable dan high-availability di healthcare, fintech, GIS, dan IoT — dengan fokus pada API design, system architecture, microservices, dan database optimization menggunakan TypeScript, .NET, Java, dan Go.",
      viewCv: "Lihat CV",
      downloadCv: "Download CV",
      emailMe: "Email Saya",
      profileAlt: "Foto profil Suryo Hastomo",
      years: "Tahun Pengalaman",
      users: "Pengguna",
      reliability: "Reliability",
    },
    about: {
      eyebrow: "Tentang Saya",
      heading: "Membangun sistem yang scalable, andal, dan mudah dirawat.",
      p1: "Saya seorang Backend Engineer dengan pengalaman membangun sistem scalable dan high-availability di industri healthcare, fintech, GIS, dan IoT. Keahlian utama saya meliputi API design, system architecture, microservices, dan database optimization menggunakan TypeScript, .NET, Java, dan Go.",
      p2: "Saya terbiasa bekerja dalam lingkungan remote dan sangat mengadvokasi kualitas kode melalui unit & integration testing — dari perancangan arsitektur, implementasi backend, sampai memastikan setiap fitur memberi nilai nyata bagi pengguna.",
    },
    experiences: [
      {
        period: "Sep 2024 – Sekarang",
        highlights: [
          "Mengembangkan layanan backend Node.js dan .NET untuk operasional rumah sakit bagi 100.000+ pengguna.",
          "Memimpin siklus Unit & Integration Testing dengan debugging tools hingga reliability sistem 99%+.",
          "Mengintegrasikan secure payment gateway untuk transaksi layanan rumah sakit yang efisien dan aman.",
          "Mengoptimalkan RESTful API untuk berbagi data yang seamless antar-sistem rumah sakit.",
        ],
      },
      {
        period: "Okt 2023 – Sep 2024",
        highlights: [
          "Membangun backend microservices TypeScript dan NestJS yang scalable untuk TNI AL, memenuhi standar pemerintah yang ketat.",
          "Mengembangkan backend IoT real-time dengan MQTT dan Socket.IO untuk update data sensor secara instan.",
          "Mengintegrasikan layanan data geospasial untuk GIS Web App BP Batam.",
          "Mengotomatisasi pengolahan data dengan batch jobs, mengurangi beban kerja manual secara signifikan.",
        ],
      },
      {
        period: "Jun 2023 – Nov 2023",
        highlights: [
          "Mengembangkan layanan backend NestJS, Go, dan MySQL untuk transaksi kompleks dan data pelanggan.",
          "Mengotomatisasi pembaruan sistem dan menyelesaikan isu kritis dengan batch jobs demi stabilitas 24/7.",
        ],
      },
      {
        period: "Jul 2022 – Jun 2023",
        highlights: [
          "Mendigitalisasi payroll dan attendance untuk 500+ karyawan melalui Dhita Management HRIS (ReactJS & Node.js).",
          "Merekayasa backend Anoa Crypto Wallet dengan integrasi blockchain untuk transaksi aset yang aman.",
          "Mengembangkan platform Anoa Web Game Review: review, pembayaran, dan scraping harga crypto real-time.",
          "Mengurangi effort manual sebesar 40% lewat otomatisasi scraping dan batch jobs.",
        ],
      },
    ],
    education: {
      degree: "S1 Ilmu Komputer",
      period: "Lulus Juni 2024",
    },
    skills: {
      eyebrow: "Keahlian",
      heading: "Teknologi yang biasa saya gunakan.",
      intro:
        "Backend-first: bahasa, framework, infrastruktur, sampai testing — teknologi yang saya pakai sehari-hari untuk membangun sistem yang scalable dan andal.",
      groups: [
        "Bahasa",
        "Framework",
        "Cloud & Infrastructure",
        "Database & Komunikasi",
        "Testing & Tools",
      ],
    },
    projects: {
      eyebrow: "Proyek Pilihan",
      heading: "Beberapa hal yang pernah saya bangun.",
      intro:
        "Proyek-proyek yang saya kerjakan di berbagai industri: healthcare, pemerintahan, GIS, IoT, fintech, dan HRIS.",
      items: [
        {
          title: "Platform Operasional Rumah Sakit",
          description:
            "Layanan backend Node.js dan .NET untuk operasional rumah sakit bagi 100.000+ pengguna, lengkap dengan integrasi payment gateway dan RESTful API antar-sistem.",
        },
        {
          title: "Microservices TNI AL",
          description:
            "Backend microservices TypeScript dan NestJS yang scalable untuk TNI AL, memenuhi standar pemerintah yang ketat.",
        },
        {
          title: "GIS Web App BP Batam",
          description:
            "Integrasi layanan data geospasial untuk visualisasi data yang lebih baik bagi para pemangku kepentingan BP Batam.",
        },
        {
          title: "Dhita HRIS",
          description:
            "Digitalisasi payroll dan attendance untuk 500+ karyawan dengan ReactJS dan Node.js di Dewatic.",
        },
        {
          title: "Anoa Crypto Wallet",
          description:
            "Backend crypto wallet dengan integrasi teknologi blockchain untuk transaksi aset yang aman.",
        },
        {
          title: "Anoa Web Game Review",
          description:
            "Platform review game dengan manajemen review, pembayaran, dan scraping harga crypto real-time.",
        },
      ],
    },
    contact: {
      eyebrow: "Kontak",
      heading: "Mari bangun sesuatu yang berarti bersama.",
      para: "Silakan hubungi saya untuk diskusi soal produk, kolaborasi, atau kebutuhan backend dan full-stack. CV saya juga tersedia untuk dilihat atau diunduh langsung di sini.",
      emailCta: "Kirim Email",
    },
    footer: {
      builtWith: "Dibuat dengan Next.js & shadcn/ui.",
      backToTop: "Kembali ke atas",
    },
    theme: {
      light: "Terang",
      system: "Ikuti sistem",
      dark: "Gelap (neon)",
    },
  },
};
