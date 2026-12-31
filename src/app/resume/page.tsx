"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Info,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  EDUCATION,
  EXPERIENCE,
  LINKEDIN_ABOUT_COPY,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/profile";
import { PROJECT_SUMMARIES } from "@/data/projects-summary";

const RESUME_PDF_PATH = "/Kathambari_Kathirvel_Resume.pdf";

const RESUME_PROJECTS = PROJECT_SUMMARIES.filter((p) =>
  [
    "aiva",
    "testpilot",
    "research-scribe",
    "rs-regime-gru",
    "aura",
    "vivaforge",
    "phishing-detection",
  ].includes(p.slug)
);

export default function ResumePage() {
  const [copiedLinkedIn, setCopiedLinkedIn] = useState(false);
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch(RESUME_PDF_PATH, { method: "HEAD" })
      .then((res) => {
        if (active) setPdfAvailable(res.ok);
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLinkedIn = () => {
    navigator.clipboard.writeText(LINKEDIN_ABOUT_COPY);
    setCopiedLinkedIn(true);
    setTimeout(() => setCopiedLinkedIn(false), 2500);
  };

  return (
    <div className="min-h-screen py-14 md:py-20 print-container">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        {/* Top Controls (hidden when printing) */}
        <div className="no-print flex flex-col gap-4 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-2">
              <span className="inline-flex items-center rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-indigo-700">
                ATS-Friendly Format
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Resume & <span className="text-gradient">LinkedIn Kit</span>
              </h1>
              <p className="text-sm text-slate-600">
                Download the static PDF resume or use <strong>Print / Save PDF</strong> to export this clean ATS layout.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                onClick={handleCopyLinkedIn}
                className="inline-flex items-center gap-2 rounded-2xl glass-pill px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#0A66C2] transition-colors"
              >
                {copiedLinkedIn ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" /> Copied LinkedIn Bio
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#0A66C2]" /> Copy LinkedIn About
                  </>
                )}
              </button>
              <a
                href={RESUME_PDF_PATH}
                download="Kathambari_Kathirvel_Resume.pdf"
                className={`inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                  pdfAvailable === false
                    ? "glass-pill text-slate-500 cursor-not-allowed pointer-events-none opacity-70"
                    : "btn-vibrant"
                }`}
                aria-disabled={pdfAvailable === false}
              >
                <Download className="w-4 h-4" /> Download PDF
              </a>
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-2xl glass-card-strong px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 hover:text-indigo-700 transition-colors"
              >
                <Printer className="w-4 h-4 text-indigo-600" /> Print / Save PDF
              </button>
            </div>
          </div>

          {pdfAvailable === false && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs text-amber-900">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                Static file{" "}
                <code className="font-mono font-semibold">public/Kathambari_Kathirvel_Resume.pdf</code>{" "}
                hasn&apos;t been added yet. Drop your exported PDF there to enable one-click downloads, or use{" "}
                <strong>Print / Save PDF</strong> above to export this formatted resume directly.
              </span>
            </div>
          )}
        </div>

        {/* Printable ATS Resume Sheet */}
        <article className="print-sheet glass-card-strong rounded-3xl p-6 sm:p-10 md:p-12 space-y-8 shadow-2xl">
          <header className="border-b border-indigo-900/15 pb-6 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
                {PROFILE.name}
              </h2>
              <span className="text-sm font-bold text-indigo-700">
                {PROFILE.role}
              </span>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-700 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-pink-500" /> {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-indigo-700 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-indigo-600" /> {PROFILE.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-indigo-600" /> {PROFILE.phone}
              </span>
              <a
                href={PROFILE.siteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-indigo-700 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-indigo-600" /> kathambari-portfolio.vercel.app
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#0A66C2] transition-colors"
              >
                <FaLinkedin className="w-3.5 h-3.5 text-[#0A66C2]" /> linkedin.com/in/kathambari-kathirvel
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 transition-colors"
              >
                <FaGithub className="w-3.5 h-3.5 text-slate-900" /> github.com/kkathambari
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2 print-break-avoid">
            <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-700 font-bold border-b border-indigo-900/10 pb-1.5">
              Professional Summary
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {PROFILE.bio}
            </p>
          </section>

          {/* Education */}
          <section className="space-y-4 print-break-avoid">
            <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-700 font-bold border-b border-indigo-900/10 pb-1.5">
              Education
            </h3>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs text-slate-500">
                      {edu.period}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs sm:text-sm">
                    <span className="text-slate-700 font-medium">{edu.institution}</span>
                    <span className="font-bold text-emerald-700">{edu.grade}</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-600 space-y-0.5 pt-1">
                    {edu.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  {edu.certificates && edu.certificates.length > 0 && (
                    <div className="no-print flex flex-wrap gap-2 pt-1.5">
                      {edu.certificates.map((cert) => (
                        <a
                          key={cert.url}
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-emerald-700 hover:underline"
                        >
                          {cert.label} <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-700 font-bold border-b border-indigo-900/10 pb-1.5">
              Experience & Research
            </h3>
            <div className="space-y-5">
              {EXPERIENCE.map((exp) => (
                <div key={`${exp.organization}-${exp.period}`} className="space-y-1.5 print-break-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                      {exp.role} — <span className="font-medium text-indigo-800">{exp.organization}</span>
                    </h4>
                    <span className="font-mono text-xs text-slate-500">
                      {exp.period} | {exp.location}
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-slate-700 space-y-1">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  {exp.certificates && exp.certificates.length > 0 && (
                    <div className="no-print flex flex-wrap gap-3 pt-1">
                      {exp.certificates.map((cert) => (
                        <a
                          key={cert.url}
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-emerald-700 hover:underline"
                        >
                          {cert.label} <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-700 font-bold border-b border-indigo-900/10 pb-1.5">
              Selected Projects
            </h3>
            <div className="space-y-4">
              {RESUME_PROJECTS.map((proj) => (
                <div key={proj.slug} className="space-y-1 print-break-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-sm">
                        {proj.title}: <span className="font-normal text-slate-700">{proj.subtitle}</span>
                      </h4>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="no-print text-indigo-600 hover:text-pink-600 hover:underline inline-flex items-center gap-0.5 text-[11px] font-mono font-semibold"
                      >
                        GitHub <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500 shrink-0">
                      {proj.year}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {proj.summary}
                  </p>
                  <div className="text-[11px] text-slate-500 font-mono">
                    Tech: {proj.techStack.slice(0, 8).join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3 print-break-avoid">
            <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-700 font-bold border-b border-indigo-900/10 pb-1.5">
              Technical Skills
            </h3>
            <div className="space-y-2 text-xs sm:text-sm">
              {SKILL_GROUPS.map((g) => (
                <p key={g.id} className="text-slate-700 leading-relaxed">
                  <strong className="text-slate-900">{g.title}:</strong>{" "}
                  {g.skills.join(", ")}
                </p>
              ))}
            </div>
          </section>
        </article>

        {/* Bottom CTA */}
        <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-4 glass-card rounded-3xl p-6">
          <div>
            <div className="font-bold text-slate-900">Interested in working together?</div>
            <p className="text-xs text-slate-600 mt-0.5">
              {PROFILE.availability} • {PROFILE.workMode}
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-2xl btn-vibrant px-5 py-2.5 text-sm font-semibold"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
