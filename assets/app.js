(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     Editorial 0% -> 100% Preloader Curtain (~0.95s smooth ease-out + failsafe)
     ======================================================================== */
  (function initPageLoader() {
    const loader = document.getElementById("pageLoader");
    const pctEl = document.getElementById("loaderPct");
    const fillEl = document.getElementById("loaderFill");
    if (!loader) return;
    if (reducedMotion) { loader.remove(); return; }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (pctEl) pctEl.innerHTML = '100<span class="loader-sym">%</span>';
      if (fillEl) fillEl.style.width = "100%";
      setTimeout(() => {
        loader.classList.add("done");
        setTimeout(() => loader.remove(), 700);
      }, 140);
    };

    const duration = 900;
    const start = performance.now();
    function tick(now) {
      if (finished) return;
      const t = Math.min(1, (now - start) / duration);
      // Smooth ease-out cubic so it zips up and lands crisply on 100%
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      if (pctEl) pctEl.innerHTML = String(val).padStart(2, "0") + '<span class="loader-sym">%</span>';
      if (fillEl) fillEl.style.width = val + "%";
      if (t < 1) requestAnimationFrame(tick);
      else finish();
    }
    requestAnimationFrame(tick);
    setTimeout(finish, 1800); // Hard failsafe: never blocks the page
  })();

  /* ========================================================================
     Single-Source Portfolio Data (100% Sanitized & NDA-Safe)
     ======================================================================== */
  const DATA = {
    email: "aiden58486@gmail.com",
    phone: "0162758068",
    roles: [
      "Online Travel Tech",
      "3rd-Party API Systems",
      "Playwright Automation",
      "Agile Release Delivery"
    ],

    /* Compact, Punchy 5-Step AI Delivery Pipeline */
    archSteps: [
      {
        num: "01",
        tag: "STEP 1 • INTAKE",
        title: "Spec & API",
        tool: "openapi • mcp",
        ask: `"Cross-check this 3rd-party OpenAPI spec against our booking flow. Flag any missing seat, promo, or balance rules and map them in a quick gap table."`,
        outputTitle: "Gap Matrix",
        outputHtml: `
          <table class="mini-table">
            <thead><tr><th>Check</th><th>Finding</th><th>Status</th></tr></thead>
            <tbody>
              <tr class="v2-row-anim"><td>Reschedule Notify</td><td>Webhook mapped to state</td><td><span class="badge-pass">MAPPED</span></td></tr>
              <tr class="v2-row-anim"><td>Seat Safety Rule</td><td>Exit-row restriction caught</td><td><span class="badge-warn">GAP FIXED</span></td></tr>
              <tr class="v2-row-anim"><td>Balance Boundary</td><td>Exact-match fare allowed</td><td><span class="badge-info">UPDATED</span></td></tr>
            </tbody>
          </table>`
      },
      {
        num: "02",
        tag: "STEP 2 • TEST PLAN",
        title: "Test Matrix",
        tool: "jira mcp • excel",
        ask: `"Turn this JIRA story into a clean Excel test plan and a JIRA verification table covering core booking funnel, promo pricing, and tracking events."`,
        outputTitle: "JIRA Test Table",
        outputHtml: `
          <table class="mini-table">
            <thead><tr><th>TC</th><th>Scenario</th><th>Result</th></tr></thead>
            <tbody>
              <tr class="v2-row-anim"><td>TC-01</td><td>One-Way E2E Checkout</td><td><span class="badge-pass">READY</span></td></tr>
              <tr class="v2-row-anim"><td>TC-04</td><td>Lowest Promo Price Card</td><td><span class="badge-pass">READY</span></td></tr>
              <tr class="v2-row-anim"><td>TC-07</td><td>Meta Pixel Funnel Params</td><td><span class="badge-pass">READY</span></td></tr>
            </tbody>
          </table>`
      },
      {
        num: "03",
        tag: "STEP 3 • LIVE QA",
        title: "Playwright & Logs",
        tool: "playwright • api logs",
        ask: `"Run Playwright E2E on live UAT (no mocks), grab screenshots, and cross-check UI prices & room counts against raw JSON server API logs."`,
        outputTitle: "UI ↔ API Diff",
        outputHtml: `
          <div style="font-family:var(--font-mono);font-size:0.75rem;display:grid;gap:8px;">
            <div class="v2-row-anim"><span class="badge-pass">PASS</span> UI Search Count &harr; <span style="color:#FDBA74;">SearchRsp (24 == 24)</span></div>
            <div class="v2-row-anim"><span class="badge-pass">PASS</span> UI Net Fare &harr; <span style="color:#FDBA74;">PricingRsp + Promo</span></div>
            <div class="v2-row-anim"><span class="badge-warn">FLAG</span> Seat Fault &rarr; <span style="color:#FDE68A;">Logged w/ raw JSON</span></div>
          </div>`
      },
      {
        num: "04",
        tag: "STEP 4 • RELEASE",
        title: "Evidence & Debt",
        tool: "html • sonarqube",
        ask: `"Pack screenshots & log proofs into one HTML report, convert SonarQube exports into a dev Excel tracker, and draft the Fix Version summary."`,
        outputTitle: "Release Pack",
        outputHtml: `
          <table class="mini-table">
            <thead><tr><th>Deliverable</th><th>Audience</th><th>State</th></tr></thead>
            <tbody>
              <tr class="v2-row-anim"><td>Execution_Summary.html</td><td>Devs &amp; QA</td><td><span class="badge-pass">PACKED</span></td></tr>
              <tr class="v2-row-anim"><td>SonarQube_Tracker.xlsx</td><td>Dev Team</td><td><span class="badge-pass">ACTIVE</span></td></tr>
              <tr class="v2-row-anim"><td>FixVersion_Summary.html</td><td>Managers</td><td><span class="badge-info">12/YR</span></td></tr>
            </tbody>
          </table>`
      },
      {
        num: "05",
        tag: "STEP 5 • FINALIZATION",
        title: "Finalization",
        tool: "hybrid verify • sign-off",
        ask: `"Run automated checks on stable baseline items (evidence structure, standard fields) while I manually verify new features and business-critical edge cases — then compile final release sign-off notes."`,
        outputTitle: "Hybrid Sign-Off",
        outputHtml: `
          <div style="font-family:var(--font-mono);font-size:0.75rem;display:grid;gap:8px;">
            <div class="v2-row-anim"><span class="badge-info">AUTO BASELINE</span> Constant checks (report structure, standard fields) verified automatically</div>
            <div class="v2-row-anim"><span class="badge-pass">MANUAL QA</span> New features, pricing logic &amp; edge cases verified hands-on on UAT/Prod</div>
            <div class="v2-row-anim"><span class="badge-pass">SIGN-OFF</span> Final release notes approved &amp; new edge cases added to regression</div>
          </div>`
      }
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
          { step: "1. Spec Review", detail: "Reviewed 3rd-party API specs to translate fare, baggage, and add-on rules into clear developer requirements." },
          { step: "2. Gap Mapping", detail: "Mapped external supplier payloads against internal OTA fields to flag missing rules or constraints early." },
          { step: "3. Dev Align", detail: "Resolved edge cases, error codes, and business logic with engineering before sprint kickoff." },
          { step: "4. UAT Sign-Off", detail: "Verified end-to-end search, booking, and post-booking flows against agreed acceptance criteria." }
        ],
        bullets: [
          "Delivered field-mapping & gap sheets aligning external supplier payloads with internal OTA fields.",
          "Authored edge-case & error-handling specs clarified with engineering before sprint kickoff.",
          "Defined UAT acceptance criteria ensuring search, booking, and post-booking flows match business rules."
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
          { step: "1. Manual QA", detail: "Executed hands-on manual functional, regression, UAT, and post-release production checks to ensure end-to-end quality." },
          { step: "2. Playwright", detail: "Ran and maintained Playwright automated web flows on live UAT pages without mocks to validate real supplier responses." },
          { step: "3. API Logs", detail: "Pulled backend JSON request/response logs from the server to cross-check exact data mapping against the frontend UI." },
          { step: "4. Evidence", detail: "Compiled screenshots, manual QA findings, and API verification results into structured HTML test evidence reports." }
        ],
        bullets: [
          "Conducted hands-on Manual QA across UAT and production environments to catch functional and edge-case defects.",
          "Ran and maintained repeatable Playwright E2E automation for web pages on live UAT environments.",
          "Cross-checked frontend mapping and behavior against JSON payloads and server API logs, producing HTML evidence reports."
        ],
        tags: ["Manual QA (UAT & Prod)", "Playwright E2E", "Server API Logs", "JSON Mapping", "HTML Reports"]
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
          { step: "2. Events", detail: "Triggered each booking funnel stage on UAT and inspected fired Meta Pixel events." },
          { step: "3. Param Check", detail: "Verified Event Manager payload parameters and key expiration handling." },
          { step: "4. Evidence", detail: "Logged structured scenario tables and verification outcomes directly on JIRA tickets." }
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
          { step: "1. Triage", detail: "Organized and prioritized JIRA tickets and SonarQube findings with engineering leads." },
          { step: "2. Tracker", detail: "Converted raw SonarQube reports into structured multi-developer Excel checklists to avoid JIRA ticket clutter." },
          { step: "3. Release QA", detail: "Coordinated UAT and production quality checks ahead of monthly release cutoffs." },
          { step: "4. Summary", detail: "Generated Fix Version release reports and HTML summaries for stakeholder visibility." }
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
          { step: "1. Scenarios", detail: "Prepared SIT and functional test scenarios covering corporate web and mobile banking modules." },
          { step: "2. Web & Mobile", detail: "Executed tests on Subscriber Management, Customer Support, Batch File Upload, and Mobile Biometrics." },
          { step: "3. Defects", detail: "Logged defects and worked directly with developers and project managers to verify fixes." },
          { step: "4. Sign-Off", detail: "Documented test execution results and presented findings to management for evaluation." }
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
          { step: "2. Policy Tests", detail: "Executed Endorsement and Repricing scenarios (lapsation, revival, billing & name changes)." },
          { step: "3. PDF Check", detail: "Verified client names, premiums, and policy figures against generated Annual Statement PDFs." },
          { step: "4. Review", detail: "Collaborated with System Analysts on defect resolution and presented final test results." }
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
          "Verified frontend mapping and behavior by cross-checking JSON payloads and server API logs, and prepared HTML test evidence reports.",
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
        {
          name: "Requirements Gathering & Spec Analysis",
          tier: "Core • 4+ Yrs",
          detail: "Translate stakeholder needs into clear user stories, acceptance criteria, and dev-ready specifications."
        },
        {
          name: "Monthly Release Planning & Governance",
          tier: "Core • 4+ Yrs",
          detail: "Coordinate 12+ release cycles per year, prioritizing backlogs and aligning dev and QA cutoffs."
        },
        {
          name: "Agile / Scrum Delivery",
          tier: "Certified • PSM I",
          detail: "Facilitate backlog refinement, sprint alignment, and pragmatic scope trade-offs across delivery teams."
        },
        {
          name: "3rd-Party API Feasibility & Gap Analysis",
          tier: "Advanced • 3+ Yrs",
          detail: "Evaluate external OpenAPI specs early, mapping payload fields and surfacing rule gaps pre-dev."
        },
        {
          name: "Cross-Functional Stakeholder Communication",
          tier: "Core • 7+ Yrs",
          detail: "Bridge product, engineering, QA, and management with concise release summaries and clear trade-offs."
        }
      ],
      qa: [
        {
          name: "SIT / VSIT, UAT & Regression Testing",
          tier: "Core • 7+ Yrs",
          detail: "Execute hands-on manual functional, regression, UAT, and post-release production verification."
        },
        {
          name: "Defect Management & Root-Cause Triage",
          tier: "Core • 7+ Yrs",
          detail: "Isolate frontend vs. backend issues with reproducible steps, payload evidence, and priority tracking."
        },
        {
          name: "Playwright E2E Web Automation (Live UAT)",
          tier: "Hands-On • Active",
          detail: "Run and maintain repeatable Playwright E2E flows on live UAT pages without mocked responses."
        },
        {
          name: "Operational Readiness Testing (ORT)",
          tier: "Experienced",
          detail: "Validate production cutover readiness, environment configurations, and critical post-release smoke flows."
        },
        {
          name: "HTML Test Evidence & Release Sign-Off",
          tier: "Advanced",
          detail: "Compile screenshots, pass/fail matrices, and API verification proofs into structured HTML reports."
        }
      ],
      ai: [
        {
          name: "AI Spec & API Gap Analysis",
          tier: "Active • Transferable",
          detail: "Accelerate field-mapping sheets and pre-dev edge-case discovery across any system or API spec."
        },
        {
          name: "Reusable AI Playbooks & Templates",
          tier: "Standardized • Sprint",
          detail: "Maintain repeatable BA and QA templates so test matrices, trackers, and summaries stay consistent."
        },
        {
          name: "AI Guardrails & Verification Rules",
          tier: "NDA-Safe • Governed",
          detail: "Enforce source-truth checks, zero sensitive data exposure, and turn past defects into permanent rules."
        },
        {
          name: "MCP & Tool-Connected Workflows",
          tier: "Hands-On • Active",
          detail: "Connect AI workflows with docs, ticketing, and browser verification tools to cut repetitive prep work."
        },
        {
          name: "Hybrid Auto + Manual Sign-Off",
          tier: "Core • Risk-First",
          detail: "Automate constant baseline checks while keeping hands-on manual review for new business logic and edge cases."
        }
      ],
      domain: [
        {
          name: "OTA Flight & Hotel Lifecycle",
          tier: "Primary • ~4 Yrs",
          detail: "End-to-end search, fare selection, booking, ticketing, and post-booking flows across travel platforms."
        },
        {
          name: "GDS / NDC Fare Rules & Ancillaries",
          tier: "Core • ~4 Yrs",
          detail: "Supplier rules covering baggage, seat restrictions, fare families, rescheduling, and refund/void flows."
        },
        {
          name: "OTA Pricing, Promo & Partner Balance Logic",
          tier: "Core • ~4 Yrs",
          detail: "Net/gross pricing display, promo discount precedence, and partner credit/balance boundary rules."
        },
        {
          name: "Corporate Banking (Web & Mobile)",
          tier: "2 Years",
          detail: "Subscriber management, customer support portals, batch transaction file uploads, and mobile biometrics SIT."
        },
        {
          name: "Life Insurance Core (AS/400 IL)",
          tier: "1+ Year",
          detail: "Policy endorsements, repricing, lapsation/revival scenarios, and Annual Statement PDF cross-checks."
        }
      ],
      tools: [
        {
          name: "JIRA & Release Backlog Tracking",
          tier: "Daily Use • 6+ Yrs",
          detail: "Manage user stories, defect lifecycles, test verification tables, and Fix Version release tracking."
        },
        {
          name: "Server API Log Verification",
          tier: "Hands-On • Active",
          detail: "Inspect raw JSON request and response server logs to confirm exact UI-to-backend data mapping."
        },
        {
          name: "REST / JSON & OpenAPI Documentation",
          tier: "Hands-On • Active",
          detail: "Read Swagger/OpenAPI schemas, payload structures, error codes, and webhook notification contracts."
        },
        {
          name: "SonarQube Checklists & Meta Pixel QA",
          tier: "Project Proven",
          detail: "Convert SonarQube exports into dev Excel trackers and verify booking-funnel Event Manager tracking."
        },
        {
          name: "MS Office (Excel, Word, PPT) & AS/400 IL",
          tier: "Core • 7+ Yrs",
          detail: "Build structured Excel matrices, executive decks, release docs, and core AS/400 policy working files."
        }
      ],
      lang: [
        {
          name: "English",
          tier: "Fluent • Working",
          detail: "Primary language for technical specs, API documentation, JIRA tickets, and stakeholder presentations."
        },
        {
          name: "Mandarin",
          tier: "Fluent • Bilingual",
          detail: "Fluent verbal and written communication for regional stakeholders, vendors, and engineering teams."
        },
        {
          name: "Bahasa Malaysia",
          tier: "Conversational",
          detail: "Comfortable with everyday workplace communication and local stakeholder coordination."
        },
        {
          name: "Cantonese",
          tier: "Conversational",
          detail: "Conversational fluency for day-to-day team and client discussions."
        }
      ]
    }
  };

  /* Sticky Nav Reveal on Scroll */
  const stickyNav = document.getElementById("stickyNav");
  if (stickyNav) {
    window.addEventListener("scroll", () => {
      stickyNav.classList.toggle("visible", window.scrollY > 420);
    }, { passive: true });
  }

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
  mobileDrawer.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setDrawer(false)));

  /* ========================================================================
     Hero Role Rotator + Subtle Parallax Tilt + Interactive Canvas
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

  function attachTilt(el, maxY, maxX) {
    if (reducedMotion || !el) return;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * maxY}deg) rotateX(${-y * maxX}deg) translateY(-2px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  }
  /* Hero Pillar Quick-Filter Jump */
  document.querySelectorAll("[data-jump-filter]").forEach(el => {
    el.addEventListener("click", () => { if (typeof setFilter === "function") setFilter(el.dataset.jumpFilter); });
  });

  /* ========================================================================
     Aurem-Style Real-Time WebGL Domain-Warped FBM Crimson Smoke + Ember Dust
     (Silky GPU billowing wisps, mouse drift, auto-pauses off-screen, 2D fallback)
     ======================================================================== */
  (function initHeroSmoke() {
    const canvas = document.getElementById("heroSmokeCanvas");
    if (!canvas) return;
    const host = canvas.closest(".hero-surface");
    let w = 0, h = 0, rafId = null, isVisible = true;
    const mouse = { x: 0.55, y: 0.45, tx: 0.55, ty: 0.45 };

    if (host && !reducedMotion) {
      host.addEventListener("mousemove", (e) => {
        const r = host.getBoundingClientRect();
        mouse.tx = (e.clientX - r.left) / r.width;
        mouse.ty = 1.0 - (e.clientY - r.top) / r.height;
      });
      host.addEventListener("mouseleave", () => { mouse.tx = 0.55; mouse.ty = 0.45; });
    }

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });

    if (gl) {
      const vsSrc = `
        attribute vec2 a_pos;
        void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
      `;
      const fsSrc = `
        precision mediump float;
        uniform vec2 u_res;
        uniform float u_time;
        uniform vec2 u_mouse;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.52;
          mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
          for (int i = 0; i < 5; i++) {
            v += a * noise(p);
            p = rot * p * 2.02 + vec2(1.7, 9.2);
            a *= 0.5;
          }
          return v;
        }
        void main() {
          vec2 uv = gl_FragCoord.xy / u_res.xy;
          vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);
          float t = u_time * 0.14;

          /* Subtle mouse offset */
          vec2 m = (u_mouse - 0.5) * 0.22;
          vec2 q = vec2(
            fbm(p * 1.45 + vec2(t * 0.7, -t * 0.45) + m),
            fbm(p * 1.45 + vec2(-t * 0.5, t * 0.6) + vec2(5.2, 1.3))
          );
          vec2 r = vec2(
            fbm(p * 1.75 + 2.4 * q + vec2(1.7, 9.2) + t * 0.35),
            fbm(p * 1.75 + 2.4 * q + vec2(8.3, 2.8) - t * 0.28)
          );
          float f = fbm(p * 1.5 + 2.2 * r);

          /* Bias richer billowing crimson smoke toward upper-center / right (Aurem style) */
          float focus = smoothstep(1.35, 0.05, length((uv - vec2(0.62, 0.62)) * vec2(1.15, 1.35)));
          float smoke = clamp(f * 1.15 + focus * 0.28 - 0.22, 0.0, 1.0);
          float wisp = smoothstep(0.32, 0.92, smoke);
          float hot  = smoothstep(0.66, 0.98, smoke * f * 1.35);

          vec3 colObsidian = vec3(0.035, 0.024, 0.028);
          vec3 colDarkRed  = vec3(0.30, 0.045, 0.040);
          vec3 colCrimson  = vec3(0.76, 0.125, 0.085);
          vec3 colEmber    = vec3(0.98, 0.36, 0.15);

          vec3 col = mix(colObsidian, colDarkRed, smoothstep(0.08, 0.52, smoke));
          col = mix(col, colCrimson, wisp * 0.88);
          col = mix(col, colEmber, hot * 0.65);

          /* Fine twinkling ember dust specks */
          vec2 grid = floor(gl_FragCoord.xy / 38.0);
          vec2 cell = fract(gl_FragCoord.xy / 38.0);
          float rnd = hash(grid);
          if (rnd > 0.86) {
            vec2 sp = vec2(hash(grid + 11.3), fract(hash(grid + 27.1) + u_time * 0.025 * (0.4 + rnd)));
            float d = length(cell - sp);
            float tw = 0.45 + 0.55 * sin(u_time * (1.8 + rnd * 3.0) + rnd * 30.0);
            float spark = smoothstep(0.075, 0.0, d) * tw;
            col += vec3(1.0, 0.72, 0.52) * spark * 0.85;
          }

          /* Soft edge vignette to keep left headline razor-readable */
          float vig = smoothstep(1.25, 0.25, length((uv - vec2(0.55, 0.5)) * vec2(1.1, 1.15)));
          col *= mix(0.46, 1.04, vig);

          gl_FragColor = vec4(col, 1.0);
        }
      `;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (vs && fs) {
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "a_pos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

        const uRes = gl.getUniformLocation(prog, "u_res");
        const uTime = gl.getUniformLocation(prog, "u_time");
        const uMouse = gl.getUniformLocation(prog, "u_mouse");

        const resizeGL = () => {
          const rect = host.getBoundingClientRect();
          const scale = 0.65; /* Smooth fluid look + ultra-low GPU cost */
          w = Math.max(240, Math.floor(rect.width * scale));
          h = Math.max(200, Math.floor(rect.height * scale));
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        };
        resizeGL();
        window.addEventListener("resize", resizeGL, { passive: true });

        const t0 = performance.now();
        const renderGL = (now) => {
          mouse.x += (mouse.tx - mouse.x) * 0.04;
          mouse.y += (mouse.ty - mouse.y) * 0.04;
          gl.uniform2f(uRes, w, h);
          gl.uniform1f(uTime, (now - t0) * 0.001 + 4.2);
          gl.uniform2f(uMouse, mouse.x, mouse.y);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
          if (!reducedMotion && isVisible) rafId = requestAnimationFrame(renderGL);
        };

        if (reducedMotion) { renderGL(t0); return; }
        const obs = new IntersectionObserver((entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible && !rafId) rafId = requestAnimationFrame(renderGL);
          if (!isVisible && rafId) { cancelAnimationFrame(rafId); rafId = null; }
        }, { threshold: 0.02 });
        obs.observe(host || canvas);
        rafId = requestAnimationFrame(renderGL);
        return;
      }
    }
  })();


  /* ========================================================================
     100% Synthetic Mock Proof Artifacts (1 per AI Delivery Stage)
     ======================================================================== */
  const MOCK_PROOFS = [
    {
      tag: "STEP 01 • MOCK ARTIFACT",
      title: "Flight Search API Spec & BA Field Mapping",
      sub: "Simple mock flight search response (MockAir-GDS) showing how API fields are mapped to clear UI rules before development.",
      render: () => `
        <div class="proof-split">
          <div class="mock-card">
            <div class="mock-card-bar"><span>GET /v2/mock-air/search</span><span class="badge-info">OPENAPI 3.0</span></div>
            <pre class="mock-code">{
  <span class="jk">"route"</span>: <span class="js">"KUL -> SIN"</span>,
  <span class="jk">"currency"</span>: <span class="js">"MYR"</span>,
  <span class="jk">"baseFare"</span>: <span class="jn">368.00</span>,
  <span class="jk">"promoDiscount"</span>: <span class="jg">20.00</span>, <span class="jg">// Show MYR 348</span>
  <span class="jk">"baggageKg"</span>: <span class="jn">20</span>,
  <span class="jk">"seatsLeft"</span>: <span class="jw">4</span> <span class="jw">// Low-seat alert</span>
}</pre>
          </div>
          <div class="mock-card">
            <div class="mock-card-bar"><span>BA Spec &amp; UI Mapping</span><span class="badge-pass">PRE-DEV READY</span></div>
            <div style="padding:10px 12px;">
              <table class="mini-table">
                <thead><tr><th>Field</th><th>UI Rule Defined</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td>Promo Fare</td><td>Show lowest promo price (MYR 348) on search card</td><td><span class="badge-pass">MAPPED</span></td></tr>
                  <tr><td>Baggage</td><td>Display "20kg included" before add-on page</td><td><span class="badge-info">ADDED TO UI</span></td></tr>
                  <tr><td>Seats Left</td><td>Highlight "Only 4 left" badge when seats &lt; 5</td><td><span class="badge-warn">RULE SET</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>`
    },
    {
      tag: "STEP 02 • MOCK ARTIFACT",
      title: "Structured JIRA & Excel Test Matrix",
      sub: "Mock ticket OTA-1042 demonstrating how user stories are converted into crisp, reviewable QA matrices.",
      render: () => `
        <div class="mock-card">
          <div class="mock-card-bar"><span>JIRA Ticket: OTA-1042 &bull; Core Funnel &amp; Analytics Plan</span><span class="badge-pass">4 SCENARIOS READY</span></div>
          <div style="padding:10px 12px;overflow-x:auto;">
            <table class="mini-table">
              <thead><tr><th>TC ID</th><th>Test Scenario</th><th>Frontend / Event Check</th><th>Backend / API Check</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>TC-01</td><td>One-Way Flight E2E</td><td>KUL &rarr; SIN fare matches checkout</td><td>OrderCreateRsp status == CONFIRMED</td><td><span class="badge-pass">PASS</span></td></tr>
                <tr><td>TC-04</td><td>Promo Lowest Price</td><td>Promo badge shown on search card</td><td>Base 368 - Promo 20 == 348.00</td><td><span class="badge-pass">PASS</span></td></tr>
                <tr><td>TC-06</td><td>Multi-Pax Seat Map</td><td>Exit row locked for infant pax</td><td>SeatAssignRq rejects safety flag</td><td><span class="badge-pass">PASS</span></td></tr>
                <tr><td>TC-07</td><td>Meta Pixel Purchase</td><td>Event Manager value &amp; currency intact</td><td>No truncated params; key valid</td><td><span class="badge-pass">PASS</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>`
    },
    {
      tag: "STEP 03 • MOCK ARTIFACT",
      title: "Live UAT UI Card ↔ Raw Server JSON Diff",
      sub: "Proving frontend display mapping directly against raw UAT server API response logs (100% synthetic demo data).",
      render: () => `
        <div class="proof-split">
          <div class="mock-card">
            <div class="mock-card-bar"><span>Playwright Live UAT Capture</span><span class="badge-info">NO MOCKS</span></div>
            <div class="mock-ui-flight">
              <div class="mock-route-row">
                <div>
                  <div class="mock-route">KUL &rarr; SIN</div>
                  <div style="font-size:0.74rem;color:#94A3B8;">SkyDemo Air &bull; Non-stop &bull; 24 Results</div>
                </div>
                <div style="text-align:right;">
                  <span class="mock-strike">MYR 368</span>
                  <div class="mock-price">MYR 348.00</div>
                </div>
              </div>
              <div class="mock-match-list">
                <div class="mock-match-item"><span>Result Count: 24</span><span class="badge-pass">== SearchRsp</span></div>
                <div class="mock-match-item"><span>Promo Tag: -MYR 20</span><span class="badge-pass">== PricingRsp</span></div>
                <div class="mock-match-item"><span>Add-on Seat 12C</span><span class="badge-pass">== SeatAvail</span></div>
              </div>
            </div>
          </div>
          <div class="mock-card">
            <div class="mock-card-bar"><span>Server_API_PricingRsp.json</span><span class="badge-pass">3/3 MATCHED</span></div>
            <pre class="mock-code">{
  <span class="jk">"route"</span>: <span class="js">"KUL-SIN"</span>,
  <span class="jk">"availableResults"</span>: <span class="jg">24</span>,
  <span class="jk">"pricing"</span>: {
    <span class="jk">"currency"</span>: <span class="js">"MYR"</span>,
    <span class="jk">"baseFare"</span>: <span class="jn">368.00</span>,
    <span class="jk">"promoDiscount"</span>: <span class="jg">-20.00</span>,
    <span class="jk">"displayNetTotal"</span>: <span class="jg">348.00</span>
  },
  <span class="jk">"errorBlock"</span>: <span class="js">null</span>
}</pre>
          </div>
        </div>`
    },
    {
      tag: "STEP 04 • MOCK ARTIFACT",
      title: "Interactive SonarQube Checklist & Fix Version Summary",
      sub: "Try clicking the checkboxes below — shows how raw SonarQube exports become trackable multi-dev Excel checklists.",
      render: () => `
        <div class="mock-card">
          <div class="mock-card-bar"><span>SonarQube_Dev_Tracker_v2.14.xlsx (Interactive Demo)</span><span id="sqPctBadge" class="badge-pass">75% DONE</span></div>
          <div class="sq-progress-row">
            <span id="sqCountText">3 of 4 items resolved &bull; Release v2.14.0</span>
            <div style="width:140px;height:7px;border-radius:999px;background:#262626;overflow:hidden;"><div id="sqBarFill" style="width:75%;height:100%;border-radius:999px;background:linear-gradient(90deg,#C2270F,#FF5A1F,#FDBA74);transition:width 0.3s ease;"></div></div>
          </div>
          <div style="padding:8px 12px;overflow-x:auto;">
            <table class="mini-table">
              <thead><tr><th>Done</th><th>Module</th><th>Rule / Issue</th><th>Severity</th><th>Owner</th></tr></thead>
              <tbody id="sqMockBody">
                <tr><td><label class="sq-check-label"><input type="checkbox" class="sq-chk" checked /></label></td><td class="sq-done-text">FareCalculator.ts</td><td class="sq-done-text">Handle null promo code fallback</td><td><span class="badge-warn">MAJOR</span></td><td>Dev A</td></tr>
                <tr><td><label class="sq-check-label"><input type="checkbox" class="sq-chk" checked /></label></td><td class="sq-done-text">SeatMapper.ts</td><td class="sq-done-text">Remove duplicate array loop</td><td><span class="badge-info">MINOR</span></td><td>Dev B</td></tr>
                <tr><td><label class="sq-check-label"><input type="checkbox" class="sq-chk" checked /></label></td><td class="sq-done-text">PixelTracker.ts</td><td class="sq-done-text">Sanitize checkout event payload</td><td><span class="badge-warn">MAJOR</span></td><td>Dev A</td></tr>
                <tr><td><label class="sq-check-label"><input type="checkbox" class="sq-chk" /></label></td><td>SearchFilter.ts</td><td>Reduce cognitive complexity (&gt;15)</td><td><span class="badge-info">MINOR</span></td><td>Dev C</td></tr>
              </tbody>
            </table>
          </div>
        </div>`
    },
    {
      tag: "STEP 05 • MOCK ARTIFACT",
      title: "Hybrid Release Readiness Sign-Off Gate",
      sub: "Constant checks run automatically while business-critical changes are manually verified before final sign-off.",
      render: () => `
        <div class="proof-split">
          <div class="mock-card">
            <div class="mock-card-bar"><span>Automated Baseline Gate</span><span class="badge-info">4 / 4 AUTO</span></div>
            <ul class="gate-list">
              <li><span>HTML Evidence Images Embedded</span><span class="badge-pass">AUTO PASS</span></li>
              <li><span>JSON Schema &amp; Required Keys</span><span class="badge-pass">AUTO PASS</span></li>
              <li><span>Meta Pixel Param Length Check</span><span class="badge-pass">AUTO PASS</span></li>
              <li><span>Zero Uncaught Console Errors</span><span class="badge-pass">AUTO PASS</span></li>
            </ul>
          </div>
          <div class="mock-card">
            <div class="mock-card-bar"><span>Human BA / QA Sign-Off</span><span class="badge-pass">APPROVED</span></div>
            <ul class="gate-list">
              <li><span>Live UAT Promo Fare Logic</span><span class="badge-pass">MANUAL OK</span></li>
              <li><span>Infant Exit-Row Edge Case</span><span class="badge-pass">MANUAL OK</span></li>
              <li><span>Post-Release Prod Smoke Test</span><span class="badge-pass">MANUAL OK</span></li>
              <li><span>Regression Checklist Updated</span><span class="badge-info">+2 RULES</span></li>
            </ul>
          </div>
        </div>`
    }
  ];

  /* ========================================================================
     V2 Airy Motion-Driven AI Delivery Pipeline
     ======================================================================== */
  (function initArchFlow() {
    const shell = document.getElementById("blueprintShell");
    const rowEl = document.getElementById("bpFlowRow");
    const pointerDock = document.getElementById("v3PointerDock");
    const inspectorEl = document.getElementById("bpInspector");
    const motionBtn = document.getElementById("bpMotionBtn");
    if (!shell || !rowEl || !inspectorEl) return;

    let activeIdx = 0;
    let isPlaying = !reducedMotion;
    let timer = null;



    function renderDiagram() {
      if (pointerDock) pointerDock.style.left = (activeIdx * 20) + "%";

      rowEl.innerHTML = DATA.archSteps.map((s, idx) => {
        const cls = idx === activeIdx ? "active" : (idx < activeIdx ? "done" : "");
        const lit = idx < activeIdx ? "lit" : "";
        return `
          <div class="v3-node-cell">
            <button type="button" role="tab" class="v2-node ${cls}" data-sidx="${idx}" aria-selected="${idx === activeIdx}">
              <span class="v2-num">${idx < activeIdx ? "&#10003;" : s.num}</span>
              <div>
                <div class="v2-node-title">${s.title}</div>
                <div class="v2-node-tool">${s.tool}</div>
              </div>
            </button>
            ${idx < DATA.archSteps.length - 1 ? `
              <div class="v3-chevrons" aria-hidden="true">
                <svg class="v3-chev ${lit}" viewBox="0 0 8 14"><path d="M1 1 L6 7 L1 13"/></svg>
                <svg class="v3-chev ${lit}" viewBox="0 0 8 14"><path d="M1 1 L6 7 L1 13"/></svg>
              </div>` : ""}
          </div>
        `;
      }).join("");

      const cur = DATA.archSteps[activeIdx];
      inspectorEl.innerHTML = `
        <div class="bp-pane v2-prompt-fade">
          <div class="bp-pane-head">
            <span>WHAT I ASK AI</span>
            <span style="color:#FDBA74;">${cur.tag}</span>
          </div>
          <pre class="bp-prompt-code">${cur.ask}</pre>
        </div>
        <div class="bp-pane v2-prompt-fade">
          <div class="bp-pane-head">
            <span>WHAT IT PRODUCES &mdash; ${cur.outputTitle}</span>
            <button type="button" id="openProofBtn" class="btn-proof-pill" aria-haspopup="dialog">View Mock Proof &#8599;</button>
          </div>
          <div class="bp-output-body">${cur.outputHtml}</div>
        </div>
      `;

      const proofBtn = document.getElementById("openProofBtn");
      if (proofBtn) {
        proofBtn.addEventListener("click", () => {
          stopMotion();
          openProofModal(activeIdx, proofBtn);
        });
      }

      rowEl.querySelectorAll(".v2-node").forEach(btn => {
        btn.addEventListener("click", () => {
          stopMotion();
          activeIdx = Number(btn.dataset.sidx);
          renderDiagram();
        });
      });

    }

    function startMotion() {
      if (timer) clearInterval(timer);
      isPlaying = true;
      shell.classList.remove("paused");
      motionBtn.textContent = "Pause motion";
      motionBtn.setAttribute("aria-pressed", "false");
      timer = setInterval(() => {
        activeIdx = (activeIdx + 1) % DATA.archSteps.length;
        renderDiagram();
      }, 4600);
    }

    function stopMotion() {
      if (timer) clearInterval(timer);
      timer = null;
      isPlaying = false;
      shell.classList.add("paused");
      motionBtn.textContent = "Play motion";
      motionBtn.setAttribute("aria-pressed", "true");
    }

    motionBtn.addEventListener("click", () => { if (isPlaying) stopMotion(); else startMotion(); });

    renderDiagram();
    if (isPlaying) startMotion(); else stopMotion();
  })();

  /* ========================================================================
     Projects Grid (Accessible <button> 3D Glass-Shard Cards)
     ======================================================================== */


  const CARD_HOLO_FX = {
    /* Card 1 (OTA): Coral-Orange orbital API data pulses */
    "api-integration": `
      <svg class="card-holo-fx" viewBox="0 0 320 180" fill="none" aria-hidden="true">
        <ellipse cx="160" cy="90" rx="76" ry="30" transform="rotate(-18 160 90)" stroke="#FF5A1F" stroke-width="1.6" class="fx-dash-flow" />
        <ellipse cx="160" cy="90" rx="68" ry="26" transform="rotate(24 160 90)" stroke="#FDBA74" stroke-width="1.4" class="fx-dash-flow-rev" />
        <path d="M58 56 L112 82 M262 56 L208 82 M58 134 L112 104 M262 134 L208 104" stroke="#FF7A45" stroke-width="1.5" class="fx-dash-flow" />
      </svg>`,

    /* Card 2 (QA): Crisp Emerald verification scanner beam */
    "playwright-e2e": `
      <svg class="card-holo-fx" viewBox="0 0 320 180" fill="none" aria-hidden="true">
        <g class="fx-scan-beam">
          <line x1="92" y1="90" x2="228" y2="90" stroke="#34D399" stroke-width="2.2" />
          <rect x="92" y="78" width="136" height="12" fill="url(#scanGrad)" />
        </g>
        <defs>
          <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10B981" stop-opacity="0" />
            <stop offset="100%" stop-color="#6EE7B7" stop-opacity="0.38" />
          </linearGradient>
        </defs>
      </svg>`,

    /* Card 3 (QA): Crisp Emerald cascading conversion sparks & rings */
    "meta-pixel": `
      <svg class="card-holo-fx" viewBox="0 0 320 180" fill="none" aria-hidden="true">
        <circle cx="152" cy="70" r="2.4" fill="#6EE7B7" class="fx-drop" />
        <circle cx="166" cy="64" r="2.1" fill="#10B981" class="fx-drop fx-drop-2" />
        <circle cx="159" cy="74" r="2.3" fill="#34D399" class="fx-drop fx-drop-3" />
        <ellipse cx="160" cy="128" rx="52" ry="15" stroke="#10B981" stroke-width="1.5" class="fx-ripple" />
        <ellipse cx="160" cy="128" rx="52" ry="15" stroke="#34D399" stroke-width="1.2" class="fx-ripple fx-ripple-2" />
      </svg>`,

    /* Card 4 (Governance): Champagne Gold rising release sparks */
    "release-governance": `
      <svg class="card-holo-fx" viewBox="0 0 320 180" fill="none" aria-hidden="true">
        <circle cx="176" cy="128" r="2.2" fill="#F59E0B" class="fx-rise" />
        <circle cx="192" cy="116" r="2.4" fill="#FBBF24" class="fx-rise fx-rise-2" />
        <circle cx="208" cy="102" r="2.6" fill="#FDE68A" class="fx-rise fx-rise-3" />
        <path d="M148 72 L188 58 M148 92 L188 78" stroke="#FDE68A" stroke-width="2" stroke-linecap="round" class="fx-dash-flow" />
      </svg>`,

    /* Card 5 (Banking): Deep Institutional Teal biometric radar */
    "banking-sit": `
      <svg class="card-holo-fx" viewBox="0 0 320 180" fill="none" aria-hidden="true">
        <ellipse cx="132" cy="108" rx="22" ry="13" transform="rotate(-18 132 108)" stroke="#14B8A6" stroke-width="1.8" class="fx-ripple" />
        <ellipse cx="132" cy="108" rx="22" ry="13" transform="rotate(-18 132 108)" stroke="#2DD4BF" stroke-width="1.4" class="fx-ripple fx-ripple-2" />
        <circle cx="132" cy="108" r="3" fill="#5EEAD4" class="fx-led" />
      </svg>`,

    /* Card 6 (Insurance): Deep Institutional Teal server LEDs & halo */
    "insurance-as400": `
      <svg class="card-holo-fx" viewBox="0 0 320 180" fill="none" aria-hidden="true">
        <circle cx="130" cy="134" r="2.5" fill="#14B8A6" class="fx-led" />
        <circle cx="144" cy="142" r="2.5" fill="#5EEAD4" class="fx-led fx-led-2" />
        <circle cx="182" cy="138" r="2.5" fill="#2DD4BF" class="fx-led fx-led-3" />
        <circle cx="170" cy="92"  r="26"  stroke="#14B8A6" stroke-width="1.4" class="fx-ripple" />
      </svg>`
  };

  const CARD_EMBLEMS = {
    "api-integration": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><ellipse class="emblem-spin" cx="12" cy="12" rx="9" ry="3.8"/><line x1="3" y1="12" x2="21" y2="12"/></svg>`,
    "playwright-e2e":  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/><path class="emblem-pulse" d="M9 12l2 2 4-4"/></svg>`,
    "meta-pixel":      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 4 21 4 14 12.5 14 19 10 21 10 12.5 3 4"/><circle class="emblem-pulse" cx="12" cy="7.5" r="1.4" fill="currentColor"/></svg>`,
    "release-governance": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="emblem-float" d="M4 18h16M7 14v-4M12 14V7M17 14v-6"/></svg>`,
    "banking-sit":     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle class="emblem-pulse" cx="12" cy="12" r="3"/><path d="M7.5 12a4.5 4.5 0 0 1 9 0"/><path d="M4.5 12a7.5 7.5 0 0 1 15 0"/></svg>`,
    "insurance-as400": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><circle class="emblem-pulse" cx="7" cy="7" r="1" fill="currentColor"/><circle class="emblem-pulse" cx="7" cy="17" r="1" fill="currentColor"/></svg>`
  };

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

    projectsGrid.innerHTML = list.map((p, idx) => `
      <button type="button" class="project-card" data-id="${p.id}" data-cat="${p.category}" aria-haspopup="dialog">
        <div class="card-body">
          <div>
            <div class="card-kicker cat-${p.category}">${p.categoryLabel} &bull; ${p.period.split("•")[0].trim()}</div>
            <h3 class="card-title">${p.title}</h3>
            <p class="card-desc">${p.summary}</p>
          </div>
          <div class="card-footer">
            <div class="tags-row">
              ${p.tags.slice(0, 3).map(t => `<span class="aurem-card-pill">${t}</span>`).join("")}
            </div>
            <div class="card-cta">
              <span>Inspect ${p.flow.length}-step workflow</span>
              <span aria-hidden="true">&rarr;</span>
            </div>
          </div>
        </div>
        <span class="card-ghost-num" aria-hidden="true">${String(idx + 1).padStart(2, "0")}</span>
      </button>
    `).join("");

    projectsGrid.querySelectorAll(".project-card").forEach(btn => {
      attachTilt(btn, 4.5, 3.5);
      btn.addEventListener("click", (e) => {
        if (wasRailDragged) { e.preventDefault(); return; }
        openModal(btn.dataset.id, btn);
      });
    });

    projectsGrid.scrollTo({ left: 0, behavior: "auto" });
    updateRailProgress(list.length);
  }

  /* Horizontal Rail Arrows, Progress Bar & Mouse Click-Drag */
  const projPrevBtn = document.getElementById("projPrevBtn");
  const projNextBtn = document.getElementById("projNextBtn");
  const projRailFill = document.getElementById("projRailFill");
  const projRailCount = document.getElementById("projRailCount");
  let wasRailDragged = false;

  function updateRailProgress(explicitTotal) {
    if (!projectsGrid) return;
    const total = explicitTotal !== undefined ? explicitTotal : projectsGrid.querySelectorAll(".project-card").length;
    const maxScroll = Math.max(0, projectsGrid.scrollWidth - projectsGrid.clientWidth);
    const ratio = maxScroll > 2 ? projectsGrid.scrollLeft / maxScroll : 1;
    const pct = maxScroll > 2 ? Math.max(16, Math.round(ratio * 100)) : 100;
    if (projRailFill) projRailFill.style.width = pct + "%";
    if (projRailCount) {
      const curr = total ? Math.min(total, Math.max(1, Math.round(ratio * (total - 1)) + 1)) : 0;
      projRailCount.textContent = `${String(curr).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (projPrevBtn) projPrevBtn.disabled = projectsGrid.scrollLeft <= 4;
    if (projNextBtn) projNextBtn.disabled = maxScroll <= 4 || projectsGrid.scrollLeft >= maxScroll - 4;
  }

  if (projectsGrid) {
    projectsGrid.addEventListener("scroll", () => updateRailProgress(), { passive: true });
    window.addEventListener("resize", () => updateRailProgress(), { passive: true });
    const scrollByCard = (dir) => {
      const card = projectsGrid.querySelector(".project-card");
      const step = card ? card.offsetWidth + 18 : 370;
      projectsGrid.scrollBy({ left: dir * step, behavior: reducedMotion ? "auto" : "smooth" });
    };
    if (projPrevBtn) projPrevBtn.addEventListener("click", () => scrollByCard(-1));
    if (projNextBtn) projNextBtn.addEventListener("click", () => scrollByCard(1));

    /* Mouse Wheel -> Horizontal Rail Scroll (releases to vertical page scroll at start/end) */
    projectsGrid.addEventListener("wheel", (e) => {
      const maxScroll = projectsGrid.scrollWidth - projectsGrid.clientWidth;
      if (maxScroll <= 2 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const goingRight = e.deltaY > 0;
      const atStart = projectsGrid.scrollLeft <= 1;
      const atEnd = projectsGrid.scrollLeft >= maxScroll - 1;
      if ((goingRight && !atEnd) || (!goingRight && !atStart)) {
        e.preventDefault();
        projectsGrid.scrollBy({ left: e.deltaY * 1.35, behavior: "auto" });
      }
    }, { passive: false });

    let isDown = false, startX = 0, startScroll = 0;
    projectsGrid.addEventListener("mousedown", (e) => {
      isDown = true; wasRailDragged = false;
      startX = e.pageX; startScroll = projectsGrid.scrollLeft;
      projectsGrid.classList.add("dragging");
    });
    window.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) wasRailDragged = true;
      projectsGrid.scrollLeft = startScroll - dx;
    });
    window.addEventListener("mouseup", () => {
      if (!isDown) return;
      isDown = false;
      projectsGrid.classList.remove("dragging");
      setTimeout(() => { wasRailDragged = false; }, 60);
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

  /* ========================================================================
     Accessible Interactive Mock Proof Modal Controller
     ======================================================================== */
  const proofModal = document.getElementById("proofModal");
  const proofDialog = proofModal ? proofModal.querySelector(".modal-dialog") : null;
  const closeProofBtn = document.getElementById("closeProofModalBtn");
  const proofPrevBtn = document.getElementById("proofPrevBtn");
  const proofNextBtn = document.getElementById("proofNextBtn");
  let proofIdx = 0;
  let lastProofTrigger = null;

  function wireSonarChecklist() {
    const body = document.getElementById("sqMockBody");
    if (!body) return;
    const chks = body.querySelectorAll(".sq-chk");
    const updateSq = () => {
      let done = 0;
      chks.forEach(c => {
        const tr = c.closest("tr");
        if (c.checked) done++;
        tr.querySelectorAll("td:nth-child(2), td:nth-child(3)").forEach(td => td.classList.toggle("sq-done-text", c.checked));
      });
      const pct = Math.round((done / chks.length) * 100);
      const badge = document.getElementById("sqPctBadge");
      const txt = document.getElementById("sqCountText");
      const bar = document.getElementById("sqBarFill");
      if (badge) badge.textContent = pct + "% DONE";
      if (txt) txt.textContent = `${done} of ${chks.length} items resolved • Release v2.14.0`;
      if (bar) bar.style.width = pct + "%";
    };
    chks.forEach(c => c.addEventListener("change", updateSq));
  }

  function renderProofModal(idx) {
    proofIdx = (idx + MOCK_PROOFS.length) % MOCK_PROOFS.length;
    const item = MOCK_PROOFS[proofIdx];
    document.getElementById("proofModalTag").textContent = item.tag;
    document.getElementById("proofModalTitle").textContent = item.title;
    document.getElementById("proofModalSub").textContent = item.sub;
    document.getElementById("proofModalBody").innerHTML = item.render();

    const tabsEl = document.getElementById("proofStepTabs");
    tabsEl.innerHTML = DATA.archSteps.map((s, i) => `
      <button type="button" role="tab" aria-selected="${i === proofIdx}" class="proof-tab-btn ${i === proofIdx ? "active" : ""}" data-pidx="${i}">
        ${s.num} · ${s.title}
      </button>
    `).join("");
    tabsEl.querySelectorAll(".proof-tab-btn").forEach(b => {
      b.addEventListener("click", () => renderProofModal(Number(b.dataset.pidx)));
    });

    wireSonarChecklist();
  }

  function openProofModal(idx, triggerEl) {
    if (!proofModal) return;
    lastProofTrigger = triggerEl || document.activeElement;
    renderProofModal(idx);
    proofModal.classList.add("open");
    proofModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeProofBtn.focus();
  }

  function closeProofModal() {
    if (!proofModal || !proofModal.classList.contains("open")) return;
    proofModal.classList.remove("open");
    proofModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastProofTrigger && typeof lastProofTrigger.focus === "function") lastProofTrigger.focus();
  }

  if (proofModal) {
    closeProofBtn.addEventListener("click", closeProofModal);
    proofModal.addEventListener("click", (e) => { if (e.target === proofModal) closeProofModal(); });
    proofPrevBtn.addEventListener("click", () => renderProofModal(proofIdx - 1));
    proofNextBtn.addEventListener("click", () => renderProofModal(proofIdx + 1));
    document.addEventListener("keydown", (e) => {
      if (!proofModal.classList.contains("open")) return;
      if (e.key === "Escape") { closeProofModal(); return; }
      if (e.key === "ArrowRight") { renderProofModal(proofIdx + 1); return; }
      if (e.key === "ArrowLeft")  { renderProofModal(proofIdx - 1); return; }
      if (e.key === "Tab") {
        const focusable = proofDialog.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  document.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click", () => setFilter(btn.dataset.filter)));
  document.getElementById("projectSearch").addEventListener("input", (e) => { searchTerm = e.target.value; renderProjects(); });
  document.querySelectorAll(".domain-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setFilter(btn.dataset.domain);
      document.getElementById("projects").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
  });

  /* ========================================================================
     Career Timeline (Aurem Sticky + Scroll-Illuminated Vertical Rail)
     ======================================================================== */
  const TIMELINE_PILLS = [
    ["OTA / Travel", "BA + QA", "12 Releases/Yr", "Playwright E2E"],
    ["Scrum.org", "PSM I Certified"],
    ["Corporate Banking", "2 Years", "Web & Mobile SIT"],
    ["Life Insurance", "AS/400 IL", "1+ Year"],
    ["Hong Leong Bank", "Business Finance Degree"]
  ];

  const timelineContainer = document.getElementById("timelineContainer");
  const expWrap = document.getElementById("expTimelineWrap");
  const expRailFill = document.getElementById("expRailFill");

  function updateTimelineScroll() {
    if (!expWrap || !expRailFill || !timelineContainer) return;
    const steps = timelineContainer.querySelectorAll(".aurem-step");
    if (!steps.length) return;

    const triggerY = window.innerHeight * 0.62;
    const wrapRect = expWrap.getBoundingClientRect();
    let maxFill = 0;

    steps.forEach((step, idx) => {
      const node = step.querySelector(".aurem-node");
      const nRect = node.getBoundingClientRect();
      const isLit = idx === 0 || nRect.top <= triggerY;
      step.classList.toggle("lit", isLit);
      if (isLit) {
        const relY = (nRect.top + nRect.height / 2) - wrapRect.top - 18;
        if (relY > maxFill) maxFill = relY;
      }
    });

    const maxRail = Math.max(0, expWrap.offsetHeight - 42);
    const liveProgress = Math.max(maxFill, Math.min(maxRail, triggerY - wrapRect.top - 18));
    expRailFill.style.height = Math.max(0, Math.min(maxRail, liveProgress)) + "px";
  }

  function renderTimeline() {
    timelineContainer.innerHTML = DATA.timeline.map((item, idx) => {
      const pills = TIMELINE_PILLS[idx] || [item.badge];
      const hasMore = item.points.length > 1;
      return `
        <article class="aurem-step ${idx === 0 ? "lit" : ""}">
          <span class="aurem-node" aria-hidden="true"></span>
          <span class="aurem-period">${item.period}</span>
          <h3 class="aurem-role">${item.role}</h3>
          <p class="aurem-org">${item.org}</p>
          ${!item.open ? `<p class="aurem-summary">${item.points[0]}</p>` : ""}
          <ul class="aurem-list" ${item.open ? "" : "hidden"}>
            ${item.points.map(pt => `<li>${pt}</li>`).join("")}
          </ul>
          <div class="aurem-pills-row">
            ${pills.map(p => `<span class="aurem-pill">${p}</span>`).join("")}
            ${hasMore ? `<button type="button" class="aurem-toggle-btn" data-tidx="${idx}" aria-expanded="${item.open}">${item.open ? "Hide details −" : "More details +"}</button>` : ""}
          </div>
        </article>
      `;
    }).join("");

    timelineContainer.querySelectorAll(".aurem-toggle-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.tidx);
        DATA.timeline[idx].open = !DATA.timeline[idx].open;
        renderTimeline();
      });
    });

    requestAnimationFrame(updateTimelineScroll);
  }

  window.addEventListener("scroll", updateTimelineScroll, { passive: true });
  window.addEventListener("resize", updateTimelineScroll, { passive: true });

  const skillsPanel = document.getElementById("skillBarsPanel");
  function renderSkills(tabKey) {
    const items = DATA.skills[tabKey] || [];
    skillsPanel.innerHTML = items.map((s, idx) => `
      <article class="skill-card" style="--i:${idx};">
        <div class="skill-card-top">
          <div class="skill-card-head">
            <h3 class="skill-card-title">${s.name}</h3>
            <span class="tag-chip skill-tier-chip">${s.tier}</span>
          </div>
          <p class="skill-card-desc">${s.detail}</p>
        </div>
        <div class="skill-card-rail" aria-hidden="true">
          <div class="skill-card-beam"></div>
        </div>
      </article>
    `).join("");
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
     Accessible Focus-Trapped Project Modal (Aurem 4-Upgrade Controller)
     ======================================================================== */
  const modal = document.getElementById("detailModal");
  const modalDialog = modal.querySelector(".modal-dialog");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalPrevCaseBtn = document.getElementById("modalPrevCaseBtn");
  const modalNextCaseBtn = document.getElementById("modalNextCaseBtn");
  let activeProject = null;
  let activeProjectIdx = 0;
  let activeStepIdx = 0;
  let lastTriggerEl = null;

  function renderModalFlow() {
    if (!activeProject) return;
    const stepsEl = document.getElementById("modalFlowSteps");
    const detailEl = document.getElementById("modalFlowDetail");
    const fillEl = document.getElementById("modalStageFill");
    stepsEl.innerHTML = activeProject.flow.map((f, i) => `
      <button type="button" class="flow-step-btn ${i === activeStepIdx ? "active" : ""}" data-fidx="${i}" aria-pressed="${i === activeStepIdx}">
        ${f.step}
      </button>
    `).join("");
    if (fillEl) fillEl.style.width = ((activeStepIdx + 1) / activeProject.flow.length * 100) + "%";
    detailEl.style.animation = "none";
    void detailEl.offsetWidth;
    detailEl.style.animation = "";
    detailEl.innerHTML = `<span class="flow-stage-count">Stage ${activeStepIdx + 1} of ${activeProject.flow.length}</span>${activeProject.flow[activeStepIdx].detail}`;
    stepsEl.querySelectorAll(".flow-step-btn").forEach(btn => {
      btn.addEventListener("click", () => { activeStepIdx = Number(btn.dataset.fidx); renderModalFlow(); });
    });
  }

  function renderModalProject(idx) {
    activeProjectIdx = (idx + DATA.projects.length) % DATA.projects.length;
    const p = DATA.projects[activeProjectIdx];
    if (!p) return;
    activeProject = p;
    activeStepIdx = 0;
    document.getElementById("modalCategory").textContent = p.categoryLabel;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalPeriod").textContent = p.period;
    document.getElementById("modalSummary").textContent = p.summary;
    document.getElementById("modalBullets").innerHTML = p.bullets.map(b => `<li><span class="star" aria-hidden="true">&#10022;</span><span>${b}</span></li>`).join("");
    document.getElementById("modalTags").innerHTML = p.tags.map(t => `<span class="aurem-card-pill">${t}</span>`).join("");
    const counterEl = document.getElementById("modalCaseCounter");
    if (counterEl) counterEl.textContent = `CASE ${String(activeProjectIdx + 1).padStart(2, "0")} / ${String(DATA.projects.length).padStart(2, "0")}`;
    renderModalFlow();
  }

  function openModal(id, triggerEl) {
    const idx = DATA.projects.findIndex(x => x.id === id);
    if (idx < 0) return;
    lastTriggerEl = triggerEl || document.activeElement;
    renderModalProject(idx);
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
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
  }

  closeModalBtn.addEventListener("click", closeModal);
  if (modalPrevCaseBtn) modalPrevCaseBtn.addEventListener("click", () => renderModalProject(activeProjectIdx - 1));
  if (modalNextCaseBtn) modalNextCaseBtn.addEventListener("click", () => renderModalProject(activeProjectIdx + 1));
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal.classList.contains("open")) closeModal();
      if (mobileDrawer.classList.contains("open")) setDrawer(false);
      return;
    }
    if (modal.classList.contains("open")) {
      if (e.key === "ArrowRight") { renderModalProject(activeProjectIdx + 1); return; }
      if (e.key === "ArrowLeft")  { renderModalProject(activeProjectIdx - 1); return; }
    }
    if (e.key === "Tab" && modal.classList.contains("open")) {
      const focusable = modalDialog.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ========================================================================
     Copy Email, Scroll Reveal & Back-to-Top Arrow
     ======================================================================== */
  document.querySelectorAll("[data-copy-email]").forEach(btn => {
    const defaultText = btn.textContent;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.email);
        btn.textContent = "Email Copied!";
        setTimeout(() => { btn.textContent = defaultText; }, 1600);
      } catch { btn.textContent = DATA.email; }
    });
  });

  document.querySelectorAll("[data-copy-phone]").forEach(btn => {
    const defaultText = btn.textContent;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.phone);
        btn.textContent = "Mobile Copied!";
        setTimeout(() => { btn.textContent = defaultText; }, 1600);
      } catch { btn.textContent = DATA.phone; }
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll("section").forEach(sec => { sec.classList.add("reveal"); revealObserver.observe(sec); });

  const backToTopBtn = document.getElementById("backToTopBtn");
  window.addEventListener("scroll", () => { backToTopBtn.classList.toggle("show", window.scrollY > 280); }, { passive: true });
  backToTopBtn.addEventListener("click", () => { window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }); });

  /* Live Malaysia Local Time (MYT / Asia/Kuala_Lumpur) in Footer */
  const mytClock = document.getElementById("mytClock");
  if (mytClock) {
    const updateClock = () => {
      try {
        mytClock.textContent = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kuala_Lumpur",
          hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true
        }).format(new Date());
      } catch {
        mytClock.textContent = new Date().toLocaleTimeString();
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ========================================================================
     (03) Guided BA & API Log Walkthrough Modal Controller (3 Realistic Screens)
     ======================================================================== */
  (function initLiveDemo() {
    const dModal = document.getElementById("demoModal");
    if (!dModal) return;
    const dDialog = dModal.querySelector(".modal-dialog");
    const closeBtn = document.getElementById("closeDemoModalBtn");
    const caseBtnsEl = document.getElementById("demoCaseBtns");
    const caseStageEl = document.getElementById("demoCaseStage");
    let activeCaseIdx = 0;
    let activeState = "bug";
    let lastDemoTrigger = null;

    const GUIDED_CASES = [
      {
        label: "01 · Promo Fare Mismatch",
        req: "AC-01: Search result cards must display the lowest net promo fare (baseFare - promoDiscount) and show the original fare struck through.",
        uiBug: { title: "KUL → SIN • SkyDemo Air", shown: "MYR 368.00", sub: "Promo badge missing (mapped to baseFare instead of netTotal)", badge: "UI MISMATCH", badgeCls: "badge-warn" },
        uiFixed: { title: "KUL → SIN • SkyDemo Air", shown: "MYR 348.00", sub: "Was MYR 368.00 • -MYR 20 Promo applied accurately", badge: "MATCHES API", badgeCls: "badge-pass" },
        jsonTitle: "Server_API_PricingRsp.json",
        jsonBug: `{
  <span class="jk">"route"</span>: <span class="js">"KUL-SIN"</span>,
  <span class="jk">"pricing"</span>: {
    <span class="jk">"currency"</span>: <span class="js">"MYR"</span>,
    <span class="jk">"baseFare"</span>: <span class="jw">368.00</span>, <span class="jw">// UI accidentally bound here</span>
    <span class="jk">"promoDiscount"</span>: <span class="jn">-20.00</span>,
    <span class="jk">"netTotal"</span>: <span class="jg">348.00</span> <span class="jg">// Expected UI display</span>
  }
}`,
        jsonFixed: `{
  <span class="jk">"route"</span>: <span class="js">"KUL-SIN"</span>,
  <span class="jk">"pricing"</span>: {
    <span class="jk">"currency"</span>: <span class="js">"MYR"</span>,
    <span class="jk">"baseFare"</span>: <span class="jn">368.00</span>,
    <span class="jk">"promoDiscount"</span>: <span class="jg">-20.00</span>,
    <span class="jk">"netTotal"</span>: <span class="jg">348.00</span> <span class="jg">// UI == 348.00 PASS</span>
  }
}`,
        verdictBug: { badge: "DEFECT CAUGHT • UI MAPPING", cls: "badge-warn", text: "Backend API returned the correct netTotal (348.00), but frontend card bound to baseFare (368.00)." },
        verdictFixed: { badge: "VERIFIED PASS • LIVE UAT", cls: "badge-pass", text: "Frontend card now displays MYR 348.00 with MYR 368.00 struck through, matching PricingRsp.netTotal." },
        jiraBug: "[DEMO-1042] UI Mapping Bug — Search card displays baseFare (368.00) instead of netTotal (348.00).\nExpected: Bind primary price to pricing.netTotal and show pricing.baseFare as strikethrough when promoDiscount < 0.\nProof: Attached Server_API_PricingRsp.json + Playwright UAT screenshot.",
        jiraFixed: "[DEMO-1042] Verified Fixed on UAT — UI card (MYR 348.00) matches PricingRsp.netTotal (348.00). Regression check added to Playwright suite."
      },
      {
        label: "02 · Exit-Row Infant Rule",
        req: "AC-02: Passengers travelling with an infant must be blocked from selecting emergency exit-row seats, with a clear UI tooltip before calling SeatAssign.",
        uiBug: { title: "Seat Map • Row 14A (Exit Row)", shown: "Selectable (No Guard)", sub: "Infant passenger allowed to click 14A -> triggers raw API 422 error", badge: "SPEC GAP", badgeCls: "badge-warn" },
        uiFixed: { title: "Seat Map • Row 14A (Exit Row)", shown: "Disabled + Tooltip", sub: "\"Exit-row seats unavailable for infant travellers\" shown pre-click", badge: "RULE ENFORCED", badgeCls: "badge-pass" },
        jsonTitle: "POST /v2/mock-air/seat-assign",
        jsonBug: `{
  <span class="jk">"bookingRef"</span>: <span class="js">"DEMO-8841"</span>,
  <span class="jk">"seat"</span>: <span class="js">"14A"</span>,
  <span class="jk">"isExitRow"</span>: <span class="jw">true</span>,
  <span class="jk">"withInfant"</span>: <span class="jw">true</span>, <span class="jw">// Safety conflict!</span>
  <span class="jk">"apiStatus"</span>: <span class="jw">"422 SEAT_SAFETY_RESTRICTED"</span>
}`,
        jsonFixed: `{
  <span class="jk">"bookingRef"</span>: <span class="js">"DEMO-8841"</span>,
  <span class="jk">"seat"</span>: <span class="js">"12C"</span>,
  <span class="jk">"isExitRow"</span>: <span class="jg">false</span>,
  <span class="jk">"withInfant"</span>: <span class="jn">true</span>,
  <span class="jk">"apiStatus"</span>: <span class="jg">"200 SEAT_CONFIRMED"</span>
}`,
        verdictBug: { badge: "GAP CAUGHT • PRE-DEV SPEC", cls: "badge-warn", text: "Supplier API rejects exit-row + infant with 422, but UI spec had no client-side guard or tooltip." },
        verdictFixed: { badge: "VERIFIED PASS • GUARD ACTIVE", cls: "badge-pass", text: "Exit-row seats disable automatically when pax.withInfant === true; zero 422 errors during UAT." },
        jiraBug: "[DEMO-1088] Pre-Dev Spec Gap — Block exit-row seat selection when withInfant == true.\nAction: Disable seats where isExitRow == true on UI & display safety tooltip; map 422 SEAT_SAFETY_RESTRICTED as fallback.",
        jiraFixed: "[DEMO-1088] Verified on UAT — Exit-row seats locked for infant pax with clear tooltip; standard seat 12C confirmed (200)."
      },
      {
        label: "03 · Credit Balance Boundary",
        req: "AC-03: Partner checkout must succeed whenever available partnerCredit is greater than or equal to (>=) totalFare, including exact-match balance.",
        uiBug: { title: "Partner Checkout • Exact Balance", shown: "Blocked (Insufficient)", sub: "partnerCredit (200.00) == totalFare (200.00) wrongly rejected by '>' check", badge: "BOUNDARY BUG", badgeCls: "badge-warn" },
        uiFixed: { title: "Partner Checkout • Exact Balance", shown: "Checkout Allowed", sub: "partnerCredit (200.00) >= totalFare (200.00) approved cleanly", badge: "BOUNDARY OK", badgeCls: "badge-pass" },
        jsonTitle: "BalanceCheckRsp.json",
        jsonBug: `{
  <span class="jk">"partnerCredit"</span>: <span class="jw">200.00</span>,
  <span class="jk">"totalFare"</span>: <span class="jw">200.00</span>, <span class="jw">// Exact boundary: 200 == 200</span>
  <span class="jk">"ruleUsed"</span>: <span class="jw">"credit > fare"</span>,
  <span class="jk">"allowed"</span>: <span class="jw">false</span>
}`,
        jsonFixed: `{
  <span class="jk">"partnerCredit"</span>: <span class="jg">200.00</span>,
  <span class="jk">"totalFare"</span>: <span class="jg">200.00</span>, <span class="jg">// Exact match passes</span>
  <span class="jk">"ruleUsed"</span>: <span class="jg">"credit >= fare"</span>,
  <span class="jk">"allowed"</span>: <span class="jg">true</span>
}`,
        verdictBug: { badge: "DEFECT CAUGHT • EDGE CASE", cls: "badge-warn", text: "Logic used strict '>' instead of '>=', blocking valid orders when balance exactly equalled the fare." },
        verdictFixed: { badge: "VERIFIED PASS • BOUNDARY OK", cls: "badge-pass", text: "Boundary test (200.00 == 200.00) passes cleanly and edge case is codified in regression checks." },
        jiraBug: "[DEMO-1104] Boundary Logic Defect — Partner balance check rejects exact match (200.00 == 200.00).\nFix: Update condition from (partnerCredit > totalFare) to (partnerCredit >= totalFare) and add boundary unit/UAT test.",
        jiraFixed: "[DEMO-1104] Verified Fixed — Exact-match checkout (200.00 == 200.00) succeeds; 199.99 still properly blocked."
      }
    ];

    function renderGuidedCase() {
      const c = GUIDED_CASES[activeCaseIdx];
      const isBug = activeState === "bug";
      const ui = isBug ? c.uiBug : c.uiFixed;
      const v = isBug ? c.verdictBug : c.verdictFixed;
      const jiraTxt = isBug ? c.jiraBug : c.jiraFixed;

      caseBtnsEl.innerHTML = GUIDED_CASES.map((item, i) => `
        <button type="button" class="demo-case-btn ${i === activeCaseIdx ? "active" : ""}" data-cidx="${i}">${item.label}</button>
      `).join("");
      caseBtnsEl.querySelectorAll(".demo-case-btn").forEach(b => {
        b.addEventListener("click", () => { activeCaseIdx = Number(b.dataset.cidx); renderGuidedCase(); });
      });

      dModal.querySelectorAll(".demo-state-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.demoState === activeState);
      });

      const mockUrls = [
        "uat.skydemo-travel.com/flights/search?from=KUL&to=SIN",
        "uat.skydemo-travel.com/flights/seats?ref=DEMO-8841",
        "uat.skydemo-travel.com/partner/checkout?order=DEMO-1104"
      ];
      const uatBarHtml = `
        <div class="uat-mini-bar" aria-hidden="true">
          <div class="uat-mini-dots"><span class="uat-dot uat-d1"></span><span class="uat-dot uat-d2"></span><span class="uat-dot uat-d3"></span></div>
          <div class="uat-mini-url">${mockUrls[activeCaseIdx] || mockUrls[0]}</div>
        </div>`;

      let uiMockHtml = "";
      if (activeCaseIdx === 0) {
        uiMockHtml = `${uatBarHtml}
          <div class="flight-mock-wrap">
            <div class="flight-mock-card ${isBug ? "is-bug" : "is-ok"}">
              <div class="fm-head-row">
                <div class="fm-airline">
                  <span class="fm-logo">SD</span>
                  <div>
                    <div class="fm-airline-name">SkyDemo Air</div>
                    <div class="fm-fare-cls">Economy Lite</div>
                  </div>
                </div>
                <div class="fm-badges">
                  <span class="fm-badge-hot">Selling fast!</span>
                  ${isBug ? `<span class="fm-badge-miss">Lowest price! missing</span>` : `<span class="fm-badge-low">Lowest price!</span>`}
                </div>
              </div>
              <div class="fm-route-strip">
                <div class="fm-leg">
                  <div class="fm-pt"><div class="fm-code">KUL T1</div><div class="fm-time">05:20 PM</div></div>
                  <div class="fm-mid"><span class="fm-direct">Direct</span><span class="fm-dur">01h 15m</span></div>
                  <div class="fm-pt"><div class="fm-code">SIN</div><div class="fm-time">06:35 PM</div></div>
                </div>
                <div class="fm-price-col ${isBug ? "bug" : "ok"}">
                  ${!isBug ? `<span class="fm-strike">MYR 368.00</span>` : ""}
                  <div class="fm-price ${isBug ? "bug" : "ok"}">${isBug ? "MYR 368.00" : "MYR 348.00"}</div>
                  <button type="button" id="fmDetailsBtn" class="fm-details-btn" aria-expanded="true">More Details &#9652;</button>
                </div>
              </div>
              <div id="fmDrawer" class="fm-drawer">
                <div style="font-weight:700;color:#FFFFFF;">Departing 25 Feb 2027 to Singapore</div>
                <div class="fm-leg-detail">
                  <div style="font-family:var(--font-mono);font-size:0.69rem;color:#B8B8B8;">05:20 PM<br/>25 Feb</div>
                  <div class="fm-dot-line"><span class="fm-dot"></span><span class="fm-vline"></span><span class="fm-dot"></span></div>
                  <div>
                    <div style="color:#FFFFFF;font-weight:700;">Kuala Lumpur (KUL T1)</div>
                    <div class="fm-bag-meta">
                      SkyDemo Air SD613 &bull; Cabin: Economy (Q)<br/>
                      Check-in: 25 KG (adult) &bull; Hand carry: 7 KG
                    </div>
                    <div style="color:#FFFFFF;font-weight:700;margin-top:6px;">Singapore Changi (SIN) &bull; 06:35 PM</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="fm-diff-strip ${isBug ? "bug" : "ok"}">
              <span>${isBug ? "&#9888; UI: MYR 368.00 &ne; API netTotal: MYR 348.00" : "&#10003; UI: MYR 348.00 == API netTotal: MYR 348.00"}</span>
              <span>${isBug ? "+MYR 20" : "PROMO OK"}</span>
            </div>
          </div>`;
      } else if (activeCaseIdx === 1) {
        uiMockHtml = `${uatBarHtml}
          <div class="flight-mock-wrap">
            <div class="flight-mock-card ${isBug ? "is-bug" : "is-ok"}">
              <div class="seat-head-bar">
                <span class="seat-pax-pill">Pax: 1 Adult + 1 Infant</span>
                <span>Cabin Seat Map &bull; SD613</span>
              </div>
              <div class="seat-grid-rows">
                <div class="seat-row">
                  <span class="seat-row-lbl">Row 12</span>
                  <span class="seat-cell">12A</span>
                  <span class="seat-cell">12B</span>
                  <span class="seat-cell ${!isBug ? "is-sel" : ""}">12C${!isBug ? " ✓" : ""}</span>
                  <span class="seat-aisle"></span>
                  <span class="seat-cell">12D</span>
                  <span class="seat-cell">12E</span>
                  <span class="seat-cell">12F</span>
                </div>
                <div class="seat-row">
                  <span class="seat-row-lbl" style="color:#FDBA74;">Row 14</span>
                  <span class="seat-cell ${isBug ? "is-bad" : "is-locked"}">${isBug ? "14A!" : "🔒"}</span>
                  <span class="seat-cell ${isBug ? "" : "is-locked"}">${isBug ? "14B" : "🔒"}</span>
                  <span class="seat-cell ${isBug ? "" : "is-locked"}">${isBug ? "14C" : "🔒"}</span>
                  <span class="seat-aisle">EXIT</span>
                  <span class="seat-cell ${isBug ? "" : "is-locked"}">${isBug ? "14D" : "🔒"}</span>
                  <span class="seat-cell ${isBug ? "" : "is-locked"}">${isBug ? "14E" : "🔒"}</span>
                  <span class="seat-cell ${isBug ? "" : "is-locked"}">${isBug ? "14F" : "🔒"}</span>
                </div>
              </div>
              <div class="seat-tooltip">
                ${isBug
                  ? `<strong style="color:#FCA5A5;">Raw Error Toast:</strong> 422 SEAT_SAFETY_RESTRICTED (UI allowed clicking Exit Row 14A)`
                  : `<strong style="color:#86EFAC;">UI Guard Tooltip:</strong> Exit-row seats disabled for infant travellers &bull; Seat 12C confirmed.`}
              </div>
            </div>
            <div class="fm-diff-strip ${isBug ? "bug" : "ok"}">
              <span>${isBug ? "&#9888; UI allowed Exit Row 14A -> API 422" : "&#10003; Exit Row locked -> Seat 12C (200 OK)"}</span>
              <span>${isBug ? "SPEC GAP" : "RULE ACTIVE"}</span>
            </div>
          </div>`;
      } else {
        uiMockHtml = `${uatBarHtml}
          <div class="flight-mock-wrap">
            <div class="flight-mock-card ${isBug ? "is-bug" : "is-ok"}">
              <div class="seat-head-bar">
                <span class="seat-pax-pill">B2B Partner Credit Wallet</span>
                <span>Checkout Gate</span>
              </div>
              <div class="wallet-rows">
                <div class="wallet-row"><span>Available Partner Credit</span><strong>MYR 200.00</strong></div>
                <div class="wallet-row"><span>Booking Order Total</span><strong>MYR 200.00</strong></div>
                <div class="wallet-row"><span>Balance After Checkout</span><strong style="color:${isBug ? "#FCA5A5" : "#86EFAC"};">MYR 0.00</strong></div>
              </div>
              <div class="wallet-btn-mock ${isBug ? "bug" : "ok"}">
                ${isBug ? "&#10005; Confirm Booking (Blocked — Insufficient Credit)" : "&#10003; Confirm Booking (Eligible &bull; Exact Match)"}
              </div>
            </div>
            <div class="fm-diff-strip ${isBug ? "bug" : "ok"}">
              <span>${isBug ? "&#9888; 200.00 &gt; 200.00 evaluated FALSE" : "&#10003; 200.00 &gt;= 200.00 evaluated TRUE"}</span>
              <span>${isBug ? "BOUNDARY BUG" : "FIXED"}</span>
            </div>
          </div>`;
      }

      caseStageEl.innerHTML = `
        <div class="demo-req-box">
          <strong>Business Requirement / Acceptance Criteria</strong>
          ${c.req}
        </div>
        <div class="proof-split">
          <div class="mock-card">
            <div class="mock-card-bar"><span>Mock Frontend UI</span><span class="${ui.badgeCls}">${ui.badge}</span></div>
            ${uiMockHtml}
          </div>
          <div class="mock-card">
            <div class="mock-card-bar"><span>${c.jsonTitle}</span><span class="badge-info">RAW LOG</span></div>
            <pre class="mock-code">${isBug ? c.jsonBug : c.jsonFixed}</pre>
          </div>
        </div>
        <div class="demo-verdict-box">
          <div class="demo-verdict-head">
            <span class="${v.cls}">${v.badge}</span>
            <button type="button" id="copyDemoJiraBtn" class="btn-outline btn-xs">Copy JIRA Note</button>
          </div>
          <div style="font-size:0.84rem;color:#E5E5E5;">${v.text}</div>
          <pre class="demo-jira-note">${jiraTxt}</pre>
        </div>
      `;

      const fmBtn = document.getElementById("fmDetailsBtn");
      const fmDrawer = document.getElementById("fmDrawer");
      if (fmBtn && fmDrawer) {
        fmBtn.addEventListener("click", () => {
          const open = !fmDrawer.hidden;
          fmDrawer.hidden = open;
          fmBtn.setAttribute("aria-expanded", String(!open));
          fmBtn.innerHTML = open ? "More Details &#9662;" : "More Details &#9652;";
        });
      }

      const copyJiraBtn = document.getElementById("copyDemoJiraBtn");
      if (copyJiraBtn) {
        copyJiraBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(jiraTxt);
            copyJiraBtn.textContent = "Copied!";
            setTimeout(() => { copyJiraBtn.textContent = "Copy JIRA Note"; }, 1500);
          } catch {}
        });
      }
    }

    function openDemoModal(triggerEl) {
      lastDemoTrigger = triggerEl || document.activeElement;
      renderGuidedCase();
      dModal.classList.add("open");
      dModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeDemoModal() {
      if (!dModal.classList.contains("open")) return;
      dModal.classList.remove("open");
      dModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastDemoTrigger && typeof lastDemoTrigger.focus === "function") lastDemoTrigger.focus();
    }

    document.querySelectorAll("[data-open-demo]").forEach(btn => {
      btn.addEventListener("click", () => openDemoModal(btn));
    });
    dModal.querySelectorAll(".demo-state-btn").forEach(btn => {
      btn.addEventListener("click", () => { activeState = btn.dataset.demoState; renderGuidedCase(); });
    });

    closeBtn.addEventListener("click", closeDemoModal);
    dModal.addEventListener("click", (e) => { if (e.target === dModal) closeDemoModal(); });
    document.addEventListener("keydown", (e) => {
      if (!dModal.classList.contains("open")) return;
      if (e.key === "Escape") { closeDemoModal(); return; }
      if (e.key === "Tab") {
        const focusable = dDialog.querySelectorAll('button:not([hidden]), [href], input, textarea, [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  })();

  renderProjects();
  renderTimeline();
  renderSkills("ba");
})();
