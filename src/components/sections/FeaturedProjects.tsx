"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, FileCheck2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { FEATURED_PROJECT_SUMMARIES, PROJECT_SUMMARIES } from "@/data/projects-summary";
import CertificateModal, {
  type CertificateModalItem,
} from "@/components/ui/CertificateModal";

const CATEGORY_STYLES: Record<string, { bar: string; chip: string }> = {
  "Multi-Agent AI": {
    bar: "from-indigo-500 via-purple-500 to-pink-500",
    chip: "bg-indigo-500/12 text-indigo-700 border-indigo-200/80",
  },
  "Machine Learning": {
    bar: "from-cyan-500 via-sky-500 to-indigo-500",
    chip: "bg-cyan-500/12 text-cyan-800 border-cyan-200/80",
  },
  "Full-Stack & Systems": {
    bar: "from-emerald-500 via-teal-500 to-cyan-500",
    chip: "bg-emerald-500/12 text-emerald-800 border-emerald-200/80",
  },
  Cybersecurity: {
    bar: "from-rose-500 via-pink-500 to-orange-500",
    chip: "bg-rose-500/12 text-rose-800 border-rose-200/80",
  },
  "Quantum & Research": {
    bar: "from-amber-500 via-orange-500 to-pink-500",
    chip: "bg-amber-500/15 text-amber-900 border-amber-200/90",
  },
};

export default function FeaturedProjects() {
  const featured = FEATURED_PROJECT_SUMMARIES;
  const [activeCert, setActiveCert] = useState<CertificateModalItem | null>(null);

  return (
    <section id="projects" className="py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-indigo-700">
              Selected Engineering Work
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Featured <span className="text-gradient">Systems & Research</span>
            </h2>
            <p className="text-slate-600 max-w-2xl text-base sm:text-lg">
              Production-minded AI platforms, tested backend tooling, and reproducible research straight from my GitHub repositories.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full glass-pill px-5 py-2.5 text-sm font-semibold text-indigo-700 hover:text-pink-600 transition-colors shrink-0"
          >
            View all {PROJECT_SUMMARIES.length} projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project, idx) => {
            const style = CATEGORY_STYLES[project.category] || CATEGORY_STYLES["Multi-Agent AI"];
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group glass-card glass-hover rounded-3xl flex flex-col h-full"
              >
                {/* Vibrant top accent strip */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${style.bar}`} />

                <div className="p-6 flex flex-col h-full relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <span
                        className={`inline-block font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-2 ${style.chip}`}
                      >
                        {project.category}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        project.status === "Live"
                          ? "border-emerald-300 bg-emerald-50/90 text-emerald-700"
                          : project.status === "Active"
                          ? "border-indigo-200 bg-indigo-50/90 text-indigo-700"
                          : "border-amber-300 bg-amber-50/90 text-amber-800"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          project.status === "Live"
                            ? "bg-emerald-500 animate-pulse"
                            : project.status === "Active"
                            ? "bg-indigo-500"
                            : "bg-amber-500"
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-slate-700 leading-relaxed mb-5 flex-grow">
                    {project.summary}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-2.5 mb-5 p-3.5 rounded-2xl bg-white/55 border border-white/85 shadow-inner">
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

                  {/* Tech pills */}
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
                      <span className="px-2 py-1 text-[11px] font-mono font-semibold text-indigo-600">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-indigo-900/10 flex items-center justify-between gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-pink-600 transition-colors"
                    >
                      Case Study{" "}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <div className="flex items-center gap-2">
                      {project.certificate && (
                        <button
                          type="button"
                          onClick={() => setActiveCert(project.certificate ?? null)}
                          title={project.certificate.title}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
                        >
                          <FileCheck2 className="w-3 h-3" /> Verified
                        </button>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="Live App"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors"
                        >
                          Live <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        title="Source Code on GitHub"
                        className="inline-flex items-center justify-center h-8 w-8 rounded-xl glass-pill text-slate-800 hover:text-indigo-700 transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <CertificateModal item={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
