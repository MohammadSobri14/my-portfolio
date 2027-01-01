"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/animations";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme !== "light" : true;
  const nextTheme = isDark ? "light" : "dark";
  const ariaLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={ariaLabel}
      title={ariaLabel}
      onClick={() => setTheme(nextTheme)}
      className={`relative inline-flex h-9 w-[66px] shrink-0 cursor-pointer items-center rounded-full border border-border bg-secondary/80 p-1 transition-colors duration-300 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${className}`}
    >
      <span className="sr-only">{ariaLabel}</span>

      {/* Static background icons for spatial clarity */}
      <span className="pointer-events-none flex w-full items-center justify-between px-1.5">
        <Sun
          className={`h-3.5 w-3.5 transition-opacity duration-300 ${
            isDark ? "text-muted-foreground/60 opacity-70" : "opacity-0"
          }`}
          aria-hidden="true"
        />
        <Moon
          className={`h-3.5 w-3.5 transition-opacity duration-300 ${
            isDark ? "opacity-0" : "text-muted-foreground/70 opacity-70"
          }`}
          aria-hidden="true"
        />
      </span>

      {/* Sliding tactile thumb */}
      <motion.span
        aria-hidden="true"
        className="absolute left-1 flex h-7 w-7 items-center justify-center rounded-full bg-card text-primary shadow-sm ring-1 ring-border/70"
        initial={false}
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 fill-primary/15 text-primary" />
        ) : (
          <Sun className="h-3.5 w-3.5 fill-amber-500/20 text-amber-600" />
        )}
      </motion.span>
    </button>
  );
}
