import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectDetailView from "@/components/ProjectDetailView";
import { PROJECTS, type ProjectItem } from "@/data/projects";

vi.mock("next-themes", () => ({
  useTheme: () => ({
    theme: "dark",
    resolvedTheme: "dark",
    setTheme: vi.fn(),
  }),
}));

describe("ProjectDetailView Component Contract", () => {
  const mavoka = PROJECTS.find((p) => p.slug === "mavoka")!;

  it("renders case study details, links, screenshot, and hides diagrams when omitted", async () => {
    const user = userEvent.setup();
    render(
      <ProjectDetailView
        project={mavoka}
        previousProject={null}
        nextProject={PROJECTS[1]}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: mavoka.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(mavoka.role)).toBeInTheDocument();
    expect(screen.getByText(mavoka.overview)).toBeInTheDocument();

    // Skill badges in Core Stack and Technical Stack render inline SVG logos
    const nextBadges = screen.getAllByText("Next.js");
    expect(nextBadges.length).toBeGreaterThanOrEqual(2);
    for (const badge of nextBadges) {
      expect(badge.parentElement?.querySelector("svg")).not.toBeNull();
    }

    // Optional diagrams section must NOT appear when project.diagrams is empty/undefined
    expect(
      screen.queryByRole("heading", { name: /system design & diagrams/i }),
    ).not.toBeInTheDocument();

    // Clicking the main screenshot opens the zoom lightbox, Escape closes it
    const zoomButton = screen.getByRole("button", {
      name: /view full screenshot/i,
    });
    await user.click(zoomButton);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("renders optional System Design & Diagrams and multi-screenshot gallery with Lightbox navigation when provided", async () => {
    const user = userEvent.setup();
    const projectWithSlots: ProjectItem = {
      ...mavoka,
      screenshots: [
        ...mavoka.screenshots,
        {
          src: "/project/harley.png",
          alt: "Dashboard view",
          caption: "Company dashboard overview",
        },
      ],
      diagrams: [
        {
          title: "Role & Auth Flow",
          type: "architecture",
          src: "/project/mavoka.png",
          alt: "Mavoka architecture diagram",
          caption: "Multi-role interaction flow between SMK, schools, and companies.",
        },
      ],
    };

    render(
      <ProjectDetailView
        project={projectWithSlots}
        previousProject={null}
        nextProject={null}
      />,
    );

    expect(
      screen.getByRole("heading", { name: /web screenshots/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Company dashboard overview")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /system design & diagrams/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Role & Auth Flow")).toBeInTheDocument();
    expect(screen.getByText("Architecture", { exact: true })).toBeInTheDocument();

    // Open Lightbox on first screenshot and navigate to second screenshot
    await user.click(screen.getByRole("button", { name: /view full screenshot/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /next image/i }));
    expect(screen.getByRole("dialog", { name: "Dashboard view" })).toBeInTheDocument();
  });
});
