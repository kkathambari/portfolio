import { PROJECT_SUMMARIES, type ProjectSummary } from "./projects-summary";

export interface ProjectArchitectureStep {
  id: string;
  label: string;
  detail: string;
}

export interface ProjectDetailContent {
  heroGradient: string;
  problem: string;
  solution: string;
  highlights: string[];
  architectureSteps: ProjectArchitectureStep[];
  impact: string;
  roadmap: string[];
  hasChart?: "ablation";
}

export interface ProjectDetail extends ProjectSummary, ProjectDetailContent {}

const PROJECT_DETAIL_MAP: Record<string, ProjectDetailContent> = {
  aiva: {
    heroGradient: "from-blue-950 via-indigo-950/70 to-black",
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
  testpilot: {
    heroGradient: "from-emerald-950 via-teal-950/60 to-black",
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
  "research-scribe": {
    heroGradient: "from-violet-950 via-purple-950/60 to-black",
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
  "rs-regime-gru": {
    heroGradient: "from-amber-950 via-orange-950/60 to-black",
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
  aura: {
    heroGradient: "from-cyan-950 via-sky-950/60 to-black",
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
  vivaforge: {
    heroGradient: "from-fuchsia-950 via-purple-950/60 to-black",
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
  devbuddy: {
    heroGradient: "from-indigo-950 via-slate-900 to-black",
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
  "digital-twin": {
    heroGradient: "from-yellow-950 via-amber-950/50 to-black",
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
  },
  "phishing-detection": {
    heroGradient: "from-red-950 via-rose-950/50 to-black",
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
  "qkd-bb84": {
    heroGradient: "from-sky-950 via-blue-950/50 to-black",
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
  "healthcare-chatbot": {
    heroGradient: "from-teal-950 via-emerald-950/40 to-black",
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
};

export function getProjectDetail(slug: string): {
  project: ProjectDetail | null;
  prevProject: { slug: string; title: string } | null;
  nextProject: { slug: string; title: string } | null;
} {
  const index = PROJECT_SUMMARIES.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { project: null, prevProject: null, nextProject: null };
  }
  const summary = PROJECT_SUMMARIES[index];
  const detail = PROJECT_DETAIL_MAP[slug];
  if (!detail) {
    return { project: null, prevProject: null, nextProject: null };
  }
  return {
    project: { ...summary, ...detail },
    prevProject:
      index > 0
        ? { slug: PROJECT_SUMMARIES[index - 1].slug, title: PROJECT_SUMMARIES[index - 1].title }
        : null,
    nextProject:
      index < PROJECT_SUMMARIES.length - 1
        ? { slug: PROJECT_SUMMARIES[index + 1].slug, title: PROJECT_SUMMARIES[index + 1].title }
        : null,
  };
}
