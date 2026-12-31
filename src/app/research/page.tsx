"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, ExternalLink, FileCheck2, Quote, BookOpen } from "lucide-react";
import { RESEARCH_ITEMS } from "@/data/research";
import CertificateModal, {
  type CertificateModalItem,
} from "@/components/ui/CertificateModal";

export default function ResearchPage() {
  const [openBibtex, setOpenBibtex] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCert, setActiveCert] = useState<CertificateModalItem | null>(null);

  const copyBibtex = (id: string, bibtex: string) => {
    navigator.clipboard.writeText(bibtex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen py-14 md:py-22">
      <div className="container mx-auto max-w-5xl px-4 md:px-8">
        <div className="max-w-3xl mb-14 space-y-4">
          <span className="inline-flex items-center rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-indigo-700">
            Applied Research & Empirical Studies
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
            Research & <span className="text-gradient">Benchmarks</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Manuscripts, reproducible benchmark suites, simulation analyses, and field collaborations—documented with transparent methodology and exact results from public repositories.
          </p>
        </div>

        <div className="space-y-7">
          {RESEARCH_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-card glass-hover rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-mono font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 px-3 py-1 rounded-full shadow-sm">
                    {item.year}
                  </span>
                  <span className="text-indigo-700 font-semibold">{item.domain}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  <BookOpen className="w-3 h-3" /> {item.status}
                </span>
              </div>

              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-500 mt-1.5 font-mono font-medium">
                  {item.venue}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed relative z-10">
                {item.summary}
              </p>

              <ul className="space-y-2 pt-1 relative z-10">
                {item.keyFindings.map((finding) => (
                  <li
                    key={finding}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 shrink-0" />
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>

              {item.tableData && (
                <div className="pt-2 relative z-10">
                  <div className="text-xs font-mono font-semibold text-slate-600 mb-2">
                    {item.tableData.caption}
                  </div>
                  <div className="overflow-x-auto rounded-2xl border border-white/90 bg-white/65 shadow-inner">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-indigo-100 bg-indigo-50/60 text-indigo-900 font-mono text-[11px] uppercase">
                        <tr>
                          {item.tableData.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-bold whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-indigo-100/70 font-mono text-xs">
                        {item.tableData.rows.map((row) => (
                          <tr
                            key={row[0]}
                            className={
                              row[0].includes("Proposed Model E")
                                ? "bg-gradient-to-r from-indigo-500/12 to-pink-500/10 text-slate-900 font-bold"
                                : "text-slate-700"
                            }
                          >
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-4 py-2.5 whitespace-nowrap">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-indigo-900/10 flex flex-wrap items-center gap-3 relative z-10">
                {item.certificate && (
                  <button
                    type="button"
                    onClick={() => setActiveCert(item.certificate ?? null)}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
                  >
                    <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                    {item.certificate.label}
                  </button>
                )}
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl btn-vibrant px-4 py-2 text-xs font-semibold"
                  >
                    Repository & Benchmarks <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => setOpenBibtex(openBibtex === item.id ? null : item.id)}
                  className="inline-flex items-center gap-2 rounded-xl glass-pill px-4 py-2 text-xs font-semibold text-slate-800 hover:text-indigo-700 transition-colors"
                >
                  <Quote className="w-3.5 h-3.5 text-pink-500" /> BibTeX
                </button>
              </div>

              <AnimatePresence>
                {openBibtex === item.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden relative z-10"
                  >
                    <div className="relative mt-2 rounded-2xl border border-indigo-100 bg-white/85 p-4 shadow-inner">
                      <button
                        onClick={() => copyBibtex(item.id, item.bibtex)}
                        className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg glass-pill px-2.5 py-1 text-[11px] font-mono font-semibold text-slate-700 hover:text-indigo-700 transition-colors"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy
                          </>
                        )}
                      </button>
                      <pre className="text-xs font-mono text-indigo-900 overflow-x-auto pr-20">
                        {item.bibtex}
                      </pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          ))}
        </div>
      </div>

      <CertificateModal item={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  );
}
