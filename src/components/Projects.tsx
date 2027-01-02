"use client";

import Link from "next/link";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
import { Card } from "@/components/ui/card";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  BookOpen,
  Figma,
  Play,
} from "lucide-react";
import { motion } from "motion/react";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { PROJECTS } from "@/data/projects";
import { getSkillIconKey } from "@/data/skills";
import { SkillIcon } from "@/components/SkillIcon";
import ScrollReveal from "@/components/ScrollReveal";

const Projects = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-background px-6 py-20 md:px-12"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mb-14 text-center">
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
            Featured Projects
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
            Select any project to inspect the full overview, technical stack,
            and screenshots.
          </ScrollReveal>
        </div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: "some" }}
          variants={staggerContainer}
        >
          {PROJECTS.map((project) => (
            <motion.div key={project.slug} variants={staggerItem}>
              <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/45">
                {/* Clickable main visual + copy link to /projects/[slug] */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  {/* Concentric Visual Stage */}
                  <div className="p-3 pb-0">
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/70 bg-secondary/50">
                      <ImageWithSkeleton
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 380px"
                        quality={80}
                        className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                          project.imageFit === "cover"
                            ? "object-cover"
                            : "object-contain p-2"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Card Copy Zone */}
                  <div className="flex flex-1 flex-col p-5 pb-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-primary">
                        {project.platform}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
                        Details
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <h3 className="mb-2 line-clamp-2 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                      {project.title}
                    </h3>

                    <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {project.shortDescription}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-secondary-foreground"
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
                </Link>

                {/* Direct External Links Footer */}
                <div className="flex flex-wrap items-center gap-2 border-t border-border/70 bg-secondary/25 px-5 py-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <div className="ml-auto flex flex-wrap items-center gap-1.5">
                    {project.links.live && (
                      <a
                        href={project.links.live.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={project.links.live.label || "Live Demo"}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {project.links.live.label === "Medium Case Study"
                            ? "Medium"
                            : "Live"}
                        </span>
                      </a>
                    )}
                    {project.links.demoVideo && (
                      <a
                        href={project.links.demoVideo}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Demo Video"
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                      >
                        <Play className="h-3 w-3" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                    {project.links.figma && (
                      <a
                        href={project.links.figma}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Figma Prototype"
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                      >
                        <Figma className="h-3 w-3" aria-hidden="true" />
                        <span>Figma</span>
                      </a>
                    )}
                    {project.links.repositories?.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={repo.label}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                      >
                        {repo.kind === "docs" ? (
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {repo.label.replace(/^GitHub\s+/i, "")}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
