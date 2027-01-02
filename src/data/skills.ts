export type SkillCategory = "frontend" | "backend" | "tools";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  iconKey: string;
  role: string;
}

export interface SkillGroup {
  id: SkillCategory;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "User interfaces, responsive web apps, and cross-platform mobile UI",
    skills: [
      {
        name: "Next.js",
        category: "frontend",
        iconKey: "nextjs",
        role: "React Full-Stack Framework",
      },
      {
        name: "Vue.js",
        category: "frontend",
        iconKey: "vue",
        role: "Progressive JavaScript Framework",
      },
      {
        name: "Flutter",
        category: "frontend",
        iconKey: "flutter",
        role: "Cross-Platform Mobile UI",
      },
      {
        name: "Tailwind CSS",
        category: "frontend",
        iconKey: "tailwindcss",
        role: "Utility-First Styling",
      },
      {
        name: "Bootstrap",
        category: "frontend",
        iconKey: "bootstrap",
        role: "Component CSS Framework",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Server architecture, APIs, authentication, databases, and data extraction",
    skills: [
      {
        name: "Laravel",
        category: "backend",
        iconKey: "laravel",
        role: "PHP Web Framework",
      },
      {
        name: "Flask",
        category: "backend",
        iconKey: "flask",
        role: "Python Web Microframework",
      },
      {
        name: "Golang",
        category: "backend",
        iconKey: "golang",
        role: "Compiled Backend Language",
      },
      {
        name: "Supabase",
        category: "backend",
        iconKey: "supabase",
        role: "Backend-as-a-Service & Postgres",
      },
      {
        name: "PostgreSQL",
        category: "backend",
        iconKey: "postgresql",
        role: "Relational Database",
      },
      {
        name: "MySQL",
        category: "backend",
        iconKey: "mysql",
        role: "Relational Database",
      },
      {
        name: "MongoDB",
        category: "backend",
        iconKey: "mongodb",
        role: "NoSQL Document Database",
      },
      {
        name: "RESTful API",
        category: "backend",
        iconKey: "restapi",
        role: "API Architecture",
      },
      {
        name: "JSON",
        category: "backend",
        iconKey: "json",
        role: "Data Interchange Format",
      },
      {
        name: "JWT",
        category: "backend",
        iconKey: "jwt",
        role: "Token Authentication",
      },
      {
        name: "Beautiful Soup",
        category: "backend",
        iconKey: "beautifulsoup",
        role: "HTML Parsing & Scraping",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    subtitle: "API testing, version control, design, project tracking, and AI engineering assistants",
    skills: [
      {
        name: "Postman",
        category: "tools",
        iconKey: "postman",
        role: "API Testing Client",
      },
      {
        name: "Postman Docs",
        category: "tools",
        iconKey: "postmandocs",
        role: "API Documentation",
      },
      {
        name: "CLI",
        category: "tools",
        iconKey: "cli",
        role: "Command-Line Interface",
      },
      {
        name: "Git",
        category: "tools",
        iconKey: "git",
        role: "Version Control",
      },
      {
        name: "GitHub",
        category: "tools",
        iconKey: "github",
        role: "Code Hosting & CI",
      },
      {
        name: "Figma",
        category: "tools",
        iconKey: "figma",
        role: "UI/UX Design & Prototyping",
      },
      {
        name: "Trello",
        category: "tools",
        iconKey: "trello",
        role: "Kanban Task Tracking",
      },
      {
        name: "Jira",
        category: "tools",
        iconKey: "jira",
        role: "Agile Sprint Management",
      },
      {
        name: "Notion",
        category: "tools",
        iconKey: "notion",
        role: "Docs & Knowledge Base",
      },
      {
        name: "Microsoft Office",
        category: "tools",
        iconKey: "msoffice",
        role: "Documentation & Reporting",
      },
      {
        name: "Claude Code",
        category: "tools",
        iconKey: "claudecode",
        role: "AI Coding Agent",
      },
      {
        name: "Antigravity",
        category: "tools",
        iconKey: "antigravity",
        role: "Agentic IDE & Workflow",
      },
      {
        name: "GitHub Copilot",
        category: "tools",
        iconKey: "copilot",
        role: "AI Pair Programmer",
      },
      {
        name: "Codex",
        category: "tools",
        iconKey: "codex",
        role: "AI Software Engineering",
      },
    ],
  },
];

export const ALL_SKILLS: SkillItem[] = SKILL_GROUPS.flatMap(
  (group) => group.skills,
);

export function getSkillsByCategory(category: SkillCategory): SkillItem[] {
  return SKILL_GROUPS.find((g) => g.id === category)?.skills ?? [];
}

const SKILL_ICON_ALIASES: Record<string, string> = {
  vue: "vue",
  "vue.js": "vue",
  vuejs: "vue",
  next: "nextjs",
  "next.js": "nextjs",
  tailwind: "tailwindcss",
  "tailwind css": "tailwindcss",
  nlp: "nlp",
  "mobile ui": "mobileui",
  "ui/ux": "uiux",
  prototyping: "prototyping",
};

const SKILL_NAME_TO_ICON_KEY = new Map<string, string>(
  ALL_SKILLS.map((skill) => [skill.name.toLowerCase(), skill.iconKey]),
);

export function getSkillIconKey(skillName: string): string {
  const normalized = skillName.trim().toLowerCase();
  return (
    SKILL_NAME_TO_ICON_KEY.get(normalized) ??
    SKILL_ICON_ALIASES[normalized] ??
    normalized
  );
}
