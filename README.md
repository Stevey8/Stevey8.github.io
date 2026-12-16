# stevey8.github.io

Data science portfolio of Hung-Yi (Steven) Tsai, live at https://stevey8.github.io/.
Plain HTML, CSS, and vanilla JS on GitHub Pages: no framework, no build step.

## Preview locally

- **VS Code:** right-click `index.html` → "Open with Live Server".
- **Terminal:** `python3 -m http.server 8000`, then open http://localhost:8000/.
- Opening `index.html` directly in a browser also works.

Add `?preview` to the URL (e.g. `http://127.0.0.1:5500/?preview`) to see every
missing link, file, or image as a dashed `missing: …` chip. The public view
simply hides them.

## Add or update a project

Edit `projects.js`; `main.js` renders everything from it.

- `status: "ready"` shows a card; `"wip"` shows a card badged "In progress"
  with a dashed top border; `"next"` adds the title to the track's
  "Building next" line; `"later"` and `"archived"` are hidden. Cards in a
  track are sorted by `date`, newest first.
- `labels` are the colored pills under the title (kinds of work, names from
  `LABELS`); `labelsWip` lists ones still under construction, shown dashed.
  A new label also needs a `.label-<slug>` color in `style.css`, and a
  discipline in `LABEL_DISCIPLINE` in `main.js`.
- `track` places a project in the "By domain" view (the default);
  `discipline` (`ds`, `de` or `swe`) places it in the "By discipline" view.
  Set both for every ready, wip and next project.
- `featured` is reserved for a future Featured section and currently has no
  effect: every ready project shows as a card in its track.
- Card buttons, in order: `demo` (Demo), `readme` (README), `report`,
  `notebook`, `code`. List only the keys that apply. `readme` is the repo
  README for visitors who don't read code (`<repo URL>#readme`); fill it in
  once the README says what the project is, why, and how to use it.
- Leave a link as `""` until the file exists. Drop files in using the naming
  convention, then fill in the path:
  - `images/projects/<id>.png` (screenshot or figure)
  - `files/reports/<id>.pdf`
  - `files/notebooks/<id>.html`
- The resume goes at `resume.pdf`; set `PROFILE.resume` to `"resume.pdf"`.

Hero text (headline, bio, skill chips) is in `index.html`.

## Plan

`ROADMAP.md` is the source of truth for content, conventions, project status,
and the decision log. Read it before changing anything.
