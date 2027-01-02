"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Layers, Server, Wrench } from "lucide-react";
import {
  ALL_SKILLS,
  SKILL_GROUPS,
  type SkillCategory,
} from "@/data/skills";
import { SkillIcon } from "./SkillIcon";
import ScrollReveal from "./ScrollReveal";
import { EASE_OUT_EXPO } from "@/lib/animations";

type FilterValue = "all" | SkillCategory;

const CATEGORY_META: Record<
  SkillCategory,
  { icon: typeof Layers; accentClass: string }
> = {
  frontend: {
    icon: Layers,
    accentClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
  },
  backend: {
    icon: Server,
    accentClass:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  },
  tools: {
    icon: Wrench,
    accentClass:
      "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  },
};

export default function TechStackSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filterOptions: { id: FilterValue; label: string; count: number }[] = [
    { id: "all", label: "All", count: ALL_SKILLS.length },
    ...SKILL_GROUPS.map((group) => ({
      id: group.id,
      label: group.id === "tools" ? "Tools" : group.title,
      count: group.skills.length,
    })),
  ];

  const visibleGroups =
    activeFilter === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeFilter);

  return (
    <div id="tech-stack" className="w-full scroll-mt-24 pt-8 text-left">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <ScrollReveal
            as="h3"
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.06}
            smoothing={0.85}
            baseOpacity={0.1}
            baseRotation={2}
            baseOffset={12}
            enableBlur={true}
            blurStrength={3}
            highlightColor="hsl(var(--primary))"
            rotationEnd="center 65%"
            wordAnimationEnd="center 65%"
            textClassName="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Tech Stack & Tools
          </ScrollReveal>
          <ScrollReveal
            as="p"
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.035}
            smoothing={0.85}
            baseOpacity={0.12}
            baseRotation={1}
            baseOffset={8}
            enableBlur={false}
            highlightColor={null}
            rotationEnd="center 68%"
            wordAnimationEnd="center 68%"
            containerClassName="mt-1.5 max-w-xl"
            textClassName="text-sm font-normal text-muted-foreground"
          >
            Organized across Frontend, Backend, and Development Tools I use to
            ship reliable applications.
          </ScrollReveal>
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter tech stack by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm"
        >
          {filterOptions.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveFilter(option.id)}
                aria-pressed={isSelected}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isSelected
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="tech-stack-filter-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  />
                )}
                <span className="relative z-10">{option.label}</span>
                <span
                  className={`relative z-10 font-mono text-[11px] tabular-nums ${
                    isSelected
                      ? "text-primary-foreground/85"
                      : "text-muted-foreground/80"
                  }`}
                >
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Domain Panels */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {visibleGroups.map((group) => {
          const meta = CATEGORY_META[group.id];
          const Icon = meta.icon;

          // Balanced Bento proportions when showing all 3 groups:
          // Frontend (4 items) -> 4 cols, Backend (9 items) -> 8 cols, Tools (14 items) -> full 12 cols
          const spanClass =
            activeFilter !== "all"
              ? "lg:col-span-12"
              : group.id === "frontend"
                ? "lg:col-span-4"
                : group.id === "backend"
                  ? "lg:col-span-8"
                  : "lg:col-span-12";

          return (
            <motion.div
              key={group.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className={`${spanClass} flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card`}
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${meta.accentClass}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-foreground">
                      {group.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {group.subtitle}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-xs font-medium tabular-nums text-muted-foreground">
                  {group.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    title={skill.role}
                    className="group/chip flex items-center gap-2.5 rounded-xl border border-border/80 bg-background/70 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:bg-card hover:shadow-sm"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-secondary/70 p-0.5 transition-transform duration-200 group-hover/chip:scale-105">
                      <SkillIcon iconKey={skill.iconKey} className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
