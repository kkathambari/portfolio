"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMode } from "@/context/ModeContext";
import { PROFILE } from "@/data/portfolio";

interface HistoryEntry {
  command: string;
  output: React.ReactNode;
}

const HELP_OUTPUT = (
  <div className="text-slate-700 mt-2 space-y-1">
    <p className="text-slate-500">Available navigation & info commands:</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 ml-1 mt-1.5 text-xs">
      <div><span className="text-indigo-600 font-semibold">about</span> — Summary & education</div>
      <div><span className="text-indigo-600 font-semibold">projects</span> — All 11 projects</div>
      <div><span className="text-indigo-600 font-semibold">aiva</span> — Open AIVA case study</div>
      <div><span className="text-indigo-600 font-semibold">researchscribe</span> — Open ResearchScribe</div>
      <div><span className="text-indigo-600 font-semibold">testpilot</span> — Open TestPilot AI</div>
      <div><span className="text-indigo-600 font-semibold">aura</span> — Open AURA screening</div>
      <div><span className="text-indigo-600 font-semibold">regime</span> — Open Regime-Adaptive GRU</div>
      <div><span className="text-indigo-600 font-semibold">vivaforge</span> — Open VivaForge RAG</div>
      <div><span className="text-indigo-600 font-semibold">research</span> — Papers & benchmarks</div>
      <div><span className="text-indigo-600 font-semibold">github</span> — Repo stats & languages</div>
      <div><span className="text-indigo-600 font-semibold">resume</span> — ATS printable resume</div>
      <div><span className="text-indigo-600 font-semibold">contact</span> — Email & LinkedIn</div>
      <div><span className="text-indigo-600 font-semibold">clear</span> — Clear terminal</div>
      <div><span className="text-indigo-600 font-semibold">exit</span> — Close terminal</div>
    </div>
  </div>
);

export default function TerminalOverlay() {
  const { terminalOpen, setTerminalOpen } = useMode();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "`" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setTerminalOpen(!terminalOpen);
      } else if (e.key === "Escape" && terminalOpen) {
        setTerminalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [terminalOpen, setTerminalOpen]);

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [terminalOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const navigate = (path: string, label: string) => {
    router.push(path);
    setTimeout(() => setTerminalOpen(false), 450);
    return <div className="text-emerald-600 font-medium mt-1">→ Navigating to {label} ({path})</div>;
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    let output: React.ReactNode;

    switch (cmd) {
      case "help":
        output = HELP_OUTPUT;
        break;
      case "about":
      case "whoami":
        output = (
          <div className="text-slate-700 mt-1 space-y-1 text-xs leading-relaxed">
            <p><span className="text-slate-900 font-bold">{PROFILE.name}</span> — {PROFILE.role}</p>
            <p>Integrated M.Tech CSE • Bharathidasan University (CGPA: 8.1/10)</p>
            <p>Location: {PROFILE.location} ({PROFILE.workMode})</p>
            <p>Email: <span className="text-indigo-600 font-semibold">{PROFILE.email}</span></p>
          </div>
        );
        break;
      case "projects":
        output = navigate("/projects", "Engineering Portfolio");
        break;
      case "aiva":
        output = navigate("/projects/aiva", "AIVA");
        break;
      case "researchscribe":
      case "research_scribe":
      case "research-scribe":
        output = navigate("/projects/research-scribe", "ResearchScribe v3.0");
        break;
      case "testpilot":
        output = navigate("/projects/testpilot", "TestPilot AI");
        break;
      case "aura":
        output = navigate("/projects/aura", "AURA");
        break;
      case "regime":
      case "rs":
        output = navigate("/projects/rs-regime-gru", "Regime-Adaptive GRU");
        break;
      case "vivaforge":
        output = navigate("/projects/vivaforge", "VivaForge");
        break;
      case "research":
        output = navigate("/research", "Research & Studies");
        break;
      case "github":
        output = navigate("/github", "GitHub Overview");
        break;
      case "resume":
        output = navigate("/resume", "ATS Resume");
        break;
      case "contact":
        output = navigate("/contact", "Contact");
        break;
      case "skills":
        output = navigate("/#skills", "Technical Skills");
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "exit":
        setTerminalOpen(false);
        setInput("");
        return;
      default:
        output = (
          <div className="text-rose-600 mt-1 text-xs">
            Command not found: <span className="font-bold">{cmd}</span>. Type <span className="text-indigo-600 font-semibold">help</span> for available commands.
          </div>
        );
    }

    setHistory((prev) => [...prev, { command: input, output }]);
    setInput("");
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-indigo-950/25 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4 no-print"
          onClick={() => setTerminalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl glass-card-strong rounded-3xl shadow-2xl overflow-hidden font-mono text-sm"
          >
            <div className="bg-gradient-to-r from-indigo-500/12 via-purple-500/12 to-pink-500/12 border-b border-white/80 px-5 py-3 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-1.5 text-slate-700 text-xs font-semibold">
                  <TerminalIcon className="w-3.5 h-3.5 text-indigo-600" />
                  <span>kathambari@portfolio</span>
                </div>
              </div>
              <button
                onClick={() => setTerminalOpen(false)}
                className="text-slate-500 hover:text-slate-900 transition-colors"
                aria-label="Close terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className="p-5 h-[330px] overflow-y-auto flex flex-col"
              onClick={() => inputRef.current?.focus()}
            >
              {history.length === 0 && (
                <div className="text-slate-600 text-xs mb-4 space-y-1.5">
                  <p className="text-slate-800 font-semibold">Welcome to Kathambari&apos;s interactive command shell ✨</p>
                  <p>
                    Type <span className="text-indigo-600 font-semibold">help</span> to browse commands, or press{" "}
                    <kbd className="px-1.5 py-0.5 rounded bg-white border border-indigo-200 text-indigo-700">Esc</kbd> to close.
                  </p>
                </div>
              )}

              {history.map((item, idx) => (
                <div key={idx} className="mb-3.5">
                  <div className="flex gap-2 text-slate-900 text-xs font-semibold">
                    <span className="text-pink-600">guest@kathambari:~$</span>
                    <span>{item.command}</span>
                  </div>
                  {item.output}
                </div>
              ))}

              <form onSubmit={handleCommand} className="flex gap-2 text-slate-900 text-xs mt-auto pt-2">
                <span className="text-pink-600 font-semibold shrink-0">guest@kathambari:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-slate-900 placeholder:text-slate-400"
                  placeholder="type 'help', 'aiva', or 'projects'..."
                  autoComplete="off"
                  spellCheck="false"
                />
              </form>
              <div ref={endRef} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
