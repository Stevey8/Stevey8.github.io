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
 * Link keys (buttons, shown in this order): demo, readme, report, notebook, code
 *   demo:   live app URL (Render, Streamlit Community Cloud, ...)
 *   readme: the repo README for non-coders ("<repo URL>#readme"); set it only
 *           once the README explains what the project is, why, and how to use it
 *   code:   the GitHub repo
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
  resume: "resume.pdf", // web version, no phone number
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
      "Python",
      "SQL (PostgreSQL, AWS Athena)",
      "Unsupervised learning (GMM)",
      "Data pipelines",
      "Data quality",
      "CLI tools",
      "Git / code review",
      "Agile (Kanban)",
      "TrackMan data",
    ],
  },
  {
    role: "Player and Coach Liaison",
    org: "TSG Hawks (CPBL)",
    location: "Kaohsiung, Taiwan",
    dates: "Feb 2026 to Mar 2026",
    skills: [
      "English–Mandarin communication",
      "Technical & performance feedback translation",
      "Cross-cultural teamwork",
    ],
  },
  {
    role: "Basketball Instructor",
    org: "UBC Active Kids",
    location: "Vancouver, BC",
    dates: "Sep 2021 to Apr 2023",
    skills: ["Coaching", "Program design", "Communication"],
  },
  {
    role: "Teaching Assistant and Material Translator",
    org: "CodingBar (Airabbi Inc.)",
    location: "Taipei, Taiwan",
    dates: "May 2020 to Aug 2020",
    skills: [
      "Teaching",
      "Translation (Mandarin → English)",
    ],
  },
];

// Newest first. Same row layout as EXPERIENCE; chips are coursework.
const EDUCATION = [
  {
    degree: "Master of Information",
    school: "University of Toronto",
    dates: "Sep 2024 to Oct 2026",
    coursework: [
      "Machine Learning",
      "Deep Generative Models",
      "Computer Vision",
      "AI in Finance",
      "Data Modeling & Database Design",
      "Data Governance",
      "MLOps",
      "Project Management",
    ],
    note: "Deep Generative Models: LLMs · Transformers · RAG · GANs · VAEs · Diffusion Models",
  },
  {
    degree: "Bachelor of Kinesiology",
    school: "University of British Columbia",
    dates: "Sep 2019 to May 2024",
    coursework: [
      "Bayesian Modeling for Sensorimotor Learning",
      "Neuroanatomy",
      "Exercise Physiology",
      "Injury Prevention",
    ],
  },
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
      "Looks up any MLB player by name or MLBAM ID in one query, with name disambiguation, via web UI, CLI, and JSON API.",
    tags: ["Docker", "Render", "pytest", "GitHub Actions CI", "Umami analytics"],
    // Temporary: remove when the MLB lockout (began 2026-12-02) ends and headshots return.
    note: "MLB has taken down active players' headshots during the current lockout, so the demo shows a placeholder image for them.",
    image: "", // TODO: upload screenshot to images/projects/mlb-player-lookup.png
    links: {
      demo: "https://mlb-player-lookup.onrender.com",
      readme: "https://github.com/Stevey8/mlb-player-lookup#readme",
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
      "Predicted MLB game outcomes from 7M+ Statcast pitches and 20k+ games, comparing logistic regression, SVM, XGBoost, and a neural network.",
    tags: ["Statcast", "MLB API", "XGBoost", "SVM", "Logistic regression", "Neural network"],
    image: "", // TODO (optional): add a result figure at images/projects/ml-mlb.png
    links: {
      readme: "", // TODO: README is only a title; write it, then set to "https://github.com/Stevey8/ML-MLB-Win-Loss-Prediction#readme"
      report: "files/reports/ml-mlb.pdf",
      code: "https://github.com/Stevey8/ML-MLB-Win-Loss-Prediction",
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
      "Bayesian model of a batter's swing decision across the strike zone, combining pitch-type priors with observed trajectories.",
    tags: ["Bayesian modeling", "Sensorimotor learning", "NumPy", "Matplotlib", "Seaborn"],
    image: "", // TODO (optional): add a figure at images/projects/bayesball.png
    links: {
      readme: "https://github.com/Stevey8/Bayesball#readme",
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
    badge: "Code", // notebook held back for now (weaker than the reports); repo only
    date: "Jul 2025",
    summary:
      "XGBoost model for swing-trade entries on OHLCV features; backtested across 50 tickers at a 1.66 Sharpe ratio and 66% win rate.",
    tags: ["XGBoost", "scikit-learn", "Technical analysis", "Backtesting"],
    image: "", // TODO (optional): add a figure at images/projects/mean-reversion.png
    links: {
      readme: "", // TODO: README is only a title; write it, then set to "https://github.com/Stevey8/mean-reversion#readme"
      code: "https://github.com/Stevey8/mean-reversion",
    },
  },
  {
    id: "tfsa-planner",
    title: "TFSA Planner",
    track: "finance",
    status: "ready",
    featured: false,
    badge: "Live tool",
    date: "Dec 2026",
    summary:
      "Replays a Canadian TFSA: invest each year's contribution room in one ticker from the year you became eligible, then measure what starting late costs.",
    tags: ["Python", "Streamlit", "pandas", "Plotly", "pytest", "GitHub Actions CI"],
    note: "Free hosting: if the app has been asleep, click its wake-up button and give it about 30 seconds.",
    links: {
      demo: "https://tfsa-planner.streamlit.app",
      readme: "https://github.com/Stevey8/tfsa-planner#readme",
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
      'Fine-tuned SBERT, a BERT-based language model, that sorts free-text transactions into spending categories (e.g. "Loblaws" → groceries), with a Bayesian (Dirichlet prior) prototype for learning from user corrections. The classification model is done; the UI is not built yet.',
    tags: ["NLP", "SBERT", "Bayesian inference"],
    links: {
      demo: "", // TODO: live demo URL
      readme: "", // TODO: README describes the full app; rewrite for the one-page demo, then set to "https://github.com/Stevey8/sigma-spend#readme"
      // code link held back until the demo repo matches the card
    },
  },
  {
    id: "blackjack",
    title: "Blackjack odds simulator (Monte Carlo / MCMC)",
    track: "finance",
    status: "next",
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
    team: true,
    summary:
      "Benchmarked YOLO, RepVGG, and Swin-T for detecting spoiled fruit, reaching 99% recall in-distribution and 88% out-of-distribution.",
    tags: ["YOLO", "RepVGG", "Swin-T", "Computer vision"],
    image: "", // TODO (optional): add a figure at images/projects/fruit-freshness.png
    links: {
      readme: "", // TODO: README has setup notes only; add a plain-language overview, then set to "https://github.com/Stevey8/fruit_freshness_classification#readme"
      report: "files/reports/fruit-freshness.pdf",
      code: "https://github.com/Stevey8/fruit_freshness_classification",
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
