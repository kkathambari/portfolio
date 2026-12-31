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
  certificate?: {
    label: string;
    title: string;
    issuer: string;
    date: string;
    url: string;
  };
  tableData?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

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
    venue: "UC Berkeley — Haas School of Business (Prof. David I. Levine)",
    status: "Field Collaboration",
    domain: "Applied Cryptography • Data Privacy",
    summary:
      "Assisted Prof. David I. Levine's research team in configuring encryption on KoboToolbox for field enumerator data collection, protecting sensitive personal data in compliance with research ethics protocols.",
    keyFindings: [
      "Enabled reliable end-to-end encryption for field research survey submissions.",
      "Documented in an official UC Berkeley letter of appreciation signed August 9, 2023.",
    ],
    certificate: {
      label: "UC Berkeley Letter",
      title: "Letter of Appreciation — KoboToolbox Encryption Collaboration",
      issuer: "Prof. David I. Levine, Haas School of Business, UC Berkeley",
      date: "August 9, 2023",
      url: "/certificates/uc-berkeley-kobotoolbox.pdf",
    },
    citationKey: "kathambari2023kobo",
    bibtex: `@misc{kathambari2023kobo,
  title={End-to-End Encryption for Secure Data Collection on KoboToolbox},
  author={Kathambari Kathirvel},
  year={2023},
  note={Remote Research Collaboration with Prof. David I. Levine, Haas School of Business, UC Berkeley}
}`,
  },
];
