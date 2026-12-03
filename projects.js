/*
 * Site data. Edit this file to update the portfolio; main.js renders it.
 * Source of truth for content: ROADMAP.md (sections 2, 5, 6).
 *
 * Conventions
 * - An empty string ("") means "not ready yet". Public view hides it;
 *   ?preview shows it as a dashed "missing" chip.
 * - Only list link keys that apply to a project. A key that is absent is
 *   not expected and never shows as missing.
 * - Pending files follow the naming convention in ROADMAP section 4:
 *     image    -> images/projects/<id>.png
 *     report   -> files/reports/<id>.pdf
 *     notebook -> files/notebooks/<id>.html
 *
 * Project fields
 *   track:  sports | finance | dlcv | experiments
 *   status: ready (card) | wip (card with an "In progress" badge, after ready
 *           cards) | next ("Building next" line) | later | archived (hidden)
 *   featured: reserved for a future Featured section; currently not rendered,
 *           so a featured project still shows as a normal card in its track.
 *   badge:  Live tool | Report | Notebook | Prototype | Code
 */

const PROFILE = {
  name: "Hung-Yi (Steven) Tsai",
  email: "hy.steven.tsai@gmail.com",
  linkedin: "https://www.linkedin.com/in/hysteventsai/",
  github: "https://github.com/Stevey8",
  resume: "", // TODO: upload resume.pdf (web version, no phone number), then set to "resume.pdf"
};

const TRACKS = [
  { id: "sports", title: "Sports analytics" },
  { id: "finance", title: "Finance and quant" },
  { id: "dlcv", title: "Deep learning and computer vision" },
];

// Newest first. One line per role plus skill chips; no description sentences.
const EXPERIENCE = [
  {
    role: "Operations Engineering Intern",
    org: "Prep Baseball",
    location: "Remote (U.S.)",
    dates: "May 2026 to Aug 2026",
    skills: [
      "SQL (AWS Athena, PostgreSQL)",
      "Data pipelines",
      "Data quality checks",
      "Python automation",
      "Code review",
      "AI-assisted development",
    ],
  },
  {
    role: "Player and Coach Liaison",
    org: "TSG Hawks (CPBL)",
    location: "Kaohsiung, Taiwan",
    dates: "Feb 2026 to Mar 2026",
    skills: [
      "English–Mandarin communication",
      "Rapsodo data collection",
      "Translating technical feedback",
      "Cross-cultural teamwork",
    ],
  },
  {
    role: "Basketball Instructor",
    org: "UBC Active Kids",
    location: "Vancouver, BC",
    dates: "Sep 2021 to Apr 2023",
    skills: ["Leading groups of up to 20", "Program design", "Parent communication", "Conflict resolution"],
  },
  {
    role: "Teaching Assistant and Material Translator",
    org: "CodingBar (Airabbi Inc.)",
    location: "Taipei, Taiwan",
    dates: "May 2020 to Aug 2020",
    skills: [
      "Teaching programming fundamentals",
      "Python curriculum translation (Mandarin → English)",
      "Explaining technical ideas simply",
    ],
  },
];

const EDUCATION = [
  { school: "University of Toronto", degree: "Master of Information", dates: "2024 to 2026" },
  { school: "University of British Columbia", degree: "Bachelor of Kinesiology", dates: "2019 to 2024" },
];

