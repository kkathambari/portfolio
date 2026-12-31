export type ProjectCategory =
  | "Multi-Agent AI"
  | "Machine Learning"
  | "Cybersecurity"
  | "Full-Stack & Systems"
  | "Quantum & Research";

export type ProjectStatus = "Active" | "Live" | "Completed" | "Research";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectSummary {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  year: string;
  repoName: string;
  githubUrl: string;
  liveUrl?: string;
  language: string;
  accentColor: string;
  summary: string;
  techStack: string[];
  metrics: ProjectMetric[];
  certificate?: {
    label: string;
    title: string;
    issuer: string;
    date: string;
    url: string;
  };
}

// Ordered to lead with AI/ML flagship systems: AIVA, TestPilot AI, ResearchScribe v3.0
export const PROJECT_SUMMARIES: ProjectSummary[] = [
  {
    slug: "aiva",
    title: "AIVA",
    subtitle: "Adaptive Multi-Agent Viva Assessment Framework",
    category: "Multi-Agent AI",
    status: "Active",
    featured: true,
    year: "2026",
    repoName: "AIVA",
    githubUrl: "https://github.com/kkathambari/AIVA",
    language: "Python / TypeScript",
    accentColor: "#3b82f6",
    summary:
      "Research-oriented oral examination platform combining LangGraph multi-agent routing, Hybrid RAG (BM25 + ChromaDB + RRF), dynamic Knowledge Graphs, and a DQN reinforcement learning difficulty controller.",
    techStack: [
      "Python",
      "FastAPI",
      "Next.js 16",
      "React 19",
      "LangGraph",
      "Gemini API",
      "ChromaDB",
      "BM25",
      "NetworkX",
      "PyVis",
      "Stable-Baselines3",
      "XGBoost",
    ],
    metrics: [
      { label: "DQN Training Steps", value: "15,000" },
      { label: "RRF Rank Constant", value: "k = 60" },
      { label: "Benchmark Suites", value: "E1 – E6" },
      { label: "Examiner Personas", value: "4 Agents" },
    ],
  },
  {
    slug: "testpilot",
    title: "TestPilot AI",
    subtitle: "Local-First AI Website & API QA Workstation",
    category: "Full-Stack & Systems",
    status: "Active",
    featured: true,
    year: "2026",
    repoName: "testpilot",
    githubUrl: "https://github.com/kkathambari/testpilot",
    language: "Python",
    accentColor: "#10b981",
    summary:
      "Security-hardened, loopback-only QA workstation for deterministic Playwright browser inspection, HTTPX API testing, OpenAPI/Postman sync, and optional local Ollama test drafting.",
    techStack: [
      "Python",
      "FastAPI",
      "Playwright",
      "HTTPX",
      "SQLAlchemy",
      "Alembic",
      "SQLite",
      "Streamlit",
      "Docker Compose",
      "Pytest",
      "Mypy",
      "Ruff",
    ],
    metrics: [
      { label: "Offline Test Suite", value: "93 Passed" },
      { label: "Code Coverage", value: "90%" },
      { label: "Mypy Errors", value: "0 / 75 files" },
      { label: "Blind Holdout F1", value: "93.0%" },
    ],
  },
  {
    slug: "research-scribe",
    title: "ResearchScribe v3.0",
    subtitle: "Evidence-Grounded GitHub-to-Research-Paper Platform",
    category: "Multi-Agent AI",
    status: "Active",
    featured: true,
    year: "2026",
    repoName: "Research_Scribe",
    githubUrl: "https://github.com/kkathambari/Research_Scribe",
    language: "Python",
    accentColor: "#8b5cf6",
    summary:
      "Transforms software repositories and raw experimental logs into evidence-grounded, citation-verified manuscripts formatted for IEEE, ACM, NeurIPS, ICLR, CVPR, Springer, and Elsevier venues.",
    techStack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Ollama (Local LLM)",
      "Semantic Scholar API",
      "OpenAlex / Crossref",
      "arXiv API",
      "AST Analysis",
      "LaTeX",
      "Pytest",
    ],
    metrics: [
      { label: "SRS Requirements", value: "28 FRs" },
      { label: "Automated Tests", value: "76 Passed" },
      { label: "Venue Profiles", value: "7 Formats" },
      { label: "Cloud Data Egress", value: "Zero (Local)" },
    ],
  },
  {
    slug: "rs-regime-gru",
    title: "Regime-Adaptive GRU",
    subtitle: "Temporal Attention Research for Financial Time Series",
    category: "Quantum & Research",
    status: "Research",
    featured: true,
    year: "2026",
    repoName: "RS",
    githubUrl: "https://github.com/kkathambari/RS",
    language: "Python",
    accentColor: "#f59e0b",
    summary:
      "Audited 5-model ablation framework testing whether GMM-derived market regime probabilities improve GRU temporal attention, risk-adjusted returns, and downside protection across AAPL and MSFT.",
    techStack: [
      "Python",
      "TensorFlow 2.x",
      "GRU",
      "Attention Mechanisms",
      "GMM Regime Detection",
      "XGBoost / ARIMA",
      "Streamlit",
      "Statistical Testing",
    ],
    metrics: [
      { label: "AAPL Sharpe (Model E)", value: "0.437" },
      { label: "AAPL Max Drawdown", value: "−10.34%" },
      { label: "MSFT Return (Model E)", value: "+35.06%" },
      { label: "MSFT Sharpe (Model E)", value: "1.099" },
    ],
  },
  {
    slug: "aura",
    title: "AURA",
    subtitle: "Privacy-First Autism Behavioral Screening System",
    category: "Machine Learning",
    status: "Active",
    featured: true,
    year: "2026",
    repoName: "AURA",
    githubUrl: "https://github.com/kkathambari/AURA",
    language: "Python",
    accentColor: "#06b6d4",
    summary:
      "Offline, edge-AI computer vision framework built during my Gradtwin Services ML Internship (Apr–Jun 2026), combining ResNet-18, TCN, and FFT rhythmicity checks to screen repetitive motor behaviors.",
    techStack: [
      "Python",
      "PyTorch",
      "OpenCV",
      "ResNet-18",
      "TCN",
      "FFT Signal Processing",
      "CustomTkinter",
      "NumPy",
    ],
    metrics: [
      { label: "Inference Mode", value: "100% Offline" },
      { label: "Validation Layers", value: "5 Filters" },
      { label: "Backbone", value: "ResNet-18 + TCN" },
      { label: "Report Exports", value: "PDF & HTML" },
    ],
    certificate: {
      label: "Completion Letter",
      title: "Project Completion Letter — AURA (Spatial-temporal Deep Learning)",
      issuer: "Gradtwin Services (OPC) Private Limited, Chennai",
      date: "18 July 2026",
      url: "/certificates/gradtwin-aura-project.pdf",
    },
  },
  {
    slug: "vivaforge",
    title: "VivaForge",
    subtitle: "Memory-Optimized Serverless RAG Viva Tutor",
    category: "Multi-Agent AI",
    status: "Live",
    featured: true,
    year: "2026",
    repoName: "VivaForge",
    githubUrl: "https://github.com/kkathambari/VivaForge",
    liveUrl: "https://vivaforge.onrender.com/",
    language: "Python",
    accentColor: "#c084fc",
    summary:
      "Lightweight RAG chatbot deployed on Render that helps students prepare for project vivas via dual Learn & Test modes powered by in-memory BM25 retrieval and Gemini 2.5 Flash.",
    techStack: [
      "Python",
      "Streamlit",
      "Google Gemini 2.5 Flash",
      "LangChain",
      "BM25",
      "PyPDF2",
      "python-docx",
      "Render",
    ],
    metrics: [
      { label: "Deployment", value: "Live (Render)" },
      { label: "Retrieval", value: "In-Memory BM25" },
      { label: "LLM", value: "Gemini 2.5 Flash" },
      { label: "Modes", value: "Learn & Test" },
    ],
  },
  {
    slug: "devbuddy",
    title: "DevBuddy (Forge AI)",
    subtitle: "Cross-Platform AI Coding Companion & Desktop Pet",
    category: "Full-Stack & Systems",
    status: "Completed",
    featured: false,
    year: "2026",
    repoName: "Buddy",
    githubUrl: "https://github.com/kkathambari/Buddy",
    language: "Python",
    accentColor: "#6366f1",
    summary:
      "Clean-architecture cross-platform coding companion syncing a Tkinter desktop pet, Kivy Android app, and React web dashboard over a FastAPI REST + WebSocket backend with SHA-256 Soul Seed pairing.",
    techStack: [
      "Python",
      "FastAPI",
      "WebSockets",
      "React / Vite",
      "Tkinter",
      "Kivy",
      "SQLite / Firebase",
      "Semantic Memory",
      "SpeechRecognition",
    ],
    metrics: [
      { label: "Client Platforms", value: "3 (Web/Desk/Mob)" },
      { label: "Automated Tests", value: "54 Tests" },
      { label: "Sync Protocol", value: "REST + WS" },
      { label: "Pairing", value: "SHA-256 Seed" },
    ],
  },
  {
    slug: "digital-twin",
    title: "Digital Twin — Solar Energy",
    subtitle: "10-Year Weather Data & GRU Forecasting Dashboard",
    category: "Machine Learning",
    status: "Completed",
    featured: false,
    year: "2025",
    repoName: "digital_twin",
    githubUrl: "https://github.com/kkathambari/digital_twin",
    language: "Python",
    accentColor: "#eab308",
    summary:
      "Digital twin platform forecasting solar energy generation from 10 years of hourly Trichy weather telemetry fetched via the Open-Meteo API using a GRU + Attention deep learning model.",
    techStack: ["Python", "PyTorch", "GRU + Attention", "Pandas", "Open-Meteo API", "Time-Series"],
    metrics: [
      { label: "Weather History", value: "10 Years Hourly" },
      { label: "Core Model", value: "GRU + Attention" },
      { label: "Data Source", value: "Open-Meteo API" },
      { label: "Location", value: "Trichy, India" },
    ],
  },
  {
    slug: "phishing-detection",
    title: "Phishing Detection Extension",
    subtitle: "ML-Powered Chrome Extension & Flask REST API",
    category: "Cybersecurity",
    status: "Completed",
    featured: false,
    year: "2025",
    repoName: "phishing-detection-extension",
    githubUrl: "https://github.com/kkathambari/phishing-detection-extension",
    language: "Python",
    accentColor: "#ef4444",
    summary:
      "End-to-end phishing URL classifier combining 20+ handcrafted URL features, SMOTE balancing, Random Forest (95% accuracy), a Flask REST API, and a real-time Chrome extension.",
    techStack: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "SMOTE",
      "Flask",
      "JavaScript",
      "Chrome Extension",
      "HTML/CSS",
    ],
    metrics: [
      { label: "Accuracy", value: "95%" },
      { label: "Engineered Features", value: "20+" },
      { label: "Algorithm", value: "Random Forest" },
      { label: "Test Coverage", value: "Model/API/FE" },
    ],
  },
  {
    slug: "qkd-bb84",
    title: "Quantum-Resilient File Transfer",
    subtitle: "Decoy-State BB84 QKD Simulation with Qiskit & AES-256",
    category: "Quantum & Research",
    status: "Completed",
    featured: false,
    year: "2026",
    repoName: "quantum-key-distribution-qiskit",
    githubUrl: "https://github.com/kkathambari/quantum-key-distribution-qiskit",
    language: "Python",
    accentColor: "#38bdf8",
    summary:
      "Interactive Qiskit simulation of Decoy-State BB84 quantum key distribution with QBER eavesdropper detection, AES-256-CBC encrypted file transfer, and BB84/B92/E91 protocol comparisons.",
    techStack: ["Python", "Qiskit", "PyCryptodome", "AES-256-CBC", "HMAC", "Streamlit", "NumPy"],
    metrics: [
      { label: "Protocols", value: "BB84 / B92 / E91" },
      { label: "Encryption", value: "AES-256-CBC" },
      { label: "QBER Threshold", value: "~11%" },
      { label: "Hardware", value: "IBM Quantum Ready" },
    ],
  },
  {
    slug: "healthcare-chatbot",
    title: "Health Information Chatbot",
    subtitle: "Hybrid NLP & Deep Learning Assistant with Safety Rules",
    category: "Machine Learning",
    status: "Completed",
    featured: false,
    year: "2026",
    repoName: "health_care_chatbot",
    githubUrl: "https://github.com/kkathambari/health_care_chatbot",
    language: "Python",
    accentColor: "#14b8a6",
    summary:
      "Hybrid conversational health assistant pairing NLTK preprocessing and Keras deep learning intent classification with strict emergency rule-based guardrails and a Streamlit UI.",
    techStack: ["Python", "TensorFlow / Keras", "NLTK", "Scikit-learn", "Streamlit"],
    metrics: [
      { label: "Intents", value: "15 Curated" },
      { label: "Confidence Gate", value: "70%" },
      { label: "Interfaces", value: "CLI + Streamlit" },
      { label: "Safety Layer", value: "Emergency Rules" },
    ],
  },
];

export const FEATURED_PROJECT_SUMMARIES = PROJECT_SUMMARIES.filter((p) => p.featured);
