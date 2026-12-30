"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FileText,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useMode } from "@/context/ModeContext";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import TiltCard from "@/components/ui/TiltCard";

const STAT_ACCENTS = [
  "from-indigo-500 to-blue-500",
  "from-purple-500 to-pink-500",
  "from-cyan-500 to-teal-500",
  "from-amber-500 to-rose-500",
];

export default function Hero() {
  const { mode, setTerminalOpen } = useMode();
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="relative overflow-hidden py-14 md:py-22 lg:py-26">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        {mode === "recruiter" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs font-semibold text-emerald-700 border-emerald-200/80">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                {PROFILE.availability}
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.06]">
                  {PROFILE.name}
                </h1>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gradient leading-snug">
                  {PROFILE.role}
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                {PROFILE.subheadline}
              </p>

              {/* Location & University pills */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5 glass-pill rounded-full px-3.5 py-1.5 font-medium text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-pink-500" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5 glass-pill rounded-full px-3.5 py-1.5 font-medium text-slate-700">
                  <GraduationCap className="w-4 h-4 text-indigo-600" />
                  Bharathidasan University • 2021–2027
                </span>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-2xl btn-vibrant px-6 py-3.5 text-sm font-semibold"
                >
                  Explore Projects <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-2xl glass-card-strong px-5 py-3.5 text-sm font-semibold text-slate-900 hover:text-indigo-700 hover:-translate-y-0.5 transition-all"
                >
                  <FileText className="w-4 h-4 text-indigo-600" /> View ATS Resume
                </Link>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2 rounded-2xl glass-pill px-4 py-3.5 text-sm font-semibold text-slate-800 hover:text-[#0A66C2] hover:-translate-y-0.5 transition-all"
                >
                  <FaLinkedin className="w-4 h-4 text-[#0A66C2]" /> LinkedIn
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-2 rounded-2xl glass-pill px-4 py-3.5 text-sm font-semibold text-slate-800 hover:text-slate-950 hover:-translate-y-0.5 transition-all"
                >
                  <FaGithub className="w-4 h-4 text-slate-900" /> GitHub
                </a>
              </div>

              {/* Vibrant Glass Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5">
                {PROFILE.stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.15 + i * 0.06 }}
                    className="glass-card glass-hover rounded-2xl px-4 py-4"
                  >
                    <div
                      className={`text-2xl font-extrabold font-mono bg-gradient-to-r ${STAT_ACCENTS[i % STAT_ACCENTS.length]} bg-clip-text text-transparent`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium text-slate-600 mt-0.5 leading-snug">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Interactive 3D Tilt Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[380px]">
                {/* Colorful floating halo behind card */}
                <div className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-indigo-500/35 via-pink-400/30 to-cyan-400/35 blur-2xl -z-10" />

                {/* Floating decorative badge - Top Left */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden sm:flex absolute -left-10 top-6 z-20 items-center gap-2 rounded-2xl glass-card-strong px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-lg pointer-events-none"
                >
                  <Sparkles className="w-4 h-4 text-pink-500" />
                  <span>Multi-Agent AI</span>
                </motion.div>

                {/* Floating decorative badge - Middle Right */}
                <motion.div
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                  className="hidden sm:flex absolute -right-7 top-28 z-20 items-center gap-2 rounded-2xl glass-card-strong px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-lg pointer-events-none"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500" />
                  <span>11 Case Studies</span>
                </motion.div>

                <TiltCard maxTilt={6} className="rounded-[2rem]">
                  <div className="glass-card-strong rounded-[2rem] p-4 shadow-2xl">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.45rem] ring-2 ring-white/90 shadow-inner bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
                      <Image
                        src={PROFILE.avatarPath}
                        alt={PROFILE.name}
                        fill
                        priority
                        sizes="(max-width: 768px) 90vw, 380px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-indigo-950/75 via-indigo-950/25 to-transparent" />
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
                        <span className="font-bold tracking-tight drop-shadow">{PROFILE.shortName}</span>
                        <span className="rounded-full bg-white/25 backdrop-blur-md border border-white/50 px-3 py-1 font-mono text-[10px] font-semibold text-white">
                          M.Tech CSE • 8.1 CGPA
                        </span>
                      </div>
                    </div>

                    {/* Quick highlights below photo */}
                    <div className="mt-4 grid grid-cols-1 gap-2">
                      <div className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-white/80 px-3.5 py-2.5 text-xs font-medium text-slate-800">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>UC Berkeley Research Collaborator (E2E Encryption)</span>
                      </div>
                      <div className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-pink-500/10 border border-white/80 px-3.5 py-2.5 text-xs font-medium text-slate-800">
                        <Terminal className="w-4 h-4 text-indigo-600 shrink-0" />
                        <span>Gradtwin Services Technical Intern (Apr 2026–Present)</span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </motion.div>
          </div>
        ) : (
          /* Vibrant Glass Developer Console Hero */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="glass-card-strong rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-900/10 pb-6 mb-8">
              <div>
                <div className="font-mono text-xs font-bold text-indigo-600 mb-1.5">
                  SYSTEM // {PROFILE.githubUsername}.dev
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold font-mono tracking-tight text-slate-900">
                  {PROFILE.name} — <span className="text-gradient">Dev Console</span>
                </h1>
                <p className="text-sm text-slate-600 mt-1.5 font-mono">
                  Multi-Agent AI • Hybrid RAG • FastAPI • PyTorch • Cybersecurity
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-mono font-bold text-emerald-700">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                STATUS: ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {featured.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group glass-card glass-hover rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] font-bold text-indigo-600">{proj.category}</span>
                    <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase">{proj.status}</span>
                  </div>
                  <div className="font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {proj.title}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    {proj.subtitle}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-indigo-900/10 flex items-center justify-between text-[11px] font-mono text-slate-700 font-semibold">
                    <span>{proj.metrics[0]?.value}</span>
                    <span className="group-hover:translate-x-1 transition-transform text-indigo-600">→</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-indigo-900/10">
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setTerminalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl btn-vibrant px-5 py-2.5 text-sm font-mono font-semibold"
                >
                  <Terminal className="w-4 h-4" /> launch_terminal()
                </button>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl glass-pill px-5 py-2.5 text-sm font-mono font-semibold text-slate-800 hover:text-indigo-700"
                >
                  ls ./projects
                </Link>
                <Link
                  href="/github"
                  className="inline-flex items-center gap-2 rounded-xl glass-pill px-5 py-2.5 text-sm font-mono font-semibold text-slate-800 hover:text-indigo-700"
                >
                  git status --repos
                </Link>
              </div>
              <span className="font-mono text-xs text-slate-600">
                Press <kbd className="px-1.5 py-0.5 rounded bg-white border border-indigo-200 text-indigo-700">`</kbd> anywhere for CLI
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