const PROJECTS = [
  // ---------------------------------------------------------------- Sports
  {
    id: "mlb-player-lookup",
    title: "MLB Player Lookup Tool",
    track: "sports",
    status: "ready",
    featured: false, // no Featured section for now; see ROADMAP decision log
    badge: "Live tool",
    date: "Nov 2026",
    summary:
      "Player lookup on the MLB Stats API that turns up to 10 minutes of manual Statcast and API cross-referencing into a single query with name disambiguation, served via CLI, web UI, and JSON API.",
    tags: ["Docker", "Render", "pytest", "GitHub Actions CI", "Umami analytics"],
    note: "Free hosting: the demo may take about 30 seconds to wake up on first load.",
    image: "", // TODO: upload screenshot to images/projects/mlb-player-lookup.png
    links: {
      demo: "https://mlb-player-lookup.onrender.com",
      code: "https://github.com/Stevey8/mlb-player-lookup",
    },
  },
  {
    id: "ml-mlb",
    title: "ML-MLB: Win/Loss Prediction of an MLB Game",
    track: "sports",
    status: "ready",
    featured: false,
    badge: "Report",
    date: "Nov 2024",
    team: true,
    summary:
      "Built modeling-ready datasets from 2014 to 2024 Statcast pitch data (7M+ pitches) and MLB API game data (20k+ games); compared logistic regression, SVM-RBF, XGBoost, and a neural network, improving accuracy over prior literature.",
    tags: ["Statcast", "MLB API", "Logistic regression", "SVM", "XGBoost", "Neural network"],
    image: "", // TODO (optional): add a result figure at images/projects/ml-mlb.png
    links: {
      code: "https://github.com/Stevey8/ML-MLB-Win-Loss-Prediction",
      report: "", // TODO: upload files/reports/ml-mlb.pdf
    },
  },
  {
    id: "bayesball",
    title: "Bayesball: Bayesian Modeling of Batters' Swing Decisions",
    track: "sports",
    status: "ready",
    featured: false,
    badge: "Code", // switch to "Report" and add links.report if a write-up is uploaded
    date: "Apr 2024",
    summary:
      "Bayesian decision model over a 2D strike-zone grid combining priors (anticipated pitch type) with likelihoods (observed trajectory) to derive optimal swing strategies under uncertainty.",
    tags: ["Bayesian modeling", "Decision theory"],
    image: "", // TODO (optional): add a figure at images/projects/bayesball.png
    links: {
      code: "https://github.com/Stevey8/Bayesball",
    },
  },
  {
    id: "bayesball-pitcher",
    title: "Pitcher-focused Bayesian model",
    track: "sports",
    status: "next",
  },
  {
    id: "fastball",
    title: "Fastball vs. Pitcher Performance",
    track: "sports",
    status: "archived",
    date: "Dec 2023",
    links: { code: "https://github.com/Stevey8/Fastball-vs-Pitcher-Performance" },
  },

  // --------------------------------------------------------------- Finance
  {
    id: "mean-reversion",
    title: "Mean-Reversion ML Trading Strategy",
    track: "finance",
    status: "ready",
    featured: false,
    badge: "Notebook",
    date: "Jul 2025",
    summary:
      "XGBoost classifier on engineered OHLCV features predicting swing-trade long entries; in backtests across 50 tickers, averaged a 1.66 Sharpe ratio, 39% CAGR, and 66% win rate.",
    tags: ["XGBoost", "Feature engineering", "Backtesting"],
    image: "", // TODO (optional): add a figure at images/projects/mean-reversion.png
    links: {
      code: "https://github.com/Stevey8/mean-reversion",
      notebook: "", // TODO: upload cleaned notebook export to files/notebooks/mean-reversion.html
    },
  },
  {
    id: "tfsa-planner",
    title: "TFSA Planner",
    track: "finance",
    status: "wip", // badge shows "In progress"; set badge (Live tool / Prototype) when ready
    featured: false,
    // Draft copy; Steven will refine.
    summary:
      "Streamlit tool for planning TFSA contributions and projecting growth under different contribution and return scenarios.",
    tags: ["Python", "Streamlit", "Financial planning"],
    links: {
      demo: "", // TODO: Streamlit Community Cloud URL
      code: "https://github.com/Stevey8/tfsa-planner",
    },
  },
  {
    id: "sigma-spend",
    title: "SigmaSpend: NLP Expense Categorizer",
    track: "finance",
    status: "wip", // badge shows "In progress"; set badge to "Live tool" when ready
    featured: false,
    // Draft copy; Steven will refine.
    summary:
      'Classifies free-text transactions (e.g. "Loblaws" → groceries) using SBERT embeddings and a Bayesian Dirichlet prior that adapts to each user\'s corrections.',
    tags: ["NLP", "SBERT", "Bayesian inference"],
    links: {
      demo: "", // TODO: live demo URL
      code: "https://github.com/Stevey8/sigma-spend",
    },
  },
  {
    id: "blackjack",
    title: "Blackjack odds simulator (Monte Carlo / MCMC)",
    track: "finance",
    status: "next",
    // No links yet. TODO: repo not created yet
  },
  {
    id: "trading-v2",
    title: "Trading strategy v2",
    track: "finance",
    status: "later",
  },

  // ----------------------------------------------------------------- DL/CV
  {
    id: "fruit-freshness",
    title: "Computer Vision for Fruit Freshness Detection",
    track: "dlcv",
    status: "ready",
    featured: false,
    badge: "Report",
    date: "Dec 2025",
    summary:
      "Fine-tuned and benchmarked YOLO, RepVGG, and Swin-T, prioritizing recall on defective fruit as the food-safety-critical error: 99% recall in-distribution, 88% out-of-distribution. Validated on custom videos simulating a factory conveyor belt (occlusion, motion, lighting).",
    tags: ["YOLO", "RepVGG", "Swin-T", "Computer vision"],
    image: "", // TODO (optional): add a figure at images/projects/fruit-freshness.png
    links: {
      code: "https://github.com/Stevey8/fruit_freshness_classification",
      report: "", // TODO: upload files/reports/fruit-freshness.pdf
    },
  },
  {
    id: "dlcv-next",
    // ROADMAP lists this as "New DL/CV project"; the public title uses the leading idea.
    title: "Pose estimation on pitching and swing video (exploring)",
    track: "dlcv",
    status: "next",
  },
];
