"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Figma,
  Github,
  Layers,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import ThemeToggle from "./ThemeToggle";
import { SkillIcon } from "./SkillIcon";
import ScrollReveal from "./ScrollReveal";
import type { ProjectItem } from "@/data/projects";
import { getSkillIconKey } from "@/data/skills";
import { EASE_OUT_EXPO, fadeInUp } from "@/lib/animations";

interface LightboxMedia {
  src: string;
  alt: string;
  caption?: string;
  badge?: string;
}

interface LightboxState {
  items: LightboxMedia[];
  index: number;
}

interface ProjectDetailViewProps {
  project: ProjectItem;
  previousProject: ProjectItem | null;
  nextProject: ProjectItem | null;
}

const DIAGRAM_TYPE_LABELS: Record<string, string> = {
  architecture: "Architecture",
  flowchart: "Flowchart",
  erd: "Entity Relationship Diagram",
  wireframe: "Wireframe",
  "system-design": "System Design",
};

export default function ProjectDetailView({
  project,
  previousProject,
  nextProject,
}: ProjectDetailViewProps) {
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const screenshots: LightboxMedia[] =
    project.screenshots.length > 0
      ? project.screenshots.map((shot) => ({
          ...shot,
          badge: "Screenshot",
        }))
      : [
          {
            src: project.coverImage,
            alt: project.title,
            badge: "Screenshot",
          },
        ];

  const diagrams: LightboxMedia[] = (project.diagrams ?? []).map((diagram) => ({
    src: diagram.src,
    alt: diagram.alt,
    caption: diagram.caption || diagram.title,
    badge: diagram.type
      ? DIAGRAM_TYPE_LABELS[diagram.type] || diagram.type
      : "Diagram",
  }));

  useEffect(() => {
    setActiveScreenshotIndex(0);
    setLightbox(null);
  }, [project.slug]);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight" && lightbox.items.length > 1) {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : null,
        );
      } else if (e.key === "ArrowLeft" && lightbox.items.length > 1) {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null,
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  const activeScreenshot =
    screenshots[activeScreenshotIndex] ?? screenshots[0];
  const hasMultipleScreenshots = screenshots.length > 1;
  const hasDiagrams = diagrams.length > 0;
  const isWebFrame =
    project.platform === "Web Application" ||
    project.platform === "RESTful API & Web";

  const stackSections = [
    { label: "Frontend", items: project.techStack.frontend },
    { label: "Backend", items: project.techStack.backend },
    { label: "Database", items: project.techStack.database },
    { label: "Tools & Workflow", items: project.techStack.tools },
  ].filter((section) => section.items && section.items.length > 0);

  const openScreenshotLightbox = (index: number) => {
    setLightbox({ items: screenshots, index });
  };

  const openDiagramLightbox = (index: number) => {
    setLightbox({ items: diagrams, index });
  };

  const currentLightboxItem = lightbox
    ? lightbox.items[lightbox.index]
    : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Contextual Bar */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="container mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 md:px-12">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/50 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
              {project.platform}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="container mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16"
      >
        {/* Editorial Project Header */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mb-12 space-y-8"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary">
                {project.platform}
              </span>
              <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                {project.context}
              </span>
            </div>

            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.shortDescription}
            </p>
          </div>

          {/* Structured Metadata & Primary Actions */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-5 shadow-card lg:flex-row lg:items-center">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  My Role
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  {project.role}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  Core Stack
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary/70 px-2.5 py-0.5 font-mono text-xs font-medium text-foreground"
                    >
                      <SkillIcon
                        iconKey={getSkillIconKey(tag)}
                        className="h-3.5 w-3.5 shrink-0"
                      />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.live && (
                <a
                  href={project.links.live.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-opacity hover:opacity-95"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {project.links.live.label || "Live Website"}
                </a>
              )}
              {project.links.demoVideo && (
                <a
                  href={project.links.demoVideo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Demo Video
                </a>
              )}
              {project.links.figma && (
                <a
                  href={project.links.figma}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Figma className="h-4 w-4" aria-hidden="true" />
                  Figma
                </a>
              )}
              {project.links.repositories?.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {repo.kind === "docs" ? (
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Github className="h-4 w-4" aria-hidden="true" />
                  )}
                  {repo.label}
                </a>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Hero Screenshot Showcase */}
        <motion.section
          aria-label="Primary application screenshot"
          className="mb-14"
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: "some" }}
          transition={fadeInUp.transition}
        >
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            {isWebFrame && (
              <div className="flex items-center justify-between border-b border-border/80 bg-secondary/45 px-5 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
                <span className="max-w-[260px] truncate rounded-full border border-border/70 bg-background/80 px-3 py-0.5 font-mono text-[11px] text-muted-foreground sm:max-w-md">
                  {project.links.live?.url.replace(/^https?:\/\//, "") ??
                    `${project.slug}.app`}
                </span>
                <button
                  type="button"
                  onClick={() => openScreenshotLightbox(activeScreenshotIndex)}
                  aria-label="View full screenshot"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Expand</span>
                </button>
              </div>
            )}

            <div className="relative aspect-[16/9] w-full bg-secondary/30 p-3 sm:p-6">
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border/60 bg-background">
                <ImageWithSkeleton
                  key={activeScreenshot.src}
                  src={activeScreenshot.src}
                  alt={activeScreenshot.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 95vw, 1120px"
                  quality={85}
                  className={
                    project.imageFit === "cover"
                      ? "object-cover"
                      : "object-contain p-2 sm:p-4"
                  }
                />
              </div>

              {!isWebFrame && (
                <button
                  type="button"
                  onClick={() => openScreenshotLightbox(activeScreenshotIndex)}
                  aria-label="View full screenshot"
                  className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-md transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Expand</span>
                </button>
              )}
            </div>

            {activeScreenshot.caption && (
              <div className="flex items-center justify-between gap-4 border-t border-border/70 px-6 py-3.5">
                <p className="text-xs text-muted-foreground">
                  {activeScreenshot.caption}
                </p>
                {hasMultipleScreenshots && (
                  <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                    {activeScreenshotIndex + 1} / {screenshots.length}
                  </span>
                )}
              </div>
            )}
          </div>
        </motion.section>

        {/* Asymmetric Bento Breakdown (Overview + Capabilities | Tech Stack) */}
        <motion.section
          className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-12"
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: "some" }}
          transition={fadeInUp.transition}
        >
          {/* Left: Overview & Key Capabilities */}
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
              <ScrollReveal
                as="h2"
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.05}
                smoothing={0.85}
                baseOpacity={0.1}
                baseRotation={2}
                baseOffset={10}
                enableBlur={true}
                blurStrength={5}
                highlightColor="hsl(var(--primary))"
                rotationEnd="center 68%"
                wordAnimationEnd="center 68%"
                containerClassName="mb-4"
                textClassName="text-xl font-semibold text-foreground"
              >
                Project Overview
              </ScrollReveal>
              <p className="max-w-prose text-sm leading-7 text-muted-foreground sm:text-base">
                {project.overview}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
              <ScrollReveal
                as="h2"
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.05}
                smoothing={0.85}
                baseOpacity={0.1}
                baseRotation={2}
                baseOffset={10}
                enableBlur={true}
                blurStrength={5}
                highlightColor="hsl(var(--primary))"
                rotationEnd="center 68%"
                wordAnimationEnd="center 68%"
                containerClassName="mb-5"
                textClassName="text-xl font-semibold text-foreground"
              >
                Key Capabilities & Highlights
              </ScrollReveal>
              <ul className="space-y-3.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Structured Stack Breakdown */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    Technical Stack
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Technologies used across this project
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {stackSections.map((section) => (
                  <div
                    key={section.label}
                    className="rounded-xl border border-border/70 bg-secondary/35 p-4"
                  >
                    <p className="mb-2.5 text-xs font-semibold text-muted-foreground">
                      {section.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {section.items!.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs font-medium text-foreground"
                        >
                          <SkillIcon
                            iconKey={getSkillIconKey(tech)}
                            className="h-3.5 w-3.5 shrink-0"
                          />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </motion.section>

        {/* Multi-Screenshot Gallery (renders automatically when project has 2+ screenshots) */}
        {hasMultipleScreenshots && (
          <motion.section
            className="mb-14 space-y-6"
            initial={fadeInUp.initial}
            whileInView={fadeInUp.animate}
            viewport={{ once: true, amount: "some" }}
            transition={fadeInUp.transition}
          >
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <ScrollReveal
                  as="h2"
                  mode="scrub"
                  splitBy="words"
                  effect="fade"
                  stagger={0.05}
                  smoothing={0.85}
                  baseOpacity={0.1}
                  baseRotation={2}
                  baseOffset={10}
                  enableBlur={true}
                  blurStrength={5}
                  highlightColor="hsl(var(--primary))"
                  rotationEnd="center 68%"
                  wordAnimationEnd="center 68%"
                  textClassName="text-2xl font-semibold tracking-tight text-foreground"
                >
                  Web Screenshots
                </ScrollReveal>
                <p className="mt-1 text-sm text-muted-foreground">
                  Click any screenshot to inspect it at full resolution.
                </p>
              </div>
              <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-xs tabular-nums text-muted-foreground">
                {screenshots.length} screenshots
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {screenshots.map((shot, idx) => {
                const isSelected = idx === activeScreenshotIndex;
                return (
                  <button
                    key={shot.src + shot.alt + idx}
                    type="button"
                    onClick={() => {
                      setActiveScreenshotIndex(idx);
                      openScreenshotLightbox(idx);
                    }}
                    className={`group overflow-hidden rounded-2xl border bg-card text-left shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isSelected ? "border-primary/50" : "border-border"
                    }`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-secondary/40">
                      <ImageWithSkeleton
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 95vw, 540px"
                        quality={80}
                        className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    {shot.caption && (
                      <div className="flex items-center justify-between gap-3 border-t border-border/70 px-4 py-3">
                        <p className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
                          {shot.caption}
                        </p>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                          {idx + 1}/{screenshots.length}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.section>
        )}

        {/* Optional System Design & Diagrams Slot (hidden automatically when diagrams is empty) */}
        {hasDiagrams && (
          <motion.section
            className="mb-14 space-y-6"
            initial={fadeInUp.initial}
            whileInView={fadeInUp.animate}
            viewport={{ once: true, amount: "some" }}
            transition={fadeInUp.transition}
          >
            <div>
              <ScrollReveal
                as="h2"
                mode="scrub"
                splitBy="words"
                effect="fade"
                stagger={0.05}
                smoothing={0.85}
                baseOpacity={0.1}
                baseRotation={2}
                baseOffset={10}
                enableBlur={true}
                blurStrength={5}
                highlightColor="hsl(var(--primary))"
                rotationEnd="center 68%"
                wordAnimationEnd="center 68%"
                textClassName="text-2xl font-semibold tracking-tight text-foreground"
              >
                System Design & Diagrams
              </ScrollReveal>
              <p className="mt-1 text-sm text-muted-foreground">
                Architecture blueprints, workflows, and data models behind this
                system.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.diagrams!.map((diagram, idx) => (
                <button
                  key={diagram.title}
                  type="button"
                  onClick={() => openDiagramLightbox(idx)}
                  className="group overflow-hidden rounded-2xl border border-border bg-card text-left shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-center justify-between border-b border-border/70 px-5 py-3.5">
                    <h3 className="text-sm font-semibold text-foreground">
                      {diagram.title}
                    </h3>
                    {diagram.type && (
                      <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
                        {DIAGRAM_TYPE_LABELS[diagram.type] || diagram.type}
                      </span>
                    )}
                  </div>
                  <div className="relative aspect-[16/10] w-full bg-secondary/35 p-4">
                    <ImageWithSkeleton
                      src={diagram.src}
                      alt={diagram.alt}
                      fill
                      sizes="(max-width: 768px) 95vw, 540px"
                      quality={85}
                      className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  {diagram.caption && (
                    <div className="border-t border-border/70 px-5 py-3">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {diagram.caption}
                      </p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {/* Adjacent Project Switcher */}
        {(previousProject || nextProject) && (
          <motion.nav
            aria-label="Adjacent projects"
            className="grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2"
            initial={fadeInUp.initial}
            whileInView={fadeInUp.animate}
            viewport={{ once: true, amount: "some" }}
            transition={fadeInUp.transition}
          >
            {previousProject ? (
              <Link
                href={`/projects/${previousProject.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Project
                </span>
                <span className="mt-1.5 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                  {previousProject.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col items-end rounded-2xl border border-border bg-card p-5 text-right shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1.5 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </motion.nav>
        )}
      </main>

      {/* Fullscreen Media Lightbox with Multi-Image Prev/Next Navigation */}
      <AnimatePresence>
        {lightbox && currentLightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={currentLightboxItem.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  {currentLightboxItem.badge && (
                    <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-medium text-primary">
                      {currentLightboxItem.badge}
                    </span>
                  )}
                  <span className="truncate text-sm font-medium text-foreground">
                    {currentLightboxItem.caption || currentLightboxItem.alt}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {lightbox.items.length > 1 && (
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {lightbox.index + 1} / {lightbox.items.length}
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    onClick={() => setLightbox(null)}
                    className="rounded-full border border-border bg-background p-1.5 text-foreground transition-colors hover:bg-secondary"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative h-[76vh] w-full bg-secondary/30 p-4">
                <ImageWithSkeleton
                  key={currentLightboxItem.src + lightbox.index}
                  src={currentLightboxItem.src}
                  alt={currentLightboxItem.alt}
                  fill
                  sizes="95vw"
                  quality={90}
                  className="object-contain p-4"
                />

                {lightbox.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.items.length) %
                                  prev.items.length,
                              }
                            : null,
                        )
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-card/90 p-2.5 text-foreground shadow-md backdrop-blur-md transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index + 1) % prev.items.length,
                              }
                            : null,
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-card/90 p-2.5 text-foreground shadow-md backdrop-blur-md transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
