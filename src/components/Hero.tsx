"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useTheme } from "next-themes";
import { ArrowRight, Download, FileText, Github, Linkedin } from "lucide-react";
import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/animations";
import StarBorder from "./StarBorder";
import TechText from "./TechText";
import TextType from "./TextType";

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

const WELCOME_GREETINGS = [
  "Welcome to",
  "أَهْلًا وَسَهْلًا",
  "Selamat Datang di",
  "ようこそ",
  "Bienvenido a",
  "환영합니다",
  "Willkommen bei",
  "欢迎来到",
];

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

  const metallicStarProps = {
    theme: (isLight ? "light" : "dark") as "light" | "dark",
    color: isLight ? "#0284C7" : "#E2E8F0",
    trailColor: "#38BDF8",
    backgroundColor: isLight
      ? "linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 30%, #FFFFFF 54%, #CBD5E1 82%, #F1F5F9 100%)"
      : "linear-gradient(135deg, #1E2430 0%, #30394C 28%, #161B25 52%, #2B3447 78%, #11151E 100%)",
    textColor: isLight ? "#0F172A" : "#F1F5F9",
    borderColor: isLight
      ? "rgba(15, 23, 42, 0.16)"
      : "rgba(226, 232, 240, 0.22)",
    duration: 4,
    direction: "clockwise" as const,
    stars: 1,
    trailLength: 0.3,
    thickness: 1.25,
    radius: 999,
    glow: 0.6,
    hover: "lap" as const,
    sparkle: false,
    clickPulse: true,
    className: `group h-11 px-6 text-sm font-semibold transition-transform duration-200 hover:brightness-110 active:scale-[0.98] ${
      isLight
        ? "shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(15,23,42,0.12),0_8px_20px_-12px_rgba(15,23,42,0.22)]"
        : "shadow-[inset_0_1px_0_rgba(255,255,255,0.24),inset_0_-1px_0_rgba(0,0,0,0.6),0_10px_24px_-12px_rgba(0,0,0,0.85)]"
    }`,
  };

  const metallicSheenClass = `absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%] ${
    isLight ? "via-white/80" : "via-white/20"
  }`;

  return (
    <section className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-gradient-hero pt-24 pb-16">
      {/* Theme-aware interactive grid background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Squares
          speed={0.35}
          squareSize={42}
          direction="diagonal"
          borderColor={
            isLight ? "rgba(15, 23, 42, 0.07)" : "rgba(148, 163, 184, 0.13)"
          }
          hoverFillColor={
            isLight ? "rgba(8, 129, 159, 0.22)" : "rgba(6, 182, 212, 0.26)"
          }
          hoverBorderColor={
            isLight ? "rgba(8, 129, 159, 0.5)" : "rgba(34, 211, 238, 0.58)"
          }
          fadeColor={isLight ? "#F5F6F8" : "#0E1117"}
        />
      </div>

      <div className="container relative z-20 mx-auto max-w-6xl px-6 md:px-12">
        <div className="grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
          {/* LEFT SIDE — SSR-immediate for instant LCP */}
          <div className="max-w-[680px] space-y-6 text-left">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span>Mohammad Sobri</span>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                <span>Yogyakarta, ID</span>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 shadow-sm backdrop-blur-md dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for Work
              </span>
            </div>

            <div className="space-y-1">
              <div className="min-h-[2.25rem] sm:min-h-[2.5rem] lg:min-h-[2.75rem]">
                <TextType
                  as="span"
                  text={WELCOME_GREETINGS}
                  typingSpeed={65}
                  variableSpeed={{ min: 50, max: 80 }}
                  pauseDuration={1800}
                  deletingSpeed={35}
                  deleteMode="backspace"
                  typeEffect="blur"
                  mistakes={0}
                  cursorStyle="bar"
                  cursorBlinkDuration={0.6}
                  cursorGlide={true}
                  showCursor={true}
                  cursorColor={isLight ? "#08819F" : "#22D3EE"}
                  className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl lg:text-4xl"
                />
              </div>
              <h1 className="sr-only">
                Welcome to My Portfolio — Mohammad Sobri
              </h1>
              <div className="relative -ml-3 h-[108px] w-[calc(100%+1.5rem)] text-foreground sm:-ml-4 sm:h-[132px] lg:h-[148px]">
                <TechText
                  text="My Portfolio"
                  align="left"
                  fontWeight={600}
                  fontSize={124}
                  letterSpacing={-0.04}
                  color="currentColor"
                  accentColor={isLight ? "#08819F" : "#06B6D4"}
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={10}
                  sweep={true}
                  intro="none"
                  introDuration={2}
                  clickKick={true}
                  guides={false}
                />
              </div>
            </div>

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
              <StarBorder
                as="a"
                href={CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                {...metallicStarProps}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
                >
                  <span className={metallicSheenClass} />
                </span>
                <FileText className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">View CV</span>
                <ArrowRight
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </StarBorder>

              <StarBorder
                as="a"
                href={CV_PATH}
                download="CV Mohammad Sobri.pdf"
                {...metallicStarProps}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
                >
                  <span className={metallicSheenClass} />
                </span>
                <Download className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">Download CV</span>
              </StarBorder>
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
