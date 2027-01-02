"use client";

import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Briefcase, MapPin, Calendar, FileText, X } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/animations";
import ScrollReveal from "./ScrollReveal";

const experiences = [
  {
    role: "Back-End Developer Intern",
    company: "FitAcademy by Fitinline",
    location: "Yogyakarta, Indonesia",
    period: "September 2025 – December 2025",
    description:
      "Built and optimized backend systems and RESTful APIs, contributing to scalable solutions for the academy's digital learning platform.",
    tags: ["Backend", "API Development", "Laravel"],
    certificateUrl: "/certificates/Magang FitAcademy.pdf",
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Dinas Perhubungan Yogyakarta",
    location: "Yogyakarta, Indonesia",
    period: "July 2025 – August 2025",
    description:
      "Developed and maintained web applications for the transportation department, improving internal workflows and public-facing digital services.",
    tags: ["Frontend", "Backend", "Next.js", "Government"],
  },
];

const Experience = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(
    null,
  );
  const [pdfLoaded, setPdfLoaded] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodeRatiosRef = useRef<number[]>(
    experiences.map((_, idx) => (idx === 0 ? 0.08 : 0.58)),
  );
  const prefersReduced = useReducedMotion();
  const [activeNodes, setActiveNodes] = useState<boolean[]>(() =>
    experiences.map(() => false),
  );

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    mass: 0.9,
    restDelta: 0.001,
  });
  const beamHeadTop = useTransform(lineScaleY, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const measureNodes = () => {
      const container = timelineRef.current;
      if (!container) return;
      const containerRect = container.getBoundingClientRect();
      if (containerRect.height <= 0) return;

      nodeRatiosRef.current = experiences.map((_, idx) => {
        const node = nodeRefs.current[idx];
        if (!node) return idx === 0 ? 0.08 : 0.58;
        const nodeRect = node.getBoundingClientRect();
        const centerY = nodeRect.top - containerRect.top + nodeRect.height / 2;
        return Math.min(Math.max(centerY / containerRect.height, 0.02), 0.98);
      });

      const currentProgress = lineScaleY.get();
      setActiveNodes(
        nodeRatiosRef.current.map((ratio) => currentProgress >= ratio - 0.01),
      );
    };

    measureNodes();
    window.addEventListener("resize", measureNodes);
    return () => window.removeEventListener("resize", measureNodes);
  }, [lineScaleY]);

  useMotionValueEvent(lineScaleY, "change", (latest) => {
    if (prefersReduced) return;
    setActiveNodes((prev) => {
      let changed = false;
      const next = nodeRatiosRef.current.map((ratio, idx) => {
        const isReached = latest >= ratio - 0.01;
        if (isReached !== prev[idx]) changed = true;
        return isReached;
      });
      return changed ? next : prev;
    });
  });

  useEffect(() => {
    if (!selectedCertificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCertificate(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCertificate]);

  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-background px-6 py-20 md:px-12"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <ScrollReveal
            as="h2"
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.06}
            smoothing={0.85}
            baseOpacity={0.1}
            baseRotation={2.5}
            baseOffset={14}
            enableBlur={true}
            blurStrength={3}
            highlightColor="hsl(var(--primary))"
            rotationEnd="center 62%"
            wordAnimationEnd="center 62%"
            containerClassName="mb-3"
            textClassName="text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
          >
            Work Experience
          </ScrollReveal>
          <ScrollReveal
            as="p"
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.04}
            smoothing={0.85}
            baseOpacity={0.12}
            baseRotation={1.5}
            baseOffset={10}
            enableBlur={false}
            highlightColor={null}
            rotationEnd="center 66%"
            wordAnimationEnd="center 66%"
            containerClassName="mx-auto max-w-2xl"
            textClassName="text-base font-normal text-muted-foreground md:text-lg"
          >
            Professional experiences that shaped my engineering workflow
          </ScrollReveal>
        </div>

        {/* Modern Glowing Center Timeline */}
        <div ref={timelineRef} className="relative py-6">
          {/* Base Track with soft top/bottom fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-4 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-border/90 to-transparent md:left-1/2"
          />

          {/* Scroll-Driven Glowing Gradient Beam */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-4 top-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-primary/25 via-primary to-cyan-300 shadow-[0_0_12px_hsl(var(--primary)/0.65)] will-change-transform md:left-1/2"
            style={prefersReduced ? undefined : { scaleY: lineScaleY }}
          />

          {/* Traveling Luminous Orb at the Beam Head */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_3px_hsl(var(--primary)/0.85)] md:left-1/2"
              style={{ top: beamHeadTop }}
            />
          )}

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const isActive = prefersReduced ? true : activeNodes[index];

            return (
              <div
                key={exp.company}
                className={`relative mb-24 flex flex-col items-start last:mb-0 md:mb-32 md:flex-row ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Layered Milestone Node — stays muted until beam reaches it */}
                <div
                  ref={(el) => {
                    nodeRefs.current[index] = el;
                  }}
                  className={`absolute left-4 top-8 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border bg-card/95 transition-all duration-300 md:left-1/2 ${
                    isActive
                      ? "scale-105 border-primary/50 shadow-[0_0_20px_-4px_hsl(var(--primary)/0.6)]"
                      : "scale-95 border-border shadow-none"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "scale-110 bg-primary shadow-[0_0_10px_hsl(var(--primary))]"
                        : "scale-75 bg-muted-foreground/35 shadow-none"
                    }`}
                  />
                </div>

                {/* Desktop Horizontal Branch Connector — draws out when node lights up */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-[47px] z-10 hidden h-px w-8 transition-all duration-400 md:block ${
                    isLeft
                      ? "right-[calc(50%+16px)] origin-right bg-gradient-to-l from-primary/60 to-transparent"
                      : "left-[calc(50%+16px)] origin-left bg-gradient-to-r from-primary/60 to-transparent"
                  } ${
                    isActive
                      ? "scale-x-100 opacity-100"
                      : "scale-x-0 opacity-0"
                  }`}
                />

                <motion.div
                  initial={false}
                  animate={
                    isActive
                      ? { opacity: 1, y: 0, x: 0, scale: 1 }
                      : {
                          opacity: 0,
                          y: 28,
                          x: prefersReduced ? 0 : isLeft ? -22 : 22,
                          scale: 0.97,
                        }
                  }
                  transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                  className={`ml-12 md:ml-0 md:w-[calc(50%-3rem)] ${
                    isLeft ? "md:mr-auto" : "md:ml-auto"
                  } ${isActive ? "pointer-events-auto" : "pointer-events-none"}`}
                >
                  <Card className="rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold leading-tight text-foreground">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-primary">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="mb-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1 font-mono tabular-nums">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.period}
                      </span>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                      {exp.description}
                    </p>

                    {exp.certificateUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setPdfLoaded(false);
                          setSelectedCertificate(exp.certificateUrl!);
                        }}
                        className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        Internship Evaluation Form
                      </button>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Internship Evaluation Form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCertificate(null)}
                className="absolute right-4 top-4 z-20 rounded-full border border-border bg-card/90 p-2 text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-[85vh] w-full bg-card">
                {!pdfLoaded && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-10 flex flex-col gap-4 bg-card p-8"
                  >
                    <Skeleton className="h-6 w-56 rounded-md" />
                    <Skeleton className="h-full w-full rounded-xl" />
                  </div>
                )}
                <iframe
                  src={selectedCertificate}
                  title="Internship Evaluation Form PDF"
                  onLoad={() => setPdfLoaded(true)}
                  className="h-full w-full bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
