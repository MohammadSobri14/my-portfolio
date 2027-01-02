import React from "react";
import {
  Braces,
  BrainCircuit,
  BookOpenText,
  FileSpreadsheet,
  KeyRound,
  LayoutTemplate,
  Network,
  PenTool,
  Smartphone,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";

export const SKILL_ICON_KEYS = new Set([
  "nextjs",
  "vue",
  "flutter",
  "tailwindcss",
  "bootstrap",
  "laravel",
  "flask",
  "golang",
  "supabase",
  "postgresql",
  "mysql",
  "mongodb",
  "restapi",
  "json",
  "jwt",
  "beautifulsoup",
  "postman",
  "postmandocs",
  "cli",
  "git",
  "github",
  "figma",
  "trello",
  "jira",
  "notion",
  "msoffice",
  "claudecode",
  "antigravity",
  "copilot",
  "codex",
  "nlp",
  "mobileui",
  "uiux",
  "prototyping",
]);

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

export function SkillIcon({ iconKey, className = "h-5 w-5" }: SkillIconProps) {
  switch (iconKey) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" className="fill-foreground" />
          <path
            d="M8.5 16.5V7.5L16.8 18.2"
            className="stroke-background"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 7.5V13.2"
            className="stroke-background"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "vue":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M2 3.5L12 20.8L22 3.5H18L12 13.9L6 3.5H2Z"
            fill="#41B883"
          />
          <path
            d="M6 3.5L12 13.9L18 3.5H14.4L12 7.65L9.6 3.5H6Z"
            fill="#35495E"
          />
        </svg>
      );

    case "flutter":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M14.3 2L4.5 11.8L7.5 14.8L20.3 2H14.3Z" fill="#54C5F8" />
          <path d="M14.3 11L9 16.3L12 19.3L20.3 11H14.3Z" fill="#29B6F6" />
          <path d="M12 19.3L14.7 22H20.3L14.9 16.4L12 19.3Z" fill="#01579B" />
        </svg>
      );

    case "tailwindcss":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6C8.8 6 6.8 7.6 6 10.8C7.2 9.2 8.6 8.6 10.2 9C11.1 9.2 11.8 9.9 12.5 10.6C13.7 11.8 15 13.2 18 13.2C21.2 13.2 23.2 11.6 24 8.4C22.8 10 21.4 10.6 19.8 10.2C18.9 10 18.2 9.3 17.5 8.6C16.3 7.4 15 6 12 6ZM6 13.2C2.8 13.2 0.8 14.8 0 18C1.2 16.4 2.6 15.8 4.2 16.2C5.1 16.4 5.8 17.1 6.5 17.8C7.7 19 9 20.4 12 20.4C15.2 20.4 17.2 18.8 18 15.6C16.8 17.2 15.4 17.8 13.8 17.4C12.9 17.2 12.2 16.5 11.5 15.8C10.3 14.6 9 13.2 6 13.2Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="17" rx="4.5" fill="#7952B3" />
          <path
            d="M9 7.8H13C14.4 7.8 15.3 8.5 15.3 9.7C15.3 10.6 14.7 11.3 13.8 11.6C14.9 11.8 15.7 12.6 15.7 13.8C15.7 15.2 14.6 16.2 12.9 16.2H9V7.8ZM10.8 11.2H12.5C13.2 11.2 13.6 10.8 13.6 10.1C13.6 9.5 13.2 9.1 12.5 9.1H10.8V11.2ZM10.8 14.8H12.7C13.5 14.8 13.9 14.4 13.9 13.6C13.9 12.9 13.5 12.5 12.7 12.5H10.8V14.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "laravel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M3.5 7.2L8.2 4.5L12.8 7.2V12.5L17.4 9.8L21 11.9V17.1L16.3 19.8L11.7 17.1V13.8L8.2 15.8L3.5 13.1V7.2Z"
            stroke="#FF2D20"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 7.2L8.2 9.9L12.8 7.2M8.2 9.9V15.8M11.7 13.8L16.3 16.5L21 11.9M16.3 16.5V19.8"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "flask":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 3H15M10 3V8.2L5.3 17.6C4.7 18.8 5.6 20.2 6.9 20.2H17.1C18.4 20.2 19.3 18.8 18.7 17.6L14 8.2V3"
            className="stroke-foreground"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 14.5H16.5"
            className="stroke-primary"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "golang":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M2.5 9.5H6.5M3.5 12H6M2.5 14.5H5.5"
            stroke="#00ADD8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14.5 9.2C13.7 8.4 12.6 8 11.4 8C9.2 8 7.5 9.8 7.5 12C7.5 14.2 9.2 16 11.4 16C13.3 16 14.7 14.8 14.9 12.8H11.8"
            stroke="#00ADD8"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18.6" cy="12" r="3" stroke="#00ADD8" strokeWidth="1.9" />
        </svg>
      );

    case "supabase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.5 21.2C12.9 21.9 11.8 21.5 11.8 20.6V13.8H19.4C20.5 13.8 21.1 15 20.4 15.9L13.5 21.2Z"
            fill="#3ECF8E"
          />
          <path
            d="M10.5 2.8C11.1 2.1 12.2 2.5 12.2 3.4V10.2H4.6C3.5 10.2 2.9 9 3.6 8.1L10.5 2.8Z"
            fill="#24B47E"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" stroke="#336791" strokeWidth="1.8" />
          <path
            d="M4.5 6.5V17.5C4.5 19.3 7.9 20.7 12 20.7C16.1 20.7 19.5 19.3 19.5 17.5V6.5"
            stroke="#336791"
            strokeWidth="1.8"
          />
          <path
            d="M4.5 12C4.5 13.8 7.9 15.2 12 15.2C16.1 15.2 19.5 13.8 19.5 12"
            stroke="#336791"
            strokeWidth="1.8"
          />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#00758F" strokeWidth="1.8" />
          <path
            d="M4.5 6.5V17.5C4.5 19.2 7.9 20.5 12 20.5C16.1 20.5 19.5 19.2 19.5 17.5V6.5"
            stroke="#00758F"
            strokeWidth="1.8"
          />
          <path d="M8.5 13.5L11 11L13.5 13.5L16 11" stroke="#F29111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C12 2.5 17.5 7.4 17.5 13.3C17.5 17.2 14.6 19.6 12 20.5C9.4 19.6 6.5 17.2 6.5 13.3C6.5 7.4 12 2.5 12 2.5Z"
            fill="#10AA50"
          />
          <path d="M12 6.5V21.5" stroke="#ECFDF5" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "restapi":
      return <Network className={`${className} text-primary`} aria-hidden="true" />;

    case "json":
      return <Braces className={`${className} text-amber-500`} aria-hidden="true" />;

    case "jwt":
      return <KeyRound className={`${className} text-pink-500`} aria-hidden="true" />;

    case "beautifulsoup":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 11H20C20 15.8 16.4 19.2 12 19.2C7.6 19.2 4 15.8 4 11Z"
            stroke="#16A34A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 7.5C8.5 6.2 9.5 5.5 9.5 4.2M12 7.5C12 6.2 13 5.5 13 4.2M15.5 7.5C15.5 6.2 16.5 5.5 16.5 4.2"
            stroke="#16A34A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "postman":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path
            d="M8.5 14.8L15.8 8.2M15.8 8.2H11.5M15.8 8.2V12.5"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "postmandocs":
      return <BookOpenText className={`${className} text-orange-500`} aria-hidden="true" />;

    case "cli":
      return <Terminal className={`${className} text-emerald-500`} aria-hidden="true" />;

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="4.2"
            y="4.2"
            width="15.6"
            height="15.6"
            rx="2.6"
            transform="rotate(45 12 12)"
            fill="#F05032"
          />
          <circle cx="10.2" cy="9.2" r="1.4" fill="#FFFFFF" />
          <circle cx="10.2" cy="15.2" r="1.4" fill="#FFFFFF" />
          <circle cx="14.5" cy="12.2" r="1.4" fill="#FFFFFF" />
          <path
            d="M10.2 10.6V13.8M11.3 10L13.5 11.4"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-foreground`} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.24C2 16.77 4.87 20.61 8.84 21.97C9.34 22.06 9.52 21.75 9.52 21.48C9.52 21.24 9.51 20.43 9.51 19.57C6.73 20.19 6.14 18.2 6.14 18.2C5.69 17.02 5.03 16.71 5.03 16.71C4.12 16.07 5.1 16.08 5.1 16.08C6.1 16.15 6.63 17.14 6.63 17.14C7.52 18.7 8.97 18.25 9.54 17.99C9.63 17.33 9.89 16.88 10.17 16.62C7.95 16.36 5.62 15.48 5.62 11.55C5.62 10.43 6.01 9.52 6.65 8.8C6.55 8.54 6.2 7.5 6.75 6.09C6.75 6.09 7.59 5.82 9.5 7.14C10.3 6.91 11.15 6.8 12 6.79C12.85 6.8 13.7 6.91 14.5 7.14C16.41 5.82 17.25 6.09 17.25 6.09C17.8 7.5 17.45 8.54 17.35 8.8C17.99 9.52 18.38 10.43 18.38 11.55C18.38 15.49 16.04 16.36 13.81 16.61C14.17 16.93 14.49 17.56 14.49 18.52C14.49 19.9 14.48 21.11 14.48 21.48C14.48 21.75 14.66 22.07 15.17 21.97C19.14 20.61 22 16.77 22 12.24C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9 3H12V9H9C7.34 9 6 7.66 6 6C6 4.34 7.34 3 9 3Z" fill="#F24E1E" />
          <path d="M12 3H15C16.66 3 18 4.34 18 6C18 7.66 16.66 9 15 9H12V3Z" fill="#FF7262" />
          <path d="M12 9H15C16.66 9 18 10.34 18 12C18 13.66 16.66 15 15 15C13.34 15 12 13.66 12 12V9Z" fill="#1ABCFE" />
          <path d="M9 9H12V15H9C7.34 15 6 13.66 6 12C6 10.34 7.34 9 9 9Z" fill="#A259FF" />
          <path d="M9 15H12V18C12 19.66 10.66 21 9 21C7.34 21 6 19.66 6 18C6 16.34 7.34 15 9 15Z" fill="#0ACF83" />
        </svg>
      );

    case "trello":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#0079BF" />
          <rect x="6" y="6" width="5" height="11" rx="1.2" fill="#FFFFFF" />
          <rect x="13" y="6" width="5" height="7" rx="1.2" fill="#FFFFFF" />
        </svg>
      );

    case "jira":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20.5 11.5L17.2 14.8L12 9.6L6.8 14.8L3.5 11.5L12 3Z" fill="#2684FF" />
          <path d="M12 11.5L16.3 15.8L12 20.1L7.7 15.8L12 11.5Z" fill="#0052CC" />
        </svg>
      );

    case "notion":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="3"
            className="stroke-foreground"
            strokeWidth="1.8"
          />
          <path
            d="M8.5 16V8.5L15.5 16V8.5"
            className="stroke-foreground"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "msoffice":
      return <FileSpreadsheet className={`${className} text-blue-500`} aria-hidden="true" />;

    case "claudecode":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#D97757" />
          <path
            d="M9 9.5L12 12L9 14.5M13.5 14.5H16.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.5L19 19.5H15.4L13.9 15.8H10.1L8.6 19.5H5L12 3.5Z"
            className="stroke-primary"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11.8" r="1.4" className="fill-primary" />
        </svg>
      );

    case "copilot":
      return <Wand2 className={`${className} text-violet-500`} aria-hidden="true" />;

    case "codex":
      return <Sparkles className={`${className} text-emerald-500`} aria-hidden="true" />;

    case "nlp":
      return <BrainCircuit className={`${className} text-purple-500`} aria-hidden="true" />;

    case "mobileui":
      return <Smartphone className={`${className} text-sky-500`} aria-hidden="true" />;

    case "uiux":
      return <PenTool className={`${className} text-rose-500`} aria-hidden="true" />;

    case "prototyping":
      return <LayoutTemplate className={`${className} text-amber-500`} aria-hidden="true" />;

    default:
      return <Sparkles className={`${className} text-primary`} aria-hidden="true" />;
  }
}
