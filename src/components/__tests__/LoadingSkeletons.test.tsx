import React from "react";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
import HomeLoading from "@/app/loading";
import ProjectDetailLoading from "@/app/projects/[slug]/loading";

describe("Loading Skeletons Contract", () => {
  it("shows a loading skeleton before an image finishes loading and removes it on load", () => {
    render(
      <div className="relative h-40 w-40">
        <ImageWithSkeleton
          src="/project/mavoka.png"
          alt="Mavoka preview"
          fill
        />
      </div>,
    );

    expect(screen.getByTestId("image-skeleton")).toBeInTheDocument();

    const img = screen.getByRole("img", { name: "Mavoka preview" });
    expect(img).toHaveClass("opacity-0");

    fireEvent.load(img);

    expect(screen.queryByTestId("image-skeleton")).not.toBeInTheDocument();
    expect(img).toHaveClass("opacity-100");
  });

  it("renders accessible layout-matched route loading skeletons", () => {
    const { unmount } = render(<HomeLoading />);
    const homeStatus = screen.getByRole("status", {
      name: /loading portfolio/i,
    });
    expect(homeStatus).toHaveAttribute("aria-busy", "true");
    unmount();

    render(<ProjectDetailLoading />);
    const detailStatus = screen.getByRole("status", {
      name: /loading project case study/i,
    });
    expect(detailStatus).toHaveAttribute("aria-busy", "true");
  });
});
