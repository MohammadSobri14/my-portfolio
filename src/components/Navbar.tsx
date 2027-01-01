"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  User,
  Briefcase,
  FolderOpen,
  Menu,
  X,
  Award,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { EASE_OUT_EXPO } from "@/lib/animations";

const navItems = [
  { icon: Home, label: "Home", sectionId: "" },
  { icon: User, label: "About", sectionId: "about" },
  { icon: Briefcase, label: "Experience", sectionId: "experience" },
  { icon: Award, label: "Certificates", sectionId: "certificates" },
  { icon: FolderOpen, label: "Projects", sectionId: "projects" },
];

const Navbar = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 40);

      if (!isHome) {
        setActiveSection(pathname?.startsWith("/projects") ? "projects" : "");
        return;
      }

      const sectionIds = navItems
        .map((item) => item.sectionId)
        .filter(Boolean);
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }
      setActiveSection("");
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isHome, pathname]);

  const getHref = (sectionId: string) => {
    if (!sectionId) return "/";
    return isHome ? `#${sectionId}` : `/#${sectionId}`;
  };

  return (
    <>
      <motion.nav
        aria-label="Primary navigation"
        className={`fixed left-0 right-0 top-4 z-50 mx-auto w-max max-w-[calc(100vw-2rem)] rounded-full px-2.5 py-2 transition-all duration-300 ${
          scrolled
            ? "border border-border bg-card/90 shadow-card backdrop-blur-xl"
            : "border border-border/80 bg-card/75 shadow-sm backdrop-blur-md"
        }`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      >
        <div className="flex items-center gap-1.5">
          {/* Desktop nav links */}
          <ul className="hidden items-center justify-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive =
                (item.sectionId === "" && isHome && activeSection === "") ||
                item.sectionId === activeSection;
              return (
                <li key={item.label}>
                  <Link
                    href={getHref(item.sectionId)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <item.icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className="mx-1 hidden h-5 w-px bg-border md:block"
            aria-hidden="true"
          />

          {/* Theme Switch (Always visible on desktop & mobile bar) */}
          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Full-height mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-background/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          >
            <ul className="flex flex-col items-center gap-5">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.06, 0.3),
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <Link
                    href={getHref(item.sectionId)}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-full px-5 py-2.5 text-lg font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
                  >
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
