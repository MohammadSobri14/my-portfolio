import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail } from "lucide-react";

const UpworkIcon = ({ className }: { className?: string }) => (
  <Image
    src="/upwork.png"
    alt="Upwork"
    width={20}
    height={20}
    className={`object-contain ${className || ""}`}
  />
);

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background px-6 py-12 md:px-12">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-3 text-xl font-semibold text-foreground">
              Mohammad Sobri
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Web Developer building modern, responsive, and scalable digital
              applications.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">
              Quick Links
            </h4>
            <nav aria-label="Footer navigation" className="space-y-2">
              <Link
                href="/"
                className="block text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Home
              </Link>
              <Link
                href="/#about"
                className="block text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                About &amp; Tech Stack
              </Link>
              <Link
                href="/#experience"
                className="block text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Experience
              </Link>
              <Link
                href="/#certificates"
                className="block text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Certificates
              </Link>
              <Link
                href="/#projects"
                className="block text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Projects
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/mohammad-sobri-804a55265"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/MohammadSobri14"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="mailto:sobrimuhammad19@gmail.com"
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.upwork.com/freelancers/~01ef4ca7f6b610c5df"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Upwork"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50"
              >
                <UpworkIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Mohammad Sobri. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
