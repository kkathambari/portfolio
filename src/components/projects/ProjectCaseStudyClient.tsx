"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Layers,
  Target,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";
import type { ProjectDetail } from "@/data/projects-detail";
import CertificateModal, {
  type CertificateModalItem,
} from "@/components/ui/CertificateModal";

// Exact audited empirical numbers from github.com/kkathambari/RS README (Seed 2024, 5-bps cost)
const ABLATION_DATA = [
  { model: "Vanilla GRU (A)", aaplReturn: 10.28, msftReturn: -10.88 },
  { model: "Std Attn (B)", aaplReturn: 5.12, msftReturn: 35.51 },
  { model: "Enh Attn (C)", aaplReturn: 5.82, msftReturn: 5.91 },
  { model: "Regime Ctrl (D)", aaplReturn: -6.24, msftReturn: -6.94 },
  { model: "Proposed (E)", aaplReturn: 11.83, msftReturn: 35.06 },
  { model: "Buy & Hold", aaplReturn: 21.89, msftReturn: 44.41 },
];

interface ProjectCaseStudyClientProps {
  project: ProjectDetail;
  prevProject: { slug: string; title: string } | null;
  nextProject: { slug: string; title: string } | null;
}

export default function ProjectCaseStudyClient({
  project,
  prevProject,
  nextProject,
}: ProjectCaseStudyClientProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [activeCert, setActiveCert] = useState<CertificateModalItem | null>(null);

  return (
    <div className="min-h-screen py-12 md:py-16">
      <div className="container mx-auto max-w-5xl px-4 md:px-8 space-y-12">
        {/* Glass Hero Banner */}
        <section className="glass-card-strong rounded-[2rem] p-7 sm:p-10 md:p-12 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-20"
            style={{
              background: `radial-gradient(circle closest-side, ${project.accentColor} 0%, transparent 100%)`,
            }}
          />
          <div className="relative z-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-pink-600 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full">
                {project.category}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-600 bg-white/75 border border-white/90 px-2.5 py-1 rounded-full">
                {project.year}
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                {project.status}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-4">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-700 max-w-3xl mb-8 leading-relaxed">
              {project.subtitle}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl btn-vibrant px-6 py-3 text-sm font-semibold"
              >
                <FaGithub className="w-4 h-4" /> View Repository ({project.repoName})
              </a>
              {project.certificate && (
                <button
                  type="button"
                  onClick={() => setActiveCert(project.certificate ?? null)}
                  className="inline-flex items-center gap-2 rounded-2xl glass-pill border-emerald-300 bg-emerald-50/90 px-6 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
                >
                  <FileCheck2 className="w-4 h-4" /> View {project.certificate.label}
                </button>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl glass-pill border-emerald-300 bg-emerald-50/90 px-6 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
                >
                  Open Live Demo <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-white/75 border border-white/90 px-4 py-4 shadow-sm"
                >
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                    {m.label}
                  </div>
                  <div className="text-xl font-extrabold font-mono text-slate-900 mt-1">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="glass-card rounded-3xl p-7 space-y-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-rose-600 flex items-center gap-2">
              <Target className="w-4 h-4" /> The Problem
            </h2>
            <p className="text-slate-700 leading-relaxed">{project.problem}</p>
          </div>
          <div className="glass-card rounded-3xl p-7 space-y-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 flex items-center gap-2">
              <Layers className="w-4 h-4" /> The Engineering Solution
            </h2>
            <p className="text-slate-700 leading-relaxed">{project.solution}</p>
          </div>
        </section>

        {/* Interactive System Architecture */}
        <section className="space-y-5">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-700">
              Pipeline Breakdown
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              System Architecture
            </h2>
          </div>

          <div className="glass-card-strong rounded-3xl p-6 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 flex flex-col gap-2.5">
                {project.architectureSteps.map((step, idx) => (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center gap-3 ${
                      activeStep === idx
                        ? "btn-vibrant border-transparent"
                        : "bg-white/65 border-white/90 text-slate-700 hover:bg-white hover:border-indigo-200"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold px-2 py-0.5 rounded-lg ${
                        activeStep === idx
                          ? "bg-white/25 text-white"
                          : "bg-indigo-50 text-indigo-700"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-bold">{step.label}</span>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7 flex items-center justify-center rounded-2xl border border-white/90 bg-white/60 p-8 min-h-[240px] shadow-inner">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4 max-w-lg"
                  >
                    <div className="font-mono text-xs font-bold text-pink-600 uppercase tracking-widest">
                      Stage 0{activeStep + 1} of 0{project.architectureSteps.length}
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-900">
                      {project.architectureSteps[activeStep]?.label}
                    </h3>
                    <p className="text-slate-700 leading-relaxed">
                      {project.architectureSteps[activeStep]?.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Audited Empirical Chart for Regime-Adaptive GRU */}
        {project.hasChart === "ablation" && (
          <section className="space-y-5">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-amber-700">
                Audited Repo Data (Seed 2024 • 5-bps Cost)
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                5-Model Backtesting Comparison (AAPL vs. MSFT)
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Exact cumulative returns (%) from the audited tables in{" "}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-700 font-semibold hover:underline"
                >
                  kkathambari/RS
                </a>
                .
              </p>
            </div>

            <div className="glass-card-strong rounded-3xl p-6">
              <div className="h-[340px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ABLATION_DATA} margin={{ top: 12, right: 16, left: 0, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(79,70,229,0.12)" />
                    <XAxis dataKey="model" stroke="#475569" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} unit="%" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(255,255,255,0.95)",
                        borderColor: "rgba(99,102,241,0.25)",
                        borderRadius: "12px",
                        fontSize: "12px",
                        color: "#0f172a",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px" }} />
                    <ReferenceLine y={0} stroke="rgba(71,85,105,0.35)" />
                    <Bar dataKey="aaplReturn" name="AAPL Cum. Return (%)" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="msftReturn" name="MSFT Cum. Return (%)" fill="#ec4899" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        )}

        {/* Highlights & Stack */}
        <section className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-8 space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-900">Key Engineering Highlights</h2>
            <ul className="space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 glass-card rounded-2xl p-4 text-sm text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-6">
            <div className="glass-card rounded-3xl p-6 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-700">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-white/80 border border-indigo-100 text-xs font-semibold text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-pink-600">
                Next Steps / Roadmap
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                {project.roadmap.map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 shrink-0" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Impact */}
        <section className="glass-card-strong rounded-3xl p-7 border-indigo-200">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-700 mb-2">
            Impact & Engineering Takeaway
          </div>
          <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
            {project.impact}
          </p>
        </section>

        {/* Prev / Next */}
        <nav className="pt-4 flex flex-col sm:flex-row justify-between gap-4">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group glass-card glass-hover rounded-2xl px-5 py-4 flex items-center gap-3"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-indigo-600" />
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-slate-500">Previous</div>
                <div className="text-sm font-bold text-slate-900">{prevProject.title}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group glass-card glass-hover rounded-2xl px-5 py-4 flex items-center justify-end gap-3 text-right"
            >
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-slate-500">Next</div>
                <div className="text-sm font-bold text-slate-900">{nextProject.title}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-600" />
            </Link>
          )}
        </nav>
      </div>

      <CertificateModal item={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  );
}
