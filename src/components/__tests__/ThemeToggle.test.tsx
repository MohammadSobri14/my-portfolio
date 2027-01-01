import React from "react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeToggle from "@/components/ThemeToggle";

const mockSetTheme = vi.fn();
let currentTheme = "dark";

vi.mock("next-themes", () => ({
  useTheme: () => ({
    theme: currentTheme,
    resolvedTheme: currentTheme,
    setTheme: mockSetTheme,
  }),
}));

describe("ThemeToggle Switch Contract", () => {
  beforeEach(() => {
    mockSetTheme.mockReset();
    currentTheme = "dark";
  });

  it("toggles from dark mode to light mode with accessible switch semantics", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const toggle = screen.getByRole("switch", {
      name: /switch to light mode/i,
    });
    expect(toggle).toHaveAttribute("aria-checked", "true");

    await user.click(toggle);
    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });

  it("toggles from light mode to dark mode", async () => {
    currentTheme = "light";
    const user = userEvent.setup();
    render(<ThemeToggle />);

    const toggle = screen.getByRole("switch", {
      name: /switch to dark mode/i,
    });
    expect(toggle).toHaveAttribute("aria-checked", "false");

    await user.click(toggle);
    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });
});
