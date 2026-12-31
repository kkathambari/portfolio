"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

const SUGGESTED_QUESTIONS = [
  "Summarize Kathambari's profile",
  "Tell me about AIVA",
  "What is TestPilot AI?",
  "Explain ResearchScribe v3.0",
  "Education & internships?",
  "How to contact her?",
];

function answerQuery(raw: string): string {
  const q = raw.toLowerCase();

  if (q.includes("aiva")) {
    return "AIVA (Adaptive Multi-Agent Viva Assessment Framework) is Kathambari's flagship AI oral examination platform built with FastAPI, Next.js 16, LangGraph, Gemini, ChromaDB, BM25 (RRF k=60), NetworkX/PyVis Knowledge Graphs, a 15,000-step DQN difficulty controller, and XGBoost weakness detection. It includes 7 reproducible benchmark suites (E1–E6 + ablations).";
  }
  if (q.includes("researchscribe") || q.includes("research scribe") || q.includes("paperorchestra") || q.includes("paper")) {
    return "ResearchScribe v3.0 transforms GitHub repositories and raw experimental logs into evidence-grounded, citation-verified manuscripts for IEEE, ACM, NeurIPS, ICLR, CVPR, Springer, and Elsevier. It runs locally via Ollama, features a PaperOrchestra multi-agent pipeline with AgentReview rollback, and passes 76 automated pytest tests.";
  }
  if (q.includes("testpilot") || q.includes("qa") || q.includes("playwright")) {
    return "TestPilot AI is a local-first website and API QA workstation bound strictly to 127.0.0.1. It combines Playwright, HTTPX, OpenAPI/Postman sync, RAM-only staging auth state, and deterministic inspections—verified by 93 passing tests, 90% coverage, 0 mypy errors (75 files), and 93.0% F1 on a 54-case blind holdout.";
  }
  if (q.includes("aura") || q.includes("autism") || q.includes("vision")) {
    return "AURA is a privacy-first offline computer vision screening aid for Autism-Associated Motor Stereotyped Behaviors (MSBs). It combines ResNet-18 spatial features, a Temporal Convolutional Network (TCN), and 5 false-positive filters including FFT rhythmicity checks, outputting timestamped PDF/HTML reports.";
  }
  if (q.includes("regime") || q.includes("gru") || q.includes("stock") || q.includes("msft") || q.includes("aapl") || q.includes("finance")) {
    return "The Regime-Adaptive GRU study (repo: RS) is a zero-leakage 5-model ablation across AAPL and MSFT. On MSFT (5-bps costs), Proposed Model E achieved +35.06% cumulative return and a 1.099 Sharpe ratio (vs. Buy & Hold 1.038). On AAPL, it achieved +11.83% return with less than half the max drawdown of Buy & Hold (−10.34% vs. −23.50%).";
  }
  if (q.includes("vivaforge") || q.includes("render") || q.includes("live")) {
    return "VivaForge is a memory-optimized serverless RAG viva tutor deployed live on Render (https://vivaforge.onrender.com/). It replaces heavy vector databases with lightweight in-memory BM25 retrieval paired with Gemini 2.5 Flash for Learn Mode tutoring and Test Mode mock examinations.";
  }
  if (q.includes("phishing") || q.includes("cyber") || q.includes("security") || q.includes("qkd") || q.includes("quantum")) {
    return "In cybersecurity & quantum security, Kathambari built a 95%-accurate Random Forest + SMOTE Phishing Detection Chrome Extension (Flask API), a Decoy-State BB84 Quantum Key Distribution simulation in Qiskit with AES-256-CBC encrypted file transfer, completed CodeAlpha security internships (Scapy sniffer, OWASP PHP review), and earned a Distinction Diploma in Cyber Security Management.";
  }
  if (q.includes("education") || q.includes("college") || q.includes("degree") || q.includes("intern") || q.includes("berkeley") || q.includes("experience") || q.includes("certificate")) {
    return "Kathambari is pursuing an Integrated M.Tech in Computer Science & Engineering at Bharathidasan University (2021–2027, CGPA 8.1/10) and holds a Govt. of India MSME Technology Centre Diploma in Cyber Security Management (Cert. No. 220064, 2021–2022). Her verified experience includes Machine Learning Intern at Gradtwin Services (Apr–Jun 2026, “Par Excellence” rating + AURA project letter), Cybersecurity Intern at CodeAlpha (2024), and UC Berkeley Research Collaborator (2023, KoboToolbox encryption — signed letter from Prof. David I. Levine).";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("linkedin") || q.includes("hire") || q.includes("reach")) {
    return `You can reach Kathambari directly at ${PROFILE.email}, connect on LinkedIn (${PROFILE.linkedinUrl}), or browse all 20 repositories on GitHub (${PROFILE.githubUrl}). She is based in ${PROFILE.location} and open to remote, hybrid, and relocation roles.`;
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language")) {
    return "Her core stack spans Python, FastAPI, Flask, TypeScript, Next.js, React, SQL/SQLite, Java, and C/C++. On the AI/ML side: LangGraph, LangChain, Gemini API, PyTorch, TensorFlow, XGBoost, ChromaDB, BM25, ResNet-18/TCN, and Ollama. Security tools include OWASP Top 10, Scapy, Wireshark, Nmap, Burp Suite, and Qiskit.";
  }
  if (q.includes("summary") || q.includes("resume") || q.includes("profile") || q.includes("who") || q.includes("about")) {
    return `${PROFILE.name} is an AI Systems & Software Engineer pursuing an Integrated M.Tech CSE at Bharathidasan University (8.1/10 CGPA). With 20 public GitHub repositories, experience at Gradtwin Services, CodeAlpha, and a UC Berkeley research collaboration, she focuses on multi-agent AI, production backends, machine learning, and security engineering.`;
  }

  return "I can answer questions about Kathambari's verified projects (AIVA, ResearchScribe v3.0, TestPilot AI, AURA, Regime-Adaptive GRU, VivaForge, Phishing Extension, QKD BB84), experience, education, skills, or contact details. Try picking one of the suggested prompts!";
}

