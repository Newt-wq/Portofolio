import {
  Brain,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Database,
  Fan,
  Film,
  Filter,
  Globe,
  HardDrive,
  Lightbulb,
  MessageSquare,
  Monitor,
  Plug,
  Sparkles,
  Thermometer,
  Users,
  Wrench,
} from "lucide-react";

export default function SkillChipIcon({ name }: { name: string }) {
  const key = name.toLowerCase();

  // Official-style colorful inline SVG brand marks (zero external requests, instant render)
  if (key === "html") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
        <path fill="#EF652A" d="M12 3.6v16.7l6-1.6L19.3 3.6H12z" />
        <path fill="#FFFFFF" d="M12 10.2H8.4l-.2-2.2H12V5.8H5.8l.6 6.6H12v-2.2zm0 5.6l-2.6-.7-.2-1.8H7l.3 3.6 4.7 1.3v-2.4z" />
        <path fill="#EBEBEB" d="M12 10.2v2.2h3.1l-.3 2.7-2.8.7v2.4l4.7-1.3.6-6.7H12zm0-4.4V8h6l.2-2.2H12z" />
      </svg>
    );
  }

  if (key === "css") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
        <path fill="#33A9DC" d="M12 3.6v16.7l6-1.6L19.3 3.6H12z" />
        <path fill="#FFFFFF" d="M12 10.2H8.6l.2 2.2H12v-2.2zm0-4.4H6.1l.2 2.2H12V5.8zm0 10l-2.6-.7-.2-1.8H7l.3 3.6 4.7 1.3v-2.4z" />
        <path fill="#EBEBEB" d="M12 10.2v2.2h3.2l-.3 2.7-2.9.7v2.4l4.7-1.3.7-7.7.2-3.4H12V8h5.7l-.2 2.2H12z" />
      </svg>
    );
  }

  if (key === "javascript") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
        <path
          fill="#0B1026"
          d="M11.6 17.1c-.4.9-1.2 1.4-2.3 1.4-1 0-1.7-.4-2.1-1.2l1.5-.9c.2.4.5.6.9.6.5 0 .8-.2.8-1v-4.8h1.8v4.8c0 .4-.2.8-.6 1.1zm5.7 1.4c-1.4 0-2.4-.7-2.9-1.7l1.5-.9c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.8.4 2.3 1.2l-1.4.9c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.4.6 2.2 1.2 2.2 2.5 0 1.5-1.2 2.4-2.6 2.4z"
        />
      </svg>
    );
  }

  if (key === "flutter") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path fill="#54C5F8" d="M14.3 2L4.5 11.8l3 3L20.3 2h-6z" />
        <path fill="#54C5F8" d="M14.3 11.2L9 16.5l3 3 8.3-8.3h-6z" />
        <path fill="#01579B" d="M12 19.5l2.3 2.3h6L15 16.5l-3 3z" />
        <path fill="#29B6F6" d="M9 16.5l3-3 3 3-3 3-3-3z" />
      </svg>
    );
  }

  if (key === "next.js" || key === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#0B1026" />
        <path
          fill="#FFFFFF"
          d="M8.5 7.5h1.6v9H8.5v-9zm5.4 0h1.6v9h-1.6v-9z"
        />
        <path
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          d="M9.3 7.8l7.9 10.2"
        />
      </svg>
    );
  }

  if (key === "github") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path
          fill="#0B1026"
          d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
        />
      </svg>
    );
  }

  if (key === "vercel") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path fill="#0B1026" d="M12 3.5l9.5 16.5h-19L12 3.5z" />
      </svg>
    );
  }

  if (key === "supabase") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path
          fill="#3ECF8E"
          d="M13.3 21.3c-.4.5-1.2.2-1.2-.5v-7.5h8.2c.8 0 1.2.9.7 1.5l-7.7 6.5z"
        />
        <path
          fill="#249361"
          d="M10.7 2.7c.4-.5 1.2-.2 1.2.5v7.5H3.7c-.8 0-1.2-.9-.7-1.5l7.7-6.5z"
        />
      </svg>
    );
  }

  if (key === "mongodb") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path
          fill="#47A248"
          d="M12 2c-.1.4-.4.9-.8 1.3C9.1 5.6 7 8.4 7 12.3c0 3.7 2.2 6.4 4.4 7.7.1 0 .2.1.2.3l.1 1.7h.6l.1-1.7c0-.2.1-.3.2-.3 2.2-1.3 4.4-4 4.4-7.7 0-3.9-2.1-6.7-4.2-9-.4-.4-.7-.9-.8-1.3z"
        />
        <path fill="#3F9142" d="M12 2v18c.1.1.3.1.4 0 2.2-1.3 4.4-4 4.4-7.7 0-3.9-2.1-6.7-4.2-9-.3-.4-.5-.9-.6-1.3z" />
        <path fill="#FFFFFF" opacity="0.55" d="M11.6 10.5h.8V20h-.8z" />
      </svg>
    );
  }

  if (key === "figma") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <path fill="#F24E1E" d="M8.5 2H12v6.6H8.5a3.3 3.3 0 0 1 0-6.6z" />
        <path fill="#FF7262" d="M12 2h3.5a3.3 3.3 0 0 1 0 6.6H12V2z" />
        <path fill="#A259FF" d="M8.5 8.6H12v6.8H8.5a3.4 3.4 0 0 1 0-6.8z" />
        <path fill="#1ABCFE" d="M18.8 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0z" />
        <path fill="#0ACF83" d="M8.5 15.4H12v3.3a3.3 3.3 0 1 1-3.5-3.3z" />
      </svg>
    );
  }

  if (key === "canva") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#00C4CC" />
        <text
          x="12"
          y="15.6"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="800"
          fontFamily="Georgia, serif"
        >
          C
        </text>
      </svg>
    );
  }

  if (key === "capcut") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="4" fill="#0B1026" />
        <path
          fill="#FFFFFF"
          d="M6.2 7.4L17.8 12 6.2 16.6v-2l6.6-2.6-6.6-2.6v-2zm11.6 0v2l-3.4 1.3-2-1 5.4-2.3zm0 9.2l-5.4-2.3 2-1 3.4 1.3v2z"
        />
      </svg>
    );
  }

  if (key === "excel") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="3" fill="#1D6F42" />
        <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
          X
        </text>
      </svg>
    );
  }

  if (key === "word") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="3" fill="#2B579A" />
        <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          W
        </text>
      </svg>
    );
  }

  if (key === "powerpoint") {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="3" fill="#D24726" />
        <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
          P
        </text>
      </svg>
    );
  }

  // Clean crisp Lucide icons for technical & soft skills
  const cls = "h-[16px] w-[16px] shrink-0 text-[#0a7a8c]";
  if (key.includes("web dev")) return <Code2 className={cls} />;
  if (key.includes("api")) return <Plug className={cls} />;
  if (key.includes("crawl")) return <Globe className={cls} />;
  if (key.includes("clean")) return <Filter className={cls} />;
  if (key.includes("process")) return <Database className={cls} />;
  if (key.includes("assembly")) return <Monitor className={cls} />;
  if (key === "cleaning") return <Sparkles className={cls} />;
  if (key.includes("repast")) return <Thermometer className={cls} />;
  if (key.includes("baterai") || key.includes("ssd")) return <Fan className={cls} />;
  if (key.includes("trouble")) return <Wrench className={cls} />;
  if (key.includes("os ")) return <HardDrive className={cls} />;
  if (key.includes("video")) return <Film className={cls} />;
  if (key.includes("team")) return <Users className={cls} />;
  if (key.includes("collab")) return <Users className={cls} />;
  if (key.includes("comm")) return <MessageSquare className={cls} />;
  if (key.includes("problem")) return <Lightbulb className={cls} />;
  if (key.includes("critical")) return <Brain className={cls} />;
  if (key.includes("detail")) return <ClipboardCheck className={cls} />;
  if (key.includes("bug")) return <Bug className={cls} />;
  return <CheckCircle2 className={cls} />;
}
