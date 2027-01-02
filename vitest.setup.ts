import "@testing-library/jest-dom/vitest";
import React from "react";
import { afterAll, vi } from "vitest";
import { ScrollTrigger } from "gsap/ScrollTrigger";

afterAll(() => {
  ScrollTrigger.killAll();
});

// Mock next/image to render a standard img element for reliable DOM assertions
vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    fill,
    priority,
    quality,
    sizes,
    ...rest
  }: Record<string, any>) => {
    const resolvedSrc = typeof src === "string" ? src : src?.src || "";
    return React.createElement("img", {
      src: resolvedSrc,
      alt: alt ?? "",
      "data-priority": priority ? "true" : undefined,
      ...rest,
    });
  },
}));

// Mock next/link to render an anchor element
vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: Record<string, any>) =>
    React.createElement(
      "a",
      { href: typeof href === "string" ? href : href?.pathname || "#", ...rest },
      children,
    ),
}));

if (typeof window !== "undefined") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  class MockIntersectionObserver {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
  }
  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    value: MockIntersectionObserver,
  });
}
