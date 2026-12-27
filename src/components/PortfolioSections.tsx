"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { cvData } from "@/data/cv";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-zinc-100 bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-zinc-400">
            01 / About & Background
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Bridging software, design, and hands-on hardware.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Summary Card */}
          <div className="rounded-3xl border border-zinc-200/80 bg-white p-8 shadow-xs lg:col-span-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              Profile Summary
            </h3>
            <p className="mt-4 text-base leading-relaxed text-zinc-700">
              {cvData.summary}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-zinc-100 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-2xl font-bold text-zinc-950">4+</p>
                <p className="text-xs text-zinc-500">Featured Projects</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-950">4</p>
                <p className="text-xs text-zinc-500">Work Roles</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-950">DKM</p>
                <p className="text-xs text-zinc-500">Digital Division Lead</p>
              </div>
            </div>
          </div>

          {/* Education Card */}
          <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50/50 p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-zinc-900">
              <GraduationCap className="h-5 w-5 text-zinc-500" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Education
              </h3>
            </div>

            <div className="mt-6 space-y-6">
              {cvData.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="border-l-2 border-zinc-200 pl-4"
                >
                  <p className="font-[family-name:var(--font-mono)] text-xs text-zinc-400">
                    {edu.period}
                  </p>
                  <h4 className="mt-1 text-base font-semibold text-zinc-950">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-zinc-600">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Organization Leadership */}
        <div className="mt-6 rounded-3xl border border-zinc-200/80 bg-white p-8">
          <div className="mb-6 flex items-center gap-2.5">
            <Users className="h-5 w-5 text-zinc-500" />
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Organization & Leadership
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {cvData.organizations.map((org) => (
              <div
                key={org.role}
                className="rounded-2xl border border-zinc-100 bg-zinc-50/60 p-5 transition-colors hover:border-zinc-200 hover:bg-white"
              >
                <p className="text-xs font-medium text-zinc-400">
                  {org.organization}
                </p>
                <h4 className="mt-1 text-base font-semibold text-zinc-950">
                  {org.role}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {org.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-zinc-100 bg-zinc-50/40 py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-zinc-400">
              02 / Selected Projects
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Things I&apos;ve built & designed.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-500">
            Curated work spanning web systems, Flutter mobile apps, IoT
            monitoring, and UI/UX prototypes.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {cvData.projects.map((project, idx) => (
            <article
              key={project.title}
              className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_20px_45px_-15px_rgba(0,0,0,0.07)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-zinc-400">
                    0{idx + 1} · {project.category}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-zinc-950">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-100 bg-white py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-zinc-400">
            03 / Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Work & practical journey.
          </h2>
        </div>

        <div className="space-y-4">
          {cvData.experiences.map((exp) => (
            <div
              key={`${exp.role}-${exp.company}`}
              className="rounded-3xl border border-zinc-200/80 bg-white p-6 transition-colors hover:border-zinc-300 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-700">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-950">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-zinc-500">
                      {exp.company}
                    </p>
                  </div>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-zinc-500">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 grid gap-2 border-t border-zinc-100 pt-5 text-sm text-zinc-600 sm:grid-cols-2">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-zinc-100 bg-zinc-50/40 py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-zinc-400">
            04 / Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Tools, tech & hardware skills.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {cvData.skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl border border-zinc-200/80 bg-white p-7"
            >
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-zinc-400" />
                <h3 className="text-base font-bold text-zinc-950">
                  {group.title}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-950"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  return (
    <footer id="contact" className="border-t border-zinc-200 bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[2rem] border border-zinc-200 bg-zinc-50/60 p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-zinc-400">
                05 / Contact
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Open for collaborations, internships & tech projects.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600">
                Need a web developer, Flutter app builder, UI/UX collaborator,
                or hardware troubleshooting support? Reach out directly.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3">
                <a
                  href={`mailto:${cvData.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-zinc-900 hover:underline"
                >
                  <Mail className="h-4 w-4 text-zinc-400" />
                  {cvData.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${cvData.phone}`}
                className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-300"
              >
                <Phone className="h-4 w-4 text-zinc-400" />
                {cvData.phone}
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-600">
                <MapPin className="h-4 w-4 text-zinc-400" />
                {cvData.location}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-100 pt-8 text-xs text-zinc-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {cvData.name}. All rights reserved.</p>
          <p className="font-[family-name:var(--font-mono)]">
            Built with Next.js · TypeScript · Three.js
          </p>
        </div>
      </div>
    </footer>
  );
}
