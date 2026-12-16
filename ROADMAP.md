# Portfolio Roadmap: stevey8.github.io

This file is the single source of truth for the portfolio site and the projects it shows.
Read it before working on anything here. Update it when a decision changes or a project moves forward.

Kanban board (status tracking): https://claude.ai/artifact/GYiRYndKwcNYVRb4vKpzZx

---

## 1. Purpose and audience

- **Goal:** help recruiters and hiring managers see real, working data science work in under two minutes.
- **Audience:** hiring for entry-level Data Scientist roles first, then Data Engineer, Data Analyst, and other data roles.
- **Principles:**
  - Show only real work. No placeholder projects, no stock photos, no claims the projects can't back up.
  - Content over design. Simple and clean beats clever.
  - Ship what is ready. Unfinished work may show as an `In progress` card once a real component is done. Its dashed labels show what is not done yet, so the summary describes the work without a "done / not built" sentence. Everything else is a one-line "Building next" mention.

## 2. Positioning

- **Name:** Hung-Yi (Steven) Tsai
- **Headline:** Data scientist building models, pipelines, and tools, from sports to finance.
- **Short bio (2 sentences max):** Master of Information graduate from University of Toronto, with a Bachelor of Kinesiology from University of British Columbia. Most recently interned as an Operations Engineer at Prep Baseball, building ML models, production data pipelines, and data-quality systems.
- **Contact (public):**
  - Email: hy.steven.tsai@gmail.com
  - LinkedIn: https://www.linkedin.com/in/hysteventsai/
  - GitHub: https://github.com/Stevey8
- **Never publish:** phone number, home address, company code or internal data.
- **Skill chips:** Python, SQL/PostgreSQL, AWS, scikit-learn, PyTorch, Docker, Git

## 3. Site structure (single page)

1. **Header:** name + nav (Projects, Experience, Education, Beyond the code, Resume, Contact), mobile menu. Resume links to `resume.pdf` (hidden only if `PROFILE.resume` is empty).
2. **Hero:** photo, eyebrow ("Toronto · Open to data scientist roles"), headline, short bio, skill chips, buttons: Resume, GitHub, LinkedIn, and the email address itself (a mailto link). On phones the first three share one row and the email sits on its own row.
3. **Projects** in three columns, with a switch above them between two views of the same cards. Each column: cards for `ready` and `wip` projects together, newest date first, plus a "Building next" line for `next` projects. Three side-by-side columns at 1200 px and wider; stacked below. All columns share one neutral accent color; color on cards comes from the labels (see section 4).
   - **By domain** (default; `track` field): Sports analytics and tools, Finance and quant, Misc.
   - **By discipline** (`discipline` field: `ds`, `de`, `swe`): Data science, Data engineering, Software engineering. Each project has one primary discipline, set by hand, not derived from its labels (a project keeps its discipline when a dashed label becomes solid). The page warns in the console if none of a project's labels, solid or dashed, matches its discipline.
   - The view is kept in the URL (`?view=discipline`), so a shared link opens in that view. The heading reads "Projects by domain" or "Projects by discipline".
4. **Experience:** compact list, one line per role (Role · Organization · Location · Dates) plus small skill chips (see section 6).
5. **Education:** same row layout as Experience (Degree · School · Dates) with coursework chips (see section 6).
6. **Beyond the code:** small heading plus a plain bulleted list (softball, baseball, Rapsodo pitching certificate); no cards or images, kept lighter than Projects and Experience. Static in `index.html`.
7. **Footer / Contact:** email, LinkedIn, copyright year (GitHub is in the hero only).

No Featured section for now (the `featured` field is kept in `projects.js` but not rendered). No Experiments section (`experiments` stays a valid track value).

Later (Phase 3, optional): a separate `/archive` page for past coursework, linked from the footer only.

## 4. Technical conventions

- **Stack:** plain HTML, CSS, vanilla JS. No framework, no build step, no npm.
- **Hosting:** GitHub Pages, served from `main`, repo root.
  Static only: anything needing a server (Python, Streamlit, a model) is hosted elsewhere (Render, Streamlit Community Cloud) and linked from the site.
