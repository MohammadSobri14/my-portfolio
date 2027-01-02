"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { Card } from "@/components/ui/card";
import AccordionGallery from "./AccordionGallery";
import TechStackSection from "./TechStackSection";
import ScrollReveal from "./ScrollReveal";
import { User, GraduationCap, Phone, Mail, MapPin, Award } from "lucide-react";
import { motion } from "motion/react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const LightRays = dynamic(() => import("./LightRays"), { ssr: false });

const infoCards = [
  { icon: User, label: "Name", value: "Mohammad Sobri" },
  {
    icon: MapPin,
    label: "Domicile",
    value: "Special Region of Yogyakarta, Indonesia",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "Universitas Jenderal Achmad Yani Yogyakarta",
  },
  {
    icon: Award,
    label: "Degree",
    value: (
      <span className="flex flex-wrap items-center gap-2">
        <span>Bachelor of Information Systems</span>
        <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-primary">
          GPA 3.84 / 4.00
        </span>
      </span>
    ),
  },
  {
    icon: Mail,
    label: "Email",
    value: "sobrimuhammad19@gmail.com",
    href: "mailto:sobrimuhammad19@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+62 851-5618-1586",
    href: "https://wa.me/6285156181586",
  },
];

const galleryItems = [
  {
    image: "/gallery4.jpg",
    label: "1st Place Achievement – Innovatech Expo",
  },
  {
    image: "/gallery2.jpeg",
    label: "Sprint Review with Mentors",
  },
  {
    image: "/gallery1.jpeg",
    label: "With my fellow interns at FitAcademy",
  },
  {
    image: "/gallery5.jpeg",
    label: "A Day at FitAcademy",
  },
  {
    image: "/gallery3.jpeg",
    label: "Internship Moments with the Dishub Yogya Team",
  },
];

const About = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-background px-6 py-20 md:px-12"
    >
      {/* Subtle WebGL rays only in Dark Mode to preserve crisp airy Light Mode canvas */}
      {!isLight && (
        <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
          <LightRays
            raysOrigin="top-center"
            raysColor="#e0f2fe"
            raysSpeed={0.85}
            lightSpread={0.5}
            rayLength={2.8}
            followMouse={true}
            mouseInfluence={0.08}
            noiseAmount={0}
            distortion={0}
            pulsating={false}
            fadeDistance={1}
            saturation={0.8}
          />
        </div>
      )}

      <div className="container relative z-10 mx-auto max-w-6xl">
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
            About Me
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
            Passionate about building dependable web systems, clean APIs, and
            thoughtful user experiences.
          </ScrollReveal>
        </div>

        <div className="mx-auto max-w-5xl space-y-12">
          {/* Info Cards Grid */}
          <motion.div
            className="grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: "some" }}
            variants={staggerContainer}
          >
            {infoCards.map((item, index) => {
              const CardWrapper = item.href ? "a" : "div";
              return (
                <motion.div key={index} variants={staggerItem}>
                  <CardWrapper
                    href={item.href}
                    target={
                      item.href?.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      item.href?.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group block h-full"
                  >
                    <Card
                      className={`flex h-full items-start gap-4 rounded-2xl border bg-card p-5 shadow-card transition-all duration-200 ${
                        item.href
                          ? "cursor-pointer border-border hover:-translate-y-0.5 hover:border-primary/50"
                          : "border-border hover:border-border/90"
                      }`}
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="mb-1 text-xs font-medium text-muted-foreground">
                          {item.label}
                        </p>
                        <div className="break-words text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                          {item.value}
                        </div>
                      </div>
                    </Card>
                  </CardWrapper>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Optimized Interactive Gallery */}
          <AccordionGallery
            items={galleryItems}
            defaultIndex={2}
            expandRatio={0.48}
            trigger="hover"
            accentColor="#06b6d4"
            overlayColor="#0f172a"
            textColor="#ffffff"
            grayscale
            showLabels
            duration={0.55}
            ease="power3.out"
            parallax={0.45}
            tilt={5}
            stagger={0.05}
            height={320}
            gap={10}
            radius={16}
            orientation="horizontal"
          />

          {/* Grouped Tech Stack (Frontend / Backend / Tools — 27 Skills) */}
          <TechStackSection />
        </div>
      </div>
    </section>
  );
};

export default About;
