"use client";

export function cancelSmoothScroll() {
  // Native GPU-composited scrolling cancels automatically on user input.
}

/**
 * Smoothly scrolls the window to a target Y position using native
 * GPU-composited scrolling (respecting prefers-reduced-motion).
 */
export function smoothScrollToY(targetY: number, headerOffset = 0) {
  if (typeof window === "undefined") return;

  const prefersReduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
  const destination = Math.min(Math.max(0, targetY - headerOffset), maxScroll);

  window.scrollTo({
    top: destination,
    behavior: prefersReduced ? "auto" : "smooth",
  });
}

/**
 * Smoothly scrolls to a section by ID (or top of page if sectionId is empty)
 * with offset clearance for the floating navbar.
 */
export function smoothScrollToSection(sectionId: string, headerOffset = 80) {
  if (typeof window === "undefined") return;

  if (!sectionId) {
    smoothScrollToY(0, 0);
    return;
  }

  const el = document.getElementById(sectionId);
  if (!el) return;

  const targetY = el.getBoundingClientRect().top + window.scrollY;
  smoothScrollToY(targetY, headerOffset);
}
