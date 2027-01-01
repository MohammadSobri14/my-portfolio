import Navbar from "@/components/Navbar";
import HireMeButton from "@/components/HireMeButton";
import Hero from "@/components/Hero";
import ScrollVelocity from "@/components/ScrollVelocity";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HireMeButton />
      <main id="main-content">
        <Hero />
        <ScrollVelocity
          texts={["Tech Enthusiast", "Modern Web"]}
          className="text-foreground/15 dark:text-foreground/20"
        />
        <About />
        <Experience />
        <Certificates />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
