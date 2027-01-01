"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "motion/react";
import { TooltipProvider } from "@/components/ui/tooltip";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="mohammad-sobri-theme"
    >
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={180}>{children}</TooltipProvider>
      </MotionConfig>
    </NextThemesProvider>
  );
}

export default ThemeProvider;
