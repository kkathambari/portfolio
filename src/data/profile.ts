export interface CertificateLink {
  label: string;
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "Internship" | "Research" | "Education";
  summary: string;
  highlights: string[];
  certificates?: CertificateLink[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  grade: string;
  details: string[];
  certificates?: CertificateLink[];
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
    period: "Apr 2026 – Jun 2026",
    role: "Machine Learning Intern",
    organization: "Gradtwin Services (OPC) Pvt. Ltd.",
    location: "Chennai, India",
    type: "Internship",
    summary:
      "Completed an onsite/applied Machine Learning internship recognized with a “Par Excellence” performance rating, delivering the AURA spatial-temporal deep learning screening system.",
    highlights: [
      "Engineered AURA — “AI-Powered Early Screening of Autism-associated Motor Stereotyped Behaviors Using Spatial-temporal Deep Learning” (ResNet-18 + TCN + FFT).",
      "Certified by Gradtwin Services HR (18 July 2026) with both an Internship Experience Certificate and Project Completion Letter.",
    ],
    certificates: [
      {
        label: "Internship Certificate",
        title: "Internship Experience Certificate — Machine Learning Domain",
        issuer: "Gradtwin Services (OPC) Private Limited, Chennai",
        date: "18 July 2026",
        url: "/certificates/gradtwin-ml-internship.pdf",
      },
      {
        label: "AURA Project Letter",
        title: "Project Completion Letter — AURA (Spatial-temporal Deep Learning)",
        issuer: "Gradtwin Services (OPC) Private Limited, Chennai",
        date: "18 July 2026",
        url: "/certificates/gradtwin-aura-project.pdf",
      },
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
    organization: "UC Berkeley — Haas School of Business",
    location: "Remote",
    type: "Research",
    summary:
      "Assisted Prof. David I. Levine's research team in deploying encryption workflows on KoboToolbox to protect sensitive personal data during field enumeration.",
    highlights: [
      "Configured and validated end-to-end encryption on KoboToolbox for enumerator data collection.",
      "Recognized in an official UC Berkeley letter (Aug 9, 2023) signed by Eugene E. and Catherine M. Trefethen Professor David I. Levine.",
    ],
    certificates: [
      {
        label: "UC Berkeley Letter",
        title: "Letter of Appreciation — KoboToolbox Encryption Collaboration",
        issuer: "Prof. David I. Levine, Haas School of Business, UC Berkeley",
        date: "August 9, 2023",
        url: "/certificates/uc-berkeley-kobotoolbox.pdf",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2021 – 2027",
    degree: "Integrated M.Tech in Computer Science & Engineering",
    institution: "Bharathidasan University",
    location: "Tiruchirappalli, Tamil Nadu, India",
    grade: "CGPA: 8.1 / 10",
    details: [
      "Specialization in Artificial Intelligence, Machine Learning, and Cybersecurity.",
      "Core coursework: Information Security, Computer Networks, Data Structures & Algorithms, Operating Systems.",
      "Research-driven capstone and engineering portfolio spanning multi-agent AI, CV, time-series forecasting, and QKD.",
    ],
  },
  {
    period: "Aug 2021 – Mar 2022",
    degree: "Diploma in Cyber Security Management (8 Months)",
    institution: "MSME Technology Centre (Govt. of India) • NACS Hyderabad",
    location: "Manikonda, Hyderabad, India",
    grade: "Cert. No. 220064",
    details: [
      "Certificate of Assessment issued 18 Oct 2022 by MSME Technology Centre (Indo German Tool Room, Indore), Ministry of MSME, Govt. of India.",
      "Conducted by Bharat Seva Skill Development Centre at National Academy of Cyber Security, Hyderabad.",
    ],
    certificates: [
      {
        label: "View Diploma Certificate",
        title: "Diploma in Cyber Security Management — Certificate of Assessment",
        issuer: "MSME Technology Centre (IGTR, Indore), Govt. of India",
        date: "18 Oct 2022 • Cert. No. 220064",
        url: "/certificates/msme-cyber-security-diploma.webp",
      },
    ],
  },
];

export const LINKEDIN_ABOUT_COPY = `AI/ML Engineer | Final-Year Integrated M.Tech CSE @ Bharathidasan University (CGPA: 8.1/10) | Multi-Agent AI, Hybrid RAG, Applied ML & Research Systems

I build adaptive AI/ML systems backed by reproducible benchmarks, clean Python architectures, and security-first engineering.

Flagship Work:
• AIVA — Adaptive Multi-Agent Viva Assessment Framework (LangGraph, Hybrid RAG: BM25 + ChromaDB + RRF, Knowledge Graphs, 15k-step DQN RL, FastAPI & Next.js)
• TestPilot AI — Local-first AI website & API QA workstation with Playwright, HTTPX, OpenAPI sync, RAM-only auth state & safety rails (93 passing tests, 90% coverage, 0 mypy errors)
• ResearchScribe v3.0 — Evidence-grounded GitHub-to-Research-Paper & PaperOrchestra multi-agent pipeline with citation verification and LaTeX export (76 automated tests)
• AURA — Privacy-first offline computer vision screening system (ResNet-18 + TCN + FFT) completed during my Gradtwin Services ML Internship
• Regime-Adaptive GRU — Audited 5-model financial time-series ablation across AAPL & MSFT (+35.06% return, 1.099 Sharpe on MSFT)
• VivaForge — Live serverless BM25 RAG viva tutor deployed on Render (Gemini 2.5 Flash)

Verified Experience & Credentials:
• Machine Learning Intern — Gradtwin Services, Chennai (Apr – Jun 2026, “Par Excellence” rating + AURA project letter)
• Research Collaborator — UC Berkeley Haas School of Business (2023, KoboToolbox encryption; letter signed by Prof. David I. Levine)
• Cybersecurity Intern — CodeAlpha (2024)
• Diploma in Cyber Security Management — MSME Technology Centre, Govt. of India / NACS Hyderabad (Cert. No. 220064, 2022)

Open to AI/ML Engineer, Applied AI, LLM Systems, and Research Engineering roles.
Portfolio: ${SITE_URL} | GitHub: https://github.com/kkathambari | Email: kkathambari@gmail.com`;
