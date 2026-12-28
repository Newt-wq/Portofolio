"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  Download,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import LiquidHeroPortrait from "@/components/LiquidHeroPortrait";
import LanyardCard from "@/components/LanyardCard";
import { portfolioData } from "@/data/portfolio";

// Exact procedural topographic contour rings matching rinlayheang.me
function buildContourPaths(): string[] {
  const centers: Array<[number, number, number]> = [
    [260, 250, 1],
    [1180, 190, 0.8],
    [900, 760, 1.15],
  ];
  const paths: string[] = [];
  centers.forEach(([cx, cy, scale], i) => {
    for (let ring = 1; ring <= 7; ring++) {
      const baseR = ring * 46 * scale;
      let d = "";
      for (let s = 0; s <= 64; s++) {
        const a = (s / 64) * Math.PI * 2;
        const r =
          baseR *
          (1 +
            0.16 * Math.sin(a * 3 + i * 2 + ring * 0.35) +
            0.08 * Math.cos(a * 5 - i));
        const x = (cx + Math.cos(a) * r * 1.25).toFixed(1);
        const y = (cy + Math.sin(a) * r).toFixed(1);
        d += `${s ? "L" : "M"}${x} ${y}`;
      }
      paths.push(d + "Z");
    }
  });
  return paths;
}

function HeroIcon({ name }: { name: "mapPin" | "graduationCap" | "layers" }) {
  const cls = "h-[15px] w-[15px] shrink-0 text-[#0a7a8c]";
  switch (name) {
    case "mapPin":
      return <MapPin className={cls} />;
    case "graduationCap":
      return <GraduationCap className={cls} />;
    case "layers":
      return <Layers className={cls} />;
  }
}

export default function HeroSection() {
  const [showAura, setShowAura] = useState(false);
  const [cvState, setCvState] = useState<"idle" | "downloaded">("idle");
  const contourPaths = useMemo(() => buildContourPaths(), []);

  const handleDownloadCv = () => {
    setCvState("downloaded");
    window.setTimeout(() => setCvState("idle"), 1800);
  };

  return (
    <section className="rin-hero">
      {/* Topographic contour lines matching rinlayheang.me exactly */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="rin-hero-contours"
      >
        {contourPaths.map((d, idx) => (
          <path key={idx} d={d} />
        ))}
      </svg>

      {/* Left: subtle greeting + giant condensed 2-line name + uppercase icon metadata */}
      <div className="rin-hero-intro">
        <p className="mb-2 text-[14px] font-normal tracking-[0.04em] text-[#4b5575] sm:text-[15px]">
          Hi, I&apos;m
        </p>
        <h1 className="rin-hero-name">
          <span>{portfolioData.hero.titleLine1}</span>
          <span>{portfolioData.hero.titleLine2}</span>
        </h1>

        <ul className="rin-hero-meta">
          {portfolioData.hero.leftInfo.map((info) => (
            <li key={info.text}>
              <HeroIcon name={info.icon} />
              <span>{info.text}</span>
            </li>
          ))}
        </ul>

        {/* Social icon buttons: LinkedIn, GitHub, Instagram */}
        <div className="mt-6 flex items-center gap-2.5">
          {portfolioData.contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#0b102629] bg-white/75 text-[#0b1026] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a7a8c] hover:bg-[#0a7a8c] hover:text-white"
            >
              {social.label === "LinkedIn" && (
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px] fill-current"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              )}
              {social.label === "Instagram" && (
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px] fill-none stroke-current"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              )}
              {social.label === "GitHub" && (
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px] fill-current"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
                </svg>
              )}
            </a>
          ))}
        </div>
      </div>

      {/* Center: Full-height WebGL portrait stage tucked slightly at bottom */}
      <div className="rin-hero-stage">
        <LiquidHeroPortrait
          normalSrc={portfolioData.hero.normalImage}
          alterSrc={portfolioData.hero.alterImage}
          alt="Muhammad Ariel Dien"
          forceAlter={showAura}
        />
      </div>

      {/* Right: Initial crisp frosted PVC Lanyard ID Card (zero flicker, elastic swing) */}
      <LanyardCard
        name="M. ARIEL DIEN"
        role="FULLSTACK // MOBILE DEV"
        focus="UNIV. PARAMADINA"
        org="FULLSTACK & MOBILE"
        location="JAKARTA SELATAN"
        photoSrc={portfolioData.hero.normalImage}
        year="2026"
      />

      {/* Bottom bar: SHOW AURA left, VIEW PROJECTS right */}
      <div className="rin-hero-bar">
        <button
          type="button"
          onClick={() => setShowAura((prev) => !prev)}
          aria-pressed={showAura}
          className="rin-hero-switch inline-flex items-center gap-3 justify-self-start rounded-full p-1 pr-3.5 text-left transition-colors hover:bg-[#0b10260d]"
        >
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
              showAura
                ? "border-[#0b1026] bg-[#0b1026] text-[#ffd43b]"
                : "border-[#0b102640] bg-transparent text-[#0b1026]"
            }`}
          >
            <ArrowLeftRight
              className={`h-4 w-4 transition-transform duration-500 ${
                showAura ? "rotate-180" : "rotate-0"
              }`}
            />
          </span>
          <span>
            <span className="block text-[12px] font-medium uppercase tracking-[0.06em] text-[#0b1026]">
              {showAura ? "SHOW NORMAL" : "SHOW AURA"}
            </span>
            <span className="block text-[12px] text-[#4b5575]">
              Switch portrait
            </span>
          </span>
        </button>

        <div className="hidden lg:block" />

        <div className="flex flex-wrap items-center gap-2.5 justify-self-end">
          <a
            href="/CV-Muhammad-Ariel-Dien.pdf"
            download="CV-Muhammad-Ariel-Dien.pdf"
            onClick={handleDownloadCv}
            className={`rin-cut-btn ${
              cvState === "downloaded" ? "btn-spring-pop" : ""
            }`}
            style={{
              background: cvState === "downloaded" ? "#0a7a8c" : "#0b1026",
              borderColor: cvState === "downloaded" ? "#0a7a8c" : "#0b1026",
              color: "#eef3f4",
            }}
          >
            {cvState === "downloaded" ? "CV SAVED" : "DOWNLOAD CV"}
            {cvState === "downloaded" ? (
              <Check className="h-3.5 w-3.5 text-[#ffd43b]" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
          </a>
          <a href="#projects" className="rin-cut-btn">
            VIEW PROJECTS
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
