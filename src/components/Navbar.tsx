"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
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
import GooeyNav, { type GooeyNavItem } from "./GooeyNav";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { smoothScrollToSection } from "@/lib/smoothScroll";

const navItems = [
  { icon: Home, label: "Home", sectionId: "" },
  { icon: User, label: "About", sectionId: "about" },
  { icon: Briefcase, label: "Experience", sectionId: "experience" },
  { icon: Award, label: "Certificates", sectionId: "certificates" },
  { icon: FolderOpen, label: "Projects", sectionId: "projects" },
];

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const isHome = pathname === "/";

  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollLockUntilRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 40);

      if (!isHome) {
        setActiveSection(pathname?.startsWith("/projects") ? "projects" : "");
        return;
      }

      // Keep clicked target locked while smooth scrolling so GooeyNav doesn't bounce across intermediate tabs
      if (performance.now() < scrollLockUntilRef.current) {
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection("projects");
        return;
      }

      const sectionIds = navItems
        .map((item) => item.sectionId)
        .filter(Boolean);
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 180) {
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

    const unlockOnManualInput = () => {
      scrollLockUntilRef.current = 0;
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", unlockOnManualInput, { passive: true });
    window.addEventListener("touchstart", unlockOnManualInput, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", unlockOnManualInput);
      window.removeEventListener("touchstart", unlockOnManualInput);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isHome, pathname]);

  const getHref = (sectionId: string) => {
    if (!sectionId) return "/";
    return isHome ? `#${sectionId}` : `/#${sectionId}`;
  };

  const activeIndex = useMemo(() => {
    const idx = navItems.findIndex((item) =>
      item.sectionId === ""
        ? isHome && activeSection === ""
        : item.sectionId === activeSection,
    );
    return idx >= 0 ? idx : 0;
  }, [activeSection, isHome]);

  const gooeyItems: GooeyNavItem[] = useMemo(
    () =>
      navItems.map((item) => ({
        label: item.label,
        href: getHref(item.sectionId),
        icon: <item.icon className="h-4 w-4" aria-hidden="true" />,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isHome],
  );

  const handleGooeyChange = (
    index: number,
    _item: GooeyNavItem,
    event?: React.MouseEvent,
  ) => {
    const target = navItems[index];
    if (!target) return;

    event?.preventDefault();
    event?.stopPropagation();

    if (isHome) {
      scrollLockUntilRef.current = performance.now() + 900;
      setActiveSection(target.sectionId);
      smoothScrollToSection(target.sectionId);
    } else {
      router.push(getHref(target.sectionId));
    }
  };

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    setMobileOpen(false);
    if (!isHome) return;
    e.preventDefault();
    e.stopPropagation();
    scrollLockUntilRef.current = performance.now() + 900;
    setActiveSection(sectionId);
    smoothScrollToSection(sectionId);
  };

  const isLight = mounted && resolvedTheme === "light";

  return (
    <>
      <motion.nav
        aria-label="Primary navigation"
        className={`fixed left-0 right-0 top-4 z-50 mx-auto w-max max-w-[calc(100vw-2rem)] rounded-full px-2.5 py-1.5 transition-colors duration-300 ${
          scrolled
            ? "border border-border/90 bg-card/90 shadow-card backdrop-blur-md"
            : "border border-border/70 bg-card/75 shadow-sm backdrop-blur-md"
        }`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      >
        <div className="flex items-center gap-1.5">
          {/* Desktop Liquid GooeyNav */}
          <div className="hidden items-center md:flex">
            <GooeyNav
              items={gooeyItems}
              activeIndex={activeIndex}
              onChange={handleGooeyChange}
              theme={isLight ? "light" : "dark"}
              color={isLight ? "#08819F" : "#06B6D4"}
              activeTextColor={isLight ? "#FFFFFF" : "#090D16"}
              colors={
                isLight
                  ? ["#08819F", "#06B6D4", "#0EA5E9"]
                  : ["#06B6D4", "#22D3EE", "#38BDF8"]
              }
              size="md"
              frame={false}
              particleCount={14}
              spread={48}
              animationTime={560}
              timeVariance={240}
              gooeyness={0.55}
              wobble={0.45}
              hoverEffect={true}
            />
          </div>

          <div
            className="mx-1 hidden h-5 w-px bg-border/80 md:block"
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
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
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
                    onClick={(e) => handleMobileNavClick(e, item.sectionId)}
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
