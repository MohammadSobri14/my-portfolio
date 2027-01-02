"use client";

import { useState, useRef, useEffect } from "react";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import {
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  Award,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  staggerContainer,
  staggerItem,
  EASE_OUT_EXPO,
} from "@/lib/animations";
import ScrollReveal from "./ScrollReveal";

interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
  category: string;
  images: string[];
}

const certificates: CertificateItem[] = [
  {
    title: "Cloud Practitioner Essentials (Basic AWS Cloud)",
    issuer: "Dicoding Indonesia",
    year: "2025",
    category: "Cloud Computing",
    images: [
      "/certificates/Cloud Practitioner Essentials (Belajar Dasar AWS Cloud).pdf",
    ],
  },
  {
    title: "DQLab Data Science Certificate",
    issuer: "DQLab",
    year: "2025",
    category: "Data Science",
    images: ["/certificates/certificate-DQLABINTP1EMSEOO.pdf"],
  },
  {
    title: "Professional Competency Certification",
    issuer: "BNSP",
    year: "2025",
    category: "Professional Certification",
    images: ["/certificates/BNSP.jpeg", "/certificates/BNSP 2.png"],
  },
  {
    title: "The Complete Full-Stack Web Development",
    issuer: "Udemy",
    year: "2025",
    category: "Full-Stack",
    images: ["/certificates/The Complete Full-Stack.jpg"],
  },
  {
    title: "Basic Project Management",
    issuer: "Dicoding Indonesia",
    year: "2024",
    category: "Project Management",
    images: ["/certificates/Belajar Dasar Manajemen Proyek.pdf"],
  },
  {
    title: "Basic Artificial Intelligence",
    issuer: "Dicoding Indonesia",
    year: "2024",
    category: "Artificial Intelligence",
    images: ["/certificates/Belajar Dasar AI.pdf"],
  },
  {
    title: "Basic Data Science",
    issuer: "Dicoding Indonesia",
    year: "2024",
    category: "Data Science",
    images: ["/certificates/Belajar Dasar Data Science.pdf"],
  },
  {
    title: "Basic HTML",
    issuer: "Codepolitan",
    year: "2024",
    category: "Web Development",
    images: ["/certificates/Belajar Dasar HTML - CODEPOLITAN.pdf"],
  },
  {
    title: "Basic Structured Query Language (SQL)",
    issuer: "Dicoding Indonesia",
    year: "2024",
    category: "Database",
    images: [
      "/certificates/Belajar Dasar Structured Query Language (SQL).pdf",
    ],
  },
  {
    title: "Self-Development Strategy",
    issuer: "Dicoding Indonesia",
    year: "2024",
    category: "Soft Skills",
    images: ["/certificates/Belajar Strategi Pengembangan Diri.pdf"],
  },
  {
    title: "Alibaba Cloud Developer Certification",
    issuer: "Alibaba Cloud",
    year: "2023",
    category: "Cloud Computing",
    images: ["/certificates/Alibaba.png"],
  },
];

