"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Palette,
  Users,
  X,
} from "lucide-react";
import {
  portfolioData,
  type CertificationEntry,
  type ExperienceEntry,
  type ProjectEntry,
  type SkillColumn,
} from "@/data/portfolio";
import SkillChipIcon from "@/components/SkillChipIcon";

function SkillIcon({ name }: { name: SkillColumn["iconName"] }) {
  const cls = "h-5 w-5 text-[#0a7a8c]";
  switch (name) {
    case "code":
      return <Code2 className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "users":
      return <Users className={cls} />;
  }
}

export default function PortfolioContent() {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null
  );
  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(
    null
  );
  const [selectedExp, setSelectedExp] = useState<ExperienceEntry | null>(null);
  const [expPhotoIdx, setExpPhotoIdx] = useState(0);
  const [certIndex, setCertIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [formError, setFormError] = useState("");

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formStatus === "sending") return;
    setFormStatus("sending");
    setFormError("");

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${portfolioData.contact.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: contactForm.name,
            email: contactForm.email,
            message: contactForm.message,
            _subject: `Pesan Portofolio dari ${contactForm.name || "Pengunjung"}`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Gagal mengirim pesan. Silakan coba lagi.");
      }

      setFormStatus("sent");
      setContactForm({ name: "", email: "", message: "" });
      window.setTimeout(() => setFormStatus("idle"), 5000);
    } catch {
      setFormStatus("error");
      setFormError(
        `Koneksi gagal. Kamu bisa kirim langsung ke ${portfolioData.contact.email}.`
      );
    }
  };

  const certs = portfolioData.about.certifications;
  const activeCert = certs[certIndex];
  const handleNextCert = () =>
    setCertIndex((prev) => (prev + 1) % certs.length);
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [projectPage, setProjectPage] = useState(0);

  const PROJECTS_PER_PAGE = 2;
  const totalProjectPages = Math.ceil(
    portfolioData.projects.items.length / PROJECTS_PER_PAGE
  );
  const visibleProjects = portfolioData.projects.items.slice(
    projectPage * PROJECTS_PER_PAGE,
    projectPage * PROJECTS_PER_PAGE + PROJECTS_PER_PAGE
  );

  const achievementImages = portfolioData.achievements.images;

  useEffect(() => {
    if (carouselPaused || achievementImages.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % achievementImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [carouselPaused, achievementImages.length]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <>
      {/* 1. ABOUT (rin-tone-ink full-bleed dark navy section) */}
      <section id="about" className="rin-section rin-tone rin-tone-ink">
        <div data-reveal>
          <div className="rin-sec-head">
            <h2 className="cond rin-sec-title">{portfolioData.about.heading}</h2>
            <p className="rin-sec-sub">{portfolioData.about.sectionLabel}</p>
          </div>

          <div className="grid items-center gap-[clamp(36px,5vw,72px)] lg:grid-cols-[1fr_1.08fr]">
            {/* Left: Bio + active certificate meta */}
            <div>
              <p className="max-w-[34em] text-[18px] leading-[1.6] text-[#eef3f4] sm:text-[19px]">
                {portfolioData.about.bio}
              </p>

              <div className="mt-8 border-t border-[#eef3f426] pt-6">
                <p className="rin-hud-label">
                  CERTIFICATIONS · 0{certIndex + 1} / 0{certs.length}
                </p>
                <h3 className="cond mt-2 text-[clamp(24px,2.8vw,34px)] leading-[0.95] text-[#eef3f4]">
                  {activeCert.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-[#ffd43b]">
                  {activeCert.date} · {activeCert.issuer}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleNextCert}
                    className="rin-cut-btn"
                  >
                    Tap Berikutnya
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(activeCert)}
                    className="inline-flex items-center gap-1.5 border border-[#eef3f433] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.06em] text-[#eef3f4] transition-colors hover:border-[#ffd43b] hover:text-[#ffd43b]"
                  >
                    Perbesar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  {certs.map((cert, idx) => (
                    <button
                      key={cert.id}
                      type="button"
                      aria-label={`Lihat ${cert.title}`}
                      onClick={() => setCertIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === certIndex
                          ? "w-7 bg-[#ffd43b]"
                          : "w-2 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Interactive tap-to-cycle stacked certificate sheets */}
            <div
              id="certifications"
              className="relative mx-auto w-full max-w-[520px] overflow-x-clip px-2 py-4 sm:px-4"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={handleNextCert}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleNextCert();
                  }
                }}
                aria-label="Tap untuk mengganti lembaran sertifikat berikutnya"
                className="group relative aspect-[16/11] w-full cursor-pointer select-none focus:outline-none"
              >
                {certs.map((cert, idx) => {
                  const offset = (idx - certIndex + certs.length) % certs.length;
                  const isFront = offset === 0;
                  const rotations = [0, 2.5, -2.2, 4.2, -3.6];
                  const rot = rotations[offset % rotations.length];
                  const translateX = offset * 8;
                  const translateY = offset * 6;
                  const scale = 1 - offset * 0.032;
                  const opacity = Math.max(0.45, 1 - offset * 0.14);

                  return (
                    <div
                      key={cert.id}
                      style={{
                        zIndex: certs.length - offset,
                        transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rot}deg) scale(${scale})`,
                        opacity,
                        transition:
                          "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease",
                      }}
                      className={`absolute inset-0 overflow-hidden rounded-lg border bg-white p-1.5 shadow-[0_22px_48px_-16px_rgba(0,0,0,0.55)] ${
                        isFront ? "border-[#ffd43b]/70" : "border-white/25"
                      }`}
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        draggable={false}
                        className="h-full w-full rounded-[4px] bg-white object-contain"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACHIEVEMENTS */}
      <section id="achievements" className="rin-section">
        <div data-reveal>
          <div className="rin-sec-head">
            <h2 className="cond rin-sec-title">
              {portfolioData.achievements.heading}
            </h2>
            <p className="rin-sec-sub">
              {portfolioData.achievements.sectionLabel}
            </p>
          </div>

          <div className="rin-hud-card grid items-center gap-[clamp(24px,4vw,56px)] lg:grid-cols-[1.1fr_1fr]">
            <div
              className="relative"
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              <div className="rin-cut-media relative aspect-[4/3] overflow-hidden bg-[#0b102614]">
                {achievementImages.map((img, idx) => {
                  const isCurrent = idx === activeSlide;
                  return (
                    <img
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      style={{ objectPosition: img.position }}
                      className={`absolute inset-0 h-full w-full transition-all duration-700 ease-out ${
                        img.fit === "contain"
                          ? "bg-white object-contain p-2"
                          : "object-cover"
                      } ${
                        isCurrent
                          ? "z-[1] scale-100 opacity-100"
                          : "pointer-events-none z-0 scale-[1.04] opacity-0"
                      }`}
                    />
                  );
                })}

                {/* Carousel Controls (prev / dots / next) */}
                {achievementImages.length > 1 && (
                  <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-label="Foto sebelumnya"
                      onClick={() =>
                        setActiveSlide(
                          (prev) =>
                            (prev - 1 + achievementImages.length) %
                            achievementImages.length
                        )
                      }
                      className="grid h-9 w-9 place-items-center bg-[#0b1026a6] text-white backdrop-blur-sm transition-colors hover:bg-[#ffd43b] hover:text-[#0b1026]"
                      style={{ clipPath: "var(--cut)" }}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-1.5 rounded-full bg-[#0b102699] px-2.5 py-2 backdrop-blur-sm">
                      {achievementImages.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          aria-label={`Tampilkan ${img.caption}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            idx === activeSlide
                              ? "w-6 bg-[#ffd43b]"
                              : "w-2 bg-white/55 hover:bg-white"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      aria-label="Foto berikutnya"
                      onClick={() =>
                        setActiveSlide(
                          (prev) => (prev + 1) % achievementImages.length
                        )
                      }
                      className="grid h-9 w-9 place-items-center bg-[#0b1026a6] text-white backdrop-blur-sm transition-colors hover:bg-[#ffd43b] hover:text-[#0b1026]"
                      style={{ clipPath: "var(--cut)" }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <span className="rin-badge-yellow absolute -top-3 right-5 z-10">
                {portfolioData.achievements.badge}
              </span>
            </div>

            <div className="p-2 lg:p-4">
              <p className="rin-hud-label">
                {portfolioData.achievements.event} ·{" "}
                {portfolioData.achievements.fieldValue}
              </p>
              <h3 className="cond mt-3 text-[clamp(56px,7vw,92px)] text-[#0b1026]">
                {portfolioData.achievements.badge}
                <span className="mt-2 block text-[0.42em] text-[#0a7a8c]">
                  {portfolioData.achievements.title}
                </span>
              </h3>
              <p className="mt-5 max-w-[34em] text-[15px] leading-relaxed text-[#4b5575]">
                {portfolioData.achievements.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#0b102624] py-4 sm:grid-cols-3">
                {portfolioData.achievements.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#4b5575]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0b1026]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE (Clean Centered Alternating Timeline Track) */}
      <section id="experience" className="rin-section">
        <div data-reveal>
          <div className="rin-sec-head">
            <h2 className="cond rin-sec-title">
              {portfolioData.experience.heading}
            </h2>
            <p className="rin-sec-sub">
              {portfolioData.experience.sectionLabel}
            </p>
          </div>

          <div
            data-timeline
            className="relative mx-auto max-w-5xl overflow-x-clip py-3"
          >
            {/* Base vertical track (pixel-centered left on mobile, centered on desktop) */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[18px] top-3 w-[1.5px] -translate-x-1/2 bg-[#0b10261a] md:left-1/2 md:top-2"
            />
            {/* Animated teal->gold progress line drawn on scroll */}
            <div
              data-timeline-line
              aria-hidden="true"
              className="absolute bottom-2 left-[18px] top-3 w-[1.5px] origin-top -translate-x-1/2 scale-y-0 bg-gradient-to-b from-[#0a7a8c] via-[#0a7a8c] to-[#ffd43b] md:left-1/2 md:top-2"
            />

            <div className="space-y-8 md:space-y-12">
              {portfolioData.experience.timeline.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                const isLast = idx === portfolioData.experience.timeline.length - 1;
                return (
                  <article
                    key={item.id}
                    data-exp-item
                    data-exp-side={isLeft ? "left" : "right"}
                    className="group relative grid items-center pl-11 sm:pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
                  >
                    {/* Centered milestone dot (exact same coordinate system as track line) */}
                    <span
                      data-exp-dot
                      aria-hidden="true"
                      className="absolute left-[18px] top-[2px] z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full border-2 border-[#0b102633] bg-[#eef3f4] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                    >
                      <span
                        data-exp-dot-core
                        className="h-1.5 w-1.5 rounded-full bg-[#0b102633]"
                      />
                    </span>

                    {/* Left column: content on even rows, subtle period label on odd rows (desktop) */}
                    <div
                      className={
                        isLeft
                          ? "md:pr-4 md:text-right"
                          : "hidden md:block md:pr-6 md:text-right"
                      }
                    >
                      {isLeft ? (
                        <div
                          className={`inline-block w-full max-w-md transition-transform duration-300 md:group-hover:-translate-x-1 ${
                            isLast
                              ? "pb-0"
                              : "border-b border-[#0b102614] pb-7 md:border-b-0 md:pb-0"
                          }`}
                        >
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0a7a8c]">
                            {item.period}
                          </p>
                          <h3 className="cond mt-1.5 text-[clamp(24px,2.8vw,36px)] leading-[0.95] text-[#0b1026]">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#4b5575]">
                            {item.organization}
                          </p>
                          {item.description && (
                            <p className="mt-2.5 text-[14px] leading-relaxed text-[#4b5575]">
                              {item.description}
                            </p>
                          )}
                          <div className="mt-4 flex justify-start md:justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedExp(item);
                                setExpPhotoIdx(0);
                              }}
                              className="inline-flex items-center gap-1.5 border-b border-[#0a7a8c] pb-0.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0a7a8c] transition-colors hover:border-[#0b1026] hover:text-[#0b1026]"
                            >
                              Details
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4b5575]/80">
                          {item.period}
                        </p>
                      )}
                    </div>

                    {/* Right column: subtle period label on even rows, content on odd rows (desktop) */}
                    <div
                      className={
                        !isLeft
                          ? "md:pl-4 md:text-left"
                          : "hidden md:block md:pl-6 md:text-left"
                      }
                    >
                      {!isLeft ? (
                        <div
                          className={`inline-block w-full max-w-md transition-transform duration-300 md:group-hover:translate-x-1 ${
                            isLast
                              ? "pb-0"
                              : "border-b border-[#0b102614] pb-7 md:border-b-0 md:pb-0"
                          }`}
                        >
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0a7a8c]">
                            {item.period}
                          </p>
                          <h3 className="cond mt-1.5 text-[clamp(24px,2.8vw,36px)] leading-[0.95] text-[#0b1026]">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#4b5575]">
                            {item.organization}
                          </p>
                          {item.description && (
                            <p className="mt-2.5 text-[14px] leading-relaxed text-[#4b5575]">
                              {item.description}
                            </p>
                          )}
                          <div className="mt-4 flex justify-start">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedExp(item);
                                setExpPhotoIdx(0);
                              }}
                              className="inline-flex items-center gap-1.5 border-b border-[#0a7a8c] pb-0.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0a7a8c] transition-colors hover:border-[#0b1026] hover:text-[#0b1026]"
                            >
                              Details
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4b5575]/80">
                          {item.period}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SKILLS (2x2 balanced grid) */}
      <section id="skills" className="rin-section">
        <div data-reveal>
          <div className="rin-sec-head">
            <h2 className="cond rin-sec-title">{portfolioData.skills.heading}</h2>
            <p className="rin-sec-sub">{portfolioData.skills.sectionLabel}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {portfolioData.skills.columns.map((col) => (
              <div key={col.id} className="rin-hud-card">
                <div className="flex items-center gap-3">
                  <SkillIcon name={col.iconName} />
                  <span className="rin-hud-label">SKILL SET</span>
                </div>
                <h3 className="cond mt-3 text-[34px] text-[#0b1026]">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {col.items.map((skill) => (
                    <li
                      key={skill}
                      className="inline-flex items-center gap-2 border border-[#0b102624] bg-white/75 px-3 py-1.5 text-[12px] font-medium tracking-[0.02em] text-[#0b1026] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a7a8c] hover:bg-white hover:shadow-[0_8px_18px_-12px_rgba(11,16,38,0.45)]"
                    >
                      <SkillChipIcon name={skill} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS (Compact 2-column paginated slider) */}
      <section id="projects" className="rin-section rin-section-end">
        <div data-reveal>
          <div className="rin-sec-head">
            <h2 className="cond rin-sec-title">
              {portfolioData.projects.heading}
            </h2>
            <div className="flex flex-col items-start gap-2 md:items-end">
              <p className="rin-sec-sub">
                {portfolioData.projects.sectionLabel} · 0{projectPage + 1} / 0
                {totalProjectPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Slide proyek sebelumnya"
                  onClick={() =>
                    setProjectPage(
                      (prev) => (prev - 1 + totalProjectPages) % totalProjectPages
                    )
                  }
                  className="grid h-9 w-9 place-items-center border border-[#0b102633] bg-white/75 text-[#0b1026] transition-colors hover:border-[#0a7a8c] hover:bg-[#0a7a8c] hover:text-white"
                  style={{ clipPath: "var(--cut)" }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5 px-1">
                  {Array.from({ length: totalProjectPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Slide proyek ${idx + 1}`}
                      onClick={() => setProjectPage(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === projectPage
                          ? "w-7 bg-[#0a7a8c]"
                          : "w-2 bg-[#0b102633] hover:bg-[#0a7a8c80]"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Slide proyek berikutnya"
                  onClick={() =>
                    setProjectPage((prev) => (prev + 1) % totalProjectPages)
                  }
                  className="grid h-9 w-9 place-items-center border border-[#0b102633] bg-white/75 text-[#0b1026] transition-colors hover:border-[#0a7a8c] hover:bg-[#0a7a8c] hover:text-white"
                  style={{ clipPath: "var(--cut)" }}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            key={projectPage}
            className="grid gap-x-7 gap-y-12 md:grid-cols-2"
          >
            {visibleProjects.map((project) => (
              <article key={project.id} className="group">
                <div className="rin-cut-media rin-burn aspect-[1200/630] w-full overflow-hidden bg-[#0b10260f]">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-4">
                  <p className="rin-hud-label">{project.label}</p>
                  <h3 className="cond mt-1.5 text-[clamp(30px,3vw,40px)] text-[#0b1026]">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[36em] text-[15px] text-[#4b5575]">
                    {project.summary}
                  </p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="rin-cut-btn"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT (full-bleed navy, exact rinlayheang.me HUD contact list) */}
      <footer id="contact" className="rin-section rin-tone rin-tone-ink">
        <div
          data-reveal
          className="grid items-end gap-[clamp(40px,6vw,96px)] lg:grid-cols-[1.05fr_1fr]"
        >
          <div>
            <p className="rin-hud-label">06 / CONTACT</p>
            <h2 className="cond mt-3 text-[clamp(76px,10.5vw,152px)] leading-[0.84] text-[#eef3f4]">
              {portfolioData.contact.heading}
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#aab3cf]">
              {portfolioData.contact.subtitle}
            </p>
          </div>

          <div className="rin-hud-card p-6 sm:p-7">
            <form onSubmit={handleContactSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#aab3cf]">
                    Nama
                  </span>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="Nama kamu"
                    className="w-full border border-[#eef3f42e] bg-white/5 px-3.5 py-2.5 text-sm text-[#eef3f4] placeholder:text-[#aab3cf66] transition-colors focus:border-[#ffd43b] focus:outline-none"
                  />
                </label>

                <label className="grid gap-1.5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#aab3cf]">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="email@contoh.com"
                    className="w-full border border-[#eef3f42e] bg-white/5 px-3.5 py-2.5 text-sm text-[#eef3f4] placeholder:text-[#aab3cf66] transition-colors focus:border-[#ffd43b] focus:outline-none"
                  />
                </label>
              </div>

              <label className="grid gap-1.5">
                <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#aab3cf]">
                  Pesan
                </span>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="Ceritakan proyek atau kebutuhan kolaborasi kamu..."
                  className="w-full resize-none border border-[#eef3f42e] bg-white/5 px-3.5 py-2.5 text-sm text-[#eef3f4] placeholder:text-[#aab3cf66] transition-colors focus:border-[#ffd43b] focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className={`rin-cut-btn ${
                    formStatus === "sent" ? "btn-spring-pop" : ""
                  } disabled:cursor-wait disabled:opacity-70`}
                  style={{
                    background: formStatus === "sent" ? "#0d96ab" : "#0a7a8c",
                    color: "#fff",
                    borderColor: formStatus === "sent" ? "#0d96ab" : "#0a7a8c",
                    padding: "12px 22px",
                  }}
                >
                  {formStatus === "sending"
                    ? "Mengirim..."
                    : formStatus === "sent"
                      ? "Terkirim"
                      : "Kirim Pesan"}
                  {formStatus === "sent" ? (
                    <Check className="h-4 w-4 text-[#ffd43b]" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Salin email"
                    title={
                      copiedEmail
                        ? "Email tersalin!"
                        : portfolioData.contact.email
                    }
                    className="grid h-9 w-9 place-items-center border border-[#eef3f429] text-[#eef3f4] transition-colors hover:border-[#ffd43b] hover:text-[#ffd43b]"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[#ffd43b]" />
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 fill-none stroke-current"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    )}
                  </button>

                  {portfolioData.contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="grid h-9 w-9 place-items-center border border-[#eef3f429] text-[#eef3f4] transition-colors hover:border-[#ffd43b] hover:text-[#ffd43b]"
                    >
                      {social.label === "LinkedIn" && (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      )}
                      {social.label === "Instagram" && (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4 fill-none stroke-current"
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
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        >
                          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
                        </svg>
                      )}
                    </a>
                  ))}
                </div>
              </div>

              {formStatus === "sent" && (
                <p className="text-xs font-medium text-[#ffd43b]">
                  Pesan berhasil terkirim ke {portfolioData.contact.email}.
                  Terima kasih!
                </p>
              )}
              {formStatus === "error" && (
                <p className="text-xs font-medium text-red-300">{formError}</p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#eef3f433] pt-6 text-[13px] uppercase tracking-[0.05em] text-[#aab3cf]">
          <span className="cond text-[22px] text-[#eef3f4]">
            Muhammad Ariel Dien
          </span>
          <span>Jakarta Selatan · Indonesia</span>
        </div>
      </footer>

      {/* Experience Detail Modal */}
      {selectedExp && (
        <div
          className="fixed inset-0 z-[300] grid place-items-center bg-[#0b1026eb] p-4"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-[#eef3f4] p-6 text-[#0b1026]"
            style={{ clipPath: "var(--cut-lg)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="rin-hud-label">
                  {selectedExp.period} · {selectedExp.organization}
                </p>
                <h3 className="cond mt-1 text-3xl text-[#0b1026] sm:text-4xl">
                  {selectedExp.role}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup detail pengalaman"
                onClick={() => setSelectedExp(null)}
                className="shrink-0 border border-[#0b102640] p-2 text-[#0b1026] hover:bg-[#0b1026] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tap-to-Cycle Stacked Sheet Photo Deck */}
            {selectedExp.photos.length > 0 && (
              <div className="mt-5">
                <div className="relative mx-auto w-full px-1 py-2">
                  <div
                    role={selectedExp.photos.length > 1 ? "button" : undefined}
                    tabIndex={selectedExp.photos.length > 1 ? 0 : undefined}
                    onClick={() => {
                      if (selectedExp.photos.length > 1) {
                        setExpPhotoIdx(
                          (prev) => (prev + 1) % selectedExp.photos.length
                        );
                      }
                    }}
                    onKeyDown={(e) => {
                      if (
                        selectedExp.photos.length > 1 &&
                        (e.key === "Enter" || e.key === " ")
                      ) {
                        e.preventDefault();
                        setExpPhotoIdx(
                          (prev) => (prev + 1) % selectedExp.photos.length
                        );
                      }
                    }}
                    aria-label="Tap untuk mengganti lembaran foto berikutnya"
                    className={`relative aspect-[16/10] w-full select-none focus:outline-none ${
                      selectedExp.photos.length > 1 ? "cursor-pointer" : ""
                    }`}
                  >
                    {selectedExp.photos.map((photo, idx) => {
                      const total = selectedExp.photos.length;
                      const offset = (idx - expPhotoIdx + total) % total;
                      const isFront = offset === 0;
                      const rotations = [0, 2.2, -2.0, 3.6];
                      const rot = rotations[offset % rotations.length];
                      const translateX = offset * 7;
                      const translateY = offset * 5;
                      const scale = 1 - offset * 0.032;
                      const opacity = Math.max(0.45, 1 - offset * 0.16);

                      return (
                        <div
                          key={`${photo.src}-${idx}`}
                          style={{
                            zIndex: total - offset,
                            transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rot}deg) scale(${scale})`,
                            opacity,
                            transition:
                              "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease",
                          }}
                          className={`absolute inset-0 overflow-hidden rounded-lg border bg-white p-1 shadow-[0_18px_38px_-16px_rgba(11,16,38,0.35)] ${
                            isFront
                              ? "border-[#0a7a8c]/60"
                              : "border-[#0b10261f]"
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            draggable={false}
                            className={`h-full w-full rounded-[5px] ${
                              photo.fit === "contain"
                                ? "bg-white object-contain p-1"
                                : "object-cover object-center"
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#4b5575]">
                    {selectedExp.photos[expPhotoIdx]?.caption || ""}
                  </p>
                  {selectedExp.photos.length > 1 && (
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0a7a8c]">
                        Tap foto · 0{expPhotoIdx + 1}/0
                        {selectedExp.photos.length}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {selectedExp.photos.map((photo, idx) => (
                          <button
                            key={`${photo.src}-dot-${idx}`}
                            type="button"
                            aria-label={`Foto ${idx + 1}`}
                            onClick={() => setExpPhotoIdx(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === expPhotoIdx
                                ? "w-5 bg-[#0a7a8c]"
                                : "w-1.5 bg-[#0b102633] hover:bg-[#0a7a8c80]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* What I Did */}
            <div className="mt-5 border-t border-[#0b10261f] pt-4">
              <p className="rin-hud-label">YANG DIKERJAKAN</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#4b5575]">
                {selectedExp.tasks.map((task) => (
                  <li key={task} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a7a8c]" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Certification Detail Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[300] grid place-items-center bg-[#0b1026eb] p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-xl bg-[#eef3f4] p-6 text-[#0b1026]"
            style={{ clipPath: "var(--cut-lg)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="rin-hud-label">
                  {selectedCert.date} · {selectedCert.issuer}
                </p>
                <h3 className="cond mt-1 text-3xl text-[#0b1026] sm:text-4xl">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup sertifikat"
                onClick={() => setSelectedCert(null)}
                className="border border-[#0b102640] p-2 text-[#0b1026] hover:bg-[#0b1026] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rin-cut-media mt-4 overflow-hidden bg-white p-2">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[380px] w-full object-contain"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4b5575]">
              {selectedCert.summary}
            </p>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[300] grid place-items-center bg-[#0b1026eb] p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg bg-[#eef3f4] p-6 text-[#0b1026]"
            style={{ clipPath: "var(--cut-lg)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="rin-hud-label">{selectedProject.label}</p>
                <h3 className="cond mt-1 text-4xl text-[#0b1026]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup detail"
                onClick={() => setSelectedProject(null)}
                className="border border-[#0b102640] p-2 text-[#0b1026] hover:bg-[#0b1026] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rin-cut-media mt-4 overflow-hidden bg-white">
              <img
                src={selectedProject.thumbnail}
                alt={selectedProject.title}
                className="aspect-[1200/630] w-full object-cover"
              />
            </div>

            <p className="mt-4 text-sm font-semibold text-[#0b1026]">
              {selectedProject.summary}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#4b5575]">
              {selectedProject.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a7a8c]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
