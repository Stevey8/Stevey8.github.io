/*
 * Site data. Edit this file to update the portfolio; main.js renders it.
 * Source of truth for content: docs/ROADMAP.md (sections 2, 5, 6; local only).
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
 * Link keys (buttons, shown in this order): demo, readme, report, slides, notebook, code
 *   demo:   live app URL (Render, Streamlit Community Cloud, ...)
 *   readme: the repo README for non-coders ("<repo URL>#readme"); none set for
 *           now, add one by hand once a README is written for visitors
 *   slides: a talk or presentation deck (e.g. Google Slides)
 *   code:   the GitHub repo
 *
 * Project fields
 *   track:  sports | finance | misc | experiments  (the "By domain" view)
 *   discipline: ds | de | swe  (the "By discipline" view; set it for every
 *           ready, wip and next project; one primary per project)
 *   status: ready (card) | wip (card with an "In progress" badge and a dashed
 *           top border) | next ("Building next" line) | later | archived (hidden)
 *           Cards in a track are sorted by date, newest first, wip included.
 *   labels:    colored pills under the title for the kinds of work done
 *              (names from LABELS below, shown in LABELS order)
 *   labelsWip: same, for work still under construction (dashed pill); on an
 *              In progress card these say what is not done yet, so the
 *              summary does not need to
 *   featured: reserved for a future Featured section; currently not rendered,
 *           so a featured project still shows as a normal card in its track.
 *   badge:  Live tool | Report | Slides | Notebook | Prototype | Code
 */

const PROFILE = {
  name: "Hung-Yi (Steven) Tsai",
  email: "hy.steven.tsai@gmail.com",
  linkedin: "https://www.linkedin.com/in/hysteventsai/",
  github: "https://github.com/Stevey8",
  resume: "resume.pdf", // web version, no phone number
};

const TRACKS = [
  { id: "sports", title: "Sports analytics and tools" },
  { id: "finance", title: "Finance and quant" },
  { id: "misc", title: "Misc." },
];

// The other way to group the same cards (view switch above the projects).
const DISCIPLINES = [
  { id: "ds", title: "Data science" },
  { id: "de", title: "Data engineering" },
  { id: "swe", title: "Software engineering" },
];

// Kinds of work, shown as colored pills under a project title. Each has its
// own color in style.css (.label-<slug>), the same in every track. A card
// lists them in this order. A new label also needs a .label-<slug> color in
// style.css and a discipline in LABEL_DISCIPLINE in main.js.
const LABELS = [
  "Machine learning",
  "Deep learning",
  "Computer vision",
  "NLP",
  "Probabilistic modeling",
  "Data modeling",
  "Data engineering",
  "Apps/APIs",
];