- **File layout:**
  ```
  index.html
  style.css
  main.js            # rendering + nav
  projects.js        # all project/experience data (edit this to update the site)
  favicon.svg
  resume.pdf         # web version, no phone number
  images/avatar.jpg  # resized, <= 800px tall
  images/projects/   # one screenshot/figure per project, named <project-id>.png/.jpg
  files/reports/     # PDFs, named <project-id>.pdf
  files/certs/       # certificate PDFs (rapsodo.pdf)
  files/notebooks/   # HTML exports of notebooks, named <project-id>.html
  ROADMAP.md
  README.md
  ```
- **File names:** lowercase, hyphens, no spaces. GitHub Pages is case-sensitive; macOS is not.
- **Data, not markup:** every project and experience entry lives in `projects.js` as a plain global (no `fetch`, no ES modules, so it also works when opened directly).
- **Cache busting:** `style.css`, `projects.js`, and `main.js` load with `?v=YYYYMMDD` in `index.html`; bump the date when they change (add a letter for a second push on the same day, e.g. `20261212b`).
- **Missing links/files:** an empty string means "not ready".
  - Public view: the button or image is simply not rendered.
  - Preview view: open the site with `?preview` (e.g. `http://127.0.0.1:5500/?preview`) to show every missing item as a dashed "missing: report" chip, so Steven can see what still needs uploading.
  - Every empty field carries a `// TODO:` comment saying exactly which file goes where.
