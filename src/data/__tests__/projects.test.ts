import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import {
  PROJECTS,
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

function publicAssetExists(assetUrl: string): boolean {
  const decoded = decodeURIComponent(assetUrl).replace(/^\/+/, "");
  return fs.existsSync(path.join(PUBLIC_DIR, decoded));
}

describe("Projects Registry Contract", () => {
  it("defines 8 projects with unique URL-safe slugs and required case study metadata", () => {
    expect(PROJECTS).toHaveLength(8);
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(PROJECTS.length);

    for (const project of PROJECTS) {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      expect(project.title.trim().length).toBeGreaterThan(2);
      expect(project.shortDescription.trim().length).toBeGreaterThan(15);
      expect(project.overview.trim().length).toBeGreaterThan(30);
      expect(project.role.trim().length).toBeGreaterThan(2);
      expect(project.highlights.length).toBeGreaterThan(0);
      expect(project.screenshots.length).toBeGreaterThan(0);
    }
  });

  it("points every coverImage and screenshot to a real file inside public/", () => {
    for (const project of PROJECTS) {
      expect(
        publicAssetExists(project.coverImage),
        `Missing coverImage for ${project.slug}: ${project.coverImage}`,
      ).toBe(true);

      for (const shot of project.screenshots) {
        expect(
          publicAssetExists(shot.src),
          `Missing screenshot for ${project.slug}: ${shot.src}`,
        ).toBe(true);
      }
    }
  });

  it("contains only valid https external URLs with zero dead # links", () => {
    for (const project of PROJECTS) {
      const urls: string[] = [];
      if (project.links.live) urls.push(project.links.live.url);
      if (project.links.demoVideo) urls.push(project.links.demoVideo);
      if (project.links.figma) urls.push(project.links.figma);
      if (project.links.repositories) {
        urls.push(...project.links.repositories.map((r) => r.url));
      }

      for (const url of urls) {
        expect(url).not.toBe("#");
        expect(() => new URL(url)).not.toThrow();
        expect(url.startsWith("https://")).toBe(true);
      }
    }
  });

  it("resolves project lookup and adjacent navigation accurately", () => {
    const first = PROJECTS[0];
    expect(getProjectBySlug(first.slug)?.title).toBe(first.title);
    expect(getProjectBySlug("non-existent-slug")).toBeUndefined();

    const { previous, next } = getAdjacentProjects(first.slug);
    expect(previous).toBeNull();
    expect(next?.slug).toBe(PROJECTS[1].slug);

    const last = PROJECTS[PROJECTS.length - 1];
    const lastAdj = getAdjacentProjects(last.slug);
    expect(lastAdj.previous?.slug).toBe(PROJECTS[PROJECTS.length - 2].slug);
    expect(lastAdj.next).toBeNull();
  });
});
