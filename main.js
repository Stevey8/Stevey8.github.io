/*
 * Renders the site from the globals in projects.js and wires up the nav.
 * Add ?preview to the URL to see every missing link/image as a dashed chip.
 */
(function () {
  "use strict";

  const PREVIEW = new URLSearchParams(window.location.search).has("preview");

  const LINK_LABELS = {
    demo: "Try it",
    code: "Code",
    report: "Report (PDF)",
    notebook: "Notebook",
  };
  const LINK_ORDER = ["demo", "report", "notebook", "code"];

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
    const badgeClass = project.badge === "Live tool" ? "badge badge-live" : "badge badge-neutral";
    const items = [el("span", { className: badgeClass, text: project.badge })];
    if (project.date) items.push(el("span", { className: "project-date", text: project.date }));
    if (project.team) items.push(el("span", { className: "project-date", text: "Team project" }));
    return el("div", { className: "project-meta" }, items);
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
    // Hero buttons: Resume, GitHub, LinkedIn, Email.
    const hero = document.getElementById("hero-actions");
    [
      linkOrMissing("resume", PROFILE.resume, "Resume", null, "button primary"),
      linkOrMissing("github", PROFILE.github, "GitHub", null),
      linkOrMissing("linkedin", PROFILE.linkedin, "LinkedIn", null),
      PROFILE.email ? el("a", { className: "button secondary", href: "mailto:" + PROFILE.email, text: "Email" }) : null,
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

    // Contact block in the footer.
    const contact = document.getElementById("contact-links");
    if (PROFILE.email) {
      contact.appendChild(el("a", { href: "mailto:" + PROFILE.email, text: PROFILE.email }));
    }
    if (PROFILE.linkedin) {
      contact.appendChild(
        el("a", { href: PROFILE.linkedin, target: "_blank", rel: "noopener noreferrer", text: "LinkedIn" })
      );
    }
    if (PROFILE.github) {
      contact.appendChild(
        el("a", { href: PROFILE.github, target: "_blank", rel: "noopener noreferrer", text: "GitHub" })
      );
    }
  }

  function renderFeatured() {
    const slot = document.getElementById("featured-slot");
    const featured = PROJECTS.filter(function (p) {
      return p.status === "ready" && p.featured;
    });
    if (!featured.length) {
      document.getElementById("featured").remove();
      return;
    }
    featured.forEach(function (project) {
      const media = projectImage(project, "featured-image");
      const body = el("div", { className: "featured-body" }, [
        projectMeta(project),
        el("h3", { text: project.title }),
        el("p", { className: "featured-summary", text: project.summary }),
        tagList(project.tags),
        projectLinks(project),
        project.note && project.links && project.links.demo
          ? el("p", { className: "project-note", text: project.note })
          : null,
      ]);
      // Two columns only when there is something to show on the right: the
      // screenshot, or (in ?preview) its missing-image chip.
      const mediaWrap = media ? el("div", { className: "featured-media" }, [media]) : null;
      const card = el("article", { className: "featured-card" + (media ? " has-media" : "") }, [body, mediaWrap]);
      if (media && media.tagName === "IMG") {
        // A broken image path: projectImage swaps in the chip (preview) or
        // nothing (public); in the public case let the body take the width.
        media.addEventListener("error", function () {
          if (!mediaWrap.firstElementChild) {
            mediaWrap.remove();
            card.classList.remove("has-media");
          }
        });
      }
      slot.appendChild(card);
    });
  }

  function renderExperience() {
    const list = document.getElementById("experience-list");
    EXPERIENCE.forEach(function (job) {
      list.appendChild(
        el("li", { className: "experience-row" }, [
          el("div", { className: "experience-when" }, [
            el("p", { className: "experience-dates", text: job.dates }),
            el("p", { className: "experience-location", text: job.location }),
          ]),
          el("div", { className: "experience-what" }, [
            el("h3", {}, [job.org, el("span", { className: "experience-role", text: " · " + job.role })]),
            el("p", { text: job.summary }),
          ]),
        ])
      );
    });

    const edu = document.getElementById("education-line");
    edu.textContent =
      "Education: " +
      EDUCATION.map(function (e) {
        return e.school + ", " + e.degree + " (" + e.dates + ")";
      }).join("; ");
  }

  function projectCard(project) {
    const media = projectImage(project, "card-image");
    return el("article", { className: "project-card" }, [
      media,
      el("div", { className: "project-body" }, [
        projectMeta(project),
        el("h4", { text: project.title }),
        el("p", { className: "project-summary", text: project.summary }),
        tagList(project.tags),
        projectLinks(project),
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

  function renderTracks() {
    const container = document.getElementById("tracks");
    TRACKS.forEach(function (track) {
      const inTrack = PROJECTS.filter(function (p) {
        return p.track === track.id;
      });
      const cards = inTrack.filter(function (p) {
        return p.status === "ready" && !p.featured;
      });
      const next = inTrack.filter(function (p) {
        return p.status === "next";
      });
      if (!cards.length && !next.length) return;

      const headingId = "track-" + track.id;
      // On desktop the card area is a capped, scrollable column (see style.css);
      // on smaller screens it is a plain grid and never scrolls.
      const cardArea = cards.length
        ? el("div", { className: "track-cards-wrap" }, [
            el(
              "div",
              { className: "track-cards", role: "region", "aria-label": track.title + " projects" },
              cards.map(projectCard)
            ),
            el("p", { className: "scroll-hint", "aria-hidden": "true", text: "Scroll for more ↓" }),
          ])
        : null;
      container.appendChild(
        el("section", { className: "track track-" + track.id, "aria-labelledby": headingId }, [
          el("h3", { className: "track-title", id: headingId, text: track.title }),
          cardArea,
          buildingNextLine(next),
        ])
      );
    });
  }

  // Inner scroll areas are easy to miss: when (and only when) a track's card
  // area overflows, show a fade + "Scroll for more" hint until the bottom.
  function initTrackScroll() {
    const areas = Array.prototype.slice.call(document.querySelectorAll(".track-cards"));
    if (!areas.length) return;

    function update(area) {
      const wrap = area.parentNode;
      const overflowing = area.scrollHeight - area.clientHeight > 1;
      const atEnd = area.scrollTop + area.clientHeight >= area.scrollHeight - 4;
      wrap.classList.toggle("is-overflowing", overflowing);
      wrap.classList.toggle("at-end", !overflowing || atEnd);
      // Only a scrollable area needs to be a keyboard tab stop.
      if (overflowing) area.setAttribute("tabindex", "0");
      else area.removeAttribute("tabindex");
    }

    let pending = false;
    function updateAll() {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(function () {
        pending = false;
        areas.forEach(update);
      });
    }

    areas.forEach(function (area) {
      area.addEventListener(
        "scroll",
        function () {
          update(area);
        },
        { passive: true }
      );
      // Late-loading images change the content height.
      area.querySelectorAll("img").forEach(function (img) {
        img.addEventListener("load", updateAll);
      });
    });
    window.addEventListener("resize", updateAll);
    window.addEventListener("load", updateAll);
    updateAll();
  }

  function renderExperiments() {
    const items = PROJECTS.filter(function (p) {
      return p.track === "experiments" && (p.status === "ready" || p.status === "next");
    });
    const section = document.getElementById("experiments");
    if (!items.length) {
      section.remove();
      return;
    }
    const line = document.getElementById("experiments-line");
    items.forEach(function (p, i) {
      if (i > 0) line.appendChild(document.createTextNode(", "));
      const href = p.links && (p.links.demo || p.links.code);
      if (p.status === "ready" && href) {
        line.appendChild(el("a", { href: href, target: "_blank", rel: "noopener noreferrer", text: p.title }));
      } else {
        line.appendChild(document.createTextNode(p.title + (p.status === "next" ? " (in progress)" : "")));
      }
    });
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
  renderFeatured();
  renderExperience();
  renderTracks();
  renderExperiments();
  initNav();
  initTrackScroll();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
