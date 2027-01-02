---
description: Architecture, performance, anti-slop UI, and testing conventions for Mohammad Sobri's Next.js portfolio.
---

# Portfolio Project Conventions

- **Meaningful Tests Before Declaring Done**: Run `npm run test` (Vitest), `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run test:e2e` (Playwright production server on port 3005). Never write trivial/useless tests—test real data integrity, asset paths in `public/`, performance guards, and interactive flows.
- **Zero-Bloat Media & Performance Guards**:
  - Never eagerly embed `.pdf` files with `<object>` or `<iframe>` on initial page load; load PDFs on-demand inside modals with a skeleton placeholder.
  - Render all portfolio, gallery, and certificate images with `ImageWithSkeleton` (`next/image` AVIF/WebP + responsive `sizes`)—never raw multi-MB `<img>` tags.
  - Keep 3D WebGL (`Lanyard`) deferred on desktop idle and pause continuous `requestAnimationFrame` loops offscreen via `IntersectionObserver`.
- **Tech Stack & Project Data Single Sources**:
  - Register skills in `src/data/skills.ts` under `frontend`, `backend`, or `tools` with local SVG icons in `src/components/SkillIcon.tsx` (never external `skillicons.dev` URLs).
  - Register projects in `src/data/projects.ts` with valid `public/project/` paths. Keep optional `diagrams` hidden when empty and support multi-screenshot Lightbox navigation.
- **Anti-Slop UI & Dual-Theme Discipline**:
  - Use layout-matched shimmer skeletons (`Skeleton`, `loading.tsx`, `ImageWithSkeleton`) instead of circular spinners.
  - Maintain full Dark Mode (default) and Light Mode (`#F5F6F8` canvas, `#FFFFFF` cards) parity across UI and Canvas/WebGL components (`Squares`, `About`, `AccordionGallery`).