// Newest first. One line per role plus skill chips; no description sentences.
// org and location may be left out (e.g. private tutoring).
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
    role: "Private High School Tutor", // no org or location; both are optional
    dates: "Sep 2020 to Jan 2021",
    skills: ["Teaching", "Chemistry", "English"],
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
    discipline: "swe",
    status: "ready",
    featured: false, // no Featured section for now; see ROADMAP decision log
    badge: "Live tool",
    date: "Apr 2026",
    labels: ["Apps/APIs"],
    summary:
      "Looks up any MLB player by name or MLBAM ID in one query, with name disambiguation, via web UI, CLI, and JSON API.",
    tags: ["Docker", "Render", "pytest", "GitHub Actions CI", "Umami analytics"],
    // Temporary: remove when the MLB lockout (began 2026-12-02) ends and headshots return.
    note: "Note during 2026 lockout: MLB has taken down active players' headshots, so the demo shows a placeholder image for them.",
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
    discipline: "ds",
    status: "ready",
    featured: false,
    badge: "Report",
    date: "Nov 2024",
    team: true,
    labels: ["Machine learning", "Deep learning"],
    summary:
      "Predicted MLB game outcomes from 7M+ Statcast pitches and 20k+ games, comparing logistic regression, SVM, XGBoost, and a neural network.",
    tags: ["Statcast", "MLB API", "XGBoost", "SVM", "Logistic regression", "Neural network"],
    image: "", // TODO (optional): add a result figure at images/projects/ml-mlb.png
    links: {
      report: "files/reports/ml-mlb.pdf",
      code: "https://github.com/Stevey8/ML-MLB-Win-Loss-Prediction",
    },
  },
  {
    id: "bayesball",
    title: "Bayesball: Bayesian Modeling of Batters' Swing Decisions",
    track: "sports",
    discipline: "ds",
    status: "ready",
    featured: false,
    badge: "Slides",
    date: "Apr 2024",
    labels: ["Probabilistic modeling"],
    summary:
      "Bayesian model of a batter's swing decision across the strike zone, combining pitch-type priors with observed trajectories.",
    tags: ["Bayesian modeling", "Sensorimotor learning", "NumPy", "Matplotlib", "Seaborn"],
    image: "", // TODO (optional): add a figure at images/projects/bayesball.png
    links: {
      slides: "https://docs.google.com/presentation/d/1jtaHKKG0b7Hn-kyGy6vj9gK6jn6yI7PAgAn8NiYXU9U/edit?slide=id.g2ca659998b9_0_317#slide=id.g2ca659998b9_0_317",
      code: "https://github.com/Stevey8/Bayesball",
    },
  },
  {
    id: "workout-tracker",
    title: "Workout Tracker",
    track: "sports",
    discipline: "de",
    status: "wip", // database live, app not built; set badge when the app ships
    featured: false,
    date: "Dec 2026",
    labels: ["Data modeling"],
    labelsWip: ["Data engineering", "Apps/APIs"], // pipeline and app come later
    summary:
      "Backend for a workout tracker on Supabase: a Postgres schema for an exercise library, versioned training plans and set-by-set logs, with per-user row level security and pgTAP tests.",
    tags: ["PostgreSQL", "Supabase", "Row level security", "pgTAP", "Snowflake schema"],
    links: {
      code: "https://github.com/Stevey8/workout-tracker",
    },
  },
  {
    id: "bayesball-pitcher",
    title: "Pitcher-focused Bayesian model",
    track: "sports",
    discipline: "ds",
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
    discipline: "ds",
    status: "ready",
    featured: false,
    badge: "Code", // notebook held back for now (weaker than the reports); repo only
    date: "Jul 2025",
    labels: ["Machine learning"],
    summary:
      "XGBoost model for swing-trade entries on OHLCV features; backtested across 50 tickers at a 1.66 Sharpe ratio and 66% win rate.",
    tags: ["XGBoost", "scikit-learn", "Technical analysis", "Backtesting"],
    image: "", // TODO (optional): add a figure at images/projects/mean-reversion.png
    links: {
      code: "https://github.com/Stevey8/mean-reversion",
    },
  },
  {
    id: "tfsa-planner",
    title: "TFSA Planner",
    track: "finance",
    discipline: "swe",
    status: "ready",
    featured: false,
    badge: "Live tool",
    date: "Dec 2026",
    labels: ["Apps/APIs"],
    labelsWip: ["Probabilistic modeling"], // planned: probabilistic projections
    summary:
      "Replays a Canadian TFSA: invest each year's contribution room in one ticker from the year you became eligible, then measure what starting late costs.",
    tags: ["Python", "Streamlit", "pandas", "Plotly", "pytest", "GitHub Actions CI"],
    note: "Free hosting: if the app has been asleep, click its wake-up button and give it about 30 seconds.",
    links: {
      demo: "https://tfsa-planner.streamlit.app",
      code: "https://github.com/Stevey8/tfsa-planner",
    },
  },
  {
    id: "sigma-spend",
    title: "SigmaSpend: NLP Expense Categorizer",
    track: "finance",
    discipline: "ds",
    status: "wip", // badge shows "In progress"; set badge to "Live tool" when ready
    featured: false,
    date: "May 2025",
    labels: ["NLP"],
    labelsWip: ["Apps/APIs"], // the app around the model
    // Draft copy; Steven will refine.
    summary:
      'Fine-tuned SBERT, a BERT-based language model, that sorts free-text transactions into spending categories (e.g. "Loblaws" → groceries), with a Bayesian (Dirichlet prior) prototype for learning from user corrections.',
    tags: ["SBERT", "Bayesian inference"], // "NLP" is now a label
    links: {
      demo: "", // TODO: live demo URL
      // code link held back until the demo repo matches the card
    },
  },
  {
    id: "blackjack",
    title: "Blackjack odds simulator (Monte Carlo / MCMC)",
    track: "finance",
    discipline: "ds",
    status: "next",
  },
  {
    id: "trading-v2",
    title: "Trading strategy v2",
    track: "finance",
    status: "later",
  },

  // ------------------------------------------------------------------ Misc
  {
    id: "night-market",
    title: "Steven's Night Market: Menu and Dinner Services",
    track: "misc",
    discipline: "swe",
    status: "wip", // nothing pushed yet; set "ready" once the repo and site are live
    featured: false,
    badge: "Live tool",
    date: "Dec 2026",
    labelsWip: ["Apps/APIs"], // move to labels when it ships
    summary:
      "A home-kitchen menu site rendered in the browser from JSON: a night-market food cart landing page, a menu by cuisine, a photo gallery and a dish request form.",
    tags: ["JavaScript", "JSON", "Web3Forms"],
    image: "", // TODO (optional): add a screenshot at images/projects/night-market.png
    links: {
      demo: "", // TODO: set to "https://stevey8.github.io/night-market/" once GitHub Pages is on
      code: "https://github.com/Stevey8/night-market",
    },
  },
  {
    id: "fruit-freshness",
    title: "Computer Vision for Fruit Freshness Detection",
    track: "misc",
    discipline: "ds",
    status: "ready",
    featured: false,
    badge: "Report",
    date: "Dec 2025",
    team: true,
    labels: ["Deep learning", "Computer vision"],
    summary:
      "Benchmarked YOLO, RepVGG, and Swin-T for detecting spoiled fruit, reaching 99% recall in-distribution and 88% out-of-distribution.",
    tags: ["YOLO", "RepVGG", "Swin-T"], // "Computer vision" is now a label
    image: "", // TODO (optional): add a figure at images/projects/fruit-freshness.png
    links: {
      report: "files/reports/fruit-freshness.pdf",
      code: "https://github.com/Stevey8/fruit_freshness_classification",
    },
  },
  {
    id: "dlcv-next",
    // ROADMAP lists this as "New DL/CV project"; the public title uses the leading idea.
    title: "Pose estimation on pitching and swing video (exploring)",
    track: "misc",
    discipline: "ds",
    status: "next",
  },
];
