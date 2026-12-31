"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  FileCheck2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/profile";
import CertificateModal, {
  type CertificateModalItem,
} from "@/components/ui/CertificateModal";

export default function Experience() {
  const [activeCert, setActiveCert] = useState<CertificateModalItem | null>(null);

  return (
    <section id="experience" className="py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-indigo-700">
              Verified Background
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Experience & <span className="text-gradient">Education</span>
            </h2>
            <p className="text-slate-600 max-w-2xl text-base sm:text-lg">
              Internships, international research collaboration, and credentials backed by official certificates and signed letters.
            </p>
          </div>
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 rounded-full glass-pill px-5 py-2.5 text-sm font-semibold text-indigo-700 hover:text-pink-600 transition-colors shrink-0"
          >
            Full ATS Resume <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 text-sm font-mono font-bold uppercase tracking-wider text-indigo-700 mb-2">
              <Briefcase className="w-4 h-4" /> Experience
            </div>

            <div className="relative space-y-6 pl-7 before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-indigo-500 before:via-purple-500 before:to-pink-500 before:rounded-full">
              {EXPERIENCE.map((item, idx) => (
                <motion.div
                  key={`${item.organization}-${item.period}`}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative glass-card glass-hover rounded-3xl p-6"
                >
                  <span className="absolute -left-[26px] top-7 h-4 w-4 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 ring-4 ring-white/90 shadow-md shadow-indigo-500/30" />
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                          {item.period}
                        </span>
                        {item.certificates && item.certificates.length > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                            <BadgeCheck className="w-3 h-3" /> Verified
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-pink-500" /> {item.location}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">{item.role}</h3>
                    <p className="text-sm font-semibold text-purple-700 mb-3">
                      {item.organization}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed mb-3">
                      {item.summary}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {item.certificates && item.certificates.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-indigo-900/10">
                        {item.certificates.map((cert) => (
                          <button
                            key={cert.url}
                            type="button"
                            onClick={() =>
                              setActiveCert({
                                title: cert.title,
                                issuer: cert.issuer,
                                date: cert.date,
                                url: cert.url,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-white/80 border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 hover:border-emerald-300 transition-colors shadow-sm"
                          >
                            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                            {cert.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 text-sm font-mono font-bold uppercase tracking-wider text-pink-600 mb-2">
              <GraduationCap className="w-4 h-4" /> Education & Credentials
            </div>

            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-card glass-hover rounded-3xl p-6"
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 border border-purple-100 px-2.5 py-0.5 rounded-full">
                        {edu.period}
                      </span>
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-[11px] font-mono font-bold text-emerald-700">
                        {edu.grade}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-indigo-700 mt-1 mb-3">
                      {edu.institution}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                      {edu.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    {edu.certificates && edu.certificates.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-indigo-900/10">
                        {edu.certificates.map((cert) => (
                          <button
                            key={cert.url}
                            type="button"
                            onClick={() =>
                              setActiveCert({
                                title: cert.title,
                                issuer: cert.issuer,
                                date: cert.date,
                                url: cert.url,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-white/80 border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 hover:border-emerald-300 transition-colors shadow-sm"
                          >
                            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                            {cert.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertificateModal item={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
