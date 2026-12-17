/*
 * Renders the site from the globals in projects.js and wires up the nav.
 * Add ?preview to the URL to see every missing link/image as a dashed chip.
 */
(function () {
  "use strict";

  const PREVIEW = new URLSearchParams(window.location.search).has("preview");

  const LINK_LABELS = {
    demo: "Demo",
    readme: "README",
    code: "Code",
    report: "Report (PDF)",
    slides: "Slides",
    notebook: "Notebook",
  };
  // Visitor-friendly first (try it, read about it), source code last.
  const LINK_ORDER = ["demo", "readme", "report", "slides", "notebook", "code"];

  // Where a missing item is expected to go (ROADMAP section 4 naming).
  function expectedPath(kind, id) {
    switch (kind) {
      case "image":
        return "images/projects/" + id + ".png";
      case "report":
        return "files/reports/" + id + ".pdf";
      case "notebook":
        return "files/notebooks/" + id + ".html";
      case "resume":
        return "resume.pdf";
      case "demo":
        return "live demo URL";
      case "code":
        return "public repo URL";
      case "slides":
        return "slide deck URL";
      case "readme":
        return "repo README (what it is, why, how to use)";
      default:
        return "?";
    }
  }

  // ---------------------------------------------------------------- helpers
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        const value = attrs[key];
        if (value === undefined || value === null || value === false) return;
        if (key === "text") node.textContent = value;
        else if (key === "className") node.className = value;
        else node.setAttribute(key, value === true ? "" : value);
      });
    }
    (children || []).forEach(function (child) {
      if (child) node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function isExternal(href) {
    return /^https?:\/\//.test(href);
  }

  // A link button, or null when the href is empty (public view), or a
  // dashed chip when the href is empty in preview mode.
  function linkOrMissing(kind, href, label, id, className) {
    if (href) {
      const attrs = { href: href, className: className || "button secondary", text: label };
      if (isExternal(href) || /\.(pdf|html)$/.test(href)) {
        attrs.target = "_blank";
        attrs.rel = "noopener noreferrer";
      }
      return el("a", attrs);
    }
    return missingChip(kind, id);
  }

  function missingChip(kind, id) {
    if (!PREVIEW) return null;
    return el("span", {
      className: "missing-chip",
      text: "missing: " + kind + " → " + expectedPath(kind, id),
    });
  }

  function projectImage(project, className) {
    if (project.image) {
      const img = el("img", {
        src: project.image,
        alt: "Screenshot or figure from " + project.title,
        loading: "lazy",
        className: className,
      });
      // A typo'd or not-yet-uploaded path should not show a broken image.
      img.addEventListener("error", function () {
        img.replaceWith(missingChip("image", project.id) || document.createTextNode(""));
      });
      return img;
    }
    return missingChip("image", project.id);
  }

  function projectLinks(project) {
    const links = project.links || {};
    const row = el("div", { className: "project-links" });
    LINK_ORDER.forEach(function (kind) {
      if (!(kind in links)) return;
      const node = linkOrMissing(kind, links[kind], LINK_LABELS[kind], project.id);
      if (node) row.appendChild(node);
    });
    return row.childNodes.length ? row : null;
  }

  function projectMeta(project) {
    // Badge color follows the type: only a live tool gets the strong fill.
    // An in-progress card always reads "In progress", whatever its badge.
    const badge = project.status === "wip" ? "In progress" : project.badge;
    const badgeClass = badge === "Live tool" ? "badge badge-live" : "badge badge-neutral";
    const items = [el("span", { className: badgeClass, text: badge })];
    if (project.date) items.push(el("span", { className: "project-date", text: project.date }));
    if (project.team) items.push(el("span", { className: "project-date", text: "Team project" }));
    return el("div", { className: "project-meta" }, items);
  }

  // "Apps/APIs" -> "apps-apis"; matches the .label-<slug> colors in style.css.
  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  // Colored pills for the kinds of work in a project: finished ones first,
  // then labelsWip (still under construction: dashed pill, no extra text),
  // each group in LABELS order.
  function labelList(project) {
    const done = project.labels || [];
    const wip = project.labelsWip || [];
    done.concat(wip).forEach(function (name) {
      if (LABELS.indexOf(name) < 0) console.warn("Unknown label on " + project.id + ": " + name);
    });
    function pills(names, isWip) {
      return LABELS.filter(function (name) {
        return names.indexOf(name) >= 0;
      }).map(function (name) {
        return el("li", { className: "label label-" + slug(name) + (isWip ? " is-wip" : "") }, [
          name,
          isWip ? el("span", { className: "sr-only", text: " (in progress)" }) : null,
        ]);
      });
    }
    const items = pills(done, false).concat(pills(wip, true));
    return items.length ? el("ul", { className: "label-list", "aria-label": "Kinds of work" }, items) : null;
  }

  function tagList(tags) {
    if (!tags || !tags.length) return null;
    return el(
      "ul",
      { className: "tag-list", "aria-label": "Tools and methods" },
      tags.map(function (t) {
        return el("li", { text: t });
      })
    );
  }

  // ----------------------------------------------------------------- render
  function renderPreviewBanner() {
    if (!PREVIEW) return;
    document.body.prepend(
      el("div", { className: "preview-banner", role: "status", text: "Preview mode: missing items shown" })
    );
  }

  function renderProfileLinks() {
    // Hero buttons: Resume, GitHub, LinkedIn, and the email address itself (same text as the footer).
    const hero = document.getElementById("hero-actions");
    [
      linkOrMissing("resume", PROFILE.resume, "Resume", null, "button primary"),
      linkOrMissing("github", PROFILE.github, "GitHub", null),
      linkOrMissing("linkedin", PROFILE.linkedin, "LinkedIn", null),
      PROFILE.email ? el("a", { className: "button secondary", href: "mailto:" + PROFILE.email, text: PROFILE.email }) : null,
    ].forEach(function (node) {
      if (node) hero.appendChild(node);
    });

    // Nav "Resume" link only exists once the PDF does.
    const navResume = document.getElementById("nav-resume");
    if (PROFILE.resume) {
      navResume.href = PROFILE.resume;
      navResume.target = "_blank";
      navResume.rel = "noopener noreferrer";
    } else {
      navResume.remove();
    }

    // Contact block in the footer: email and LinkedIn only (GitHub is in the hero).
    const contact = document.getElementById("contact-links");
    if (PROFILE.email) {
      contact.appendChild(el("a", { href: "mailto:" + PROFILE.email, text: PROFILE.email }));
    }
    if (PROFILE.linkedin) {
      contact.appendChild(
        el("a", { href: PROFILE.linkedin, target: "_blank", rel: "noopener noreferrer", text: "LinkedIn" })
      );
    }
  }

  // One row of Experience or Education: bold title and place, quiet details
  // (location, dates), then chips and an optional small note.
  function timelineRow(row) {
    const meta = [];
    row.details.filter(Boolean).forEach(function (detail) {
      // Location and dates never break internally (e.g. "Mar / 2026"), and the
      // dot stays with the detail it introduces, so a line never ends in "·".
      meta.push(" ", el("span", { className: "nowrap", text: "· " + detail }));
    });
    return el("li", { className: "experience-row" }, [
      el("h3", { className: "experience-line" }, [
        el("span", { className: "experience-role", text: row.title }),
        row.place ? " · " + row.place : null,
        el("span", { className: "experience-meta" }, meta),
      ]),
      row.chips && row.chips.length
        ? el(
            "ul",
            { className: "experience-skills", "aria-label": row.chipsLabel },
            row.chips.map(function (chip) {
              return el("li", { text: chip });
            })
          )
        : null,
      row.note ? el("p", { className: "experience-note", text: row.note }) : null,
    ]);
  }

  function renderExperience() {
    const list = document.getElementById("experience-list");
    EXPERIENCE.forEach(function (job) {
      list.appendChild(
        timelineRow({
          title: job.role,
          place: job.org,
          details: [job.location, job.dates],
          chips: job.skills,
          chipsLabel: "Skills",
        })
      );
    });
  }

  function renderEducation() {
    const list = document.getElementById("education-list");
    EDUCATION.forEach(function (item) {
      list.appendChild(
        timelineRow({
          title: item.degree,
          place: item.school,
          details: [item.dates],
          chips: item.coursework,
          chipsLabel: "Coursework",
          note: item.note,
        })
      );
    });
  }

  function projectCard(project) {
    const media = projectImage(project, "card-image");
    return el("article", { className: "project-card" + (project.status === "wip" ? " is-wip" : "") }, [
      media,
      el("div", { className: "project-body" }, [
        projectMeta(project),
        el("h4", { text: project.title }),
        labelList(project),
        el("p", { className: "project-summary", text: project.summary }),
        tagList(project.tags),
        projectLinks(project),
        // e.g. "demo may take ~30 s to wake up": only when the demo is linked.
        project.note && project.links && project.links.demo
          ? el("p", { className: "project-note", text: project.note })
          : null,
      ]),
    ]);
  }

  function buildingNextLine(projects) {
    if (!projects.length) return null;
    return el("p", { className: "building-next" }, [
      el("strong", { text: "Building next: " }),
      projects
        .map(function (p) {
          return p.title;
        })
        .join(", "),
    ]);
  }

  // "Nov 2024" -> sortable number (year * 12 + month); missing or unparsable -> 0.
  const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  function dateValue(date) {
    const m = /^([A-Za-z]{3})[a-z]*\.?\s+(\d{4})$/.exec((date || "").trim());
    if (!m) return 0;
    const month = MONTHS.indexOf(m[1].toLowerCase());
    return Number(m[2]) * 12 + (month < 0 ? 0 : month);
  }

  // Two ways to group the same cards: by domain (TRACKS, the default) or by
  // discipline (DISCIPLINES). Each group renders as one column/track.
  const VIEWS = {
    domain: { label: "By domain", heading: "Projects by domain", groups: TRACKS, key: "track" },
    discipline: { label: "By discipline", heading: "Projects by discipline", groups: DISCIPLINES, key: "discipline" },
  };

  // Which discipline each label belongs to; used only to catch a project
  // whose discipline none of its labels (solid or dashed) backs up.
  const LABEL_DISCIPLINE = {
    "Machine learning": "ds",
    "Deep learning": "ds",
    "Computer vision": "ds",
    NLP: "ds",
    "Probabilistic modeling": "ds",
    "Data modeling": "de",
    "Data engineering": "de",
    "Apps/APIs": "swe",
  };

  function checkDisciplines() {
    PROJECTS.forEach(function (p) {
      if (["ready", "wip", "next"].indexOf(p.status) < 0) return;
      if (!p.discipline) {
        console.warn("No discipline on " + p.id);
        return;
      }
      const labels = (p.labels || []).concat(p.labelsWip || []);
      if (!labels.length) return; // "next" projects have no labels yet
      const backed = labels.some(function (name) {
        return LABEL_DISCIPLINE[name] === p.discipline;
      });
      if (!backed) console.warn("Discipline of " + p.id + " (" + p.discipline + ") matches none of its labels");
    });
  }

  function renderGroups(viewName) {
    const view = VIEWS[viewName];
    const container = document.getElementById("tracks");
    container.textContent = "";
    document.getElementById("projects-heading").textContent = view.heading;
    view.groups.forEach(function (group) {
      const inGroup = PROJECTS.filter(function (p) {
        return p[view.key] === group.id;
      });
      // Cards: ready and in-progress (wip) together, newest date first.
      const cards = inGroup
        .filter(function (p) {
          return p.status === "ready" || p.status === "wip";
        })
        .sort(function (a, b) {
          return dateValue(b.date) - dateValue(a.date);
        });
      const next = inGroup.filter(function (p) {
        return p.status === "next";
      });
      if (!cards.length && !next.length) return;

      const headingId = "track-" + group.id;
      // On desktop the card area is a capped, scrollable column (see style.css);
      // on smaller screens it is a plain grid and never scrolls.
      const cardArea = cards.length
        ? el("div", { className: "track-cards-wrap" }, [
            el(
              "div",
              { className: "track-cards", role: "region", "aria-label": group.title + " projects" },
              cards.map(projectCard)
            ),
            el("p", { className: "scroll-hint", "aria-hidden": "true", text: "Scroll for more ↓" }),
          ])
        : null;
      container.appendChild(
        el("section", { className: "track track-" + group.id, "aria-labelledby": headingId }, [
          el("h3", { className: "track-title", id: headingId, text: group.title }),
          cardArea,
          buildingNextLine(next),
        ])
      );
    });
    watchTrackScroll();
  }

  // Switch above the columns; the choice is kept in the URL (?view=discipline)
  // so a shared link opens in the same view. No JS, no switch.
  function initViewSwitch() {
    const params = new URLSearchParams(window.location.search);
    let current = params.get("view") === "discipline" ? "discipline" : "domain";
    const buttons = {};
    const bar = el(
      "div",
      { className: "view-switch", role: "group", "aria-label": "Group projects" },
      Object.keys(VIEWS).map(function (name) {
        const button = el("button", { type: "button", className: "view-switch-button", text: VIEWS[name].label });
        button.addEventListener("click", function () {
          if (name === current) return;
          current = name;
          update();
          const url = new URLSearchParams(window.location.search);
          if (name === "domain") url.delete("view");
          else url.set("view", name);
          // Keep bare flags bare: "?preview", not "?preview=".
          const query = url.toString().replace(/=(?=&|$)/g, "");
          window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
          // Analytics event, not a page view (see the Umami note in index.html).
          if (window.umami && typeof window.umami.track === "function") {
            window.umami.track("Switch view", { view: name });
          }
        });
        buttons[name] = button;
        return button;
      })
    );
    function update() {
      Object.keys(buttons).forEach(function (name) {
        buttons[name].setAttribute("aria-pressed", String(name === current));
      });
      renderGroups(current);
    }
    const tracks = document.getElementById("tracks");
    tracks.parentNode.insertBefore(bar, tracks);
    update();
  }

  // Inner scroll areas are easy to miss: when (and only when) a track's card
  // area overflows, show a fade + "Scroll for more" hint until the bottom.
  // Called after every render; window listeners are added once.
  function updateTrackScroll(area) {
    const wrap = area.parentNode;
    const overflowing = area.scrollHeight - area.clientHeight > 1;
    const atEnd = area.scrollTop + area.clientHeight >= area.scrollHeight - 4;
    wrap.classList.toggle("is-overflowing", overflowing);
    wrap.classList.toggle("at-end", !overflowing || atEnd);
    // Only a scrollable area needs to be a keyboard tab stop.
    if (overflowing) area.setAttribute("tabindex", "0");
    else area.removeAttribute("tabindex");
  }

  let scrollPending = false;
  function updateAllTrackScroll() {
    if (scrollPending) return;
    scrollPending = true;
    window.requestAnimationFrame(function () {
      scrollPending = false;
      document.querySelectorAll(".track-cards").forEach(updateTrackScroll);
    });
  }

  let scrollWindowListeners = false;
  function watchTrackScroll() {
    document.querySelectorAll(".track-cards").forEach(function (area) {
      area.addEventListener(
        "scroll",
        function () {
          updateTrackScroll(area);
        },
        { passive: true }
      );
      // Late-loading images change the content height.
      area.querySelectorAll("img").forEach(function (img) {
        img.addEventListener("load", updateAllTrackScroll);
      });
    });
    if (!scrollWindowListeners) {
      scrollWindowListeners = true;
      window.addEventListener("resize", updateAllTrackScroll);
      window.addEventListener("load", updateAllTrackScroll);
    }
    updateAllTrackScroll();
  }

  // -------------------------------------------------------------------- nav
  function initNav() {
    const navToggle = document.querySelector(".nav-toggle");
    const siteNav = document.querySelector(".site-nav");

    function close() {
      navToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }

    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      siteNav.classList.toggle("is-open");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        close();
        navToggle.focus();
      }
    });
  }

  renderPreviewBanner();
  renderProfileLinks();
  renderExperience();
  renderEducation();
  checkDisciplines();
  initViewSwitch();
  initNav();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
