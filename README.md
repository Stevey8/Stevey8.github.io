# stevey8.github.io

Portfolio of Hung-Yi (Steven) Tsai: https://stevey8.github.io/

Plain HTML, CSS and JavaScript on GitHub Pages. No framework, no build step, no dependencies.

## How it works

- All content (projects, experience, education) lives in `projects.js` as plain data, and `main.js` renders the page from it. Adding a project means adding one object; the field notes are at the top of `projects.js`.
- The same project cards can be grouped two ways: by domain (sports, finance, misc) or by discipline (data science, data engineering, software engineering). The choice is kept in the URL, for example `?view=discipline`.
- Colored labels on each card show the kinds of work in a project; a dashed label marks work still in progress.
- The hero text is static in `index.html`, so it shows without JavaScript and to search engines.

## Run locally

`python3 -m http.server 8000`, then open http://localhost:8000/. Add `?preview` to the URL to show every missing link, image or file as a dashed chip.
