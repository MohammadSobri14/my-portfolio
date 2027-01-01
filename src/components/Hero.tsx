"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useTheme } from "next-themes";
import { ArrowRight, Download, FileText, Github, Linkedin } from "lucide-react";
import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/animations";

import { Skeleton } from "@/components/ui/skeleton";

const LanyardSkeleton = () => (
  <div
    role="status"
    aria-label="Loading 3D badge"
    className="flex flex-col items-center"
  >
    <Skeleton className="h-24 w-4 rounded-t-full opacity-80" />
    <div className="flex h-72 w-52 flex-col items-center justify-between rounded-2xl border border-border/80 bg-card/90 p-5 shadow-card backdrop-blur-sm">
      <Skeleton className="h-3.5 w-28 rounded-full" />
      <Skeleton className="h-32 w-28 rounded-xl" />
      <div className="flex w-full flex-col items-center gap-2">
        <Skeleton className="h-3.5 w-32 rounded-full" />
        <Skeleton className="h-2.5 w-20 rounded-full" />
      </div>
    </div>
    <span className="mt-3 font-mono text-[11px] text-muted-foreground">
      Loading 3D badge...
    </span>
  </div>
);

const Lanyard = dynamic(() => import("./Lanyard"), {
  ssr: false,
  loading: () => <LanyardSkeleton />,
});
const Squares = dynamic(() => import("./Squares"), { ssr: false });

const CV_PATH = "/CV%20Mohammad%20Sobri%20-%20Bahasa%20Indonesia.pdf";

const UpworkIcon = ({ className }: { className?: string }) => (
  <Image
    src="/upwork.png"
    alt="Upwork"
    width={20}
    height={20}
    className={`object-contain ${className || ""}`}
  />
);

const socials = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/mohammad-sobri-804a55265",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/MohammadSobri14",
    label: "GitHub",
  },
  {
    icon: UpworkIcon,
    href: "https://www.upwork.com/freelancers/~01ef4ca7f6b610c5df",
    label: "Upwork",
  },
];

const Hero = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showLanyard, setShowLanyard] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Defer 3D WebGL + Rapier physics mount until desktop idle so LCP & FCP paint immediately
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktop) return;

    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const mount3D = () => setShowLanyard(true);

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(mount3D, { timeout: 600 });
    } else {
      timerId = setTimeout(mount3D, 300);
    }

    return () => {
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  return (
    <section className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-gradient-hero pt-24 pb-16">
      {/* Theme-aware interactive grid background */}
      <div className="absolute inset-0 z-0">
        <Squares
          speed={0.4}
          squareSize={42}
          direction="diagonal"
          borderColor={
            isLight ? "rgba(15, 23, 42, 0.06)" : "rgba(148, 163, 184, 0.12)"
          }
          hoverFillColor={
            isLight ? "rgba(8, 129, 159, 0.09)" : "rgba(6, 182, 212, 0.14)"
          }
          fadeColor={isLight ? "#F5F6F8" : "#0E1117"}
        />
      </div>

      {/* Availability Status Badge */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-card/85 px-4 py-2 text-xs font-medium text-emerald-600 shadow-sm backdrop-blur-md dark:text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available for Work
        </span>
      </div>

      <div className="container relative z-20 mx-auto max-w-6xl px-6 md:px-12">
        <div className="grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
          {/* LEFT SIDE — SSR-immediate for instant LCP */}
          <div className="max-w-[680px] space-y-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span>Mohammad Sobri</span>
              <span aria-hidden="true" className="text-border">
                /
              </span>
              <span>Yogyakarta, ID</span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Welcome to My{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Portfolio
              </span>
            </h1>

            <p className="text-lg font-medium text-foreground/85 md:text-xl">
              Web Developer building modern, fast, and scalable applications
            </p>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
              I engineer responsive frontends and dependable backend systems
              using Next.js, Laravel, Flask, Flutter, and relational/NoSQL
              databases. Focused on clean architecture and seamless user
              experience.
            </p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              className="flex flex-col gap-3 pt-2 sm:flex-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            >
              <a
                href={CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-200 hover:opacity-95 active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View CV
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CV_PATH}
                download="CV Mohammad Sobri.pdf"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground shadow-sm transition-all duration-200 hover:border-primary/50 hover:text-primary active:scale-[0.98]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </motion.div>

            {/* Social Links */}
            <div className="flex items-center gap-5 pt-4">
              <span className="text-xs font-medium text-muted-foreground">
                Connect with me
              </span>
              <div className="flex gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE — Deferred 3D Lanyard (desktop only, zero LCP contention) */}
          <div className="relative hidden h-[560px] items-center justify-center overflow-visible md:flex">
            {showLanyard ? (
              <Lanyard position={[0.5, 0.5, 12]} gravity={[0, -40, 0]} />
            ) : (
              <LanyardSkeleton />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
