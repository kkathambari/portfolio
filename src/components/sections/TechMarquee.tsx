"use client";

const ITEMS = [
  "LangGraph",
  "FastAPI",
  "PyTorch",
  "Next.js 16",
  "Google Gemini",
  "ChromaDB",
  "Hybrid RAG (RRF)",
  "Playwright",
  "XGBoost",
  "Qiskit BB84",
  "ResNet-18 + TCN",
  "Knowledge Graphs",
  "OWASP Top 10",
  "Docker",
  "SQLAlchemy",
  "Stable-Baselines3",
];

const DOT_COLORS = [
  "bg-indigo-500",
  "bg-pink-500",
  "bg-cyan-500",
  "bg-purple-500",
  "bg-emerald-500",
  "bg-amber-500",
];

export default function TechMarquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="relative py-5 overflow-hidden border-y border-white/75 bg-white/40 backdrop-blur-lg no-print">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#f3f0ff] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#fdf2f8] to-transparent z-10" />

      <div className="animate-marquee will-change-transform gap-4 items-center">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-2.5 rounded-full glass-pill px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 whitespace-nowrap"
          >
            <span className={`h-2 w-2 rounded-full ${DOT_COLORS[idx % DOT_COLORS.length]}`} />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
