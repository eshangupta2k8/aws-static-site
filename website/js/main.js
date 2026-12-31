/* ==========================================================================
   Portfolio Interactions & Dynamic Rendering
   ========================================================================== */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || {
    projects: [],
    journey: [],
    certifications: [],
    showUpcomingProjectSlot: false
  };

  function el(tag, options, children) {
    const node = document.createElement(tag);
    if (options) {
      if (options.className) node.className = options.className;
      if (options.text !== undefined) node.textContent = options.text;
      if (options.attrs) {
        Object.keys(options.attrs).forEach((key) => {
          node.setAttribute(key, options.attrs[key]);
        });
      }
    }
    if (Array.isArray(children)) {
      children.forEach((child) => {
        if (child) node.appendChild(child);
      });
    }
    return node;
  }

  /* 1. Theme Toggle (Default: dark navy) */
  function initTheme() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme, persist) {
      root.setAttribute("data-theme", theme);
      if (themeMeta) {
        themeMeta.setAttribute("content", theme === "light" ? "#f6f8fb" : "#0b1018");
      }
      if (toggleBtn) {
        const nextLabel =
          theme === "light" ? "Switch to dark theme" : "Switch to light theme";
        toggleBtn.setAttribute("aria-label", nextLabel);
        toggleBtn.setAttribute("title", nextLabel);
      }
      if (persist) {
        try {
          localStorage.setItem("portfolio-theme", theme);
        } catch (err) {
          /* Ignore storage errors in restricted browsing modes */
        }
      }
    }

    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(current, false);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const active =
          root.getAttribute("data-theme") === "light" ? "light" : "dark";
        applyTheme(active === "dark" ? "light" : "dark", true);
      });
    }
  }

  /* 2. Mobile Navigation Drawer */
  function initMobileNav() {
    const header = document.querySelector(".site-header");
    const toggle = document.getElementById("menu-toggle");
    const panel = document.getElementById("mobile-nav");
    if (!toggle || !panel) return;

    function setOpen(open) {
      panel.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
    }

    toggle.addEventListener("click", () => {
      setOpen(!panel.classList.contains("is-open"));
    });

    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        panel.classList.contains("is-open") &&
        header &&
        !header.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && panel.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 680 && panel.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* 3. Projects Rendering & Category Filtering */
  function renderProjectItem(project) {
    const item = el("article", { className: "project-item" });

    const metaParts = [project.category, project.status].filter(Boolean);
    if (metaParts.length > 0) {
      item.appendChild(
        el("p", { className: "project-meta", text: metaParts.join(" · ") })
      );
    }

    item.appendChild(el("h3", { className: "project-title", text: project.title }));
    item.appendChild(
      el("p", { className: "project-description", text: project.description })
    );

    if (Array.isArray(project.flow) && project.flow.length > 0) {
      const flowList = el("ol", { className: "pipeline-steps" });
      project.flow.forEach((step) => {
        flowList.appendChild(
          el("li", { className: "pipeline-step", text: step.name })
        );
      });

      item.appendChild(
        el("div", { className: "pipeline" }, [
          el("p", { className: "pipeline-label", text: "How it runs" }),
          flowList
        ])
      );
    }

    if (Array.isArray(project.highlights) && project.highlights.length > 0) {
      const list = el("ul", { className: "project-highlights" });
      project.highlights.forEach((point) => {
        list.appendChild(el("li", { text: point }));
      });
      item.appendChild(list);
    }

    if (project.roles) {
      item.appendChild(
        el("p", { className: "project-roles", text: project.roles })
      );
    }

    if (project.futureEnhancements) {
      const enh = project.futureEnhancements;
      const enhList = el("ul", { className: "enhancement-list" });
      (enh.items || []).forEach((point) => {
        enhList.appendChild(el("li", { text: point }));
      });

      item.appendChild(
        el("div", { className: "project-enhancements" }, [
          el("h4", { className: "enhancements-heading", text: "Future Enhancements" }),
          el("p", { className: "enhancement-title", text: enh.title }),
          enhList,
          enh.note ? el("p", { className: "enhancement-note", text: enh.note }) : null
        ])
      );
    }

    if (Array.isArray(project.technologies) && project.technologies.length > 0) {
      item.appendChild(
        el("p", {
          className: "project-stack",
          text: project.technologies.join(" · ")
        })
      );
    }

    const linksWrap = el("div", { className: "project-links" });
    if (project.repoUrl) {
      linksWrap.appendChild(
        el("a", {
          className: "inline-link",
          text: "Source code on GitHub",
          attrs: {
            href: project.repoUrl,
            target: "_blank",
            rel: "noopener noreferrer"
          }
        })
      );
    }
    if (project.liveUrl) {
      linksWrap.appendChild(
        el("a", {
          className: "inline-link",
          text: "Live site",
          attrs: {
            href: project.liveUrl,
            target: "_blank",
            rel: "noopener noreferrer"
          }
        })
      );
    }
    if (linksWrap.childNodes.length > 0) {
      item.appendChild(linksWrap);
    }

    return item;
  }

  function initProjects() {
    const listEl = document.getElementById("projects-list");
    const filterEl = document.getElementById("project-filters");
    if (!listEl) return;

    const projects = Array.isArray(data.projects) ? data.projects : [];
    const categories = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );

    let activeCategory = "All";

    function renderList() {
      listEl.innerHTML = "";
      const visible =
        activeCategory === "All"
          ? projects
          : projects.filter((p) => p.category === activeCategory);

      visible.forEach((project) => {
        listEl.appendChild(renderProjectItem(project));
      });

      if (data.showUpcomingProjectSlot && activeCategory === "All") {
        listEl.appendChild(
          el("p", {
            className: "projects-more",
            text: "More projects in Linux, DevOps, and machine learning will show up here as I finish them."
          })
        );
      }
    }

    if (filterEl) {
      filterEl.innerHTML = "";
      if (categories.length > 1) {
        ["All", ...categories].forEach((category) => {
          const btn = el("button", {
            className: "filter-btn",
            text: category,
            attrs: {
              type: "button",
              "aria-pressed": String(category === activeCategory)
            }
          });
          btn.addEventListener("click", () => {
            activeCategory = category;
            filterEl.querySelectorAll(".filter-btn").forEach((other) => {
              other.setAttribute(
                "aria-pressed",
                String(other.textContent === activeCategory)
              );
            });
            renderList();
          });
          filterEl.appendChild(btn);
        });
        filterEl.hidden = false;
      } else {
        filterEl.hidden = true;
      }
    }

    renderList();
  }

  /* 4. Timeline & Certifications */
  function initJourney() {
    const timelineEl = document.getElementById("journey-timeline");
    if (timelineEl && Array.isArray(data.journey) && data.journey.length > 0) {
      timelineEl.innerHTML = "";
      data.journey.forEach((entry) => {
        timelineEl.appendChild(
          el("li", { className: "timeline-item" }, [
            el("p", { className: "timeline-period", text: entry.period }),
            el("div", null, [
              el("h3", { className: "timeline-title", text: entry.title }),
              el("p", { className: "timeline-org", text: entry.organization }),
              el("p", { className: "timeline-detail", text: entry.detail })
            ])
          ])
        );
      });
    }

    const certsEl = document.getElementById("certifications-list");
    if (certsEl && Array.isArray(data.certifications) && data.certifications.length > 0) {
      certsEl.className = "cert-list";
      certsEl.innerHTML = "";
      data.certifications.forEach((cert) => {
        const meta = [cert.issuer, cert.date].filter(Boolean).join(" · ");
        const body = el("div", null, [
          el("p", { className: "timeline-title", text: cert.name }),
          meta ? el("p", { className: "timeline-detail", text: meta }) : null
        ]);
        if (cert.credentialUrl) {
          body.appendChild(
            el("a", {
              className: "inline-link",
              text: "View certificate",
              attrs: {
                href: cert.credentialUrl,
                target: "_blank",
                rel: "noopener noreferrer"
              }
            })
          );
        }
        certsEl.appendChild(body);
      });
    }
  }

  /* 5. Copy Email Action */
  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const feedback = document.getElementById("copy-feedback");
    if (!btn || !feedback) return;

    let resetTimer = null;

    function showStatus(message) {
      feedback.textContent = message;
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        feedback.textContent = "";
      }, 2800);
    }

    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "";
      if (!email) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          showStatus("Copied to clipboard.");
          return;
        }
      } catch (err) {
        /* Fall through to legacy copy method */
      }

      const helper = document.createElement("textarea");
      helper.value = email;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        const copied = document.execCommand("copy");
        showStatus(
          copied
            ? "Copied to clipboard."
            : "Could not copy automatically. Email: " + email
        );
      } catch (err) {
        showStatus("Could not copy automatically. Email: " + email);
      } finally {
        document.body.removeChild(helper);
      }
    });
  }

  /* 6. Active Navigation Highlight on Scroll */
  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(
      document.querySelectorAll(".nav-link, .mobile-nav-link")
    );
    if (sections.length === 0 || navLinks.length === 0) return;

    function setActive(id) {
      navLinks.forEach((link) => {
        const matches = Boolean(id) && link.getAttribute("href") === `#${id}`;
        if (matches) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function updateFromScroll() {
      const headerOffset = 96;
      const scrollY = window.scrollY;
      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      if (scrollY + headerOffset < sections[0].offsetTop) {
        setActive("");
        return;
      }

      let currentId = sections[0].id;
      for (let i = 0; i < sections.length; i += 1) {
        if (scrollY + headerOffset >= sections[i].offsetTop) {
          currentId = sections[i].id;
        }
      }
      setActive(currentId);
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateFromScroll();
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    updateFromScroll();
  }

  /* 7. Footer Year */
  function initYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  initTheme();
  initMobileNav();
  initProjects();
  initJourney();
  initCopyEmail();
  initScrollSpy();
  initYear();
})();
