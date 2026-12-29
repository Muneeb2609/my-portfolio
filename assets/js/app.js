/* ==========================================================================
   Muneeb Ur Rehman | Portfolio Interactivity (Vanilla ES6+ & Bootstrap 5)
   Handles: Theme switch, spotlight, scroll reveal, active nav scrollspy,
            skills rendering, project filtering/search/empty state,
            inline architecture stepper, 13-part case study modal,
            roadmap filtering & progress bar, resume preview toggle,
            learning journal modal, validated demo contact form,
            copy-to-clipboard, back-to-top, and hash error handling.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const EMAIL = "sheikhsahib353@gmail.com";
  const THEME_KEY = "muneeb-theme";

  let currentFilter = "all";
  let currentSearch = "";
  let currentRoadmapFilter = "all";

  let caseModal = null;
  let journalModal = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ── 1. Theme Toggle (Night default / Day warm paper) ── */
  function initTheme() {
    const toggleBtn = document.getElementById("themeToggle");
    const thumb = document.getElementById("themeThumb");
    const label = document.getElementById("themeLabel");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      const next = theme === "day" ? "day" : "night";
      document.documentElement.setAttribute("data-theme", next);
      document.documentElement.style.colorScheme = next === "day" ? "light" : "dark";
      if (thumb) {
        thumb.classList.toggle("theme-toggle__thumb--day", next === "day");
        thumb.classList.toggle("theme-toggle__thumb--night", next === "night");
      }
      if (label) label.textContent = next === "day" ? "Day" : "Night";
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", String(next === "day"));
        toggleBtn.setAttribute(
          "aria-label",
          next === "day" ? "Switch to night mode" : "Switch to day mode"
        );
      }
      if (metaTheme) metaTheme.setAttribute("content", next === "day" ? "#f3efe6" : "#0c0d0f");
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    }

    const saved = document.documentElement.getAttribute("data-theme") || "night";
    applyTheme(saved);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const now = document.documentElement.getAttribute("data-theme");
        applyTheme(now === "day" ? "night" : "day");
      });
    }
  }

  /* ── 2. Hero Pointer Spotlight (mirrors template Opening.tsx) ── */
  function initSpotlight() {
    const hero = document.getElementById("top");
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let cx = 0;
    let cy = 0;
    function apply() {
      raf = 0;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      hero.style.setProperty("--spot-x", `${((cx - rect.left) / rect.width) * 100}%`);
      hero.style.setProperty("--spot-y", `${((cy - rect.top) / rect.height) * 100}%`);
    }
    hero.addEventListener("pointermove", (e) => {
      cx = e.clientX;
      cy = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  }

  /* ── 3. Scroll Reveal & Active Nav Scrollspy ── */
  function initRevealAndSpy() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
      );
      revealEls.forEach((el) => revealObs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    function setActive(id) {
      navLinks.forEach((link) => {
        const match = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", match);
        if (match) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if ("IntersectionObserver" in window && sections.length) {
      const spyObs = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActive(visible[0].target.id);
          }
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
      );
      sections.forEach((sec) => spyObs.observe(sec));
    }

    // Close mobile menu after clicking a nav link
    const collapseEl = document.getElementById("primaryNav");
    if (collapseEl && window.bootstrap) {
      collapseEl.querySelectorAll(".nav-link:not(.dropdown-toggle), .dropdown-item").forEach((link) => {
        link.addEventListener("click", () => {
          if (collapseEl.classList.contains("show")) {
            window.bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
          }
        });
      });
    }
  }

  /* ── 4. Render Skills & Learning Priorities (Module 4) ── */
  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (grid) {
      grid.innerHTML = DATA.skillsGroups
        .map(
          (group) => `
          <div class="col-lg-6">
            <div class="craft__group">
              <h3 class="craft__label">${escapeHtml(group.label)}</h3>
              ${group.items
                .map(
                  (item) => `
                  <div class="skill-item" title="${escapeHtml(item.desc)}">
                    <div class="skill-item__main">
                      <span class="craft__chip">${escapeHtml(item.name)}</span>
                      <span class="skill-level skill-level--${escapeHtml(item.levelClass)}">
                        ${item.levelClass === "applied" ? "Applied" : item.levelClass === "coursework" ? "Coursework" : "Foundational"}
                      </span>
                    </div>
                    <button
                      type="button"
                      class="skill-evidence-link"
                      data-open-case="${escapeHtml(item.evidenceId)}"
                    >
                      ${escapeHtml(item.evidenceLabel)} →
                    </button>
                  </div>`
                )
                .join("")}
            </div>
          </div>`
        )
        .join("");
    }

    const learningList = document.getElementById("learningNowList");
    if (learningList) {
      learningList.innerHTML = DATA.learningNow
        .map((line) => `<li>${escapeHtml(line)}</li>`)
        .join("");
    }

    const gapsList = document.getElementById("skillGapsList");
    if (gapsList) {
      gapsList.innerHTML = DATA.skillGaps
        .map((line) => `<li>${escapeHtml(line)}</li>`)
        .join("");
    }
  }

  /* ── 5. Render Project Gallery & Architecture Toggle (Module 6) ── */
  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    const empty = document.getElementById("projectsEmpty");
    const countEl = document.getElementById("projectCount");
    if (!grid || !empty) return;

    const q = currentSearch.trim().toLowerCase();
    const filtered = DATA.projects.filter((p) => {
      const catOk = currentFilter === "all" || p.category === currentFilter;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = [p.title, p.shortDesc, p.category, p.status, ...p.tech]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${DATA.projects.length} projects`;
    }

    if (!filtered.length) {
      grid.innerHTML = "";
      empty.classList.remove("d-none");
      return;
    }

    empty.classList.add("d-none");

    grid.innerHTML = filtered
      .map((p) => {
        const archNodesHtml = p.architecture.nodes
          .map(
            (n, i) => `
            <li class="case-arch__node ${i === 0 ? "is-active" : ""}">
              <button
                type="button"
                class="case-arch__node-btn"
                aria-expanded="${i === 0 ? "true" : "false"}"
                data-arch-step
              >
                <span class="case-arch__node-index">${String(i + 1).padStart(2, "0")}</span>
                <span>${escapeHtml(n.label)}</span>
              </button>
              <p class="case-arch__node-detail ${i === 0 ? "" : "d-none"}">
                ${escapeHtml(n.detail)}
              </p>
            </li>`
          )
          .join("");

        return `
        <div class="col-lg-6">
          <article class="case-card" id="project-${escapeHtml(p.id)}">
            <div class="case-card__media">
              <img
                src="${escapeHtml(p.image)}"
                alt="${escapeHtml(p.imageAlt)}"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="case__meta">
              <span class="case__index">${escapeHtml(p.index)}</span>
              <span class="case__status">${escapeHtml(p.status)}</span>
              <span class="case__category">${escapeHtml(p.category)}</span>
            </div>

            <h3 class="case__title">${escapeHtml(p.title)}</h3>
            <p class="case__context">${escapeHtml(p.shortDesc)}</p>

            <div class="case__tech" aria-label="Technologies used">
              ${p.tech
                .map((t) => `<span class="case__tech-chip">${escapeHtml(t)}</span>`)
                .join("")}
            </div>

            <div class="case-card__actions">
              <button
                type="button"
                class="btn-studio btn-studio--accent"
                data-open-case="${escapeHtml(p.id)}"
              >
                Open Full Case Study →
              </button>
              <button
                type="button"
                class="btn-studio btn-studio--ghost btn-studio--sm"
                data-toggle-arch="arch-${escapeHtml(p.id)}"
                aria-expanded="false"
                aria-controls="arch-${escapeHtml(p.id)}"
              >
                View Architecture +
              </button>
            </div>

            <div class="case-arch d-none" id="arch-${escapeHtml(p.id)}">
              <p class="small mb-2">${escapeHtml(p.architecture.summary)}</p>
              <p class="small font-mono-studio text-muted-studio mb-0">
                <span style="color: var(--accent)">FLOW:</span> ${escapeHtml(p.architecture.flow)}
              </p>
              <ol class="case-arch__nodes">${archNodesHtml}</ol>
            </div>
          </article>
        </div>`;
      })
      .join("");
  }

  function initProjectFilters() {
    const filterWrap = document.getElementById("projectFilters");
    const searchInput = document.getElementById("projectSearch");
    const resetBtn = document.getElementById("resetFiltersBtn");
    const emptyResetBtn = document.getElementById("emptyResetBtn");

    function updateFilterButtons() {
      if (!filterWrap) return;
      filterWrap.querySelectorAll("[data-filter]").forEach((btn) => {
        const active = btn.getAttribute("data-filter") === currentFilter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    function resetAll() {
      currentFilter = "all";
      currentSearch = "";
      if (searchInput) searchInput.value = "";
      updateFilterButtons();
      renderProjects();
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-filter]");
        if (!btn) return;
        currentFilter = btn.getAttribute("data-filter");
        updateFilterButtons();
        renderProjects();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        currentSearch = searchInput.value;
        renderProjects();
      });
    }

    if (resetBtn) resetBtn.addEventListener("click", resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAll);
  }

  /* ── 6. Case Study Modal (Module 7: All 13 Required Sections) ── */
  function openCaseStudy(id) {
    const p = DATA.projects.find((item) => item.id === id);
    if (!p) return;

    const modalEl = document.getElementById("caseStudyModal");
    const titleEl = document.getElementById("caseStudyModalTitle");
    const metaEl = document.getElementById("caseStudyModalMeta");
    const bodyEl = document.getElementById("caseStudyModalBody");
    const footEl = document.getElementById("caseStudyModalFooterNote");

    if (!modalEl || !titleEl || !metaEl || !bodyEl) return;

    metaEl.textContent = `Project ${p.index}: ${p.category}, ${p.status}`;
    titleEl.textContent = p.title;
    if (footEl) footEl.textContent = "All 13 case-study sections included. Individual academic work.";

    const c = p.caseStudy;
    const sections = [
      ["1. Project Overview", c.overview],
      ["2. Problem Statement", c.problem],
      ["3. Intended Users & Use Case", c.users],
      ["4. Objectives & Scope", c.objectives],
      ["5. Technologies, Tools & Methods", c.technologies],
      ["6. Design & Implementation Approach", c.approach],
      ["7. Important Features & Outputs", c.features],
      ["8. Screenshots, Diagrams & Evidence", c.evidence],
      ["9. Challenges Encountered & Solutions", c.challenges],
      ["10. Testing & Evaluation", c.testing],
      ["11. Results & Known Limitations", c.results],
      ["12. Lessons Learned & Future Improvements", c.lessons],
      ["13. Source Code & Supporting Artifacts", c.sources]
    ];

    const mediaHtml = p.diagram
      ? `
      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <img class="img-fluid rounded border" style="border-color: var(--line-strong) !important" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" />
          <p class="small font-mono-studio text-muted-studio mt-1 mb-0">Actual frame from test dataset (frame_0001.jpg)</p>
        </div>
        <div class="col-md-6">
          <img class="img-fluid rounded border" style="border-color: var(--line-strong) !important" src="${escapeHtml(p.diagram)}" alt="${escapeHtml(p.diagramAlt)}" />
          <p class="small font-mono-studio text-muted-studio mt-1 mb-0">Pipeline diagram matching final_surveillance_system.py</p>
        </div>
      </div>`
      : `
      <div class="mb-4">
        <img class="img-fluid rounded border" style="border-color: var(--line-strong) !important; max-height: 22rem; width: 100%; object-fit: contain; background: #0c0d0f;" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" />
      </div>`;

    const benchmarkHtml = p.benchmark?.length
      ? `
      <div class="studio-panel mb-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
          <p class="studio-panel__label mb-0">Verified Test-Set Benchmark (model_comparison.csv)</p>
          ${p.benchmarkCsv ? `<a class="btn-studio btn-studio--ghost btn-studio--sm" href="${escapeHtml(p.benchmarkCsv)}" download="model_comparison.csv">Download CSV ↓</a>` : ""}
        </div>
        <div class="table-responsive">
          <table class="table table-hover table-studio">
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">Accuracy</th>
                <th scope="col">Precision</th>
                <th scope="col">Recall</th>
                <th scope="col">F1 Score</th>
                <th scope="col">Role</th>
              </tr>
            </thead>
            <tbody>
              ${p.benchmark
                .map(
                  (row) => `
                  <tr>
                    <td>${escapeHtml(row.model)}</td>
                    <td>${escapeHtml(row.accuracy)}</td>
                    <td>${escapeHtml(row.precision)}</td>
                    <td>${escapeHtml(row.recall)}</td>
                    <td>${escapeHtml(row.f1)}</td>
                    <td>${escapeHtml(row.note)}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>`
      : "";

    const plotsHtml = p.plots?.length
      ? `
      <div class="mb-4">
        <p class="studio-panel__label mb-2">Actual Training &amp; Validation Curves (results archive)</p>
        <div class="row g-3">
          ${p.plots
            .map(
              (pl) => `
              <div class="col-md-6">
                <figure class="m-0">
                  <img class="img-fluid rounded border" style="border-color: var(--line-strong) !important; background: #fff;" src="${escapeHtml(pl.src)}" alt="${escapeHtml(pl.alt)}" loading="lazy" />
                  <figcaption class="small font-mono-studio text-muted-studio mt-1">${escapeHtml(pl.caption)}</figcaption>
                </figure>
              </div>`
            )
            .join("")}
        </div>
        <p class="small text-muted-studio mt-2 mb-0">
          *ResNet50 curve PNG reflects an earlier base training run (~55% validation accuracy), while
          <code>model_comparison.csv</code> records the final evaluated ResNet50 checkpoint at 74.77% accuracy.
        </p>
      </div>`
      : "";

    bodyEl.innerHTML = `
      ${mediaHtml}
      ${benchmarkHtml}
      ${plotsHtml}
      <div class="d-flex flex-wrap gap-2 mb-4">
        ${p.tech.map((t) => `<span class="case__tech-chip">${escapeHtml(t)}</span>`).join("")}
      </div>
      <div class="row g-3">
        ${sections
          .map(
            ([heading, text], idx) => `
            <div class="${idx === 12 ? "col-12" : "col-md-6"}">
              <div class="case-section-block">
                <h4>${escapeHtml(heading)}</h4>
                <p class="mb-0">${escapeHtml(text)}</p>
              </div>
            </div>`
          )
          .join("")}
      </div>`;

    if (window.bootstrap) {
      caseModal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      caseModal.show();
    }
    try {
      history.replaceState(null, "", `#case/${encodeURIComponent(id)}`);
    } catch (e) {}
  }

  /* ── 7. Render Career Roadmap (Module 8) ── */
  function renderRoadmap() {
    const grid = document.getElementById("roadmapGrid");
    const summaryEl = document.getElementById("roadmapSummaryText");
    const barEl = document.getElementById("roadmapProgressBar");
    const wrapEl = document.getElementById("roadmapProgressWrap");
    if (!grid) return;

    const allMilestones = DATA.roadmap.flatMap((s) => s.milestones);
    const completed = allMilestones.filter((m) => m.status === "Completed").length;
    const inProg = allMilestones.filter((m) => m.status === "In Progress").length;
    const planned = allMilestones.filter((m) => m.status === "Planned").length;
    const overallPct = Math.round(((completed + inProg * 0.5) / allMilestones.length) * 100);

    if (summaryEl) {
      summaryEl.textContent = `${completed} Completed, ${inProg} In Progress, ${planned} Planned across 4 stages (12-month horizon).`;
    }
    if (barEl) barEl.style.width = `${overallPct}%`;
    if (wrapEl) {
      wrapEl.setAttribute("aria-valuenow", String(overallPct));
      wrapEl.setAttribute("aria-valuemin", "0");
      wrapEl.setAttribute("aria-valuemax", "100");
    }

    const stagesHtml = DATA.roadmap
      .map((stage) => {
        const visibleMilestones = stage.milestones.filter(
          (m) => currentRoadmapFilter === "all" || m.status === currentRoadmapFilter
        );
        if (!visibleMilestones.length) return "";

        const statusClass = stage.status.toLowerCase().replace(/\s+/g, "-");
        return `
        <div class="col-lg-6">
          <div class="roadmap-stage">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
              <span class="font-mono-studio small" style="color: var(--accent)">
                ${escapeHtml(stage.timeframe)}
              </span>
              <span class="status-pill status-pill--${escapeHtml(statusClass)}">
                ${escapeHtml(stage.status)}
              </span>
            </div>
            <h3 class="font-display-studio fs-5 mb-3">${escapeHtml(stage.stage)}</h3>
            <div class="d-flex flex-column gap-3">
              ${visibleMilestones
                .map((m) => {
                  const mClass = m.status.toLowerCase().replace(/\s+/g, "-");
                  return `
                  <div class="case-section-block">
                    <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
                      <strong style="font-size: 0.94rem; color: var(--text)">${escapeHtml(m.title)}</strong>
                      <span class="status-pill status-pill--${escapeHtml(mClass)}">${escapeHtml(m.status)}</span>
                    </div>
                    <p class="small mb-1"><strong>Completion criteria:</strong> ${escapeHtml(m.criteria)}</p>
                    <p class="small mb-1"><strong>Output:</strong> ${escapeHtml(m.output)}</p>
                    <p class="small mb-0"><strong>Resource:</strong> ${escapeHtml(m.resource)}</p>
                  </div>`;
                })
                .join("")}
            </div>
          </div>
        </div>`;
      })
      .filter(Boolean)
      .join("");

    grid.innerHTML =
      stagesHtml ||
      `<div class="col-12"><div class="empty-state"><p class="mb-0 text-muted-studio">No milestones currently marked "${escapeHtml(currentRoadmapFilter)}".</p></div></div>`;
  }

  function initRoadmapFilters() {
    const wrap = document.getElementById("roadmapFilters");
    if (!wrap) return;
    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-status]");
      if (!btn) return;
      currentRoadmapFilter = btn.getAttribute("data-status");
      wrap.querySelectorAll("[data-status]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderRoadmap();
    });
  }

  /* ── 8. Render Learning Journal (Module 10) ── */
  function renderJournal() {
    const grid = document.getElementById("journalGrid");
    if (!grid) return;

    grid.innerHTML = DATA.journalEntries
      .map(
        (entry) => `
        <div class="col-md-6">
          <article class="journal-card">
            <div class="journal-card__meta">
              <span class="journal-card__topic">${escapeHtml(entry.topic)}</span>
              <time>${escapeHtml(entry.date)}</time>
            </div>
            <h3 class="font-display-studio fs-5 mb-2">${escapeHtml(entry.title)}</h3>
            <p class="text-muted-studio small mb-3">${escapeHtml(entry.excerpt)}</p>
            <div class="mt-auto">
              <button
                type="button"
                class="btn-studio btn-studio--ghost btn-studio--sm"
                data-open-journal="${escapeHtml(entry.id)}"
              >
                Read Entry &amp; Code Note →
              </button>
            </div>
          </article>
        </div>`
      )
      .join("");
  }

  function openJournalEntry(id) {
    const entry = DATA.journalEntries.find((j) => j.id === id);
    if (!entry) return;
    const modalEl = document.getElementById("journalModal");
    const metaEl = document.getElementById("journalModalMeta");
    const titleEl = document.getElementById("journalModalTitle");
    const bodyEl = document.getElementById("journalModalBody");
    if (!modalEl || !titleEl || !metaEl || !bodyEl) return;

    metaEl.textContent = `${entry.topic} (${entry.date})`;
    titleEl.textContent = entry.title;
    bodyEl.innerHTML = `
      <div class="d-flex flex-column gap-3">
        <div class="case-section-block">
          <h4>What Was Learned</h4>
          <p class="mb-0">${escapeHtml(entry.learned)}</p>
        </div>
        <div class="case-section-block">
          <h4>Specific Challenge or Question</h4>
          <p class="mb-0">${escapeHtml(entry.challenge)}</p>
        </div>
        <div class="case-section-block">
          <h4>How It Was Investigated / Resolved</h4>
          <p class="mb-0">${escapeHtml(entry.resolution)}</p>
        </div>
        <div class="case-section-block">
          <h4>Reflection &amp; Next Improvement</h4>
          <p class="mb-0">${escapeHtml(entry.reflection)}</p>
        </div>
        <div>
          <p class="studio-panel__label mb-1">Supporting Code Note</p>
          <pre class="code-block-studio"><code>${escapeHtml(entry.snippet)}</code></pre>
        </div>
      </div>`;

    if (window.bootstrap) {
      journalModal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      journalModal.show();
    }
  }

  /* ── 9. Event Delegation for Cards, Evidence, Architecture, Journal ── */
  function initDelegatedClicks() {
    document.addEventListener("click", (e) => {
      const openCaseBtn = e.target.closest("[data-open-case]");
      if (openCaseBtn) {
        e.preventDefault();
        openCaseStudy(openCaseBtn.getAttribute("data-open-case"));
        return;
      }

      const openJournalBtn = e.target.closest("[data-open-journal]");
      if (openJournalBtn) {
        e.preventDefault();
        openJournalEntry(openJournalBtn.getAttribute("data-open-journal"));
        return;
      }

      const archToggle = e.target.closest("[data-toggle-arch]");
      if (archToggle) {
        const panelId = archToggle.getAttribute("data-toggle-arch");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const hidden = panel.classList.toggle("d-none");
        archToggle.setAttribute("aria-expanded", String(!hidden));
        archToggle.textContent = hidden ? "View Architecture +" : "Hide Architecture -";
        return;
      }

      const archStep = e.target.closest("[data-arch-step]");
      if (archStep) {
        const list = archStep.closest(".case-arch__nodes");
        if (!list) return;
        const clickedLi = archStep.closest(".case-arch__node");
        list.querySelectorAll(".case-arch__node").forEach((li) => {
          const isTarget = li === clickedLi;
          li.classList.toggle("is-active", isTarget);
          const btn = li.querySelector("[data-arch-step]");
          const detail = li.querySelector(".case-arch__node-detail");
          if (btn) btn.setAttribute("aria-expanded", String(isTarget));
          if (detail) detail.classList.toggle("d-none", !isTarget);
        });
      }
    });

    // Clear #case/... hash when modal closes
    const caseModalEl = document.getElementById("caseStudyModal");
    if (caseModalEl) {
      caseModalEl.addEventListener("hidden.bs.modal", () => {
        if (window.location.hash.startsWith("#case/")) {
          try {
            history.replaceState(null, "", "#projects");
          } catch (e) {}
        }
      });
    }
  }

  /* ── 10. Resume Embedded Preview Toggle (Module 9) ── */
  function initResumePreview() {
    const btn = document.getElementById("toggleResumePreviewBtn");
    const panel = document.getElementById("resumePreviewPanel");
    const embed = panel ? panel.querySelector(".resume-embed") : null;
    const notice = document.getElementById("resumeMobileNotice");
    if (!btn || !panel) return;

    // Mobile browsers (Android/iOS Chrome, Safari) have no inline PDF viewer, so
    // <object data="*.pdf"> renders blank or the raw fallback text. Detect them
    // once and show an actionable notice instead of a broken preview box.
    const isMobileLike =
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && window.matchMedia("(pointer: coarse)").matches);
    if (isMobileLike && embed && notice) {
      embed.classList.add("d-none");
      notice.classList.remove("d-none");
    }

    btn.addEventListener("click", () => {
      const hidden = panel.classList.toggle("d-none");
      btn.setAttribute("aria-expanded", String(!hidden));
      btn.textContent = hidden ? "Toggle Preview" : "Hide Preview";
      if (!hidden) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* ── 11. Copy Email Helper ── */
  function initCopyEmail() {
    const feedback = document.getElementById("copyFeedback");
    async function copyHandler(btn) {
      try {
        await navigator.clipboard.writeText(EMAIL);
        if (feedback) feedback.textContent = `Copied ${EMAIL} to clipboard.`;
        const orig = btn.textContent;
        btn.textContent = "Copied ✓";
        setTimeout(() => (btn.textContent = orig), 2200);
      } catch (err) {
        if (feedback) feedback.textContent = `Copy manually: ${EMAIL}`;
      }
    }

    ["copyEmailBtn", "copyEmailResumeBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", () => copyHandler(el));
    });
  }

  /* ── 12. Validated Truthful Demonstration Contact Form (Module 11) ── */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");
    if (!form || !feedback) return;

    const fields = {
      name: { input: document.getElementById("contactName"), err: document.getElementById("nameError") },
      email: { input: document.getElementById("contactEmail"), err: document.getElementById("emailError") },
      subject: { input: document.getElementById("contactSubject"), err: document.getElementById("subjectError") },
      message: { input: document.getElementById("contactMessage"), err: document.getElementById("messageError") }
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(key, msg) {
      const f = fields[key];
      if (!f.input || !f.err) return;
      if (msg) {
        f.input.classList.add("is-invalid");
        f.input.setAttribute("aria-invalid", "true");
        f.err.textContent = msg;
      } else {
        f.input.classList.remove("is-invalid");
        f.input.removeAttribute("aria-invalid");
        f.err.textContent = "";
      }
    }

    function validateField(key) {
      const val = fields[key].input.value.trim();
      if (!val) {
        setFieldError(key, "This field is required.");
        return false;
      }
      if (key === "name" && val.length < 2) {
        setFieldError(key, "Please enter at least 2 characters for your name.");
        return false;
      }
      if (key === "email" && !emailRegex.test(val)) {
        setFieldError(key, "Please enter a valid email address (e.g. name@example.com).");
        return false;
      }
      if (key === "subject" && val.length < 4) {
        setFieldError(key, "Subject should be at least 4 characters.");
        return false;
      }
      if (key === "message" && val.length < 15) {
        setFieldError(key, "Please include at least 15 characters in your message.");
        return false;
      }
      setFieldError(key, "");
      return true;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].input?.addEventListener("blur", () => validateField(key));
      fields[key].input?.addEventListener("input", () => {
        if (fields[key].input.classList.contains("is-invalid")) {
          validateField(key);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // Never clear user input on failure. Validate every field honestly.
      const results = Object.keys(fields).map((k) => validateField(k));
      const allValid = results.every(Boolean);

      if (!allValid) {
        const firstInvalid = Object.keys(fields).find((k) =>
          fields[k].input.classList.contains("is-invalid")
        );
        if (firstInvalid) fields[firstInvalid].input.focus();
        feedback.innerHTML = `
          <div class="demo-notice" role="alert">
            Please fix the highlighted fields above. Your entered information has been preserved.
          </div>`;
        return;
      }

      const name = fields.name.input.value.trim();
      const senderEmail = fields.email.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const mailtoHref =
        `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`)}`;

      // Truthful demo feedback: explicitly NOT claiming the message was sent!
      feedback.innerHTML = `
        <div class="demo-result" role="status">
          <p class="fw-semibold mb-1">Validation passed. Message NOT sent (demonstration form).</p>
          <p class="small text-muted-studio mb-3">
            Because this static portfolio has no connected mail backend, nothing was transmitted.
            Your entries are preserved below so you can open your email app to send the message directly.
          </p>
          <div class="d-flex flex-wrap gap-2">
            <a class="btn-studio btn-studio--primary btn-studio--sm" href="${mailtoHref}">
              Open Draft in Email App ↗
            </a>
            <button type="button" class="btn-studio btn-studio--ghost btn-studio--sm" id="clearDemoFormBtn">
              Clear Form
            </button>
          </div>
        </div>`;

      const clearBtn = document.getElementById("clearDemoFormBtn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          form.reset();
          Object.keys(fields).forEach((k) => setFieldError(k, ""));
          feedback.innerHTML = "";
        });
      }
    });
  }

  /* ── 13. Back-to-Top Button & Year ── */
  function initUtilities() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const btt = document.getElementById("backToTop");
    if (btt) {
      window.addEventListener(
        "scroll",
        () => {
          btt.classList.toggle("is-visible", window.scrollY > 420);
        },
        { passive: true }
      );
      btt.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      });
    }

    // Handle deep links & invalid #case/... hashes gracefully (Module 12 error handling)
    const hash = window.location.hash;
    if (hash.startsWith("#case/")) {
      const id = decodeURIComponent(hash.slice(6));
      if (DATA.projects.some((p) => p.id === id)) {
        openCaseStudy(id);
      } else {
        const countEl = document.getElementById("projectCount");
        if (countEl) {
          countEl.textContent = `Requested case study "${id}" was not found. Showing all ${DATA.projects.length} projects.`;
        }
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initSpotlight();
    initRevealAndSpy();
    renderSkills();
    renderProjects();
    initProjectFilters();
    renderRoadmap();
    initRoadmapFilters();
    renderJournal();
    initDelegatedClicks();
    initResumePreview();
    initCopyEmail();
    initContactForm();
    initUtilities();
  });
})();
