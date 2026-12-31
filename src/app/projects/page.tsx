"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, FileCheck2, Search } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  PROJECT_SUMMARIES,
  type ProjectCategory,
} from "@/data/projects-summary";
import CertificateModal, {
  type CertificateModalItem,
} from "@/components/ui/CertificateModal";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Multi-Agent AI",
  "Machine Learning",
  "Full-Stack & Systems",
  "Cybersecurity",
  "Quantum & Research",
];

const CATEGORY_BAR: Record<string, string> = {
  "Multi-Agent AI": "from-indigo-500 via-purple-500 to-pink-500",
  "Machine Learning": "from-cyan-500 via-sky-500 to-indigo-500",
  "Full-Stack & Systems": "from-emerald-500 via-teal-500 to-cyan-500",
  Cybersecurity: "from-rose-500 via-pink-500 to-orange-500",
  "Quantum & Research": "from-amber-500 via-orange-500 to-pink-500",
};

const CATEGORY_CHIP: Record<string, string> = {
  "Multi-Agent AI": "bg-indigo-500/12 text-indigo-700 border-indigo-200/80",
  "Machine Learning": "bg-cyan-500/12 text-cyan-800 border-cyan-200/80",
  "Full-Stack & Systems": "bg-emerald-500/12 text-emerald-800 border-emerald-200/80",
  Cybersecurity: "bg-rose-500/12 text-rose-800 border-rose-200/80",
  "Quantum & Research": "bg-amber-500/15 text-amber-900 border-amber-200/90",
};

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [activeCert, setActiveCert] = useState<CertificateModalItem | null>(null);

  const filtered = useMemo(() => {
    return PROJECT_SUMMARIES.filter((p) => {
      const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen py-14 md:py-22">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-4">
          <span className="inline-flex items-center rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-indigo-700">
            Engineering Portfolio • {PROJECT_SUMMARIES.length} Documented Systems
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
            Projects & <span className="text-gradient">Case Studies</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every project below maps directly to a public repository on{" "}
            <a
              href="https://github.com/kkathambari"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-700 font-semibold hover:text-pink-600 underline decoration-indigo-300 underline-offset-4"
            >
              github.com/kkathambari
            </a>
            , complete with architecture walkthroughs, real metrics, and technical highlights.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="glass-card rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
                  selectedCategory === cat
                    ? "btn-vibrant border-transparent"
                    : "bg-white/70 border-white/90 text-slate-700 hover:text-indigo-700 hover:bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by tech or keyword..."
              className="w-full rounded-xl border border-indigo-100 bg-white/85 pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 transition-all"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <div className="glass-card-strong rounded-3xl p-12 text-center">
            <p className="text-slate-600 mb-4">
              No projects match &ldquo;{query}&rdquo; in {selectedCategory}.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="px-5 py-2.5 rounded-xl btn-vibrant text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className="group glass-card glass-hover rounded-3xl flex flex-col h-full"
              >
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${CATEGORY_BAR[project.category] || CATEGORY_BAR["Multi-Agent AI"]}`}
                />

                <div className="p-6 flex flex-col h-full relative z-10">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${CATEGORY_CHIP[project.category] || CATEGORY_CHIP["Multi-Agent AI"]}`}
                        >
                          {project.category}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {project.year}
                        </span>
                      </div>
                      <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        project.status === "Live"
                          ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                          : project.status === "Active"
                          ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                          : project.status === "Research"
                          ? "border-amber-300 bg-amber-50 text-amber-800"
                          : "border-slate-200 bg-white/80 text-slate-600"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed mb-5 flex-grow">
                    {project.summary}
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 mb-5 p-3.5 rounded-2xl bg-white/55 border border-white/85">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">
                          {m.label}
                        </div>
                        <div className="text-sm font-mono font-bold text-slate-900 mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/70 border border-indigo-100 text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="px-1.5 py-1 text-[11px] font-mono font-semibold text-indigo-600">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="pt-4 border-t border-indigo-900/10 flex items-center justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-pink-600 transition-colors"
                    >
                      Read Case Study <ArrowRight className="w-4 h-4" />
                    </Link>
                    <div className="flex items-center gap-2">
                      {project.certificate && (
                        <button
                          type="button"
                          onClick={() => setActiveCert(project.certificate ?? null)}
                          title={project.certificate.title}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
                        >
                          <FileCheck2 className="w-3 h-3" /> Letter
                        </button>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
                        >
                          Live <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center justify-center h-8 w-8 rounded-xl glass-pill text-slate-800 hover:text-indigo-700 transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <CertificateModal item={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  );
}