- **Card buttons** (link keys, in this order): `demo` → "Demo" (live app), `readme` → "README" (the repo README via `<repo>#readme`, for visitors who won't open a repo), `report` → "Report (PDF)", `notebook` → "Notebook", `code` → "Code" (repo). A README link is set only once that README explains what the project is, why it exists, and how to use it.
- **Card badges** describe what a click gives the visitor: `Live tool`, `Report`, `Notebook`, `Prototype`, `Code`. Only `Live tool` gets the green fill; the rest are neutral grey. `wip` cards always show `In progress` (neutral grey, dashed top border).
- **Card labels** (colored pills under the title) say what kind of work a project contains, across tracks: Machine learning, Deep learning, Computer vision, NLP, Probabilistic modeling, Data modeling, Data engineering, Apps/APIs (`LABELS` in `projects.js`). Each label keeps one color everywhere; none is green (green means Live tool). Color families: ML work runs red to yellow (Machine learning in wine, the darkest; Deep learning coral red; Computer vision orange; NLP gold), Probabilistic modeling is purple, backend work is blue (Data modeling cyan, Data engineering blue, Apps/APIs steel blue). `labels` are done; `labelsWip` are planned or under construction and show with a dashed border and no fill, with no extra note: on an In progress card they carry what is not done yet. Finished labels come first. The grey chips at the bottom of a card stay for tools and methods.
- **Size limits:** files < 100 MB, repo < ~1 GB. No datasets or model weights in this repo.

## 5. Project inventory and briefs

Status values: `ready` (card on site), `wip` (a real component is done; card with an `In progress` badge, sorted by date with the `ready` cards), `next` (listed under "Building next"), `later` (not on site yet), `archived` (kept out).

### Sports analytics and tools

**Workout Tracker** (`workout-tracker`): `wip`, shown as an In progress card
- Status: the Supabase backend is live (Postgres schema, row level security, pgTAP tests); no app or data pipeline yet.
- Date: Dec 2026. Discipline: Data engineering. Labels: Data modeling; under construction: Data engineering (pipeline), Apps/APIs (app).
- Code: https://github.com/Stevey8/workout-tracker
- README: pending for the card (current README is developer docs; add a short plain-language overview first).
- Summary: Backend for a workout tracker on Supabase: a Postgres schema for an exercise library, versioned training plans and set-by-set logs, with per-user row level security and pgTAP tests.
- Tags: PostgreSQL, Supabase, Row level security, pgTAP, Snowflake schema.
- Done when: app live, README overview written, labels moved from `labelsWip` to `labels`, card switched to `ready`.

**MLB Player Lookup Tool** (`mlb-player-lookup`): `ready` (was featured until 2026-12-02)
- Badge: Live tool. Date: Apr 2026 (when most of the work was done). Discipline: Software engineering. Labels: Apps/APIs.
- Code: https://github.com/Stevey8/mlb-player-lookup
- Demo: https://mlb-player-lookup.onrender.com
- README: linked (intro + how to use the web app).
- Summary: Looks up any MLB player by name or MLBAM ID in one query, with name disambiguation, via web UI, CLI, and JSON API.
- Longer pitch (for a project page): turns up to 10 minutes of manual Statcast and API cross-referencing into a single query.
- Highlights: Docker, Render, pytest + GitHub Actions CI, Umami analytics.
- Card note (temporary): Note during 2026 lockout: MLB has taken down active players' headshots, so the demo shows a placeholder image for them. Remove it when the lockout ends.
- Free Render instances sleep; first load can take ~30 s (not mentioned on the card).
- Pending: screenshot at `images/projects/mlb-player-lookup.png`.

**ML-MLB: Win/Loss Prediction of an MLB Game** (`ml-mlb`): `ready`
- Badge: Report. Date: Nov 2024. Team project. Discipline: Data science. Labels: Machine learning, Deep learning.
- Code: https://github.com/Stevey8/ML-MLB-Win-Loss-Prediction
- README: pending (repo README is only a title).
- Team project (with Marcus Uhthoff).
- Report: `files/reports/ml-mlb.pdf` (live; author emails removed).
- Summary: Predicted MLB game outcomes from 7M+ Statcast pitches and 20k+ games, comparing logistic regression, SVM, XGBoost, and a neural network.

**Bayesball: Bayesian Modeling of Batters' Swing Decisions** (`bayesball`): `ready`
- Badge: Code (switch to Report if a write-up is uploaded). Date: Apr 2024. Discipline: Data science (probabilistic modeling counts as data science). Labels: Probabilistic modeling.
- Code: https://github.com/Stevey8/Bayesball
- README: linked (overview, notebook, presentation slides).
- Summary: Bayesian model of a batter's swing decision across the strike zone, combining pitch-type priors with observed trajectories.

**Pitcher-focused Bayesian model** (`bayesball-pitcher`): `next`, discipline Data science
- In progress, local repo `bayesball2026` (not public). Not on the resume yet.
- Brief: TBD when it nears completion. Uses the Player Lookup Tool for player IDs.

**Fastball vs. Pitcher Performance** (`fastball`): `archived`
- Dec 2023, https://github.com/Stevey8/Fastball-vs-Pitcher-Performance. Kept off the site: weaker than the projects above.

### Finance and quant

**Mean-Reversion ML Trading Strategy** (`mean-reversion`): `ready`
- Badge: Code. Date: Jul 2025. Discipline: Data science. Labels: Machine learning.
- Code: https://github.com/Stevey8/mean-reversion
- README: pending (repo README is only a title).
- Notebook: held back for now (weaker than the two reports). If it returns: `files/notebooks/mean-reversion.html`, cleaned first (results visible, no dead cells, short summary at the top), and the badge goes back to Notebook.
- Summary: XGBoost model for swing-trade entries on OHLCV features; backtested across 50 tickers at a 1.66 Sharpe ratio and 66% win rate.
- Always describe performance as backtested.

**TFSA Planner** (`tfsa-planner`): `ready`
- Badge: Live tool. Date: Dec 2026. Discipline: Software engineering. Labels: Apps/APIs; under construction: Probabilistic modeling (planned probabilistic projections).
- Code: https://github.com/Stevey8/tfsa-planner. Stack: Streamlit, pandas, Plotly; 83 pytest tests and GitHub Actions CI. Historical prices only, no live market data: bundled for SPY, QQQ, NVDA, XIU.TO, RY.TO; price history for other tickers is downloaded from Yahoo Finance, which often rate-limits cloud servers.
- Demo: https://tfsa-planner.streamlit.app (Streamlit Community Cloud). Card note explains the wake-up button.
- README: linked. Covers modes, assumptions, price data and privacy; still worth adding a short "why" and a demo link at the top.
- Summary: Replays a Canadian TFSA: invest each year's contribution room in one ticker from the year you became eligible, then measure what starting late costs.
- Tags: Python, Streamlit, pandas, Plotly, pytest, GitHub Actions CI.
- Brief:
  - Goal: a small, genuinely useful tool for Canadians planning TFSA contributions.
  - Out of scope: accounts, saving data, live market data, tax advice.

**SigmaSpend: NLP Expense Categorizer** (`sigma-spend`): `wip`, shown as an In progress card with no links (Phase 2, second)
- Date: May 2025. Discipline: Data science (stays there when the app ships). Labels: NLP; under construction: Apps/APIs (it was designed as an app).
- Status: the classification model (fine-tuned SBERT embeddings + logistic regression) is done; Bayesian updating is a notebook prototype; the UI is not built.
- Code: https://github.com/Stevey8/sigma-spend (not linked on the card: `links.code` is removed until the repo README and contents match the demo)
- Demo: pending (live demo URL).
- README: pending (current README describes the full app; rewrite for the one-page demo).
- Summary (draft): Fine-tuned SBERT, a BERT-based language model, that sorts free-text transactions into spending categories (e.g. "Loblaws" → groceries), with a Bayesian (Dirichlet prior) prototype for learning from user corrections.
- Tags: SBERT, Bayesian inference ("NLP" moved to a label).
- Brief (keep it small):
  - Goal: a one-page demo of the categorization model, not the full app.
  - In scope: type a transaction name (e.g. "Loblaws", "Subway") and see the predicted category with confidence; correct a prediction and see the per-user Bayesian (Dirichlet prior) update change future predictions; short explanation of SBERT embeddings + Bayesian personalization.
  - Out of scope: React Native app, Node/Express backend, MySQL schema, budgeting, travel tracking, accounts.
  - Open decision: hosting. Either a small backend (Render, like Player Lookup) or a small embedding model running in the browser. Decide at scoping.
  - Done when: live demo URL, README, Apps/APIs moved from `labelsWip` to `labels`, card switched from `wip` to `ready` with badge `Live tool`.

**Blackjack odds simulator (Monte Carlo / MCMC)** (`blackjack`): `next`, discipline Data science
- One-line mention in Finance's "Building next" line only.

**Trading strategy v2** (`trading-v2`): `later`
- Rework or refine the mean-reversion strategy (related repo: `ml-trading-2026`). Large effort; keep open, no date.

### Misc.

**Computer Vision for Fruit Freshness Detection** (`fruit-freshness`): `ready`
- Badge: Report. Date: Dec 2025. Team project. Discipline: Data science. Labels: Deep learning, Computer vision. Tags: YOLO, RepVGG, Swin-T ("Computer vision" moved to a label).
- Code: https://github.com/Stevey8/fruit_freshness_classification
- README: pending (current README is developer setup notes; add a plain-language overview and results).
- Team project (with Cole Ryski).
- Report: `files/reports/fruit-freshness.pdf` (live; student numbers and emails removed).
- Summary: Benchmarked YOLO, RepVGG, and Swin-T for detecting spoiled fruit, reaching 99% recall in-distribution and 88% out-of-distribution.

**New DL/CV project** (`dlcv-next`): `next`, discipline Data science
- To brainstorm. Leading idea: pose estimation on pitching or swing video (ties together kinesiology, computer vision, and baseball). Related local repo: `pitch-identifier`.

**MNIST walkthrough**: dropped from the main site. May go in the `/archive` coursework page later.

## 6. Experience and education entries

Newest first. On the site each role is one line (Role · Organization · Location · Dates) plus skill chips; no description sentences.

1. **Operations Engineering Intern** · Prep Baseball · Remote (U.S.) · May 2026 to Aug 2026
   - Skills: Python · SQL (PostgreSQL, AWS Athena) · Unsupervised learning (GMM) · Data pipelines · Data quality · CLI tools · Git / code review · Agile (Kanban) · TrackMan data
   - High-level description only: no company code or data, EDA notebooks, demos, or screenshots. Project names such as Arsenal Analyzer are fine to mention.
2. **Player and Coach Liaison** · TSG Hawks (CPBL) · Kaohsiung, Taiwan · Feb 2026 to Mar 2026
   - Skills: English–Mandarin communication · Technical & performance feedback translation · Cross-cultural teamwork
3. **Basketball Instructor** · UBC Active Kids · Vancouver, BC · Sep 2021 to Apr 2023
   - Skills: Coaching · Program design · Communication
4. **Teaching Assistant and Material Translator** · CodingBar (Airabbi Inc.) · Taipei, Taiwan · May 2020 to Aug 2020
   - Skills: Teaching · Translation (Mandarin → English)

**Education** (own section, same row layout as Experience: Degree · School · Dates, with coursework chips)

1. **Master of Information** · University of Toronto · Sep 2024 to Oct 2026
   - Coursework: Machine Learning · Deep Generative Models · Computer Vision · AI in Finance · Data Modeling & Database Design · Data Governance · MLOps · Project Management
   - Note under the chips: Deep Generative Models: LLMs · Transformers · RAG · GANs · VAEs · Diffusion Models
2. **Bachelor of Kinesiology** · University of British Columbia · Sep 2019 to May 2024
   - Coursework: Bayesian Modeling for Sensorimotor Learning · Neuroanatomy · Exercise Physiology · Injury Prevention

## 7. Phases

**Phase 1: Launch** (now)
- [x] 1. Strip placeholders, stock photos, and overclaims.
- [x] 2. Rebuild layout: hero, featured, experience, three tracks, experiments, footer.
- [x] 3. `projects.js` data file + card rendering with badges.
- [x] 4. Real links: repos, Player Lookup demo, LinkedIn, email.
- [x] 5. Hidden-when-empty links + `?preview` mode.
- [x] 6. Resize avatar, favicon, link-preview (Open Graph) tags.
- [ ] 7. Test locally (desktop + mobile width, every link), then Steven pushes and verifies live.
  - [x] Local test done on branch `rebuild-v1` (2026-12-02): 375/768/1280 px, mobile nav, no console errors, all repo/demo links 200.
  - [ ] Steven: click LinkedIn by hand (it blocks scripted checks), merge, push, verify live, test link preview (e.g. paste URL into LinkedIn/Slack).

**Phase 2: Tools**
1. ~~TFSA Planner: define purpose, polish, deploy, switch card from In progress to ready.~~ Done 2026-12-10.
2. SigmaSpend demo: build the UI around the finished model, deploy, switch card from In progress to ready.

**Phase 3: Content and new projects**
- Project pages for ML-MLB, Fruit Freshness, Mean-Reversion (problem, data, approach, one result figure, links).
- Prep Baseball write-up (high-level description only, see section 6).
- Pitcher Bayesian model, new DL/CV project, trading strategy v2.
- Optional `/archive` coursework page.

## 8. Waiting on Steven

- [x] Web resume PDF without phone number -> `resume.pdf` (2026-12-09)
- [x] ML-MLB report, re-exported without emails -> `files/reports/ml-mlb.pdf` (2026-12-09)
- [x] Fruit Freshness report, re-exported without student numbers or emails -> `files/reports/fruit-freshness.pdf` (2026-12-09)
- [ ] (Deferred) Cleaned mean-reversion notebook -> `files/notebooks/mean-reversion.html`
- [ ] When the MLB lockout ends: remove the headshot note from the Player Lookup card
- [ ] Player Lookup screenshot -> `images/projects/mlb-player-lookup.png`
- [ ] (Optional) one figure per ready project -> `images/projects/<project-id>.png`
- [x] TFSA Planner: deployed to Streamlit Community Cloud; card is `ready`
- [ ] SigmaSpend: live demo URL -> `links.demo`
- [ ] SigmaSpend: restore links.code once the repo README and contents match the demo
- [ ] Write repo READMEs (what, why, how to use), then set `links.readme` to `<repo>#readme`: ML-MLB, Mean-Reversion, Fruit Freshness (overview), SigmaSpend (rewrite for the demo), Workout Tracker (plain-language overview)

## 9. Decision log
- 2026-12-15: Projects get a second view, "By discipline" (Data science, Data engineering, Software engineering), behind a switch above the columns; "By domain" (the tracks) stays the default. Discipline is its own field per project, not derived from labels. "Building next" shows in both views.
- 2026-12-15: In progress cards no longer end with a "done / not built" sentence; dashed labels carry what is unfinished. Removed from SigmaSpend and Workout Tracker. SigmaSpend gets a dashed Apps/APIs label.
- 2026-12-15: Label colors regrouped into families: ML work red to yellow with Machine learning in wine (darkest, so it stays apart from Deep learning on the ML-MLB card), Probabilistic modeling purple, backend work blue.
- 2026-12-15: Tracks renamed: "Sports analytics" to "Sports analytics and tools", "Deep learning and computer vision" to "Misc." (track id `dlcv` to `misc`).
- 2026-12-15: New colored label pills under each project title for the kind of work (section 4), so the same skill can be spotted across tracks. Dashed label = under construction. Track colors (red, green, blue) replaced by one neutral accent so color on cards means labels only; green stays for Live tool and buttons. Compared side by side: with track colors kept, the red, green and blue card borders competed with the label colors and the green Live tool badge.
- 2026-12-15: Data modeling and Data engineering are separate labels: modeling is designing the schema, engineering is moving and transforming data (pipelines). Workout Tracker has the first now and the second under construction.
- 2026-12-15: Cards in a track are sorted by date only, `wip` included (was: `ready` first, then `wip`). New dates: Player Lookup Apr 2026 (when most of it was built), SigmaSpend May 2025, Workout Tracker Dec 2026.
- 2026-12-15: Workout Tracker added to Sports analytics and tools as an In progress card (database live, app not built), Code link only until the README has a plain-language overview.
- 2026-12-15: Personal to-do list in `docs/TODO.md`, ignored by Git. First item: filter or sort cards by label.
- 2026-12-12: Hero eyebrow narrowed from "Open to data roles" to "Open to data scientist roles".
- 2026-12-12: Removed the decorative green bar over the hero photo; it looked like a mistake.
- 2026-12-12 (superseded 2026-12-15, one neutral track color): Deep learning track color changed from teal-blue to a truer blue (`--blue`, #4a6cb3) so it no longer blends with the Finance green.
- 2026-12-12: Education is its own section between Experience and Beyond the code, with coursework chips; replaces the one-line education text and joins the nav.
- 2026-12-12: New "Beyond the code" section directly under Experience (plain list, linked Rapsodo certificate in `files/certs/`); added to the nav because every other section is there.
- 2026-12-12: Player Lookup card note now explains the missing active-player headshots (MLB lockout) instead of the wake-up time. Temporary.
- 2026-12-12 (superseded 2026-12-15): Sports analytics track color softened to a muted baseball-seam red (`--red`, #c4625c).
- 2026-12-12: GitHub link removed from the Contact section; email and LinkedIn only.
- 2026-12-12: A project may show as an In progress card when a real component is done. SigmaSpend qualifies (classification model done, UI not built); its card says so and has no links.
- 2026-12-12: Prep Baseball work is described at a high level only: no EDA notebooks, demos, or screenshots. Arsenal Analyzer is a project name and fine to mention.
- 2026-12-12: TFSA Planner uses historical prices only, no live market data.
- 2026-12-12: Blackjack is a one-line "Building next" mention only.
- 2026-12-12: Positioning reworded from "baseball to finance" to "sports to finance" (headline, meta description, og/twitter descriptions).
- 2026-12-12: Bio reworded: schools spelled out, "ML models" added to the Prep Baseball work.
- 2026-12-12: Experience chips kept short and generic on purpose (the resume has the detail; the site prioritizes coding work); Prep Baseball keeps "Unsupervised learning (GMM)" to support the "ML models" claim.
- 2026-12-12: `projects.js` gets a `?v=` cache-busting string like `style.css` and `main.js`.
- 2026-12-12: ROADMAP brought in line with the current site (sections 2 to 6).
- 2026-12-12: SigmaSpend card shows no Code button; `links.code` removed until the repo README and contents match the demo.
- 2026-12-12: Hero Email button shows the address itself instead of "Email", matching the footer.
- 2026-12-12: Hero skill chips trimmed and reordered: Python, SQL/PostgreSQL, AWS, scikit-learn, PyTorch, Docker, Git (Athena and XGBoost dropped, SQL and PostgreSQL merged).
- 2026-12-10: TFSA Planner demo live on Streamlit Community Cloud; card switched from In progress to ready, badge Live tool.
- 2026-12-10: TFSA Planner card rewritten from the real app (Baseline, late start, compare); README linked. Demo stays on Streamlit Community Cloud: visitors only click a link, nothing to install. Browser-only hosting (stlite on GitHub Pages, no sleep) kept as a later option.

- 2026-12-01: Rebuild the existing template; keep plain HTML/CSS/JS on GitHub Pages.
- 2026-12-01: Three tracks (sports, finance, DL/CV).
- 2026-12-01: MNIST kept off the main site; coursework archive is optional and footer-only.
- 2026-12-01: SigmaSpend becomes a one-page model demo, not the full app.
- 2026-12-01: TFSA Planner stays on Streamlit, deployed to Streamlit Community Cloud.
- 2026-12-02: Missing files are hidden publicly and shown via `?preview`.
- 2026-12-02: Headline broadened to cover DS, DE, and DA roles.
- 2026-12-02: Hero text (name, headline, bio, skill chips) stays static in `index.html` so it shows without JS and for crawlers; `projects.js` holds links, experience, education, and projects.
- 2026-12-02: In `projects.js`, a project lists only the link keys that apply; `""` = pending (shown in `?preview`), absent = not expected. Optional figures are `image: ""`, so they show as missing in preview too.
- 2026-12-02: `dlcv-next` shows publicly as "Pose estimation on pitching and swing video (exploring)" instead of "New DL/CV project". Revisit if the idea changes.
- 2026-12-02: Small coral text uses a darker `--coral-text` (#b4472d) for WCAG AA contrast; `--coral` itself unchanged.
- 2026-12-02: `.gitignore` now ignores only OS/editor clutter (`.DS_Store`, `.vscode/`); `images/` and `files/` are tracked.
- 2026-12-02: Projects shown as three side-by-side track columns on desktop; inner scroll only when a track overflows.
- 2026-12-02: Featured section removed until there's a live DS tool worth featuring; MLB Player Lookup is a normal Sports card. The `featured` field stays in the data model, unrendered.
- 2026-12-02: Projects moved above Experience (page order: Hero, Projects, Experience, Contact; nav follows).
- 2026-12-02: Experience made skills-focused: one line per role plus skill chips, no descriptions; added UBC Active Kids and CodingBar.
- 2026-12-02: Blackjack moved from Experiments to Finance ("Building next"); Experiments section removed.
- 2026-12-02: New `wip` status: In progress cards, shown after `ready` cards.
- 2026-12-02: Three-column track layout starts at 1200 px (was 1024 px); columns were too narrow at 1024.
- 2026-12-09: "Try it" button renamed "Demo".
- 2026-12-09: New README button (`links.readme`) pointing to the repo README, so visitors who don't code get the motivation and how-to without browsing a repo. Linked only when the README is written for that purpose; one source of truth (the repo), no duplicate pages on this site.
- 2026-12-09: Mean-Reversion notebook held back (weaker than the two reports); the card links the repo only, badge Code. `files/notebooks/` stays for future notebooks.
- 2026-12-09: Course report PDFs are published only after removing student numbers and all emails from the author block; teammates' names stay as credit.
- 2026-12-02: Twitter card type `summary` (square crop) because the avatar is portrait; switch to `summary_large_image` if a wide social image is added.