export interface GitHubRepoSnapshot {
  name: string;
  description: string;
  language: string | null;
  url: string;
  homepage?: string | null;
  updatedAt: string;
  sizeKB: number;
  category: string;
}

// Verified snapshot from GitHub REST API (used as instant fallback / SSR-friendly baseline)
export const GITHUB_REPOS_SNAPSHOT: GitHubRepoSnapshot[] = [
  {
    name: "health_care_chatbot",
    description: "Hybrid NLP + Keras deep learning health assistant with emergency safety rules and Streamlit UI.",
    language: "Python",
    url: "https://github.com/kkathambari/health_care_chatbot",
    updatedAt: "2026-12-30",
    sizeKB: 726,
    category: "AI & ML",
  },
  {
    name: "testpilot",
    description: "Local-first AI-assisted website & API QA workstation (93 passing tests, 90% coverage, 0 mypy errors).",
    language: "Python",
    url: "https://github.com/kkathambari/testpilot",
    updatedAt: "2026-12-27",
    sizeKB: 587,
    category: "Systems & QA",
  },
  {
    name: "AIVA",
    description: "Adaptive Multi-Agent Viva Assessment Framework: LangGraph, Hybrid RAG, Knowledge Graphs & DQN RL.",
    language: "Python",
    url: "https://github.com/kkathambari/AIVA",
    updatedAt: "2026-11-09",
    sizeKB: 829,
    category: "Multi-Agent AI",
  },
  {
    name: "Research_Scribe",
    description: "ResearchScribe v3.0: Evidence-grounded GitHub-to-Research-Paper & PaperOrchestra multi-agent system.",
    language: "Python",
    url: "https://github.com/kkathambari/Research_Scribe",
    updatedAt: "2026-10-17",
    sizeKB: 561,
    category: "Multi-Agent AI",
  },
  {
    name: "RS",
    description: "Regime-Adaptive GRU Temporal Attention for financial time-series forecasting (5-model ablation).",
    language: "Python",
    url: "https://github.com/kkathambari/RS",
    updatedAt: "2026-10-06",
    sizeKB: 466,
    category: "Research",
  },
  {
    name: "Buddy",
    description: "DevBuddy (Forge AI): Cross-platform AI coding companion across Tkinter, Kivy Android, and React.",
    language: "Python",
    url: "https://github.com/kkathambari/Buddy",
    updatedAt: "2026-09-18",
    sizeKB: 52979,
    category: "Full-Stack",
  },
  {
    name: "AURA",
    description: "Privacy-first spatial-temporal autism behavioral screening system using ResNet-18, TCN & FFT.",
    language: "Python",
    url: "https://github.com/kkathambari/AURA",
    updatedAt: "2026-07-06",
    sizeKB: 4344,
    category: "Computer Vision",
  },
  {
    name: "Forge-AI",
    description: "Modular cognitive AI core architecture with event bus, memory engines, SDK, and multi-interface design.",
    language: "Python",
    url: "https://github.com/kkathambari/Forge-AI",
    updatedAt: "2026-06-19",
    sizeKB: 44056,
    category: "Multi-Agent AI",
  },
  {
    name: "VivaForge",
    description: "Memory-optimized serverless BM25 RAG viva tutor powered by Gemini 2.5 Flash, live on Render.",
    language: "Python",
    url: "https://github.com/kkathambari/VivaForge",
    homepage: "https://vivaforge.onrender.com/",
    updatedAt: "2026-06-12",
    sizeKB: 23,
    category: "Live App",
  },
  {
    name: "quantum-key-distribution-qiskit",
    description: "Decoy-State BB84 QKD simulation in Qiskit with AES-256-CBC encrypted file transfer and protocol plots.",
    language: "Python",
    url: "https://github.com/kkathambari/quantum-key-distribution-qiskit",
    updatedAt: "2026-04-22",
    sizeKB: 1909,
    category: "Quantum & Security",
  },
  {
    name: "digital_twin",
    description: "Solar energy forecasting digital twin built on 10 years of Trichy hourly Open-Meteo data + GRU.",
    language: "Python",
    url: "https://github.com/kkathambari/digital_twin",
    updatedAt: "2025-09-21",
    sizeKB: 1861,
    category: "AI & ML",
  },
  {
    name: "phishing-detection-extension",
    description: "Random Forest + SMOTE phishing URL detector (95% accuracy) served via Flask API & Chrome Extension.",
    language: "Python",
    url: "https://github.com/kkathambari/phishing-detection-extension",
    updatedAt: "2025-05-13",
    sizeKB: 20789,
    category: "Cybersecurity",
  },
  {
    name: "CodeAlpha_Secure_Coding_Review",
    description: "OWASP Top 10 secure code review identifying SQLi and XSS vulnerabilities in PHP applications.",
    language: "PHP",
    url: "https://github.com/kkathambari/CodeAlpha_Secure_Coding_Review",
    updatedAt: "2024-02-11",
    sizeKB: 6,
    category: "Cybersecurity",
  },
  {
    name: "CodeAlpha_Basic_Network_Sniffer",
    description: "Python network packet sniffer built with Scapy during the CodeAlpha cybersecurity internship.",
    language: "Python",
    url: "https://github.com/kkathambari/CodeAlpha_Basic_Network_Sniffer",
    updatedAt: "2024-02-11",
    sizeKB: 7,
    category: "Cybersecurity",
  },
  {
    name: "CodeAlpha_Phishing_Awareness_Training",
    description: "Phishing awareness and social engineering mitigation training module (CodeAlpha internship).",
    language: null,
    url: "https://github.com/kkathambari/CodeAlpha_Phishing_Awareness_Training",
    updatedAt: "2024-02-11",
    sizeKB: 1911,
    category: "Cybersecurity",
  },
  {
    name: "kkathambari.github.io",
    description: "Personal static portfolio site hosted on GitHub Pages.",
    language: "HTML",
    url: "https://github.com/kkathambari/kkathambari.github.io",
    homepage: "https://kkathambari.github.io/",
    updatedAt: "2026-04-09",
    sizeKB: 89,
    category: "Web",
  },
];

export const REPO_LANGUAGE_BREAKDOWN = [
  { name: "Python", count: 14, color: "#4f46e5" },
  { name: "HTML", count: 2, color: "#ec4899" },
  { name: "TypeScript", count: 1, color: "#06b6d4" },
  { name: "PHP", count: 1, color: "#10b981" },
  { name: "Docs/Other", count: 2, color: "#f59e0b" },
];
