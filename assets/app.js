(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     Single-Source Portfolio Data
     ======================================================================== */
  const DATA = {
    email: "aiden58486@gmail.com",
    roles: [
      "Online Travel Tech",
      "3rd-Party API Systems",
      "Playwright Automation",
      "Agile Release Delivery"
    ],
    projects: [
      {
        id: "api-integration",
        category: "ota",
        categoryLabel: "OTA & APIs",
        thumb: "assets/card-ota-api.webp",
        title: "3rd-Party Supplier & API Analysis",
        period: "2023 – Present • Business Analyst",
        summary: "Analyzed business requirements, technical specs, and API documentation for 3rd-party flight and hotel providers (GDS, NDC, and hotel aggregators).",
        flow: [
          { step: "1. Spec Review", detail: "Studied 3rd-party OpenAPI / Swagger documentation to understand available endpoints, parameters, and provider rules." },
          { step: "2. Gap Mapping", detail: "Compared external provider payloads against internal OTA platform fields to spot missing mappings or constraints early." },
          { step: "3. Dev Alignment", detail: "Walked through edge cases, error codes, and business logic with developers prior to sprint implementation." },
          { step: "4. UAT Sign-Off", detail: "Validated end-to-end search, booking, and post-booking behavior against agreed specifications." }
        ],
        bullets: [
          "Evaluated 3rd-party provider API capabilities and feasibility before development.",
          "Clarified request/response field mappings and error handling across engineering and QA.",
          "Reduced rework during SIT/UAT through upfront specification analysis."
        ],
        tags: ["OpenAPI / Swagger", "GDS & NDC", "REST / JSON", "Feasibility Analysis"]
      },
      {
        id: "playwright-e2e",
        category: "qa",
        categoryLabel: "Automation & Manual QA",
        thumb: "assets/card-qa-playwright.webp",
        title: "Manual QA & Playwright E2E Web Automation",
        period: "2023 – Present • Business Analyst",
        summary: "Performed hands-on Manual QA across UAT and production environments alongside Playwright E2E web automation, verifying frontend mapping and behavior via API logs.",
        flow: [
          { step: "1. Manual & UAT QA", detail: "Executed hands-on manual functional, regression, UAT, and post-release production checks to ensure end-to-end quality." },
          { step: "2. Playwright E2E", detail: "Ran and maintained Playwright automated web flows on live UAT pages without mocks to validate real supplier responses." },
          { step: "3. WinSCP API Logs", detail: "Pulled backend JSON request/response logs via WinSCP to cross-check exact data mapping against the frontend UI." },
          { step: "4. HTML Evidence", detail: "Compiled screenshots, manual QA findings, and API verification results into structured HTML test evidence reports." }
        ],
        bullets: [
          "Conducted hands-on Manual QA across UAT and production environments to catch functional and edge-case defects.",
          "Ran and maintained repeatable Playwright E2E automation for web pages on live UAT environments.",
          "Cross-checked frontend mapping and behavior against JSON payloads and WinSCP server logs, producing HTML evidence reports."
        ],
        tags: ["Manual QA (UAT & Prod)", "Playwright E2E", "WinSCP Logs", "JSON Mapping", "HTML Reports"]
      },
      {
        id: "meta-pixel",
        category: "qa",
        categoryLabel: "Automation & QA",
        thumb: "assets/card-meta-pixel.webp",
        title: "Meta Pixel Funnel Tracking QA",
        period: "2026 • QA & Analytics",
        summary: "Tested Meta Pixel tracking events across the core booking funnel to ensure accurate event firing and parameter integrity.",
        flow: [
          { step: "1. Funnel Plan", detail: "Structured test cases from core search and selection through add-ons and checkout." },
          { step: "2. Event Capture", detail: "Triggered each booking funnel stage on UAT and inspected fired Meta Pixel events." },
          { step: "3. Param Check", detail: "Verified Event Manager payload parameters and key expiration handling." },
          { step: "4. JIRA Evidence", detail: "Logged structured scenario tables and verification outcomes directly on JIRA tickets." }
        ],
        bullets: [
          "Created end-to-end funnel test matrices covering core conversion events.",
          "Validated Event Manager parameters and session/key expiration behavior.",
          "Documented clear pass/fail tracking evidence in JIRA."
        ],
        tags: ["Meta Pixel", "Event Manager", "JIRA", "Funnel QA"]
      },
      {
        id: "release-governance",
        category: "governance",
        categoryLabel: "Release & Reporting",
        thumb: "assets/card-release-gov.webp",
        title: "SonarQube & Fix Version Release Governance",
        period: "2023 – Present • Business Analyst",
        summary: "Managed monthly release planning, converted SonarQube code-quality reports into developer checklists, and prepared Fix Version HTML summaries.",
        flow: [
          { step: "1. Backlog Triage", detail: "Organized and prioritized JIRA tickets and SonarQube findings with engineering leads." },
          { step: "2. Excel Tracker", detail: "Converted raw SonarQube reports into structured multi-developer Excel checklists to avoid JIRA ticket clutter." },
          { step: "3. Release QA", detail: "Coordinated UAT and production quality checks ahead of monthly release cutoffs." },
          { step: "4. Exec Summary", detail: "Generated Fix Version release reports and HTML summaries for stakeholder visibility." }
        ],
        bullets: [
          "Oversaw 12+ monthly release cycles per year across cross-functional teams.",
          "Built practical Excel tracking checklists from SonarQube assignments for developers.",
          "Delivered clear Fix Version release reports and HTML summaries for management."
        ],
        tags: ["SonarQube", "Excel Checklists", "Fix Version", "Release Planning"]
      },
      {
        id: "banking-sit",
        category: "banking",
        categoryLabel: "Banking & Insurance",
        thumb: "assets/card-banking-sit.webp",
        title: "Corporate Banking SIT (Web & Mobile)",
        period: "02/2021 – 02/2023 • QA Analyst (Hitachi Digital Host)",
        summary: "Performed manual SIT, Regression, and Functional testing across regional corporate banking web portals and mobile applications.",
        flow: [
          { step: "1. Test Scenarios", detail: "Prepared SIT and functional test scenarios covering corporate web and mobile banking modules." },
          { step: "2. Web & Mobile SIT", detail: "Executed tests on Subscriber Management, Customer Support, Batch File Upload, and Mobile Biometrics." },
          { step: "3. Defect Triage", detail: "Logged defects and worked directly with developers and project managers to verify fixes." },
          { step: "4. Sign-Off Report", detail: "Documented test execution results and presented findings to management for evaluation." }
        ],
        bullets: [
          "OCBC BBO Decomp SIT: Tested Subscriber Management, Customer Support, and Config setup.",
          "RHB Reflex SIT: Validated Transaction Module, Batch Transaction File Upload, and Mobile Biometrics.",
          "Maintained clear defect tracking and sign-off documentation across SIT cycles."
        ],
        tags: ["SIT / VSIT", "Regression", "Corporate Banking", "Mobile Biometrics"]
      },
      {
        id: "insurance-as400",
        category: "banking",
        categoryLabel: "Banking & Insurance",
        thumb: "assets/card-insurance-qa.webp",
        title: "Core Insurance QA (IL System / AS400)",
        period: "09/2019 – 02/2021 • Test Engineer (Prudential)",
        summary: "Updated test plans, prepared working files on the IL system (AS/400), and executed UAT, Regression, and Functional testing.",
        flow: [
          { step: "1. AS/400 Setup", detail: "Updated test plans and prepared policy working files inside the IL System (AS/400)." },
          { step: "2. Policy Changes", detail: "Executed Endorsement and Repricing scenarios (lapsation, revival, billing & name changes)." },
          { step: "3. PDF Cross-Check", detail: "Verified client names, premiums, and policy figures against generated Annual Statement PDFs." },
          { step: "4. Analyst Review", detail: "Collaborated with System Analysts on defect resolution and presented final test results." }
        ],
        bullets: [
          "Annual Statement: Cross-checked policy data and premiums against generated PDF files.",
          "Endorsement & Repricing: Verified premium increases, name changes, lapsation, and revival outcomes.",
          "Partnered with System Analysts to resolve core system defects."
        ],
        tags: ["IL System (AS/400)", "UAT", "PDF Verification", "Insurance Domain"]
      }
    ],
    timeline: [
      {
        role: "Business Analyst",
        org: "Software International Corp (M) Sdn Bhd",
        period: "03/2023 – Present",
        badge: "OTA / Travel (BA + QA)",
        open: true,
        points: [
          "Managed end-to-end project execution by organizing and prioritizing development tasks, overseeing monthly release planning, and working closely with developers and QA to meet delivery timelines.",
          "Analyzed business requirements, technical specs, and OpenAPI documentation for 3rd-party flight and hotel providers (GDS, NDC, and hotel aggregators).",
          "Performed hands-on Manual QA (functional, regression, UAT, and production verification) alongside Playwright E2E automation testing for web pages on live UAT environments.",
          "Verified frontend mapping and behavior by cross-checking JSON payloads and WinSCP server API logs, and prepared HTML test evidence reports.",
          "Tested Meta Pixel tracking events across the booking funnel.",
          "Converted SonarQube reports into Excel tracking checklists for developers, and prepared Fix Version release reports and HTML summaries for stakeholders."
        ]
      },
      {
        role: "Professional Scrum Master I (PSM I)",
        org: "Scrum.org",
        period: "2024 – 2025",
        badge: "Certification",
        open: false,
        points: [
          "Certified in Scrum principles, sprint delivery, backlog refinement, and agile team facilitation."
        ]
      },
      {
        role: "Quality Assurance Analyst",
        org: "Hitachi Digital Host Sdn. Bhd",
        period: "02/2021 – 02/2023",
        badge: "Banking (2 Years)",
        open: false,
        points: [
          "Performed System Integration Testing, Regression, and Functional testing using manual testing methods on banking websites and mobile applications.",
          "OCBC BBO Decomp SIT: Tested Subscriber Management, Customer Support, and Config setup.",
          "RHB Reflex SIT: Tested Transaction Module, Batch Transaction File Upload, and Mobile Biometrics."
        ]
      },
      {
        role: "Test Engineer",
        org: "Prudential Assurance Malaysia Berhad",
        period: "09/2019 – 02/2021",
        badge: "Insurance (1+ Year)",
        open: false,
        points: [
          "Updated test plans, prepared working files on the IL system (AS/400), and performed UAT, Regression, and Functional testing.",
          "Tested Annual Statement (PDF cross-checks), Endorsement, and Repricing modules."
        ]
      },
      {
        role: "QA Intern & Business Finance Education",
        org: "Hong Leong Bank (2019) • KDU University College • Erican College",
        period: "2015 – 2019",
        badge: "Foundation",
        open: false,
        points: [
          "Hong Leong Bank Internship (2019): Assisted senior testers with mobile app and website defect testing.",
          "Bachelor of Business (Hons), specializing in Finance (3.2 CGPA) — KDU University College (2017–2019).",
          "Diploma in Business Administration — Erican College (2015–2017)."
        ]
      }
    ],
    skills: {
      ba: [
        { name: "Requirements Gathering & Spec Analysis", tier: "Core • 4+ Yrs", width: 92 },
        { name: "Monthly Release Planning & Governance", tier: "Core • 4+ Yrs", width: 90 },
        { name: "Agile / Scrum Delivery", tier: "Certified • PSM I", width: 88 },
        { name: "3rd-Party API Feasibility & Gap Analysis", tier: "Advanced • 3+ Yrs", width: 86 },
        { name: "Cross-Functional Stakeholder Communication", tier: "Core • 7+ Yrs", width: 92 }
      ],
      qa: [
        { name: "SIT / VSIT, UAT & Regression Testing", tier: "Core • 7+ Yrs", width: 96 },
        { name: "Defect Management & Root-Cause Triage", tier: "Core • 7+ Yrs", width: 94 },
        { name: "Playwright E2E Web Automation (Live UAT)", tier: "Hands-On • Active", width: 84 },
        { name: "Operational Readiness Testing (ORT)", tier: "Experienced", width: 85 },
        { name: "HTML Test Evidence & Release Sign-Off", tier: "Advanced", width: 90 }
      ],
      tools: [
        { name: "JIRA & Release Backlog Tracking", tier: "Daily Use • 6+ Yrs", width: 94 },
        { name: "WinSCP & Server API Log Verification", tier: "Hands-On • Active", width: 88 },
        { name: "REST / JSON & OpenAPI Documentation", tier: "Hands-On • Active", width: 86 },
        { name: "SonarQube Checklists & Meta Pixel QA", tier: "Project Proven", width: 82 },
        { name: "MS Office (Excel, Word, PPT) & AS/400 IL", tier: "Core • 7+ Yrs", width: 90 }
      ],
      lang: [
        { name: "English", tier: "Fluent (Working Language)", width: 92 },
        { name: "Mandarin", tier: "Fluent (Native / Bilingual)", width: 96 },
        { name: "Bahasa Malaysia", tier: "Conversational", width: 76 },
        { name: "Cantonese", tier: "Conversational", width: 80 }
      ]
    }
  };

  /* ========================================================================
     Theme Persistence (localStorage + prefers-color-scheme)
     ======================================================================== */
  const themeBtn = document.getElementById("themeToggleBtn");
  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "midnight" ? "Ice Blue" : "Midnight Blue";
    themeBtn.setAttribute("aria-pressed", String(theme === "ice"));
    if (persist) {
      try { localStorage.setItem("portfolio-theme", theme); } catch {}
    }
  }
  const savedTheme = (() => { try { return localStorage.getItem("portfolio-theme"); } catch { return null; } })();
  const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "ice" : "midnight");
  applyTheme(initialTheme, false);

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "midnight" ? "ice" : "midnight";
    applyTheme(next, true);
  });

  /* ========================================================================
     Mobile Navigation Drawer
     ======================================================================== */
  const menuBtn = document.getElementById("menuToggleBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  function setDrawer(open) {
    mobileDrawer.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", () => setDrawer(!mobileDrawer.classList.contains("open")));
  mobileDrawer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setDrawer(false));
  });

  /* ========================================================================
     Rotating Hero Role Headline
     ======================================================================== */
  if (!reducedMotion) {
    let roleIdx = 0;
    const rotator = document.getElementById("roleRotator");
    setInterval(() => {
      roleIdx = (roleIdx + 1) % DATA.roles.length;
      rotator.style.opacity = "0";
      setTimeout(() => {
        rotator.textContent = DATA.roles[roleIdx];
        rotator.style.opacity = "1";
      }, 200);
    }, 3200);
  }

  /* ========================================================================
     2.5D Parallax Tilt on Hero & 3D Glass-Shard Cards
     ======================================================================== */
  function attachTilt(el, maxY, maxX) {
    if (reducedMotion) return;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * maxY}deg) rotateX(${-y * maxX}deg) translateY(-2px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  }
  attachTilt(document.getElementById("heroCard"), 4, 3);

  /* ========================================================================
     Interactive Blue Network Canvas in Hero
     ======================================================================== */
  (function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, nodes = [];
    const mouse = { x: null, y: null };

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
      const count = Math.min(32, Math.max(14, Math.floor(w / 34)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.7 + 1
      }));
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = null; mouse.y = null;
    });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isIce = document.documentElement.getAttribute("data-theme") === "ice";
      const dotColor = isIce ? "rgba(37, 99, 235, 0.32)" : "rgba(96, 165, 250, 0.55)";
      const lineRgb = isIce ? "37, 99, 235" : "56, 189, 248";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 115) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - d / 115) * (isIce ? 0.14 : 0.24)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
        if (mouse.x !== null) {
          const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (md < 140) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - md / 140) * 0.42})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    window.addEventListener("resize", resize);
    resize();
    draw();
  })();

  /* ========================================================================
     Projects Grid (Accessible <button> 3D Glass-Shard Cards)
     ======================================================================== */
  let activeFilter = "all";
  let searchTerm = "";
  const projectsGrid = document.getElementById("projectsGrid");

  function renderProjects() {
    const q = searchTerm.trim().toLowerCase();
    const list = DATA.projects.filter(p => {
      const matchCat = activeFilter === "all" || p.category === activeFilter;
      const matchQ = !q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });

    if (!list.length) {
      projectsGrid.innerHTML = `<div class="empty-state">No matching projects found. Try another keyword or clear your filter.</div>`;
      return;
    }

    projectsGrid.innerHTML = list.map(p => `
      <button type="button" class="shard-card project-card" data-id="${p.id}" aria-haspopup="dialog">
        <div class="card-thumb-wrap">
          <img class="card-thumb" src="${p.thumb}" alt="${p.title}" loading="lazy" width="900" height="506" />
        </div>
        <div class="card-body">
          <div>
            <div class="card-meta">
              <span class="card-badge">${p.categoryLabel}</span>
              <span class="card-period">${p.period.split("•")[0].trim()}</span>
            </div>
            <h3 class="card-title">${p.title}</h3>
            <p class="card-desc">${p.summary}</p>
          </div>
          <div class="card-footer">
            <div class="tags-row">
              ${p.tags.map(t => `<span class="tag-chip">${t}</span>`).join("")}
            </div>
            <div class="card-cta">
              <span>Inspect ${p.flow.length}-step workflow</span>
              <span aria-hidden="true">&rarr;</span>
            </div>
          </div>
        </div>
      </button>
    `).join("");

    projectsGrid.querySelectorAll(".project-card").forEach(btn => {
      attachTilt(btn, 5, 4);
      btn.addEventListener("click", () => openModal(btn.dataset.id, btn));
    });
  }

  function setFilter(cat) {
    activeFilter = cat;
    document.querySelectorAll(".filter-btn").forEach(b => {
      const isAct = b.dataset.filter === cat;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-pressed", String(isAct));
    });
    renderProjects();
  }

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });
  document.getElementById("projectSearch").addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderProjects();
  });
  document.querySelectorAll(".domain-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setFilter(btn.dataset.domain);
      document.getElementById("projects").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
  });

  /* ========================================================================
     Accessible Expandable Career Timeline
     ======================================================================== */
  const timelineContainer = document.getElementById("timelineContainer");
  function renderTimeline() {
    timelineContainer.innerHTML = DATA.timeline.map((item, idx) => `
      <div class="timeline-item">
        <span class="timeline-dot ${idx === 0 ? "current" : ""}" aria-hidden="true"></span>
        <button type="button" class="shard-card timeline-btn" data-tidx="${idx}" aria-expanded="${item.open}">
          <div class="timeline-head">
            <div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                <h3 class="timeline-role">${item.role}</h3>
                <span class="card-badge">${item.badge}</span>
              </div>
              <p class="timeline-org">${item.org}</p>
            </div>
            <div class="timeline-right">
              <span>${item.period}</span>
              <span aria-hidden="true">${item.open ? "▲" : "▼"}</span>
            </div>
          </div>
          <ul class="timeline-list" ${item.open ? "" : "hidden"}>
            ${item.points.map(pt => `<li>${pt}</li>`).join("")}
          </ul>
        </button>
      </div>
    `).join("");

    timelineContainer.querySelectorAll(".timeline-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.tidx);
        DATA.timeline[idx].open = !DATA.timeline[idx].open;
        renderTimeline();
      });
    });
  }

  /* ========================================================================
     Skills Matrix (Clean Animated Render — No Monkey Patch)
     ======================================================================== */
  const skillsPanel = document.getElementById("skillBarsPanel");
  function renderSkills(tabKey) {
    const items = DATA.skills[tabKey] || [];
    skillsPanel.innerHTML = items.map(s => `
      <div>
        <div class="skill-row-head">
          <span>${s.name}</span>
          <span class="tag-chip">${s.tier}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" data-width="${s.width}" style="width: ${reducedMotion ? s.width : 0}%"></div>
        </div>
      </div>
    `).join("");

    if (!reducedMotion) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          skillsPanel.querySelectorAll(".bar-fill").forEach(bar => {
            bar.style.width = bar.dataset.width + "%";
          });
        });
      });
    }
  }

  document.querySelectorAll(".skill-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".skill-tab").forEach(b => {
        const isAct = b === btn;
        b.classList.toggle("active", isAct);
        b.setAttribute("aria-selected", String(isAct));
      });
      renderSkills(btn.dataset.skilltab);
    });
  });

  /* ========================================================================
     Accessible Focus-Trapped Project Workflow Modal
     ======================================================================== */
  const modal = document.getElementById("detailModal");
  const modalDialog = modal.querySelector(".modal-dialog");
  const closeModalBtn = document.getElementById("closeModalBtn");
  let activeProject = null;
  let activeStepIdx = 0;
  let lastTriggerEl = null;

  function renderModalFlow() {
    if (!activeProject) return;
    const stepsEl = document.getElementById("modalFlowSteps");
    const detailEl = document.getElementById("modalFlowDetail");
    stepsEl.innerHTML = activeProject.flow.map((f, i) => `
      <button type="button" class="flow-step-btn ${i === activeStepIdx ? "active" : ""}" data-fidx="${i}" aria-pressed="${i === activeStepIdx}">
        ${f.step}
      </button>
    `).join("");
    detailEl.textContent = activeProject.flow[activeStepIdx].detail;

    stepsEl.querySelectorAll(".flow-step-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeStepIdx = Number(btn.dataset.fidx);
        renderModalFlow();
      });
    });
  }

  function openModal(id, triggerEl) {
    const p = DATA.projects.find(x => x.id === id);
    if (!p) return;
    activeProject = p;
    activeStepIdx = 0;
    lastTriggerEl = triggerEl || document.activeElement;

    document.getElementById("modalCategory").textContent = p.categoryLabel;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalPeriod").textContent = p.period;
    document.getElementById("modalSummary").textContent = p.summary;
    document.getElementById("modalBullets").innerHTML = p.bullets.map(b => `<li>${b}</li>`).join("");
    document.getElementById("modalTags").innerHTML = p.tags.map(t => `<span class="tag-chip">${t}</span>`).join("");
    renderModalFlow();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModalBtn.focus();
  }

  function closeModal() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  // Focus trap + Escape handling
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal.classList.contains("open")) closeModal();
      if (mobileDrawer.classList.contains("open")) setDrawer(false);
      return;
    }
    if (e.key === "Tab" && modal.classList.contains("open")) {
      const focusable = modalDialog.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });

  /* ========================================================================
     Copy Email, Scroll Reveal & Floating Back-to-Top Arrow
     ======================================================================== */
  document.querySelectorAll("[data-copy-email]").forEach(btn => {
    const defaultText = btn.textContent;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.email);
        btn.textContent = "Email Copied!";
        setTimeout(() => { btn.textContent = defaultText; }, 1600);
      } catch {
        btn.textContent = DATA.email;
      }
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("reveal");
    revealObserver.observe(sec);
  });

  const backToTopBtn = document.getElementById("backToTopBtn");
  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("show", window.scrollY > 280);
  }, { passive: true });
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  // Initial render
  renderProjects();
  renderTimeline();
  renderSkills("ba");
})();
