export interface ProjectMedia {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectDiagram {
  title: string;
  type?: "architecture" | "flowchart" | "erd" | "wireframe" | "system-design";
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectRepositoryLink {
  label: string;
  url: string;
  kind?: "github" | "docs";
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  role: string;
  context: string;
  platform:
    | "Web Application"
    | "RESTful API & Web"
    | "Mobile Application"
    | "UI/UX Case Study";
  highlights: string[];
  techStack: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    tools?: string[];
  };
  tags: string[];
  coverImage: string;
  imageFit?: "contain" | "cover";
  /**
   * Web/app screenshots displayed in the project detail page.
   * Drop additional screenshots into public/project/<slug>/ and append them here anytime.
   */
  screenshots: ProjectMedia[];
  /**
   * Optional architecture diagrams, ERDs, flowcharts, or wireframes.
   * When omitted or empty, the System Design & Diagrams section stays hidden automatically.
   */
  diagrams?: ProjectDiagram[];
  links: {
    live?: { url: string; label?: string };
    demoVideo?: string;
    figma?: string;
    repositories?: ProjectRepositoryLink[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "mavoka",
    title: "Mavoka",
    shortDescription:
      "Multi-role internship management platform connecting vocational high school (SMK) students with industry placements.",
    overview:
      "MAVOKA is an internship management platform designed to connect vocational high school (SMK) students with internship opportunities offered by companies. The platform brings together four key user roles—students, schools, companies, and training institutions—into one integrated environment for managing internship listings, applications, and monitoring workflows between educational institutions and industry.",
    role: "Backend & Full-Stack Developer",
    context: "Internship & Industry Collaboration — FitAcademy",
    platform: "Web Application",
    highlights: [
      "Four dedicated role ecosystems: SMK students, schools, partner companies, and training institutions.",
      "End-to-end internship discovery, vacancy publishing, and structured application tracking.",
      "Centralized coordination workflows linking school advisors and company mentors.",
      "Separated Next.js frontend and Laravel RESTful API backend backed by PostgreSQL.",
    ],
    techStack: {
      frontend: ["Next.js", "Tailwind CSS"],
      backend: ["Laravel", "RESTful API", "JWT"],
      database: ["PostgreSQL"],
      tools: ["Git", "GitHub", "Postman", "Jira"],
    },
    tags: ["Next.js", "Laravel", "PostgreSQL"],
    coverImage: "/project/mavoka.png",
    imageFit: "contain",
    screenshots: [
      {
        src: "/project/mavoka.png",
        alt: "Mavoka internship management platform interface",
        caption: "Mavoka web platform landing and internship ecosystem view",
      },
      // Tambahkan screenshot lainnya dengan format yang sama:
      // {
      //   src: "/project/mavoka-dashboard.png",
      //   alt: "Mavoka dashboard view",
      //   caption: "Halaman dashboard manajemen magang",
      // },
    ],
    links: {
      live: {
        url: "https://mavoka-dev.fitacademy.id/",
        label: "Live Website",
      },
      repositories: [
        {
          label: "GitHub FE",
          url: "https://github.com/magang-unjani-2025/mavoka-fe-2025.git",
          kind: "github",
        },
        {
          label: "GitHub BE",
          url: "https://github.com/magang-unjani-2025/mavoka-be-2025.git",
          kind: "github",
        },
      ],
    },
  },
  {
    slug: "puskesmas-risk-management",
    title: "Community Health Center (Puskesmas) Risk Management System",
    shortDescription:
      "Multi-role healthcare risk register and reporting system built for Puskesmas Pundong, Bantul, Yogyakarta.",
    overview:
      "A web-based risk management system developed as part of a lecturer-led research project at Puskesmas Pundong, Bantul, Yogyakarta. Designed to help healthcare facilities identify, analyze, evaluate, treat, and monitor organizational risks systematically across departments with structured PDF and Excel report exports.",
    role: "Full-Stack Web Developer (Research Team)",
    context: "Lecturer-Led Research Project — Puskesmas Pundong",
    platform: "Web Application",
    highlights: [
      "Role-based access for Head of Puskesmas, Risk Management Coordinator, Quality Coordinator, and Unit Coordinators.",
      "Complete risk lifecycle modules: identification, analysis, evaluation, treatment, and monitoring register.",
      "Automated report generation with one-click PDF and Excel exports for accreditation and audits.",
      "Decoupled Next.js frontend and Laravel API architecture connected to MySQL.",
    ],
    techStack: {
      frontend: ["Next.js", "Tailwind CSS"],
      backend: ["Laravel", "RESTful API", "JWT"],
      database: ["MySQL"],
      tools: ["Git", "GitHub", "Postman"],
    },
    tags: ["Next.js", "Laravel", "MySQL"],
    coverImage: "/project/ews%20risk.png",
    imageFit: "contain",
    screenshots: [
      {
        src: "/project/ews%20risk.png",
        alt: "Puskesmas Pundong Risk Management System interface",
        caption: "Early Warning & Risk Register web application for Puskesmas Pundong",
      },
    ],
    links: {
      repositories: [
        {
          label: "GitHub FE",
          url: "https://github.com/MohammadSobri14/ews-risk-register-fe.git",
          kind: "github",
        },
        {
          label: "GitHub BE",
          url: "https://github.com/MohammadSobri14/ews-risk-register-be.git",
          kind: "github",
        },
      ],
    },
  },
  {
    slug: "jeep-operations-api",
    title: "Jeep Operations System API",
    shortDescription:
      "Backend operational management API for Tlogo Putri jeep tour operations, built in a cross-functional PBL team.",
    overview:
      "A web-based operational management system developed in a Project-Based Learning (PBL) program using a real-world case study at Tlogo Putri, Kaliurang, Yogyakarta. Working alongside a Project Manager, Frontend Developer, Technical Writer, and System Analyst, I engineered the Laravel backend API, core business logic, database schema, and interactive Postman API documentation supporting daily tour operations.",
    role: "Backend Developer",
    context: "Project-Based Learning (PBL) — Tlogo Putri, Kaliurang",
    platform: "RESTful API & Web",
    highlights: [
      "RESTful API endpoints powering centralized jeep tour operational workflows.",
      "Structured server-side validation, business rules, and MySQL relational data modeling.",
      "Published comprehensive Postman API Documentation for seamless frontend integration.",
      "Cross-functional team collaboration following structured system analysis specifications.",
    ],
    techStack: {
      backend: ["Laravel", "RESTful API", "JSON", "JWT"],
      database: ["MySQL"],
      tools: ["Postman", "Postman Docs", "Git", "GitHub", "Trello"],
    },
    tags: ["Laravel", "MySQL", "RESTful API"],
    coverImage: "/project/tlogo%20putri.png",
    imageFit: "contain",
    screenshots: [
      {
        src: "/project/tlogo%20putri.png",
        alt: "Jeep Operations System Tlogo Putri preview",
        caption: "Tlogo Putri Jeep Tour operational management platform",
      },
    ],
    links: {
      repositories: [
        {
          label: "GitHub BE",
          url: "https://github.com/Putra-pkwl03/tlogo-putri-project.git",
          kind: "github",
        },
        {
          label: "API Docs",
          url: "https://documenter.getpostman.com/view/34659815/2sB2izFESR",
          kind: "docs",
        },
      ],
    },
  },
  {
    slug: "motorcycle-club-profile",
    title: "Company Profile – Motorcycle Club",
    shortDescription:
      "Modern company profile website showcasing club identity, riding events, and community information.",
    overview:
      "A modern, responsive company profile website built with Next.js for a motorcycle club as part of BNSP Junior Web Developer competency certification. Designed to communicate the club's heritage, highlight riding activities and community events, and deliver fast navigation across desktop and mobile devices.",
    role: "Frontend Developer",
    context: "BNSP Junior Web Developer Certification Project",
    platform: "Web Application",
    highlights: [
      "Responsive landing sections highlighting club profile, vision, and riding events.",
      "Clean visual hierarchy focused on brand storytelling and clear community navigation.",
      "Deployed on Vercel with fast static delivery via Next.js.",
    ],
    techStack: {
      frontend: ["Next.js", "Tailwind CSS"],
      tools: ["Git", "GitHub", "Figma"],
    },
    tags: ["Next.js", "Tailwind CSS"],
    coverImage: "/project/harley.png",
    imageFit: "cover",
    screenshots: [
      {
        src: "/project/harley.png",
        alt: "Motorcycle Club company profile website screenshot",
        caption: "The Harley Circle responsive landing page",
      },
    ],
    links: {
      live: {
        url: "https://the-harley-circle.vercel.app/",
        label: "Live Website",
      },
      repositories: [
        {
          label: "GitHub",
          url: "https://github.com/MohammadSobri14/sertfikasi_bnsp_jwd_fe.git",
          kind: "github",
        },
      ],
    },
  },
  {
    slug: "upt-pkb-dishub-jogja",
    title: "Company Profile UPT PKB – Dinas Perhubungan Kota Yogyakarta",
    shortDescription:
      "Public service portal and article management admin dashboard for the Yogyakarta Transportation Department.",
    overview:
      "Developed a tailored company profile website and content management system for UPT Pengujian Kendaraan Bermotor (PKB) under Dinas Perhubungan Kota Yogyakarta. Built both the public-facing Next.js portal and the Laravel + MySQL admin dashboard so staff can draft, edit, and publish public service articles efficiently.",
    role: "Full-Stack Web Developer Intern",
    context: "Government Internship — Dinas Perhubungan Kota Yogyakarta",
    platform: "Web Application",
    highlights: [
      "Public-facing information portal aligned with institutional service requirements.",
      "Admin dashboard for creating, organizing, and publishing news and service articles.",
      "End-to-end frontend and backend implementation using Next.js, Laravel, and MySQL.",
    ],
    techStack: {
      frontend: ["Next.js", "Tailwind CSS"],
      backend: ["Laravel", "RESTful API"],
      database: ["MySQL"],
      tools: ["Git", "GitHub", "Postman"],
    },
    tags: ["Next.js", "Laravel", "MySQL"],
    coverImage: "/project/upt%20pkb.png",
    imageFit: "contain",
    screenshots: [
      {
        src: "/project/upt%20pkb.png",
        alt: "UPT PKB Dinas Perhubungan Kota Yogyakarta web portal",
        caption: "UPT PKB Kota Yogyakarta public portal and CMS interface",
      },
    ],
    links: {
      live: {
        url: "https://dishub-upt-pkb.vercel.app/",
        label: "Live Website",
      },
      repositories: [
        {
          label: "GitHub FE",
          url: "https://github.com/MohammadSobri14/dishub-upt-pkb.git",
          kind: "github",
        },
        {
          label: "GitHub BE",
          url: "https://github.com/MohammadSobri14/dishub-upt-pkb-be.git",
          kind: "github",
        },
      ],
    },
  },
  {
    slug: "smartfindr-search-engine",
    title: "SmartFindr – Smartphone Search Engine",
    shortDescription:
      "Natural-language smartphone search engine powered by Flask, Beautiful Soup web scraping, and NLP similarity.",
    overview:
      "SmartFindr is a natural text-based smartphone search engine built with Python Flask, Beautiful Soup, and NLP embeddings. Instead of rigid specification filters, users can search using natural phrases such as 'clear camera' or 'long battery life', which are matched against scraped smartphone datasets using SentenceTransformer embeddings and cosine similarity.",
    role: "Full-Stack & NLP Developer",
    context: "Applied NLP & Information Retrieval Project",
    platform: "Web Application",
    highlights: [
      "Automated smartphone specification extraction pipeline using Beautiful Soup.",
      "Semantic query matching powered by SentenceTransformer and cosine similarity ranking.",
      "Lightweight Flask web backend connected to MySQL and styled with Tailwind CSS.",
    ],
    techStack: {
      frontend: ["Tailwind CSS"],
      backend: ["Flask", "Beautiful Soup", "JSON"],
      database: ["MySQL"],
      tools: ["CLI", "Git", "GitHub"],
    },
    tags: ["Flask", "Beautiful Soup", "NLP", "MySQL", "Tailwind CSS"],
    coverImage: "/project/smartfindr.png",
    imageFit: "contain",
    screenshots: [
      {
        src: "/project/smartfindr.png",
        alt: "SmartFindr semantic smartphone search engine screenshot",
        caption: "Natural-language search interface returning ranked smartphone matches",
      },
    ],
    links: {
      repositories: [
        {
          label: "Repository",
          url: "https://github.com/MohammadSobri14/search-engine-smartfindr",
          kind: "github",
        },
      ],
    },
  },
  {
    slug: "petcare-mobile-app",
    title: "Mobile App Pet Care",
    shortDescription:
      "Flutter mobile e-commerce application for pet owners to browse categories, inspect items, and shop pet supplies.",
    overview:
      "PetCare is a cross-platform mobile application built with Flutter for a pet shop business. It provides pet owners with an intuitive mobile storefront to browse product categories, explore available supplies, and review product details with smooth navigation and responsive mobile layouts.",
    role: "Mobile Developer",
    context: "Mobile Application Development Project",
    platform: "Mobile Application",
    highlights: [
      "Category browsing and product discovery tailored for everyday pet care shopping.",
      "Clean product detail screens with responsive Flutter widget composition.",
      "Consistent cross-platform UI patterns focused on fast mobile interaction.",
    ],
    techStack: {
      frontend: ["Flutter"],
      tools: ["Git", "GitHub", "Figma"],
    },
    tags: ["Flutter", "Mobile UI"],
    coverImage: "/project/petshop.png",
    imageFit: "contain",
    screenshots: [
      {
        src: "/project/petshop.png",
        alt: "PetCare Flutter mobile application preview",
        caption: "PetCare Flutter storefront and product browsing screens",
      },
    ],
    links: {
      repositories: [
        {
          label: "Repository",
          url: "https://github.com/MohammadSobri14/pet-shop.git",
          kind: "github",
        },
      ],
    },
  },
  {
    slug: "mountserv-uiux",
    title: "UI/UX Mountserv",
    shortDescription:
      "Mountain service booking app UI/UX case study for Mount Sumbing hikers covering porters, guides, and gear rentals.",
    overview:
      "Mountserv is a collaborative UI/UX design case study developed during a Project-Based Learning (PBL) program based on a real-world hiking case study at Mount Sumbing, Indonesia. The design simplifies how hikers discover and book porter services, local tour guides, and mountain equipment rentals prior to starting their climb.",
    role: "UI/UX Designer",
    context: "Project-Based Learning (PBL) — Mount Sumbing Case Study",
    platform: "UI/UX Case Study",
    highlights: [
      "User research and hiker journey mapping grounded in Mount Sumbing climbing workflows.",
      "End-to-end booking flows for porters, tour guides, and outdoor equipment rentals.",
      "Interactive high-fidelity Figma prototype accompanied by a published Medium case study and demo walkthrough.",
    ],
    techStack: {
      tools: ["Figma", "Notion"],
    },
    tags: ["Figma", "UI/UX", "Prototyping"],
    coverImage: "/project/mountserv.png",
    imageFit: "contain",
    screenshots: [
      {
        src: "/project/mountserv.png",
        alt: "Mountserv mountain service booking app UI/UX design",
        caption: "Mountserv mobile booking experience and high-fidelity screens",
      },
    ],
    links: {
      live: {
        url: "https://medium.com/@sobrimuhammad19/pembelajaran-berbasis-proyek-ui-ux-design-kelompok-11-mountserv-ce342b3911f5?sharedUserId=sobrimuhammad19",
        label: "Medium Case Study",
      },
      demoVideo:
        "https://drive.google.com/file/d/1gG0RpLPbCzXUGVntaOm4WK1ItLiszGgd/view?pli=1",
      figma:
        "https://www.figma.com/design/vAgkpyVWIGLaKO8yRQV3l4/Porter?node-id=0%3A1&t=mlwHtjpNpaM1fP05-1",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  };
}
