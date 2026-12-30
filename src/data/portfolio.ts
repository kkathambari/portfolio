export interface ProjectArchitectureStep {
  id: string;
  label: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "Multi-Agent AI" | "Machine Learning" | "Cybersecurity" | "Full-Stack & Systems" | "Quantum & Research";
  status: "Active" | "Live" | "Completed" | "Research";
  featured: boolean;
  year: string;
  repoName: string;
  githubUrl: string;
  liveUrl?: string;
  language: string;
  heroGradient: string;
  accentColor: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  techStack: string[];
  metrics: ProjectMetric[];
  architectureSteps: ProjectArchitectureStep[];
  impact: string;
  roadmap: string[];
  hasResearchTable?: boolean;
  hasChart?: "solar" | "ablation" | "rag";
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "Internship" | "Research" | "Education";
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  grade: string;
  details: string[];
}

export interface ResearchItem {
  id: string;
  year: string;
  title: string;
  venue: string;
  status: "Manuscript Ready" | "Audited Study" | "Research Report" | "Simulation Study" | "Field Collaboration";
  domain: string;
  summary: string;
  keyFindings: string[];
  repoUrl?: string;
  citationKey: string;
  bibtex: string;
  tableData?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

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

export const PROFILE = {
  name: "Kathambari Kathirvel",
  shortName: "Kathambari K",
  brand: "Kathambari",
  role: "AI Systems & Software Engineer",
  headline: "Building intelligent AI systems, resilient backends, and security-first software.",
  subheadline:
    "Integrated M.Tech CSE candidate at Bharathidasan University specializing in Multi-Agent AI, Machine Learning, Backend Engineering, and Cybersecurity.",
  availability: "Open to Software Engineer, AI/ML & Backend Roles",
  location: "Thanjavur, Tamil Nadu, India",
  workMode: "Open to Remote, Hybrid & Relocation",
  email: "kkathambari@gmail.com",
  phone: "+91 63804 47223",
  githubUsername: "kkathambari",
  githubUrl: "https://github.com/kkathambari",
  linkedinUrl: "https://www.linkedin.com/in/kathambari-kathirvel",
  legacySiteUrl: "https://kkathambari.github.io/",
  avatarPath: "/kathambari-profile.jpg",
  bio: "I design and ship end-to-end intelligent software—from multi-agent RAG platforms with knowledge graphs and reinforcement learning, to privacy-first computer vision pipelines, local-first QA workstations, and ML-powered cybersecurity tools. Backed by an Integrated M.Tech in Computer Science & Engineering, hands-on internships, and an international UC Berkeley research collaboration.",
  quote: "Building intelligent software that learns, adapts, and creates real-world impact.",
  targetRoles: [
    "Software Engineer",
    "AI / ML Engineer",
    "Backend Engineer",
    "Data Analyst",
    "Security Engineer",
  ],
  stats: [
    { label: "Public Repositories", value: "20" },
    { label: "Flagship AI Systems", value: "6+" },
    { label: "Research Studies", value: "5" },
    { label: "CGPA (M.Tech CSE)", value: "8.1/10" },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI, Multi-Agent & ML",
    description:
      "Designing adaptive reasoning workflows, retrieval engines, deep learning models, and explainable ML pipelines.",
    skills: [
      "LangGraph",
      "LangChain",
      "Google Gemini API",
      "PyTorch",
      "TensorFlow / Keras",
      "XGBoost",
      "Scikit-Learn",
      "Stable-Baselines3 (DQN)",
      "GRU + Attention",
      "ResNet-18 & TCN",
      "ChromaDB",
      "BM25 & RRF",
      "Knowledge Graphs",
      "Ollama (Local LLMs)",
    ],
  },
  {
    id: "backend-data",
    title: "Backend, APIs & Data",
    description:
      "Building typed, tested REST and WebSocket services, data pipelines, and reproducible evaluation harnesses.",
    skills: [
      "Python",
      "FastAPI",
      "Flask",
      "REST APIs",
      "WebSockets",
      "SQL / SQLite",
      "SQLAlchemy",
      "Alembic",
      "Pandas & NumPy",
      "NetworkX & PyVis",
      "Power BI",
      "Open-Meteo API",
      "Semantic Scholar API",
    ],
  },
  {
    id: "frontend-systems",
    title: "Full-Stack & Languages",
    description:
      "Delivering responsive web interfaces, desktop utilities, browser extensions, and clean modular architectures.",
    skills: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Streamlit",
      "HTML5 & CSS3",
      "Java",
      "C / C++",
      "Chrome Extensions",
      "Playwright",
      "Docker",
      "Git & GitHub",
      "Render / Linux",
    ],
  },
  {
    id: "security-quantum",
    title: "Cybersecurity & Quantum",
    description:
      "Applying defensive engineering, OWASP security practices, cryptography, and quantum key distribution simulations.",
    skills: [
      "OWASP Top 10",
      "Scapy",
      "Kali Linux",
      "Wireshark",
      "Nmap",
      "Burp Suite",
      "Metasploit",
      "Secure Code Review",
      "AES-256-CBC & HMAC",
      "Qiskit (BB84 QKD)",
      "KoboToolbox Encryption",
      "SMOTE & Anomaly Detection",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Apr 2026 – Present",
    role: "Technical Intern (CodeNerds Program)",
    organization: "Gradtwin Services",
    location: "Chennai, India",
    type: "Internship",
    summary:
      "Participating in the CodeNerds Program with real-time, hands-on engineering exposure focused on practical problem solving and production readiness.",
    highlights: [
      "Contributing to real-time technical tasks emphasizing clean software engineering fundamentals and industry workflows.",
      "Strengthening end-to-end debugging, API development, and collaborative engineering execution.",
    ],
  },
  {
    period: "2024",
    role: "Cybersecurity Intern",
    organization: "CodeAlpha",
    location: "Remote",
    type: "Internship",
    summary:
      "Completed applied network security, phishing awareness, and secure coding review deliverables across three core repositories.",
    highlights: [
      "Built a Python network packet sniffer using Scapy to inspect and analyze live network traffic.",
      "Conducted OWASP Top 10 secure code reviews on PHP applications, identifying SQL injection and XSS vulnerabilities.",
      "Authored structured phishing awareness training materials covering social engineering vectors and mitigation.",
    ],
  },
  {
    period: "2023",
    role: "Research Collaborator",
    organization: "UC Berkeley",
    location: "Remote",
    type: "Research",
    summary:
      "Collaborated remotely with an international research team on cryptographic protection for sensitive field survey data.",
    highlights: [
      "Implemented end-to-end encryption workflows for secure data collection on KoboToolbox.",
      "Ensured safe storage and transmission of personal data aligned with international research ethics protocols.",
      "Delivered asynchronous technical collaboration across global time zones.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2021 – 2027",
    degree: "Integrated M.Tech in Computer Science & Engineering",
    institution: "Bharathidasan University",
    location: "Tamil Nadu, India",
    grade: "CGPA: 8.1 / 10",
    details: [
      "Specialization in Artificial Intelligence, Machine Learning, and Cybersecurity.",
      "Core coursework: Information Security, Computer Networks, Data Structures & Algorithms, Operating Systems.",
      "Research-driven capstone and engineering portfolio spanning multi-agent AI, CV, time-series forecasting, and QKD.",
    ],
  },
  {
    period: "2023",
    degree: "Diploma in Cyber Security Management",
    institution: "National Academy of Cyber Security",
    location: "India",
    grade: "Distinction",
    details: [
      "Covered Ethical Hacking, Cyber Law, Incident Response, and Information Security Management.",
      "Applied defensive security practices across network inspection, web app audits, and phishing prevention.",
    ],
  },
];

export const PROJECTS: Project[] = [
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
    heroGradient: "from-blue-950 via-indigo-950/70 to-black",
    accentColor: "#3b82f6",
    summary:
      "Research-oriented oral examination platform combining LangGraph multi-agent routing, Hybrid RAG (BM25 + ChromaDB + RRF), dynamic Knowledge Graphs, and a DQN reinforcement learning difficulty controller.",
    problem:
      "Static viva question banks fail to probe individual understanding of a student's actual project report, struggle to adapt question difficulty in real time, and cannot pinpoint specific conceptual weaknesses objectively.",
    solution:
      "AIVA parses uploaded PDF/DOCX reports, builds an interactive Knowledge Graph via Gemini + NetworkX/PyVis, indexes chunks with Hybrid RAG (ChromaDB + BM25 fused via RRF), and runs a LangGraph multi-agent panel paired with a pre-trained DQN agent that adapts difficulty across Levels 0–4.",
    highlights: [
      "Hybrid RAG fusing dense ChromaDB (`models/gemini-embedding-2`) and sparse BM25 via Reciprocal Rank Fusion (k = 60).",
      "Entity-relation Knowledge Graph extraction and interactive PyVis physics visualization with density/timing dissertation metrics.",
      "Custom Gymnasium environment with a DQN policy (`stable-baselines3`) trained for 15,000 steps for real-time adaptive difficulty.",
      "Explainable LangGraph routing across Professor, Industry Expert, Critic, and Examiner personas.",
      "Analytics suite with TF-IDF cosine concept coverage, XGBoost weakness classifier, and Logistic Regression pass predictor.",
      "Multimodal STT/TTS voice interaction with automatic Gemini Audio fallback for WebM/OGG streams.",
    ],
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
    architectureSteps: [
      {
        id: "ingest",
        label: "Document Parser & Hybrid RAG",
        detail:
          "Parses PDF/DOCX project reports and indexes chunks into ChromaDB dense vectors alongside sparse BM25, fused using Reciprocal Rank Fusion (k = 60).",
      },
      {
        id: "kg",
        label: "Knowledge Graph Builder",
        detail:
          "Extracts concepts, tools, and relations using Gemini into NetworkX and PyVis, logging density, node/edge counts, and extraction speed.",
      },
      {
        id: "router",
        label: "LangGraph Multi-Agent Panel",
        detail:
          "Routes student answers dynamically to Professor, Industry Expert, Critic, or Examiner personas based on technical keywords with turn balancing.",
      },
      {
        id: "rl",
        label: "DQN Adaptive Controller",
        detail:
          "A Gymnasium + Stable-Baselines3 Deep Q-Network adjusts question difficulty (Levels 0–4) dynamically in response to scored answers.",
      },
      {
        id: "analytics",
        label: "Weakness & Readiness Analytics",
        detail:
          "Computes semantic concept coverage (TF-IDF + cosine similarity), flags concept gaps via XGBoost, and estimates pass probability via Logistic Regression.",
      },
    ],
    impact:
      "Ships with deterministic offline E2E/unit test suites, 7 reproducible empirical benchmark experiments (E1–E6 + ablations), and a full academic manuscript in the repository.",
    roadmap: [
      "Expand automated evaluation benchmarks across multi-disciplinary project corpora.",
      "Deepen double-blind faculty rubric calibration studies.",
      "Package backend and Next.js dashboard for single-command cloud deployment.",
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
    heroGradient: "from-violet-950 via-purple-950/60 to-black",
    accentColor: "#8b5cf6",
    summary:
      "Transforms software repositories and raw experimental logs into evidence-grounded, citation-verified manuscripts formatted for IEEE, ACM, NeurIPS, ICLR, CVPR, Springer, and Elsevier venues.",
    problem:
      "Generic AI writing assistants frequently fabricate methodology details, invent metrics, and hallucinate citations when asked to draft academic manuscripts from high-level prompts.",
    solution:
      "ResearchScribe reconstructs architecture and experimental evidence directly from real repository ASTs, CSV/JSON/notebook results, and verified scholarly literature (Semantic Scholar, OpenAlex, Crossref, arXiv) before running its multi-agent PaperOrchestra drafting and AgentReview refinement pipeline.",
    highlights: [
      "28-requirement SRS v3.0 baseline spanning snapshot hashing, AST parsing, methodology extraction, and evidence-gap reporting.",
      "PaperOrchestra multi-agent pipeline: Outline Agent, Plotting & Visual Critic (SVG/PNG + booktabs), Hybrid Literature Agent, and AgentReview refinement with automatic rollback.",
      "5-state claim verification engine (`supported`, `partially_supported`, `contradicted`, `unverified`, `citation_missing`).",
      "Built-in venue profiles for ICLR 2025, CVPR 2025, NeurIPS 2025, IEEE, ACM, Springer Nature, and Elsevier.",
      "Multi-format export: template-preserved DOCX, PDF, standalone `.tex`, full LaTeX `.zip` bundle, Markdown, and BibTeX.",
      "Docker-free local Ollama deployment (`LLM_FALLBACK_PROVIDER=none`) backed by 76 automated pytest tests.",
    ],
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
    architectureSteps: [
      {
        id: "repo",
        label: "AST & Evidence Ingestion",
        detail:
          "Clones/snapshots target repository with SSRF protection, extracts AST code components, loss/hyperparameter records, and CSV/JSON/notebook metrics.",
      },
      {
        id: "lit",
        label: "Hybrid Literature Retrieval",
        detail:
          "Queries Semantic Scholar, OpenAlex, Crossref, and arXiv with temporal cutoff filtering, deduplication, and fuzzy title verification.",
      },
      {
        id: "orchestra",
        label: "PaperOrchestra Pipeline",
        detail:
          "Coordinates Outline Agent, SVG/PNG Plotting + Visual Critic, and LaTeX `booktabs` table synthesis from grounded evidence.",
      },
      {
        id: "review",
        label: "AgentReview & Rollback",
        detail:
          "Scores drafts across 5 peer-review dimensions and refines iteratively while rolling back automatically if review scores regress.",
      },
      {
        id: "export",
        label: "Compliance & Export",
        detail:
          "Audits venue requirements and exports template-preserved DOCX, PDF, BibTeX, `.tex`, and full compilable LaTeX `.zip` bundles.",
      },
    ],
    impact:
      "Demonstrates end-to-end engineering rigor around provenance, SSRF safety, citation integrity, local-first privacy, and multi-agent workflow orchestration.",
    roadmap: [
      "Expand automated journal template extraction for custom LaTeX `.cls` archives.",
      "Add collaborative multi-author review diffs and live Overleaf export integration.",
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
    heroGradient: "from-emerald-950 via-teal-950/60 to-black",
    accentColor: "#10b981",
    summary:
      "Security-hardened, loopback-only QA workstation for deterministic Playwright browser inspection, HTTPX API testing, OpenAPI/Postman sync, and optional local Ollama test drafting.",
    problem:
      "Modern QA automation tools often upload sensitive staging cookies, API specs, and screenshots to external clouds while lacking deterministic safety rails around redirects and production targets.",
    solution:
      "TestPilot AI runs strictly on `127.0.0.1` with per-install bearer auth, RAM-only staging auth state (zero secrets on disk), pre-DNS redirect aborts, SHA-256 hash-bound single-use approvals, compositor-level screenshot masking, and full deterministic offline execution.",
    highlights: [
      "93/93 offline regression tests passing with 90% coverage (7,170 statements), clean `ruff`, and 0 `mypy` errors across 75 source files.",
      "Corrected frozen benchmark: 26 TP, 0 FP, 0 FN, 8 TN (100% P/R/F1); Blind holdout: 97.1% Precision / 93.0% F1 across 54 unseen scenarios.",
      "30-minute persistent-browser soak test (172 cycles): Chromium peak 213.4 MB → 0.0 MB cleanly on close; RSS slope −0.577 MB/cycle.",
      "In-memory staging auth state store (configurable TTL) guaranteeing zero cookies/tokens ever touch SQLite, logs, or exports.",
      "Static OpenAPI 3.x / Swagger 2.0 & Postman one-click idempotent sync preserving user-authored assertions.",
      "Docker Compose + GitHub Codespaces devcontainer configuration with loopback-only ports.",
    ],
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
    architectureSteps: [
      {
        id: "policy",
        label: "Safety & Policy Layer",
        detail:
          "Enforces loopback-only binding, bearer auth, non-prod allowlist, secret redaction, formula-injection escaping, and emergency browser cleanup.",
      },
      {
        id: "api",
        label: "Domain-Split FastAPI Core",
        detail:
          "Modular `/api/v1` routers for projects, QA cases, browser sessions, inspections, API lab, reporting, and supervised agents.",
      },
      {
        id: "runners",
        label: "Playwright & HTTPX Runners",
        detail:
          "Executes persistent browser sessions with pre-DNS redirect aborts, compositor screenshot masking, and RAM-only `storage_state`.",
      },
      {
        id: "inspect",
        label: "Deterministic Inspection Engine",
        detail:
          "Checks text anomalies, UI clipping/alignment, visual diffs, input validation matrices, and API response assertions.",
      },
      {
        id: "ui",
        label: "15-Page Streamlit Workstation",
        detail:
          "Grouped multipage UI covering Setup & Design, Execution & Inspection, API & Reporting, and Supervised Agent diagnostics.",
      },
    ],
    impact:
      "Demonstrates production-grade software engineering discipline: strict typing, 90% coverage, soak testing, transparent negative reporting on experimental local LLM drafting (7/30 usable with `qwen2.5:1.5b`), and security-by-default design.",
    roadmap: [
      "Evaluate stronger quantized local models for test-case drafting against the NFR-07 80% usability target.",
      "Extend OpenAPI sync workflows with contract-drift diff reporting.",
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
    heroGradient: "from-cyan-950 via-sky-950/60 to-black",
    accentColor: "#06b6d4",
    summary:
      "Offline, edge-AI computer vision framework combining ResNet-18 spatial extraction, Temporal Convolutional Networks (TCN), and FFT rhythmicity verification to screen repetitive motor behaviors.",
    problem:
      "Early screening for Autism-Associated Motor Stereotyped Behaviors (MSBs) relies heavily on subjective manual observation, while uploading videos of children to cloud AI services introduces severe privacy concerns.",
    solution:
      "AURA performs 100% local, offline spatial-temporal video inference with multi-stage false positive prevention (human detection, screen-recording filter, motion energy, and FFT periodicity checks) and generates structured PDF/HTML screening reports for specialist consultation.",
    highlights: [
      "Spatial-temporal pipeline pairing ResNet-18 frame feature extraction with a Temporal Convolutional Network (TCN) and sliding-window cumulative voting.",
      "5-layer false positive prevention: Haar Cascades + HOG human detector, screen-recording detector, motion energy analysis, FFT rhythmicity verification, and temporal confidence gating.",
      "100% offline edge inference — zero internet requirement and zero video uploads.",
      "Unified CustomTkinter launcher (parent view) and integrated clinician expert dashboard with multi-threaded processing.",
      "Automated PDF and HTML screening report export with confidence scores and timestamped analysis.",
    ],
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
    architectureSteps: [
      {
        id: "frames",
        label: "Video Preprocessing",
        detail:
          "Extracts and normalizes frames in a background worker thread so the parent/clinician UI remains responsive.",
      },
      {
        id: "filter",
        label: "False Positive Prevention",
        detail:
          "Runs Haar/HOG human detection, screen-recording filtering, and motion-energy checks prior to deep inference.",
      },
      {
        id: "spatial",
        label: "ResNet-18 Spatial Encoder",
        detail:
          "Extracts high-level spatial representations from validated video frames.",
      },
      {
        id: "temporal",
        label: "TCN + FFT Verification",
        detail:
          "Models temporal sequences across sliding clips and verifies repetitive periodicity using Fast Fourier Transform analysis.",
      },
      {
        id: "report",
        label: "Automated Clinical Report",
        detail:
          "Aggregates cumulative voting verdicts into timestamped PDF and HTML screening aids for healthcare professionals.",
      },
    ],
    impact:
      "Provides an objective, privacy-preserving preliminary screening aid designed strictly to assist parents and clinicians—never replacing formal diagnosis.",
    roadmap: [
      "Expand validation datasets across diverse lighting and home environments.",
      "Add pose-estimation keypoint fusion for interpretability.",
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
    heroGradient: "from-amber-950 via-orange-950/60 to-black",
    accentColor: "#f59e0b",
    summary:
      "Audited 5-model ablation framework testing whether GMM-derived market regime probabilities improve GRU temporal attention, risk-adjusted returns, and downside protection across AAPL and MSFT.",
    problem:
      "Standard neural attention scores temporal states using internal recurrence alone while ignoring macroeconomic regime shifts (bull, bear, sideways, high volatility), often leading to severe drawdowns and lookahead leakage in naive studies.",
    solution:
      "Conditions temporal attention scoring directly on backward-looking GMM regime probabilities under a strict zero-leakage protocol, 3-seed evaluation, Newey–West/HLN Diebold–Mariano tests, 3-fold expanding walk-forward validation, and 5-bps transaction-cost-adjusted backtesting.",
    highlights: [
      "Causal 5-model ablation: Vanilla GRU (A), Standard Attention (B), Enhanced Static Attention (C), Regime-Feature Control (D), and Proposed Regime-Adaptive Attention (E).",
      "AAPL 5-bps backtest: Model E achieved +11.83% return, 0.437 Sharpe, and −10.34% max drawdown (vs. −23.50% Buy & Hold and −6.24% for control Model D).",
      "MSFT replication: Model E delivered +35.06% return and 1.099 Sharpe (exceeding Buy & Hold at 1.038) with −11.26% max drawdown (vs. −19.65% Buy & Hold).",
      "Diebold–Mariano tests (Newey–West + HLN): Model E significantly lowers return forecast error vs. Vanilla GRU on both AAPL (DM = −6.19, p < 0.0001) and MSFT (DM = −5.08, p < 0.0001).",
      "Honest scientific reporting acknowledging where Standard Attention slightly edges out Model E on MSFT.",
    ],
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
    architectureSteps: [
      {
        id: "data",
        label: "Zero-Leakage Data Pipeline",
        detail:
          "Enforces chronological train/val/test splits with train-only scalers and strictly backward-looking feature extraction (no bfill).",
      },
      {
        id: "regime",
        label: "GMM Regime Detector",
        detail:
          "Identifies BULL, BEAR, SIDEWAYS, and HIGH_VOLATILITY posterior probabilities sampled strictly at decision time t.",
      },
      {
        id: "attn",
        label: "Regime-Adaptive Attention",
        detail:
          "Refines hidden states via secondary GRU and modulates attention logits using regime posteriors r_t.",
      },
      {
        id: "stats",
        label: "Diebold–Mariano & Walk-Forward",
        detail:
          "Validates across 3 seeds, 3 expanding folds, and pairwise HLN-corrected Newey–West hypothesis tests.",
      },
      {
        id: "bt",
        label: "5-bps Causal Backtesting",
        detail:
          "Simulates transaction-cost-adjusted trading policies comparing cumulative return, Sharpe, drawdown, and win rate.",
      },
    ],
    impact:
      "Demonstrates publication-grade quantitative rigor: strict anti-leakage controls, multi-seed reproducibility, statistical hypothesis testing, and transparent cross-asset validation.",
    roadmap: [
      "Extend replication across diversified indices, commodities, and bond ETFs.",
      "Benchmark dynamic regime-aware position sizing against fixed thresholds.",
    ],
    hasChart: "ablation",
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
    heroGradient: "from-fuchsia-950 via-purple-950/60 to-black",
    accentColor: "#c084fc",
    summary:
      "Lightweight RAG chatbot deployed on Render that helps students prepare for project vivas via dual Learn & Test modes powered by in-memory BM25 retrieval and Gemini 2.5 Flash.",
    problem:
      "Heavy vector databases and local embedding models regularly trigger Out-Of-Memory (OOM) crashes on free-tier cloud platforms like Render.",
    solution:
      "Bypasses heavy vector stores entirely using a fast, memory-safe BM25 keyword retriever paired with `PyPDF2`/`python-docx` parsing and Google Gemini 2.5 Flash for grounded tutoring, viva questioning, and readiness scoring.",
    highlights: [
      "Dual Learn Mode (grounded document Q&A tutor) and Test Mode (simulated examiner with follow-up questioning).",
      "Zero-OOM serverless RAG using lightweight in-memory `rank_bm25` with a 10 MB upload cap.",
      "Configurable Examiner Roles (Teacher, External Examiner, Industry Interviewer) and Difficulty (Easy to Expert).",
      "End-of-session Readiness Report scoring relevance, technical depth, completeness, and confidence.",
      "Live cloud deployment on Render web services.",
    ],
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
    architectureSteps: [
      {
        id: "upload",
        label: "Bounded Document Upload",
        detail: "Accepts PDF/DOCX reports up to 10 MB via Streamlit server configuration.",
      },
      {
        id: "parse",
        label: "Memory-Safe Parsing & Chunking",
        detail: "Extracts text via PyPDF2/python-docx and splits chunks with LangChain.",
      },
      {
        id: "bm25",
        label: "In-Memory BM25 Index",
        detail: "Retrieves statistically relevant passages with near-zero RAM overhead.",
      },
      {
        id: "gemini",
        label: "Gemini 2.5 Flash Synthesis",
        detail: "Generates grounded tutor answers, adaptive examiner questions, and readiness evaluations.",
      },
    ],
    impact:
      "Served as the deployed precursor to AIVA, proving cost-effective RAG delivery on constrained cloud infrastructure.",
    roadmap: [
      "Add downloadable PDF readiness reports.",
      "Support session export and study-streak tracking.",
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
    heroGradient: "from-indigo-950 via-slate-900 to-black",
    accentColor: "#6366f1",
    summary:
      "Clean-architecture cross-platform coding companion syncing a Tkinter desktop pet, Kivy Android app, and React web dashboard over a FastAPI REST + WebSocket backend with SHA-256 Soul Seed pairing.",
    problem:
      "Developer assistants rarely bridge ambient desktop context, mobile companionship, and persistent memory across devices cleanly.",
    solution:
      "Separates a cognitive reasoning core (intent classifier, attention scorer, working & semantic memory) and shared Forge SDK behind a FastAPI server, synchronizing three client platforms with cryptographic 3-word Soul Seed pairing.",
    highlights: [
      "Multi-client ecosystem: Tkinter Desktop Pet (physics, drag-and-drop PDFs, voice), Kivy Android App (Buildozer APK), and Vite/React analytics dashboard.",
      "Background activity monitor + struggle detector (tracks high backspace/delete ratios and idle pauses without uploading code).",
      "Soul Sync device pairing using a 3-word seed hashed with SHA-256 into a synced `companion_id` over WebSockets.",
      "Event-bus driven modular architecture with a 54-test automated verification suite.",
    ],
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
    architectureSteps: [
      {
        id: "clients",
        label: "Multi-Platform Clients",
        detail: "Tkinter desktop pet, Kivy Android mobile app, and Vite/React web companion dashboard.",
      },
      {
        id: "sdk",
        label: "Forge SDK & FastAPI Sync",
        detail: "Shared networking wrapper talking to FastAPI REST and WebSocket endpoints for real-time state sync.",
      },
      {
        id: "brain",
        label: "Cognitive Core",
        detail: "Intent classification, attention keyword weighting, working/semantic memory retrieval, and capability handlers.",
      },
      {
        id: "storage",
        label: "Persistence Layer",
        detail: "Abstracted repositories supporting SQLite and Firebase sync providers.",
      },
    ],
    impact:
      "Showcases clean architecture, cross-platform engineering, event-driven design, and cryptographic device pairing.",
    roadmap: [
      "Publish signed Android APK builds via CI.",
      "Add IDE extension integration for inline debugging nudges.",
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
    heroGradient: "from-yellow-950 via-amber-950/50 to-black",
    accentColor: "#eab308",
    summary:
      "Digital twin platform forecasting solar energy generation from 10 years of hourly Trichy weather telemetry fetched via the Open-Meteo API using a GRU + Attention deep learning model.",
    problem:
      "Solar output fluctuates sharply with local irradiance, temperature, and cloud patterns, complicating grid planning and renewable utilization.",
    solution:
      "Built an end-to-end data cleaning pipeline on 10 years of hourly weather data, trained a GRU + Attention forecasting model with comparative ML baselines, and shipped an interactive actual-vs-predicted dashboard.",
    highlights: [
      "Processed 10 years of hourly weather data for Tiruchirappalli (Trichy) via the Open-Meteo API.",
      "Engineered a GRU + Attention time-series architecture outperforming baseline LSTM by capturing long-range dependencies.",
      "Built data cleaning scripts handling missing values and outliers plus full comparative ML evaluation.",
      "Interactive `dashboard.py` visualizing actual vs. predicted solar output.",
    ],
    techStack: ["Python", "PyTorch", "GRU + Attention", "Pandas", "Open-Meteo API", "Time-Series"],
    metrics: [
      { label: "Weather History", value: "10 Years Hourly" },
      { label: "Core Model", value: "GRU + Attention" },
      { label: "Data Source", value: "Open-Meteo API" },
      { label: "Location", value: "Trichy, India" },
    ],
    architectureSteps: [
      {
        id: "ingest",
        label: "Open-Meteo 10-Yr Ingestion",
        detail: "Collects hourly historical irradiance and weather features for Trichy.",
      },
      {
        id: "clean",
        label: "Cleaning & Feature Pipeline",
        detail: "Handles missing values, outliers, normalization, and rolling temporal windows (`cleaning.py`).",
      },
      {
        id: "model",
        label: "GRU + Attention & Baselines",
        detail: "Trains and benchmarks sequence forecasting models (`algorithms.py`, `main.py`).",
      },
      {
        id: "dash",
        label: "Interactive Dashboard",
        detail: "Compares actual vs. predicted generation interactively (`dashboard.py`).",
      },
    ],
    impact:
      "Delivered a complete reproducible forecasting pipeline and digital twin visualization across a decade of real regional climate data.",
    roadmap: [
      "Integrate live hourly API inference for real-time day-ahead forecasts.",
      "Add probabilistic confidence bands around predicted energy output.",
    ],
    hasChart: "solar",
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
    heroGradient: "from-red-950 via-rose-950/50 to-black",
    accentColor: "#ef4444",
    summary:
      "End-to-end phishing URL classifier combining 20+ handcrafted URL features, SMOTE balancing, Random Forest (95% accuracy), a Flask REST API, and a real-time Chrome extension.",
    problem:
      "Phishing links bypass human scrutiny and rotate faster than static blocklists can update.",
    solution:
      "Engineered lexical and structural URL feature extraction, trained a balanced Random Forest classifier on the UCI Phishing Websites Dataset with 95% accuracy, served it through Flask, and wrapped it in a lightweight browser extension popup.",
    highlights: [
      "Achieved 95% classification accuracy with Random Forest + SMOTE class balancing on the UCI Phishing Websites Dataset.",
      "Extracted 20+ handcrafted URL features with reusable `feature_extraction.py` and `url_classifier.py` modules.",
      "Exposed inference via a Flask REST API consumed directly by a Manifest Chrome extension popup.",
      "Includes automated unit test suite (`test_model.py`, `test_api.py`, `test_feature_extraction.py`) and EDA scripts.",
    ],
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
    architectureSteps: [
      {
        id: "ext",
        label: "Chrome Extension UI",
        detail: "Captures active browser URL and sends classification requests from the popup UI.",
      },
      {
        id: "api",
        label: "Flask REST API",
        detail: "Validates incoming URLs, invokes feature extraction, and returns prediction scores.",
      },
      {
        id: "fe",
        label: "Feature Extraction",
        detail: "Computes 20+ handcrafted lexical and structural phishing indicators.",
      },
      {
        id: "rf",
        label: "SMOTE + Random Forest",
        detail: "Loads the cross-validated serialized model to classify benign vs. phishing URLs.",
      },
    ],
    impact:
      "Turned academic phishing ML research into a working, testable browser security utility.",
    roadmap: [
      "Containerize the Flask inference backend for public extension testing.",
      "Add real-time warning banners before page navigation.",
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
    heroGradient: "from-sky-950 via-blue-950/50 to-black",
    accentColor: "#38bdf8",
    summary:
      "Interactive Qiskit simulation of Decoy-State BB84 quantum key distribution with QBER eavesdropper detection, AES-256-CBC encrypted file transfer, and BB84/B92/E91 protocol comparisons.",
    problem:
      "Classical asymmetric key exchange faces future harvest-now-decrypt-later threats from quantum computing, while learning QKD protocols purely theoretically obscures noise and eavesdropping effects.",
    solution:
      "Simulates Alice–Bob quantum channels in Qiskit with configurable Eve interception, finite-key QBER checks, derived AES-256-CBC + HMAC encryption of files, and standalone research plots comparing BB84, B92, and E91 over fiber distance.",
    highlights: [
      "End-to-end Streamlit demo transferring encrypted text, images, and PDFs using keys derived via simulated Decoy-State BB84.",
      "QBER analysis validating that eavesdropping pushes error rates past the ~11% security threshold.",
      "Comparative scripts benchmarking BB84, B92, and E91 key rates across fiber attenuation distances.",
      "Real-hardware extensible scripts targeting IBM Quantum backends and noisy simulators.",
    ],
    techStack: ["Python", "Qiskit", "PyCryptodome", "AES-256-CBC", "HMAC", "Streamlit", "NumPy"],
    metrics: [
      { label: "Protocols", value: "BB84 / B92 / E91" },
      { label: "Encryption", value: "AES-256-CBC" },
      { label: "QBER Threshold", value: "~11%" },
      { label: "Hardware", value: "IBM Quantum Ready" },
    ],
    architectureSteps: [
      {
        id: "alice",
        label: "Decoy-State BB84 Preparation",
        detail: "Encodes randomized bits and bases with adjustable pulse counts and decoy states.",
      },
      {
        id: "channel",
        label: "Quantum Channel & Eve",
        detail: "Simulates fiber attenuation and configurable intercept-resend eavesdropping.",
      },
      {
        id: "qber",
        label: "QBER Verification",
        detail: "Reconciles bases, measures quantum bit error rate, and aborts compromised exchanges.",
      },
      {
        id: "aes",
        label: "AES-256 + HMAC Transfer",
        detail: "Derives a classical session key to encrypt and authenticate transferred files securely.",
      },
    ],
    impact:
      "Bridges quantum information theory, applied classical cryptography, and interactive simulation tooling.",
    roadmap: [
      "Benchmark additional IBM Quantum hardware topologies under shot-scaling sweeps.",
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
    heroGradient: "from-teal-950 via-emerald-950/40 to-black",
    accentColor: "#14b8a6",
    summary:
      "Hybrid conversational health assistant pairing NLTK preprocessing and Keras deep learning intent classification with strict emergency rule-based guardrails and a Streamlit UI.",
    problem:
      "Purely generative or unconstrained health chatbots risk confident misinformation or missing urgent emergency symptoms.",
    solution:
      "Combines rule-based emergency triage and medical disclaimers with a confidence-gated (70% threshold) neural intent classifier trained across 15 curated wellness and symptom intents.",
    highlights: [
      "NLTK tokenization, lemmatization, and question-preserving stop-word removal pipeline.",
      "Regularized TensorFlow/Keras neural classifier with dropout, early stopping, and 70% confidence fallback gating.",
      "Rule-based emergency keyword overrides (e.g., chest pain) and automatic medical disclaimers.",
      "Both CLI and Streamlit web interfaces with chat history, example prompts, and confidence display.",
    ],
    techStack: ["Python", "TensorFlow / Keras", "NLTK", "Scikit-learn", "Streamlit"],
    metrics: [
      { label: "Intents", value: "15 Curated" },
      { label: "Confidence Gate", value: "70%" },
      { label: "Interfaces", value: "CLI + Streamlit" },
      { label: "Safety Layer", value: "Emergency Rules" },
    ],
    architectureSteps: [
      {
        id: "nlp",
        label: "NLTK Preprocessor",
        detail: "Tokenizes, lemmatizes, and removes stop words while retaining key question words.",
      },
      {
        id: "safety",
        label: "Emergency Rule Layer",
        detail: "Intercepts urgent symptom keywords with deterministic safety guidance before model inference.",
      },
      {
        id: "dl",
        label: "Keras Intent Classifier",
        detail: "Dense network (128 → 64 → 32) with dropout and early stopping scoring 15 health intents.",
      },
      {
        id: "ui",
        label: "Streamlit & CLI Interfaces",
        detail: "Displays responses, confidence scores, health tips, and automatic disclaimers.",
      },
    ],
    impact:
      "Demonstrates responsible AI design through confidence thresholding, fallback handling, and deterministic safety rules.",
    roadmap: [
      "Expand curated intent taxonomy and multilingual query support.",
    ],
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: "aiva-paper",
    year: "2026",
    title: "AIVA: Adaptive Multi-Agent Viva Assessment Framework",
    venue: "Full Manuscript & Empirical Benchmark Suite (GitHub)",
    status: "Manuscript Ready",
    domain: "Multi-Agent AI • Hybrid RAG • Reinforcement Learning",
    summary:
      "Investigates combining Knowledge-Graph-guided question selection (UCS), a DQN adaptive difficulty controller, explainable LangGraph multi-agent routing, and Hybrid RAG (BM25 + ChromaDB + RRF) for automated technical oral examinations.",
    keyFindings: [
      "Implements 7 reproducible benchmark scripts (E1–E6 + component ablations) covering question selection, DQN vs. rule-based difficulty, routing diversity, RAG Recall@k/MRR/nDCG, KG factuality, and rubric agreement.",
      "Includes deterministic offline unit/integration suites and automated artifact-consistency validation gates.",
      "Pairs semantic concept coverage (TF-IDF + cosine) with XGBoost weakness prediction and Logistic Regression pass estimation.",
    ],
    repoUrl: "https://github.com/kkathambari/AIVA",
    citationKey: "kathambari2026aiva",
    bibtex: `@misc{kathambari2026aiva,
  title={AIVA: Adaptive Multi-Agent Viva Assessment Framework},
  author={Kathambari Kathirvel},
  year={2026},
  howpublished={\\url{https://github.com/kkathambari/AIVA}}
}`,
  },
  {
    id: "rs-regime-paper",
    year: "2026",
    title: "Regime-Adaptive GRU Temporal Attention for Financial Time-Series Forecasting",
    venue: "Audited Empirical Study (AAPL & MSFT Benchmarks)",
    status: "Audited Study",
    domain: "Deep Learning • Time-Series • Econometrics",
    summary:
      "Causal 5-model ablation evaluating whether backward-looking GMM market-regime probabilities improve temporal attention scoring, statistical forecast accuracy, and 5-bps transaction-cost-adjusted trading decisions across non-stationary regimes.",
    keyFindings: [
      "On AAPL (seed 2024, 5-bps costs), Proposed Model E achieved +11.83% cumulative return, 0.437 Sharpe, and −10.34% max drawdown vs. −23.50% Buy & Hold and −6.24% for the direct regime-feature control (Model D).",
      "On MSFT replication, Model E achieved +35.06% return and 1.099 Sharpe (above Buy & Hold at 1.038) with −11.26% max drawdown vs. −19.65% Buy & Hold.",
      "Newey–West + HLN Diebold–Mariano tests confirm statistically significantly lower return MSE than Vanilla GRU on both AAPL (DM = −6.1946, p < 0.0001) and MSFT (DM = −5.0757, p < 0.0001).",
    ],
    repoUrl: "https://github.com/kkathambari/RS",
    citationKey: "kathambari2026regime",
    bibtex: `@misc{kathambari2026regime,
  title={Regime-Adaptive GRU Temporal Attention for Financial Time-Series Forecasting},
  author={Kathambari Kathirvel},
  year={2026},
  howpublished={\\url{https://github.com/kkathambari/RS}}
}`,
    tableData: {
      caption: "5-bps Transaction-Cost-Adjusted Backtesting (Seed 2024 — Audited Repo Results)",
      headers: ["Dataset / Model", "Cum. Return", "Sharpe", "Max Drawdown", "Win Rate"],
      rows: [
        ["AAPL • Vanilla GRU (A)", "+10.28%", "0.425", "−8.50%", "50.77%"],
        ["AAPL • Regime Feature (D)", "−6.24%", "−0.247", "−15.97%", "50.00%"],
        ["AAPL • Proposed Model E", "+11.83%", "0.437", "−10.34%", "53.93%"],
        ["AAPL • Buy & Hold", "+21.89%", "0.622", "−23.50%", "—"],
        ["MSFT • Vanilla GRU (A)", "−10.88%", "−1.078", "−17.73%", "45.45%"],
        ["MSFT • Proposed Model E", "+35.06%", "1.099", "−11.26%", "48.02%"],
        ["MSFT • Buy & Hold", "+44.41%", "1.038", "−19.65%", "—"],
      ],
    },
  },
  {
    id: "qkd-study",
    year: "2026",
    title: "Decoy-State BB84, B92 & E91 Quantum Key Distribution Analysis",
    venue: "Simulation Study (Qiskit & IBM Quantum Scripts)",
    status: "Simulation Study",
    domain: "Quantum Cryptography • Post-Quantum Security",
    summary:
      "Analyzes Quantum Bit Error Rate (QBER), finite-key effects, fiber attenuation, and eavesdropper detection across BB84, B92, and E91 quantum key distribution protocols integrated with classical AES-256-CBC file transfer.",
    keyFindings: [
      "Demonstrates how intercept-resend eavesdropping pushes QBER beyond the ~11% theoretical security threshold.",
      "Includes comparative distance-scaling plots (`protocol_comparison.py`, `research_distance_plot.py`) and hardware-extensible scripts.",
    ],
    repoUrl: "https://github.com/kkathambari/quantum-key-distribution-qiskit",
    citationKey: "kathambari2026qkd",
    bibtex: `@misc{kathambari2026qkd,
  title={Quantum-Resilient Secure File Transfer: Decoy-State BB84 Simulation},
  author={Kathambari Kathirvel},
  year={2026},
  howpublished={\\url{https://github.com/kkathambari/quantum-key-distribution-qiskit}}
}`,
  },
  {
    id: "phishing-study",
    year: "2023 – 2025",
    title: "Phishing URL Detection: Feature Engineering & Ensemble Comparison",
    venue: "Academic ML Study & Deployed Chrome Extension",
    status: "Research Report",
    domain: "Cybersecurity • Supervised ML",
    summary:
      "Comparative evaluation of lexical, host-based, and content-based URL features across SVM, Decision Tree, and Random Forest classifiers with SMOTE class balancing on the UCI Phishing Websites Dataset.",
    keyFindings: [
      "Achieved 95% classification accuracy with Random Forest + SMOTE across 20+ handcrafted URL features.",
      "Translated research findings into a tested Flask REST API and real-time Chrome extension.",
    ],
    repoUrl: "https://github.com/kkathambari/phishing-detection-extension",
    citationKey: "kathambari2025phishing",
    bibtex: `@misc{kathambari2025phishing,
  title={Phishing Detection System using Machine Learning},
  author={Kathambari Kathirvel},
  year={2025},
  howpublished={\\url{https://github.com/kkathambari/phishing-detection-extension}}
}`,
  },
  {
    id: "kobo-berkeley",
    year: "2023",
    title: "End-to-End Encryption for Field Survey Research (KoboToolbox)",
    venue: "UC Berkeley Remote Research Collaboration",
    status: "Field Collaboration",
    domain: "Applied Cryptography • Data Privacy",
    summary:
      "Implemented end-to-end encryption workflows for sensitive data collection on KoboToolbox, supporting personal data compliance and research ethics protocols across an international team.",
    keyFindings: [
      "Secured survey data both in transit and at rest for field research workflows.",
      "Delivered asynchronous remote engineering aligned with international privacy standards.",
    ],
    citationKey: "kathambari2023kobo",
    bibtex: `@misc{kathambari2023kobo,
  title={End-to-End Encryption for Secure Data Collection on KoboToolbox},
  author={Kathambari Kathirvel},
  year={2023},
  note={Remote Research Collaboration, UC Berkeley}
}`,
  },
];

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

export const LINKEDIN_ABOUT_COPY = `AI Systems & Software Engineer | Integrated M.Tech CSE @ Bharathidasan University (CGPA: 8.1/10) | Multi-Agent AI, Backend Engineering, ML & Cybersecurity

I build intelligent, production-minded software that solves real-world problems—combining strong Python/backend fundamentals with modern AI systems, reproducible evaluation, and security-first engineering.

Selected Work:
• AIVA — Adaptive Multi-Agent Viva Assessment Framework (LangGraph, Hybrid RAG: BM25 + ChromaDB + RRF, Knowledge Graphs, DQN RL, FastAPI & Next.js)
• ResearchScribe v3.0 — Evidence-grounded GitHub-to-Paper & PaperOrchestra multi-agent pipeline with citation verification and LaTeX export (76 automated tests)
• TestPilot AI — Local-first website & API QA workstation with Playwright, HTTPX, OpenAPI sync, RAM-only auth state & strict safety rails (93 passing tests, 90% coverage, 0 mypy errors)
• AURA — Privacy-first offline computer vision screening system (ResNet-18 + TCN + FFT rhythmicity verification)
• Regime-Adaptive GRU — Audited 5-model financial time-series ablation across AAPL & MSFT (+35.06% return, 1.099 Sharpe on MSFT)
• VivaForge — Live serverless BM25 RAG viva tutor deployed on Render (Gemini 2.5 Flash)
• Phishing Detection Extension — Random Forest + SMOTE Chrome Extension (95% accuracy) & Flask REST API

Experience:
• Technical Intern (CodeNerds Program) — Gradtwin Services, Chennai (Apr 2026 – Present)
• Cybersecurity Intern — CodeAlpha (2024)
• Research Collaborator — UC Berkeley (Remote, 2023) — End-to-end encryption for KoboToolbox

Open to Software Engineer, Backend Engineer, AI/ML Engineer, Data Analyst, and Security Engineer opportunities.
Portfolio & Resume: https://github.com/kkathambari | Email: kkathambari@gmail.com`;

export const REPO_LANGUAGE_BREAKDOWN = [
  { name: "Python", count: 14, color: "#3b82f6" },
  { name: "HTML", count: 2, color: "#f59e0b" },
  { name: "TypeScript", count: 1, color: "#8b5cf6" },
  { name: "PHP", count: 1, color: "#10b981" },
  { name: "Docs/Other", count: 2, color: "#64748b" },
];
