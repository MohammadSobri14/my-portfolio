"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Briefcase, MapPin, Calendar, FileText, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  EASE_OUT_EXPO,
} from "@/lib/animations";

const experiences = [
  {
    role: "Backend Developer Intern",
    company: "FitAcademy by Fitinline",
    location: "Yogyakarta, Indonesia",
    period: "September 2025 – December 2025",
    description:
      "Built and optimized backend systems and RESTful APIs, contributing to scalable solutions for the academy's digital learning platform.",
    tags: ["Backend", "API Development", "Laravel"],
    certificateUrl: "/certificates/Magang FitAcademy.pdf",
  },
  {
    role: "Web Developer Intern",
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

  useEffect(() => {
    if (!selectedCertificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCertificate(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCertificate]);

  return (
    <section id="experience" className="bg-background px-6 py-20 md:px-12">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="mb-16 text-center"
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, amount: "some" }}
          transition={fadeInUp.transition}
        >
          <h2 className="mb-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Work <span className="text-primary">Experience</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
            Professional experiences that shaped my engineering workflow
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="relative"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: "some" }}
          variants={staggerContainer}
        >
          <div className="absolute bottom-0 left-4 top-0 w-px bg-border md:left-1/2 md:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              variants={staggerItem}
              className={`relative mb-12 flex flex-col items-start last:mb-0 md:flex-row ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="absolute left-4 z-10 mt-8 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-background bg-primary shadow-glow md:left-1/2" />

              <div
                className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                <div className="md:mx-6">
                  <Card className="rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40">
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
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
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