const Certificates = () => {
  const [selectedImages, setSelectedImages] = useState<string[] | null>(null);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalPdfLoaded, setModalPdfLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? false),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (isHovered || !isVisible || prefersReduced) {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    let lastTime = performance.now();
    let fractionalScroll = 0;
    const scrollSpeed = 0.025;
    let cachedMaxScroll = sliderRef.current
      ? sliderRef.current.scrollWidth - sliderRef.current.clientWidth - 1
      : 0;

    const updateMaxScroll = () => {
      if (sliderRef.current) {
        cachedMaxScroll =
          sliderRef.current.scrollWidth - sliderRef.current.clientWidth - 1;
      }
    };
    window.addEventListener("resize", updateMaxScroll, { passive: true });

    const animateScroll = (time: number) => {
      animationRef.current = requestAnimationFrame(animateScroll);
      const delta = time - lastTime;
      if (delta < 32 || !sliderRef.current) return;
      lastTime = time;
      fractionalScroll += Math.min(delta, 64) * scrollSpeed;

      if (fractionalScroll >= 1) {
        const pixels = Math.floor(fractionalScroll);
        sliderRef.current.scrollLeft += pixels;
        fractionalScroll -= pixels;

        if (cachedMaxScroll > 0 && sliderRef.current.scrollLeft >= cachedMaxScroll) {
          sliderRef.current.scrollLeft = 0;
        }
      }
    };

    animationRef.current = requestAnimationFrame(animateScroll);
    return () => {
      window.removeEventListener("resize", updateMaxScroll);
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isHovered, isVisible]);

  useEffect(() => {
    if (!selectedImages) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImages(null);
      if (e.key === "ArrowRight" && selectedImages.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % selectedImages.length);
      }
      if (e.key === "ArrowLeft" && selectedImages.length > 1) {
        setCurrentIndex(
          (prev) => (prev - 1 + selectedImages.length) % selectedImages.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImages]);

  const handleOpenModal = (cert: CertificateItem) => {
    setSelectedImages(cert.images);
    setSelectedTitle(cert.title);
    setCurrentIndex(0);
    setModalPdfLoaded(false);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImages) {
      setModalPdfLoaded(false);
      setCurrentIndex((prev) => (prev + 1) % selectedImages.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImages) {
      setModalPdfLoaded(false);
      setCurrentIndex(
        (prev) => (prev - 1 + selectedImages.length) % selectedImages.length,
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="scroll-mt-24 bg-background px-6 py-20 md:px-12"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 text-center">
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
            Certificates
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
            Verified credentials across cloud, web development, data science,
            and engineering fundamentals.
          </ScrollReveal>
        </div>

        <div
          className="group/slider relative -mx-4 px-4 md:mx-0 md:px-0"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            type="button"
            aria-label="Scroll certificates left"
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/95 p-3 text-foreground opacity-0 shadow-card backdrop-blur-sm transition-all duration-200 hover:border-primary/50 hover:text-primary md:-left-5 md:flex md:group-hover/slider:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Scroll certificates right"
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/95 p-3 text-foreground opacity-0 shadow-card backdrop-blur-sm transition-all duration-200 hover:border-primary/50 hover:text-primary md:-right-5 md:flex md:group-hover/slider:opacity-100"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <motion.div
            ref={sliderRef}
            className="flex gap-5 overflow-x-auto pb-6 pt-2 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: "some" }}
            variants={staggerContainer}
          >
            {certificates.map((cert) => {
              const isPdf = cert.images[0].endsWith(".pdf");
              return (
                <motion.div
                  key={cert.title}
                  variants={staggerItem}
                  className="flex w-[85vw] flex-none flex-col self-stretch sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] xl:w-[calc(25%-15px)]"
                >
                  <Card
                    role="button"
                    tabIndex={0}
                    onClick={() => handleOpenModal(cert)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleOpenModal(cert);
                      }
                    }}
                    className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {/* Visual Stage: Zero eager PDF downloads! */}
                    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-secondary/55 p-4">
                      {isPdf ? (
                        <div className="flex h-full w-full flex-col justify-between rounded-xl border border-border/80 bg-card p-4 shadow-sm transition-transform duration-300 group-hover:scale-[1.02]">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <Award className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
                              <FileText className="h-3 w-3" aria-hidden="true" />
                              PDF
                            </span>
                          </div>
                          <div className="space-y-1 text-left">
                            <p className="text-[11px] font-medium text-primary">
                              {cert.issuer}
                            </p>
                            <p className="line-clamp-2 text-xs font-semibold leading-snug text-foreground">
                              {cert.title}
                            </p>
                          </div>
                          <div className="flex items-center justify-between border-t border-border/60 pt-2 text-[10px] text-muted-foreground">
                            <span className="font-mono tabular-nums">
                              {cert.year}
                            </span>
                            <span className="font-medium text-primary">
                              Click to preview
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative h-full w-full overflow-hidden rounded-xl">
                          <ImageWithSkeleton
                            src={cert.images[0]}
                            alt={cert.title}
                            fill
                            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 280px"
                            quality={80}
                            className="object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}

                      {cert.images.length > 1 && (
                        <div className="absolute right-3 top-3 rounded-full border border-border bg-card/90 px-2 py-0.5 font-mono text-[10px] font-medium tabular-nums text-muted-foreground backdrop-blur-sm">
                          1/{cert.images.length}
                        </div>
                      )}

                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/0 opacity-0 transition-opacity duration-200 group-hover:bg-background/15 group-hover:opacity-100">
                        <div className="rounded-full border border-border bg-card/90 p-2 text-foreground shadow-sm">
                          <ZoomIn className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="mb-1 line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {cert.title}
                      </h3>
                      <p className="mb-3 text-xs text-muted-foreground">
                        {cert.issuer} &bull;{" "}
                        <span className="font-mono tabular-nums">
                          {cert.year}
                        </span>
                      </p>

                      <div className="mt-auto">
                        <span className="inline-flex rounded-full border border-border bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                          {cert.category}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* On-demand Certificate Modal (PDF loads ONLY when user clicks a card) */}
      <AnimatePresence>
        {selectedImages && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedImages(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="group relative flex max-h-[90vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedImages(null)}
                className="absolute right-4 top-4 z-20 rounded-full border border-border bg-card/90 p-2 text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>

              {selectedImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous certificate page"
                    onClick={handlePrev}
                    className="absolute left-4 z-20 rounded-full border border-border bg-card/90 p-2 text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-secondary"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next certificate page"
                    onClick={handleNext}
                    className="absolute right-4 z-20 rounded-full border border-border bg-card/90 p-2 text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-secondary"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 backdrop-blur-md">
                    {selectedImages.map((_, i) => (
                      <span
                        key={i}
                        className={`h-2 w-2 rounded-full transition-colors ${
                          i === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}

              {selectedImages[currentIndex].endsWith(".pdf") ? (
                <div className="relative h-[85vh] w-full bg-card">
                  {!modalPdfLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-10 flex flex-col gap-4 bg-card p-8"
                    >
                      <Skeleton className="h-6 w-56 rounded-md" />
                      <Skeleton className="h-full w-full rounded-xl" />
                    </div>
                  )}
                  <iframe
                    key={currentIndex}
                    src={selectedImages[currentIndex]}
                    title={`${selectedTitle} (${currentIndex + 1})`}
                    onLoad={() => setModalPdfLoaded(true)}
                    className="h-full w-full bg-white"
                  />
                </div>
              ) : (
                <div className="relative h-[82vh] w-full bg-background/50 p-4">
                  <ImageWithSkeleton
                    key={currentIndex}
                    src={selectedImages[currentIndex]}
                    alt={`${selectedTitle} (${currentIndex + 1})`}
                    fill
                    sizes="90vw"
                    quality={85}
                    className="object-contain p-4"
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
