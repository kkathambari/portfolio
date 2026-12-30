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

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const SITE_URL = "https://kathambari-portfolio.vercel.app";

export const PROFILE = {
  name: "Kathambari Kathirvel",
  shortName: "Kathambari K",
  brand: "Kathambari",
  role: "AI/ML Engineer",
  headline: "Building adaptive multi-agent AI systems, rigorous ML pipelines, and research-grade software.",
  subheadline:
    "Final-year Integrated M.Tech CSE candidate at Bharathidasan University focused on AI/ML Engineering—shipping multi-agent RAG platforms, evidence-grounded research automation, and privacy-first computer vision.",
  availability: "Open to AI/ML Engineer & Applied Research Roles",
  location: "Thanjavur, Tamil Nadu, India",
  workMode: "Open to Remote, Hybrid & Relocation",
  email: "kkathambari@gmail.com",
  phone: "+91 63804 47223",
  siteUrl: SITE_URL,
  githubUsername: "kkathambari",
  githubUrl: "https://github.com/kkathambari",
  linkedinUrl: "https://www.linkedin.com/in/kathambari-kathirvel",
  legacySiteUrl: "https://kkathambari.github.io/",
  avatarPath: "/kathambari-profile.webp",
  bio: "AI/ML Engineer and final-year Integrated M.Tech Computer Science & Engineering student at Bharathidasan University (CGPA: 8.1/10). I design and evaluate multi-agent AI platforms, hybrid RAG systems with knowledge graphs and reinforcement learning, evidence-grounded research tools, and security-conscious ML pipelines—backed by hands-on internships and a remote UC Berkeley research collaboration.",
  quote: "Building intelligent AI systems that reason, adapt, and hold up under rigorous evaluation.",
  targetRoles: [
    "AI / ML Engineer",
    "Applied AI Engineer",
    "LLM / Agentic Systems Engineer",
    "Backend & ML Systems Engineer",
    "Research Engineer",
  ],
  stats: [
    { label: "Flagship AI Systems", value: "6+" },
    { label: "Public Repositories", value: "20" },
    { label: "Research Studies", value: "5" },
    { label: "CGPA (M.Tech CSE)", value: "8.1/10" },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI, Multi-Agent & ML",
    description:
      "Designing adaptive reasoning workflows, hybrid retrieval engines, deep learning models, and explainable ML pipelines.",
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
    title: "Backend, APIs & Evaluation",
    description:
      "Building typed, tested REST and WebSocket services, data pipelines, and reproducible benchmark harnesses.",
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
      "Pytest & Mypy",
      "Open-Meteo API",
      "Semantic Scholar API",
    ],
  },
  {
    id: "frontend-systems",
    title: "Full-Stack & Systems",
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
    title: "Security & Quantum ML",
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

export const LINKEDIN_ABOUT_COPY = `AI/ML Engineer | Final-Year Integrated M.Tech CSE @ Bharathidasan University (CGPA: 8.1/10) | Multi-Agent AI, Hybrid RAG, Applied ML & Research Systems

I build adaptive AI/ML systems backed by reproducible benchmarks, clean Python architectures, and security-first engineering.

Flagship Work:
• AIVA — Adaptive Multi-Agent Viva Assessment Framework (LangGraph, Hybrid RAG: BM25 + ChromaDB + RRF, Knowledge Graphs, 15k-step DQN RL, FastAPI & Next.js)
• TestPilot AI — Local-first AI website & API QA workstation with Playwright, HTTPX, OpenAPI sync, RAM-only auth state & safety rails (93 passing tests, 90% coverage, 0 mypy errors)
• ResearchScribe v3.0 — Evidence-grounded GitHub-to-Research-Paper & PaperOrchestra multi-agent pipeline with citation verification and LaTeX export (76 automated tests)
• Regime-Adaptive GRU — Audited 5-model financial time-series ablation across AAPL & MSFT (+35.06% return, 1.099 Sharpe on MSFT)
• AURA — Privacy-first offline computer vision screening system (ResNet-18 + TCN + FFT rhythmicity verification)
• VivaForge — Live serverless BM25 RAG viva tutor deployed on Render (Gemini 2.5 Flash)

Experience & Research:
• Technical Intern (CodeNerds Program) — Gradtwin Services, Chennai (Apr 2026 – Present)
• Cybersecurity Intern — CodeAlpha (2024)
• Research Collaborator — UC Berkeley (Remote, 2023) — End-to-end encryption for KoboToolbox

Open to AI/ML Engineer, Applied AI, LLM Systems, and Research Engineering roles.
Portfolio: ${SITE_URL} | GitHub: https://github.com/kkathambari | Email: kkathambari@gmail.com`;
