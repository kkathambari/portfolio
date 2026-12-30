"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Code2, Database, Shield } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

const GROUP_STYLES: Record<
  string,
  { icon: React.ReactNode; bg: string; activeChip: string; hoverChip: string }
> = {
  "ai-ml": {
    icon: <BrainCircuit className="w-5 h-5 text-white" />,
    bg: "from-indigo-500 to-purple-600 shadow-indigo-500/30",
    activeChip: "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-md shadow-indigo-500/30",
    hoverChip: "hover:border-indigo-300 hover:text-indigo-700",
  },
  "backend-data": {
    icon: <Database className="w-5 h-5 text-white" />,
    bg: "from-pink-500 to-rose-500 shadow-pink-500/30",
    activeChip: "bg-gradient-to-r from-pink-500 to-rose-500 text-white border-transparent shadow-md shadow-pink-500/30",
    hoverChip: "hover:border-pink-300 hover:text-pink-700",
  },
  "frontend-systems": {
    icon: <Code2 className="w-5 h-5 text-white" />,
    bg: "from-cyan-500 to-blue-600 shadow-cyan-500/30",
    activeChip: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent shadow-md shadow-cyan-500/30",
    hoverChip: "hover:border-cyan-300 hover:text-cyan-800",
  },
  "security-quantum": {
    icon: <Shield className="w-5 h-5 text-white" />,
    bg: "from-emerald-500 to-teal-600 shadow-emerald-500/30",
    activeChip: "bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-transparent shadow-md shadow-emerald-500/30",
    hoverChip: "hover:border-emerald-300 hover:text-emerald-800",
  },
};

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="inline-flex items-center rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-pink-600">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Technology <span className="text-gradient">Ecosystems</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            End-to-end capabilities across AI orchestration, machine learning research, backend APIs, full-stack interfaces, and defensive security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            const st = GROUP_STYLES[group.id] || GROUP_STYLES["ai-ml"];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-hover rounded-3xl p-7"
              >
                <div className="flex items-center gap-4 mb-4 relative z-10">
                  <div
                    className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${st.bg} shadow-lg flex items-center justify-center shrink-0`}
                  >
                    {st.icon}
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">{group.title}</h3>
                </div>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed relative z-10">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2 relative z-10">
                  {group.skills.map((skill) => {
                    const active = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        onClick={() => setSelectedSkill(active ? null : skill)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          active
                            ? `${st.activeChip} scale-105`
                            : `bg-white/70 border-white/90 text-slate-700 shadow-sm ${st.hoverChip} hover:bg-white`
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
