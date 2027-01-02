"use client";

import { useEffect } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import {
  cancelSmoothScroll,
  smoothScrollToSection,
} from "@/lib/smoothScroll";

export default function SmoothScrollProvider() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    // Intercept same-page hash link clicks (e.g. Footer /#about links) for smooth eased scrolling
    // without attaching any non-passive wheel listener that would block GPU compositor scrolling.
    const handleAnchorClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.includes("#")) return;

      const url = new URL(anchor.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      ) {
        return;
      }

      const sectionId = decodeURIComponent(url.hash.slice(1));
      if (!document.getElementById(sectionId)) return;

      e.preventDefault();
      smoothScrollToSection(sectionId);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelSmoothScroll();
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-primary opacity-85 will-change-transform"
      style={{ scaleX }}
    />
  );
}
