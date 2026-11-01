import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ExternalLink, Github, BookOpen, Figma, Play } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const Projects = () => {
  const projects: Array<{
    title: string;
    description: string;
    tags: string[];
    image: string;
    imageClass?: string;
    liveUrl?: string;
    liveUrlLabel?: string;
    demoUrl?: string;
    githubUrl?: string;
    githubUrls?: { label: string; url: string }[];
    figmaUrl?: string;
  }> = [
    {
      title: "Mavoka",
      description:
        "MAVOKA – Internship Management Platform MAVOKA is an internship management platform designed to connect vocational high school (SMK) students with internship opportunities offered by companies. The platform brings together four key user roles: students, schools, companies, and training institutions, providing an integrated environment for managing internship opportunities and application processes. The platform streamlines internship management by enabling students to discover and apply for available positions while allowing companies, schools, and training institutions to manage relevant internship activities. MAVOKA aims to simplify the coordination between educational institutions and industry, making the internship process more efficient and accessible.",
      tags: ["Next.js", "Laravel", "PostgreSQL"],
      image: "/project/mavoka.png",
      imageClass: "object-contain",
      liveUrl: "https://mavoka-dev.fitacademy.id/",
      githubUrls: [
        {
          label: "FE",
          url: "https://github.com/magang-unjani-2025/mavoka-fe-2025.git",
        },
        {
          label: "BE",
          url: "https://github.com/magang-unjani-2025/mavoka-be-2025.git",
        },
      ],
    },
    {
      title: "Community Health Center (Puskesmas) Risk Management System",
      description:
        "Risk Management System – Puskesmas Pundong A web-based risk management system developed as part of a lecturer-led research project at Puskesmas Pundong, Bantul, Yogyakarta. The system was designed to help healthcare facilities manage, monitor, and evaluate organizational risks systematically. As a member of the research team, I contributed to the development of the platform, which supports multiple user roles, including the Head of the Community Health Center, Risk Management Coordinator, Quality Coordinator, and Unit Coordinators. The system features several key modules, including risk identification, risk analysis, risk evaluation, risk treatment, and overall risk management. It also provides report generation capabilities, allowing users to export risk management reports in PDF and Excel formats. The project aims to streamline risk management workflows, improve coordination across departments, and support structured decision-making to maintain healthcare service quality.",
      tags: ["Next.js", "Laravel", "MySQL"],
      image: "/project/ews%20risk.png",
      imageClass: "object-contain",
      githubUrls: [
        {
          label: "FE",
          url: "https://github.com/MohammadSobri14/ews-risk-register-fe.git",
        },
        {
          label: "BE",
          url: "https://github.com/MohammadSobri14/ews-risk-register-be.git",
        },
      ],
    },
    {
      title: "Jeep Operations System API",
      description:
        "Jeep Tour Operational Website – Tlogo Putri A web-based operational management system developed as part of a Project-Based Learning (PBL) program, using a real-world case study at Tlogo Putri, Kaliurang, Yogyakarta. The project was carried out collaboratively by a team consisting of several roles: Project Manager, Frontend Developer, Backend Developer, Technical Writer, and System Analyst. I contributed to the project as a Backend Developer, responsible for developing the server-side functionality and supporting the system's core operations. My role involved implementing backend features, managing application logic, and ensuring proper communication between the frontend and backend components. The platform was designed to support the operational activities of a jeep tour business, helping streamline its business processes through a centralized web-based system.",
      tags: ["Laravel", "MySQL"],
      image: "/project/tlogo%20putri.png",
      imageClass: "object-contain",
      githubUrls: [
        {
          label: "BE",
          url: "https://github.com/Putra-pkwl03/tlogo-putri-project.git",
        },
        {
          label: "API Docs",
          url: "https://documenter.getpostman.com/view/34659815/2sB2izFESR",
        },
      ],
    },
    {
      title: "Company Profile - Motorcycle Club",
      description:
        "A modern and professional company profile website for a motorcycle club, designed to represent the club's identity, showcase its activities, and provide clear information.",
      tags: ["Next.js"],
      image: "/project/harley.png",
      imageClass: "object-cover",
      liveUrl: "https://the-harley-circle.vercel.app/",
      githubUrl:
        "https://github.com/MohammadSobri14/sertfikasi_bnsp_jwd_fe.git",
    },
    {
      title: "Company Profile UPT PKB – Dinas Perhubungan Kota Yogyakarta",
      description:
        "Developed a company profile website tailored to the organization's requirements. Built an admin dashboard for managing and publishing articles. Implemented both front-end and back-end functionalities to ensure responsive design and efficient content management.",
      tags: ["Next.js", "Laravel", "MySQL"],
      image: "/project/upt%20pkb.png",
      imageClass: "object-contain",
      liveUrl: "https://dishub-upt-pkb.vercel.app/",
      githubUrls: [
        {
          label: "FE",
          url: "https://github.com/MohammadSobri14/dishub-upt-pkb.git",
        },
        {
          label: "BE",
          url: "https://github.com/MohammadSobri14/dishub-upt-pkb-be.git",
        },
      ],
    },
    {
      title: "SmartFindr - Smartphone Search Engine",
      description:
        'A natural text-based smartphone search engine using NLP and web scraping. Matches queries like "clear camera" to relevant devices using SentenceTransformer and cosine similarity.',
      tags: ["Flask", "BeautifulSoup", "NLP", "MySQL", "Tailwind CSS"],
      image: "/project/smartfindr.png",
      imageClass: "object-contain",
      githubUrls: [
        {
          label: "Repository",
          url: "https://github.com/MohammadSobri14/search-engine-smartfindr",
        },
      ],
    },
    {
      // Template Proyek (Mobile App / Single Repository)
      title: "Mobile App Pet Care",
      description:
        "PetCare – Pet Shop Mobile Application A mobile application developed for a pet shop business, designed to provide a convenient platform for customers to explore and purchase pet-related products. The application features a user-friendly interface that allows users to browse product categories, discover available items, and explore product details. Built using Flutter, the application focuses on delivering a responsive and intuitive mobile experience, making it easier for pet owners to find products and meet their pets' needs through a digital shopping platform.",
      tags: ["Flutter"],
      image: "/project/petshop.png", // Ganti dengan path gambar di public folder, misal: "/project/nama-gambar.png"
      imageClass: "object-contain", // "object-contain" atau "object-cover"
      githubUrls: [
        {
          label: "Repository",
          url: "https://github.com/MohammadSobri14/pet-shop.git",
        },
      ],
    },
    {
      // Proyek UI/UX Mountserv
      title: "UI/UX Mountserv",
      description:
        "Mountain Service Booking App (UI/UX Design) A UI/UX design project developed as part of a collaborative Project-Based Learning (PBL) program, based on a real-world case study at Mount Sumbing, Indonesia. The project focuses on designing a mobile application that simplifies the process of booking mountain-related services. It allows hikers to explore and book various services, including porter services, tour guides, and mountain equipment rentals. The design aims to provide an intuitive and user-friendly experience, making it easier for hikers to find the services they need before starting their climbing journey. Through this project, the team explored user needs, designed application workflows, and developed user interfaces to create a seamless booking experience.",
      tags: ["Figma", "UI/UX", "Prototyping"],
      image: "/project/mountserv.png",
      imageClass: "object-contain",
      liveUrl:
        "https://medium.com/@sobrimuhammad19/pembelajaran-berbasis-proyek-ui-ux-design-kelompok-11-mountserv-ce342b3911f5?sharedUserId=sobrimuhammad19",
      liveUrlLabel: "Medium",
      demoUrl:
        "https://drive.google.com/file/d/1gG0RpLPbCzXUGVntaOm4WK1ItLiszGgd/view?pli=1",
      figmaUrl:
        "https://www.figma.com/design/vAgkpyVWIGLaKO8yRQV3l4/Porter?node-id=0%3A1&t=mlwHtjpNpaM1fP05-1",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 md:px-12 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, margin: "-100px" }}
          transition={fadeInUp.transition}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my recent work and side projects
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <Card className="group overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-card h-full flex flex-col">
                <div className="relative overflow-hidden aspect-video">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full ${project.imageClass || "object-cover"}`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60"></div>
                </div>

                <div className="p-6 space-y-4 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <ScrollArea className="h-20 pr-3">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </ScrollArea>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tagIndex}
                        className="px-3 py-1 bg-secondary text-xs rounded-full text-muted-foreground"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: tagIndex * 0.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 mt-auto">
                    {project.liveUrl && project.liveUrl !== "#" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 min-w-fit border-primary/50 hover:bg-primary/10 px-3"
                        asChild
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4 mr-1.5" />
                          <span className="text-xs sm:text-sm">
                            {project.liveUrlLabel || "Live Demo"}
                          </span>
                        </a>
                      </Button>
                    )}
                    {project.demoUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-primary/50 hover:bg-primary/10 px-2.5"
                        asChild
                        title="Demo Video"
                      >
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Play className="h-3.5 w-3.5 mr-1" />
                          <span className="text-xs">Demo</span>
                        </a>
                      </Button>
                    )}
                    {project.figmaUrl && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-primary/50 hover:bg-primary/10 px-2.5"
                        asChild
                        title="Figma Prototype / Design"
                      >
                        <a
                          href={project.figmaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Figma className="h-3.5 w-3.5 mr-1" />
                          <span className="text-xs">Figma</span>
                        </a>
                      </Button>
                    )}
                    {project.githubUrls ? (
                      project.githubUrls.map((repo, i) => (
                        <Button
                          key={i}
                          size="sm"
                          variant="outline"
                          className="border-primary/50 hover:bg-primary/10 px-2"
                          asChild
                          title={
                            repo.label === "API Docs"
                              ? "API Documentation - Postman"
                              : repo.label === "Figma"
                                ? "Figma Prototype"
                                : `GitHub - ${repo.label}`
                          }
                        >
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {repo.label === "API Docs" ? (
                              <BookOpen className="h-4 w-4 mr-1" />
                            ) : repo.label === "Figma" ? (
                              <Figma className="h-4 w-4 mr-1" />
                            ) : (
                              <Github className="h-4 w-4 mr-1" />
                            )}

                            <span className="text-xs">{repo.label}</span>
                          </a>
                        </Button>
                      ))
                    ) : project.githubUrl ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-primary/50 hover:bg-primary/10 px-3"
                        asChild
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
