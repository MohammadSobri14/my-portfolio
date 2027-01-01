import { describe, expect, it } from "vitest";
import {
  SKILL_GROUPS,
  ALL_SKILLS,
  getSkillsByCategory,
} from "@/data/skills";
import { SKILL_ICON_KEYS } from "@/components/SkillIcon";

const EXPECTED_SKILLS = [
  "Laravel",
  "Next.js",
  "Flask",
  "Golang",
  "Supabase",
  "Flutter",
  "Tailwind CSS",
  "Bootstrap",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "RESTful API",
  "JSON",
  "JWT",
  "Beautiful Soup",
  "Postman",
  "CLI",
  "Postman Docs",
  "Git",
  "GitHub",
  "Figma",
  "Trello",
  "Jira",
  "Notion",
  "Microsoft Office",
  "Claude Code",
  "Antigravity",
  "GitHub Copilot",
  "Codex",
];

describe("Tech Stack Data Contract", () => {
  it("contains all 29 requested skills with zero omissions and zero duplicates", () => {
    const actualNames = ALL_SKILLS.map((s) => s.name);
    expect(actualNames).toHaveLength(29);
    expect(new Set(actualNames).size).toBe(29);

    for (const expected of EXPECTED_SKILLS) {
      expect(actualNames).toContain(expected);
    }
  });

  it("groups skills strictly into Frontend (4), Backend (11), and Tools (14)", () => {
    expect(SKILL_GROUPS.map((g) => g.id)).toEqual([
      "frontend",
      "backend",
      "tools",
    ]);

    const frontendNames = getSkillsByCategory("frontend").map((s) => s.name);
    const backendNames = getSkillsByCategory("backend").map((s) => s.name);
    const toolsNames = getSkillsByCategory("tools").map((s) => s.name);

    expect(frontendNames).toEqual(
      expect.arrayContaining([
        "Next.js",
        "Flutter",
        "Tailwind CSS",
        "Bootstrap",
      ]),
    );
    expect(frontendNames).toHaveLength(4);

    expect(backendNames).toEqual(
      expect.arrayContaining([
        "Laravel",
        "Flask",
        "Golang",
        "Supabase",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "RESTful API",
        "JSON",
        "JWT",
        "Beautiful Soup",
      ]),
    );
    expect(backendNames).toHaveLength(11);

    expect(toolsNames).toEqual(
      expect.arrayContaining([
        "Postman",
        "CLI",
        "Postman Docs",
        "Git",
        "GitHub",
        "Figma",
        "Trello",
        "Jira",
        "Notion",
        "Microsoft Office",
        "Claude Code",
        "Antigravity",
        "GitHub Copilot",
        "Codex",
      ]),
    );
    expect(toolsNames).toHaveLength(14);
  });

  it("maps every skill to a local vector icon without external image URLs", () => {
    for (const skill of ALL_SKILLS) {
      expect(SKILL_ICON_KEYS.has(skill.iconKey)).toBe(true);
      expect(skill.iconKey).not.toContain("http");
      expect(skill.iconKey).not.toContain("skillicons.dev");
    }
  });
});