export default function AIPlayground() {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    {
      role: "ai",
      text: "Hi! I'm Kathambari's interactive portfolio assistant. Ask me about her projects, technical stack, experience, education, or how to get in touch.",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = answerQuery(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "ai", text: reply },
    ]);
    setInput("");
  };

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-pink-600">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Briefing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Ask About <span className="text-gradient">Kathambari</span>
          </h2>
          <p className="text-slate-600 leading-relaxed">
            In a hurry? Query a structured summary of verified projects, metrics, research studies, and qualifications straight from this portfolio&apos;s data layer.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="px-4 py-2 rounded-full glass-pill text-xs font-semibold text-slate-800 hover:text-indigo-700 hover:border-indigo-300 hover:-translate-y-0.5 transition-all text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="glass-card-strong rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[470px]">
            <div className="bg-gradient-to-r from-indigo-500/12 via-purple-500/12 to-pink-500/12 px-5 py-4 border-b border-white/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-md shadow-indigo-500/25">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900">Portfolio Assistant</div>
                  <div className="text-[11px] text-emerald-700 font-mono font-semibold">
                    ● Grounded in verified repo data
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold text-indigo-700 uppercase px-2.5 py-1 rounded-full bg-white/75 border border-indigo-100">
                Instant
              </span>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-5 space-y-4 flex flex-col"
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`flex gap-3 max-w-[88%] ${
                    msg.role === "user" ? "self-end flex-row-reverse" : "self-start"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-indigo-500 to-pink-500 text-white shadow-sm"
                        : "bg-white/90 text-indigo-600 border border-indigo-100 shadow-sm"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="w-3.5 h-3.5" />
                    ) : (
                      <Bot className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-sm"
                        : "bg-white/80 border border-white/95 text-slate-800 rounded-tl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3.5 bg-white/55 border-t border-white/80 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about AIVA, TestPilot, skills, education..."
                className="flex-1 bg-white/90 border border-indigo-100 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="btn-vibrant px-4 rounded-xl disabled:opacity-40 disabled:hover:transform-none flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
