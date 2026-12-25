/* DeskKit India — Sample 4 VisionOS Air + 60fps Motion Engine */
(function () {
  "use strict";

  const STORAGE_KEY = "deskkit_lab_v4_progress";
  const PLAYGROUND_URL = "https://deskkitindia-arch.github.io/data-analytics-sql-dsa-kit-2027/";
  const VALID_TABS = ["quiz", "sql", "srm", "xyz", "dsa"];
  const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = loadState();
  let db = null;
  let activeDrillId = "S-01";
  let quizIndex = 0;
  let autoAdvanceTimer = null;
  let lastQuizResults = null;
  let lastQuizScore = null;
  const quizAnswers = new Array(6).fill(null);

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        solvedSql: Array.isArray(parsed.solvedSql) ? parsed.solvedSql : [],
        bestXyz: typeof parsed.bestXyz === "number" ? parsed.bestXyz : null,
        quizScore: typeof parsed.quizScore === "number" ? parsed.quizScore : null,
      };
    } catch (_) {
      return { solvedSql: [], bestXyz: null, quizScore: null };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    updateProgressBadges();
  }

  function updateProgressBadges() {
    const sqlEl = document.getElementById("hero-sql-solved");
    const quizEl = document.getElementById("hero-quiz-score");
    const xyzEl = document.getElementById("hero-xyz-score");
    if (sqlEl) sqlEl.textContent = `${state.solvedSql.length}/5`;
    if (quizEl) quizEl.textContent = state.quizScore !== null ? `${state.quizScore}/100` : "—";
    if (xyzEl) xyzEl.textContent = state.bestXyz !== null ? `${state.bestXyz}/100` : "—";
  }

  function escapeHtml(val) {
    return String(val === null || val === undefined ? "NULL" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function animateNumber(el, target, durationMs, formatter) {
    if (REDUCED_MOTION || typeof target !== "number" || !isFinite(target)) {
      el.textContent = formatter ? formatter(target) : String(target);
      return;
    }
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = target * eased;
      el.textContent = formatter ? formatter(cur) : String(Math.round(cur));
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = formatter ? formatter(target) : String(target);
    }
    requestAnimationFrame(tick);
  }

  function launchConfetti() {
    if (REDUCED_MOTION) return;
    const c = document.createElement("canvas");
    c.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99;";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const colors = ["#2563EB", "#10B981", "#60A5FA", "#34D399", "#F59E0B"];
    const pieces = Array.from({ length: 44 }, () => ({
      x: c.width * (0.25 + Math.random() * 0.5),
      y: c.height * 0.25 + Math.random() * 60,
      vx: (Math.random() - 0.5) * 9,
      vy: -Math.random() * 7 - 2,
      size: 5 + Math.random() * 5,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
    }));
    const t0 = performance.now();
    function frame(now) {
      const elapsed = now - t0;
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.rot += p.vr;
        if (elapsed > 1100) p.alpha = Math.max(0, 1 - (elapsed - 1100) / 700);
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
      if (elapsed < 1850) requestAnimationFrame(frame);
      else c.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ==================== #2 APPLE SPRING SLIDING NAV PILL + HASH DEEP-LINKS ==================== */
  function positionNavPill() {
    const nav = document.getElementById("seg-nav");
    const pill = document.getElementById("seg-indicator");
    const active = nav && nav.querySelector(".seg-btn.active");
    if (!nav || !pill || !active) return;
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function activateTab(tabId, updateHash) {
    const clean = VALID_TABS.includes(tabId) ? tabId : "quiz";
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      const on = btn.dataset.tab === clean;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${clean}`);
    });
    positionNavPill();
    if (updateHash) {
      const targetHash = `#${clean}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }
  }

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab, true));
  });
  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.jump, true));
  });
  document.getElementById("brand-home-link").addEventListener("click", (e) => {
    e.preventDefault();
    activateTab("quiz", true);
  });
  window.addEventListener("hashchange", () => {
    const h = window.location.hash.replace("#", "").toLowerCase();
    if (VALID_TABS.includes(h)) activateTab(h, false);
  });
  window.addEventListener("resize", positionNavPill);

  /* ==================== MODULE 1 (DEFAULT): 60-SEC READINESS CHECK ==================== */
  const QUIZ_QUESTIONS = [
    {
      skill: "SQL Execution Order",
      topicTab: "sql",
      q: "In SQL logical execution order, which clause executes BEFORE SELECT?",
      opts: ["ORDER BY", "HAVING", "LIMIT", "DISTINCT"],
      ans: 1,
      exp: "Logical order is FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.",
    },
    {
      skill: "JOIN Trap",
      topicTab: "sql",
      q: "Putting `WHERE right_table.status = 'Paid'` on a LEFT JOIN silently converts it into:",
      opts: ["A CROSS JOIN", "An INNER JOIN (drops unmatched left rows)", "A FULL OUTER JOIN", "No change at all"],
      ans: 1,
      exp: "Unmatched left rows have NULL for right_table.status, which fails WHERE. Put right-table filters in ON instead.",
    },
    {
      skill: "A/B Test SRM",
      topicTab: "srm",
      q: "Your 50/50 checkout test shows +4% lift, but Control has 50,000 users vs Variant 48,100 (p < 0.0001). Your call?",
      opts: ["Ship Variant — +4% lift is huge", "Wait 1 more week until counts balance", "Invalidate & debug randomization/logging first", "Drop 1,900 Control users and re-test"],
      ans: 2,
      exp: "Severe SRM (p < 0.001) means missing users aren't missing at random. Fix bucketing/logging and re-run.",
    },
    {
      skill: "Unit Economics",
      topicTab: "sql",
      q: "Quick-Commerce Contribution Margin per delivered order equals:",
      opts: ["MRP − Discount", "Gross Revenue − COGS − Delivery/Fulfillment Cost", "Total GMV including Cancelled orders", "Average Order Value × Units"],
      ans: 1,
      exp: "Contribution margin excludes Cancelled/Returned rows and deducts both COGS and variable delivery cost.",
    },
    {
      skill: "SaaS NRR",
      topicTab: "sql",
      q: "A B2B SaaS company reports Net Revenue Retention (NRR) = 114%. What does that mean?",
      opts: ["It acquired 14% new logos this month", "Expansion from existing accounts beat churn + contraction by 14%", "Monthly churn is 14%", "Gross margin is 114%"],
      ans: 1,
      exp: "NRR measures existing cohort revenue growth after expansion, contraction, and churn — excluding new acquisitions.",
    },
    {
      skill: "Universal Excel",
      topicTab: "xyz",
      q: "Why do recruiter-shared Excel portfolios sometimes show `#NAME?` / `_xlfn.` errors?",
      opts: ["Too many rows in CSV", "Using Excel-365-only dynamic functions instead of universal SUMIFS / INDEX-MATCH", "Conditional formatting colors", "File size over 500 KB"],
      ans: 1,
      exp: "Universal formulas (SUMIFS, INDEX-MATCH, TRIM/SUBSTITUTE, CHIDIST) work cleanly across Excel 2016–365 and Google Sheets.",
    },
  ];

  function renderQuizStep(animateSlide) {
    const pct = ((quizIndex + 1) / QUIZ_QUESTIONS.length) * 100;
    document.getElementById("quiz-progress-fill").style.width = `${pct}%`;
    document.getElementById("quiz-step-label").textContent = `${quizIndex + 1} / ${QUIZ_QUESTIONS.length}`;

    const box = document.getElementById("quiz-stage-box");
    if (animateSlide && !REDUCED_MOTION) {
      box.classList.remove("slide-in");
      void box.offsetWidth;
      box.classList.add("slide-in");
    }

    const q = QUIZ_QUESTIONS[quizIndex];
    document.getElementById("quiz-q-skill").textContent = q.skill;
    document.getElementById("quiz-q-text").textContent = q.q;

    const optsWrap = document.getElementById("quiz-q-options");
    optsWrap.innerHTML = q.opts
      .map((opt, idx) => {
        const checked = quizAnswers[quizIndex] === idx;
        return `<label class="quiz-choice ${checked ? "selected" : ""}">
          <input type="radio" name="active_q" value="${idx}" ${checked ? "checked" : ""} />
          <span>${escapeHtml(opt)}</span>
        </label>`;
      })
      .join("");

    optsWrap.querySelectorAll('input[name="active_q"]').forEach((inp) => {
      inp.addEventListener("change", () => {
        if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
        quizAnswers[quizIndex] = Number(inp.value);
        // Immediate tactile highlight
        optsWrap.querySelectorAll(".quiz-choice").forEach((lbl, i) => {
          lbl.classList.toggle("selected", i === quizAnswers[quizIndex]);
        });
        // Smooth Duolingo-style auto-advance on tap (320ms so user sees selection)
        autoAdvanceTimer = setTimeout(() => {
          if (quizIndex < QUIZ_QUESTIONS.length - 1) {
            quizIndex++;
            renderQuizStep(true);
          } else {
            finishQuiz();
          }
        }, 320);
      });
    });

    const prevBtn = document.getElementById("btn-quiz-prev");
    prevBtn.disabled = quizIndex === 0;
    prevBtn.style.opacity = quizIndex === 0 ? "0.4" : "1";
    document.getElementById("btn-quiz-next").textContent =
      quizIndex === QUIZ_QUESTIONS.length - 1 ? "Get Score Card →" : "Next →";
  }

  function getTier(score) {
    if (score >= 83) return { label: "Interview-Ready Analyst", color: "#10B981" };
    if (score >= 66) return { label: "Shortlist Contender", color: "#2563EB" };
    if (score >= 50) return { label: "Portfolio Builder", color: "#D97706" };
    return { label: "Foundation Sprint", color: "#DC2626" };
  }

  function drawScoreCard(score, results, displayName) {
    const canvas = document.getElementById("score-card-canvas");
    const ctx = canvas.getContext("2d");
    const W = 1080, H = 1080;

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#F8FAFC");
    bg.addColorStop(1, "#EEF4FB");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const g1 = ctx.createRadialGradient(180, 160, 20, 180, 160, 420);
    g1.addColorStop(0, "rgba(59, 130, 246, 0.16)");
    g1.addColorStop(1, "rgba(59, 130, 246, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(900, 220, 20, 900, 220, 400);
    g2.addColorStop(0, "rgba(16, 185, 129, 0.15)");
    g2.addColorStop(1, "rgba(16, 185, 129, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.beginPath();
    ctx.roundRect(54, 54, W - 108, H - 108, 38);
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.08)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#2563EB";
    ctx.font = "700 24px Inter, sans-serif";
    ctx.fillText("DESKKIT INDIA  ·  2027 PLACEMENT BENCHMARK", 104, 132);

    ctx.fillStyle = "#0F172A";
    ctx.font = "700 50px Inter, sans-serif";
    ctx.fillText("Data Analyst Readiness Card", 104, 202);

    ctx.fillStyle = "#64748B";
    ctx.font = "500 28px Inter, sans-serif";
    ctx.fillText(`Candidate: ${displayName || "2027 Fresher"}`, 104, 252);

    ctx.fillStyle = "#F8FAFC";
    ctx.beginPath();
    ctx.roundRect(104, 294, W - 208, 204, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.07)";
    ctx.stroke();

    const tier = getTier(score);
    const scoreStr = `${score}`;
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 108px Inter, sans-serif";
    const sw = ctx.measureText(scoreStr).width;
    ctx.fillText(scoreStr, 144, 426);
    ctx.fillStyle = "#94A3B8";
    ctx.font = "600 38px Inter, sans-serif";
    ctx.fillText("/ 100", 144 + sw + 14, 426);

    ctx.fillStyle = tier.color;
    ctx.font = "700 32px Inter, sans-serif";
    ctx.fillText(tier.label, 488, 386);
    ctx.fillStyle = "#64748B";
    ctx.font = "500 21px Inter, sans-serif";
    ctx.fillText("SQL · JOINs · SRM · Unit Econ · SaaS · Excel", 488, 430);

    ctx.fillStyle = "#64748B";
    ctx.font = "700 21px Inter, sans-serif";
    ctx.fillText("SKILL DIAGNOSTIC (6 REAL INTERVIEW SCREENS)", 104, 558);

    results.forEach((it, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 104 + col * 448;
      const y = 588 + row * 102;

      ctx.fillStyle = it.ok ? "#ECFDF5" : "#FEF2F2";
      ctx.beginPath();
      ctx.roundRect(x, y, 424, 82, 16);
      ctx.fill();

      ctx.fillStyle = "#0F172A";
      ctx.font = "600 23px Inter, sans-serif";
      ctx.fillText(it.skill, x + 22, y + 50);

      ctx.fillStyle = it.ok ? "#059669" : "#DC2626";
      ctx.font = "700 22px Inter, sans-serif";
      ctx.fillText(it.ok ? "PASS ✓" : "REVIEW", x + 308, y + 50);
    });

    ctx.fillStyle = "#E2E8F0";
    ctx.fillRect(104, 916, W - 208, 2);
    ctx.fillStyle = "#0F172A";
    ctx.font = "600 24px Inter, sans-serif";
    ctx.fillText("Can you beat my score in 60 seconds? (Free · Zero Signup)", 104, 964);
    ctx.fillStyle = "#2563EB";
    ctx.font = "500 21px monospace";
    ctx.fillText("deskkitindia-arch.github.io/data-analytics-sql-dsa-kit-2027", 104, 1000);
  }

  function finishQuiz() {
    if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
    const missing = quizAnswers.findIndex((a) => a === null);
    if (missing !== -1) {
      quizIndex = missing;
      renderQuizStep(true);
      return;
    }

    let correct = 0;
    const results = QUIZ_QUESTIONS.map((q, i) => {
      const ok = quizAnswers[i] === q.ans;
      if (ok) correct++;
      return { skill: q.skill, topicTab: q.topicTab, ok, exp: q.exp };
    });

    const score = Math.round((100 * correct) / QUIZ_QUESTIONS.length);
    const tier = getTier(score);
    lastQuizResults = results;
    lastQuizScore = score;

    const name = (document.getElementById("quiz-user-name").value || "").trim() || "2027 Fresher";
    document.getElementById("quiz-progress-fill").style.width = "100%";
    document.getElementById("quiz-step-label").textContent = "Done";
    document.getElementById("quiz-tier-badge").textContent = `${score}/100 · ${tier.label}`;

    // Smart weak-topic handoff CTA
    const missed = results.filter((r) => !r.ok);
    const handoffBtn = document.getElementById("btn-quiz-handoff");
    const handoffTxt = document.getElementById("quiz-handoff-text");
    if (missed.some((m) => m.topicTab === "srm")) {
      handoffTxt.textContent = `You missed A/B Test SRM — see why random splits break in our interactive simulator:`;
      handoffBtn.dataset.jump = "srm";
      handoffBtn.textContent = "Practice A/B SRM Simulator →";
    } else if (missed.length > 0) {
      handoffTxt.textContent = `Missed ${missed.length} topic${missed.length > 1 ? "s" : ""} (${missed.map((m) => m.skill).slice(0, 2).join(", ")}) — sharpen them on real SQLite data:`;
      handoffBtn.dataset.jump = "sql";
      handoffBtn.textContent = "Fix in Live SQLite Lab →";
    } else {
      handoffTxt.textContent = `Perfect 100/100! Now prove it on 5 live Indian Quick-Commerce SQLite drills:`;
      handoffBtn.dataset.jump = "sql";
      handoffBtn.textContent = "Start Live SQLite Lab →";
    }

    drawScoreCard(score, results, name);

    const msg = `I scored ${score}/100 on the 60-sec 2027 Indian Data Analyst Reality Check (SQL, A/B SRM & Unit Econ). Can you beat my score? (Free, zero signup): ${PLAYGROUND_URL}`;
    document.getElementById("btn-whatsapp-share").href = `https://wa.me/?text=${encodeURIComponent(msg)}`;

    document.getElementById("quiz-explanations").innerHTML = results
      .map((r) => `<div class="fb-row ${r.ok ? "good" : "fix"}"><strong>${r.ok ? "✓" : "✕"} ${escapeHtml(r.skill)}:</strong> ${escapeHtml(r.exp)}</div>`)
      .join("");

    document.getElementById("quiz-active-screen").classList.add("hidden");
    document.getElementById("quiz-result-screen").classList.remove("hidden");

    const titleEl = document.getElementById("quiz-result-title");
    titleEl.innerHTML = `<span id="quiz-score-counter">0</span>/100 — ${escapeHtml(tier.label)}`;
    animateNumber(document.getElementById("quiz-score-counter"), score, 720, (v) => String(Math.round(v)));

    const wrap = document.getElementById("score-card-wrap");
    wrap.classList.remove("card-reveal");
    void wrap.offsetWidth;
    wrap.classList.add("card-reveal");

    if (score >= 67) launchConfetti();

    state.quizScore = state.quizScore === null ? score : Math.max(state.quizScore, score);
    saveState();
  }

  document.getElementById("quiz-user-name").addEventListener("input", () => {
    if (lastQuizScore !== null && lastQuizResults) {
      drawScoreCard(lastQuizScore, lastQuizResults, document.getElementById("quiz-user-name").value.trim());
    }
  });
  document.getElementById("btn-quiz-prev").addEventListener("click", () => {
    if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
    if (quizIndex > 0) {
      quizIndex--;
      renderQuizStep(true);
    }
  });
  document.getElementById("btn-quiz-next").addEventListener("click", () => {
    if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
    if (quizAnswers[quizIndex] === null) {
      document.getElementById("quiz-progress-hint").textContent = "Tap an option first to continue!";
      return;
    }
    if (quizIndex < QUIZ_QUESTIONS.length - 1) {
      quizIndex++;
      renderQuizStep(true);
    } else {
      finishQuiz();
    }
  });
  document.getElementById("btn-quiz-reset").addEventListener("click", () => {
    if (autoAdvanceTimer) clearTimeout(autoAdvanceTimer);
    quizAnswers.fill(null);
    quizIndex = 0;
    lastQuizResults = null;
    lastQuizScore = null;
    document.getElementById("quiz-explanations").classList.add("hidden");
    document.getElementById("quiz-result-screen").classList.add("hidden");
    document.getElementById("quiz-active-screen").classList.remove("hidden");
    document.getElementById("quiz-tier-badge").textContent = "Zero Signup · 60s";
    renderQuizStep(true);
  });
  document.getElementById("btn-toggle-review").addEventListener("click", () => {
    document.getElementById("quiz-explanations").classList.toggle("hidden");
  });
  document.getElementById("btn-download-card").addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "DeskKit_2027_Data_Analyst_ScoreCard.png";
    link.href = document.getElementById("score-card-canvas").toDataURL("image/png");
    link.click();
  });

  /* ==================== MODULE 2: LIVE SQLITE LAB ==================== */
  const SQL_SCHEMA = [
    ["order_id", "TEXT PK"], ["order_date", "TEXT"], ["month_key", "TEXT"], ["customer_id", "TEXT"],
    ["city", "TEXT"], ["city_tier", "TEXT"], ["channel", "TEXT"], ["payment_mode", "TEXT"],
    ["category", "TEXT"], ["sku_name", "TEXT"], ["units", "INT"], ["mrp_inr", "REAL"],
    ["unit_price_inr", "REAL"], ["discount_pct", "REAL"], ["gross_rev_inr", "REAL"], ["cogs_inr", "REAL"],
    ["delivery_cost_inr", "REAL"], ["order_status", "TEXT"], ["delivery_mins", "INT"], ["customer_rating", "REAL"],
  ];

  const SQL_DRILLS = [
    {
      id: "S-01",
      title: "Delivered Net Revenue & AOV",
      diff: "Easy",
      concept: "Filtering & Aggregation",
      prompt: "Filter out Cancelled and Returned orders in kirankart_orders to return delivered order count, rounded net revenue (2 decimals), and Average Order Value.",
      expectedShape: "Expected: 1 row · delivered_orders=90, net_revenue_inr=57779.01, aov_inr=641.99",
      hint: "Classic interview trap: add WHERE order_status = 'Delivered' so cancelled and returned rows never inflate net revenue.",
      starter: "SELECT COUNT(*) AS delivered_orders,\n       ROUND(SUM(gross_rev_inr), 2) AS net_revenue_inr,\n       ROUND(AVG(gross_rev_inr), 2) AS aov_inr\nFROM kirankart_orders\n-- Add WHERE filter below:\n;",
      solution: "SELECT COUNT(*) AS delivered_orders,\n       ROUND(SUM(gross_rev_inr), 2) AS net_revenue_inr,\n       ROUND(AVG(gross_rev_inr), 2) AS aov_inr\nFROM kirankart_orders\nWHERE order_status = 'Delivered';",
    },
    {
      id: "S-02",
      title: "Top 5 Indian Cities by Revenue",
      diff: "Easy",
      concept: "GROUP BY & LIMIT",
      prompt: "Rank the top 5 Indian cities by delivered net revenue descending, showing city, orders, and net_rev_inr (2 decimals).",
      expectedShape: "Expected: 5 rows · #1 Bengaluru (18 orders, ₹12,177.78)",
      hint: "Filter WHERE order_status = 'Delivered', then GROUP BY city, ORDER BY net_rev_inr DESC, LIMIT 5.",
      starter: "SELECT city,\n       COUNT(*) AS orders,\n       ROUND(SUM(gross_rev_inr), 2) AS net_rev_inr\nFROM kirankart_orders\nWHERE order_status = 'Delivered'\n-- Group, sort descending, and limit to 5:\n;",
      solution: "SELECT city,\n       COUNT(*) AS orders,\n       ROUND(SUM(gross_rev_inr), 2) AS net_rev_inr\nFROM kirankart_orders\nWHERE order_status = 'Delivered'\nGROUP BY city\nORDER BY net_rev_inr DESC\nLIMIT 5;",
    },
    {
      id: "S-03",
      title: "Category Contribution Margin %",
      diff: "Easy",
      concept: "Derived Margin + NULLIF",
      prompt: "For delivered orders only, compute each category's net_rev (0 dec), profit (gross_rev_inr - cogs_inr - delivery_cost_inr, 0 dec), and margin_pct (1 dec), sorted by margin_pct DESC.",
      expectedShape: "Expected: 6 rows · #1 Personal Care (48.0% margin)",
      hint: "Use 100.0 * SUM(gross_rev_inr - cogs_inr - delivery_cost_inr) / NULLIF(SUM(gross_rev_inr), 0) to guard against divide-by-zero.",
      starter: "SELECT category,\n       ROUND(SUM(gross_rev_inr), 0) AS net_rev,\n       ROUND(SUM(gross_rev_inr - cogs_inr - delivery_cost_inr), 0) AS profit,\n       0.0 AS margin_pct -- Replace with contribution margin %\nFROM kirankart_orders\nWHERE order_status = 'Delivered'\nGROUP BY category\nORDER BY margin_pct DESC;",
      solution: "SELECT category,\n       ROUND(SUM(gross_rev_inr), 0) AS net_rev,\n       ROUND(SUM(gross_rev_inr - cogs_inr - delivery_cost_inr), 0) AS profit,\n       ROUND(100.0 * SUM(gross_rev_inr - cogs_inr - delivery_cost_inr) / NULLIF(SUM(gross_rev_inr), 0), 1) AS margin_pct\nFROM kirankart_orders\nWHERE order_status = 'Delivered'\nGROUP BY category\nORDER BY margin_pct DESC;",
    },
    {
      id: "S-04",
      title: "COD vs UPI Return & Cancel Risk",
      diff: "Easy",
      concept: "Conditional Aggregation",
      prompt: "Across ALL orders (include returns & cancels), return payment_mode, total_orders, failed_orders, and fail_rate_pct (1 dec), sorted highest risk first.",
      expectedShape: "Expected: 4 rows · #1 COD (13 total, 2 failed, 15.4%)",
      hint: "Count failed orders using SUM(CASE WHEN order_status IN ('Returned','Cancelled') THEN 1 ELSE 0 END).",
      starter: "SELECT payment_mode,\n       COUNT(*) AS total_orders,\n       SUM(CASE WHEN order_status IN ('Returned','Cancelled') THEN 1 ELSE 0 END) AS failed_orders,\n       0.0 AS fail_rate_pct -- Replace with failure rate %\nFROM kirankart_orders\nGROUP BY payment_mode\nORDER BY fail_rate_pct DESC;",
      solution: "SELECT payment_mode,\n       COUNT(*) AS total_orders,\n       SUM(CASE WHEN order_status IN ('Returned','Cancelled') THEN 1 ELSE 0 END) AS failed_orders,\n       ROUND(100.0 * SUM(CASE WHEN order_status IN ('Returned','Cancelled') THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 1) AS fail_rate_pct\nFROM kirankart_orders\nGROUP BY payment_mode\nORDER BY fail_rate_pct DESC;",
    },
    {
      id: "S-05",
      title: "Delivery SLA Buckets vs Rating Cliff",
      diff: "Medium",
      concept: "CASE Bucketing",
      prompt: "Bucket delivery_mins into '1. <=15 min', '2. 16-20 min', '3. 21-25 min', '4. 26-35 min', and '5. 36+ min'. Show sla_bucket, orders, avg_rating (2 dec), and fail_pct (1 dec).",
      expectedShape: "Expected: 5 rows · '1. <=15 min' (16 orders, 4.83★, 0.0% fail)",
      hint: "Group by sla_bucket and order by sla_bucket. Count non-delivered rows with order_status <> 'Delivered'.",
      starter: "SELECT CASE\n         WHEN delivery_mins <= 15 THEN '1. <=15 min'\n         WHEN delivery_mins <= 20 THEN '2. 16-20 min'\n         WHEN delivery_mins <= 25 THEN '3. 21-25 min'\n         WHEN delivery_mins <= 35 THEN '4. 26-35 min'\n         ELSE '5. 36+ min'\n       END AS sla_bucket,\n       COUNT(*) AS orders,\n       ROUND(AVG(customer_rating), 2) AS avg_rating,\n       ROUND(100.0 * SUM(CASE WHEN order_status <> 'Delivered' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 1) AS fail_pct\nFROM kirankart_orders\n-- Add GROUP BY and ORDER BY:\n;",
      solution: "SELECT CASE\n         WHEN delivery_mins <= 15 THEN '1. <=15 min'\n         WHEN delivery_mins <= 20 THEN '2. 16-20 min'\n         WHEN delivery_mins <= 25 THEN '3. 21-25 min'\n         WHEN delivery_mins <= 35 THEN '4. 26-35 min'\n         ELSE '5. 36+ min'\n       END AS sla_bucket,\n       COUNT(*) AS orders,\n       ROUND(AVG(customer_rating), 2) AS avg_rating,\n       ROUND(100.0 * SUM(CASE WHEN order_status <> 'Delivered' THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0), 1) AS fail_pct\nFROM kirankart_orders\nGROUP BY sla_bucket\nORDER BY sla_bucket;",
    },
  ];

  function renderSchema() {
    document.getElementById("sql-schema-box").innerHTML = `<div class="schema-grid">${SQL_SCHEMA.map(
      ([c, t]) => `<div class="schema-item"><code>${c}</code><span class="schema-type">${t}</span></div>`
    ).join("")}</div>`;
  }

  function renderDrillPills() {
    const wrap = document.getElementById("sql-drill-pills");
    wrap.innerHTML = SQL_DRILLS.map((d) => {
      const solved = state.solvedSql.includes(d.id);
      return `<button type="button" class="d-pill ${d.id === activeDrillId ? "active" : ""}" data-drill="${d.id}">
        ${solved ? '<span class="dot"></span>' : ""}${d.id}
      </button>`;
    }).join("");
    wrap.querySelectorAll(".d-pill").forEach((b) => b.addEventListener("click", () => selectDrill(b.dataset.drill)));
  }

  function selectDrill(id) {
    activeDrillId = id;
    const d = SQL_DRILLS.find((x) => x.id === id) || SQL_DRILLS[0];
    document.getElementById("sql-diff-badge").textContent = d.diff;
    document.getElementById("sql-concept-tag").textContent = d.concept;
    document.getElementById("sql-drill-title").textContent = d.title;
    document.getElementById("sql-drill-prompt").textContent = d.prompt;
    document.getElementById("sql-expected-shape").textContent = d.expectedShape;
    document.getElementById("sql-hint-box").textContent = `Hint: ${d.hint}`;
    document.getElementById("sql-hint-box").classList.add("hidden");
    document.getElementById("sql-schema-box").classList.add("hidden");
    document.getElementById("sql-editor").value = d.starter;
    document.getElementById("sql-grade-banner").classList.add("hidden");
    document.getElementById("sql-solved-badge").classList.toggle("hidden", !state.solvedSql.includes(d.id));
    renderDrillPills();
    if (db) executeUserSql(undefined, false);
  }

  function renderSqlResult(res, animateCount) {
    const wrap = document.getElementById("sql-results-wrap");
    if (!res || !res.length) {
      wrap.innerHTML = `<div class="empty-state">Query ran cleanly with 0 rows returned.</div>`;
      return;
    }
    const { columns, values } = res[0];
    if (values.length === 1 && columns.length <= 3) {
      wrap.innerHTML = `<div class="out-strip-3">${columns
        .map((col, idx) => `<div class="stat-tile pop-in" style="animation-delay:${idx * 65}ms"><span>${escapeHtml(col)}</span><strong data-tile-idx="${idx}">${escapeHtml(values[0][idx])}</strong></div>`)
        .join("")}</div>`;
      if (animateCount) {
        columns.forEach((_, idx) => {
          const v = values[0][idx];
          const strongEl = wrap.querySelector(`[data-tile-idx="${idx}"]`);
          if (typeof v === "number" && strongEl) {
            const dec = Number.isInteger(v) ? 0 : 2;
            animateNumber(strongEl, v, 460, (n) => (dec ? n.toFixed(dec) : String(Math.round(n))));
          }
        });
      }
      return;
    }
    const head = columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
    const body = values
      .slice(0, 100)
      .map((row) => `<tr>${row.map((v) => `<td>${escapeHtml(v)}</td>`).join("")}</tr>`)
      .join("");
    wrap.innerHTML = `<table class="clean-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  }

  function executeUserSql(override, animateCount) {
    const meta = document.getElementById("sql-exec-meta");
    if (!db) return null;
    const q = (override !== undefined ? override : document.getElementById("sql-editor").value).trim();
    if (!q) return null;
    const t0 = performance.now();
    try {
      const res = db.exec(q);
      const ms = (performance.now() - t0).toFixed(1);
      const count = res.length ? res[0].values.length : 0;
      meta.textContent = `${count} row${count === 1 ? "" : "s"} · ${ms} ms`;
      renderSqlResult(res, Boolean(animateCount));
      return res;
    } catch (err) {
      meta.textContent = "SQL Error";
      document.getElementById("sql-results-wrap").innerHTML = `<div class="grade-line fail">SQLite Error: ${escapeHtml(err.message)}</div>`;
      return null;
    }
  }

  function normalizeRes(res) {
    if (!res || !res.length) return [];
    return res[0].values.map((r) => r.map((v) => (typeof v === "number" ? Number(v.toFixed(2)) : String(v).trim())));
  }

  const CHECK_SVG = `<svg class="check-svg" viewBox="0 0 20 20" aria-hidden="true"><path class="check-path" d="M4 10.5l4 4 8-9"/></svg>`;

  function gradeActiveDrill() {
    const d = SQL_DRILLS.find((x) => x.id === activeDrillId);
    const banner = document.getElementById("sql-grade-banner");
    const u = executeUserSql(undefined, true);
    if (!u) {
      banner.className = "grade-line fail";
      banner.textContent = "Fix the SQL syntax error below and verify again.";
      banner.classList.remove("hidden");
      return;
    }
    const exp = db.exec(d.solution);
    if (JSON.stringify(normalizeRes(u)) === JSON.stringify(normalizeRes(exp))) {
      if (!state.solvedSql.includes(d.id)) {
        state.solvedSql.push(d.id);
        saveState();
      }
      banner.className = "grade-line pass";
      banner.innerHTML = `${CHECK_SVG}<span>Exact Match on ${escapeHtml(d.id)}! Verified all ${exp[0].values.length} output row(s).</span>`;
      document.getElementById("sql-solved-badge").classList.remove("hidden");
      renderDrillPills();
    } else {
      banner.className = "grade-line fail";
      banner.textContent = `Not a match yet on ${d.id}. Check your WHERE filter, rounding, or ORDER BY — or tap Hint.`;
    }
    banner.classList.remove("hidden");
  }

  async function initSqlite() {
    const status = document.getElementById("sql-engine-status");
    try {
      const SQL = await window.initSqlJs({ locateFile: (f) => `./vendor/${f}` });
      db = new SQL.Database();
      db.run(`CREATE TABLE kirankart_orders (
        order_id TEXT PRIMARY KEY, order_date TEXT, month_key TEXT, customer_id TEXT,
        city TEXT, city_tier TEXT, channel TEXT, payment_mode TEXT,
        category TEXT, sku_name TEXT, units INTEGER, mrp_inr REAL,
        unit_price_inr REAL, discount_pct REAL, gross_rev_inr REAL, cogs_inr REAL,
        delivery_cost_inr REAL, order_status TEXT, delivery_mins INTEGER, customer_rating REAL
      );`);
      const rows = window.DESKKIT_STARTER_ROWS || [];
      const stmt = db.prepare(`INSERT INTO kirankart_orders VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
      db.run("BEGIN TRANSACTION;");
      for (const r of rows) stmt.run(r);
      db.run("COMMIT;");
      stmt.free();
      status.textContent = `✓ SQLite Ready · ${rows.length} Orders`;
      executeUserSql(undefined, false);
    } catch (err) {
      status.className = "live-badge fail";
      status.textContent = "SQLite Load Error";
      document.getElementById("sql-results-wrap").innerHTML = `<div class="grade-line fail">${escapeHtml(err.message)}</div>`;
    }
  }

  document.getElementById("btn-toggle-hint").addEventListener("click", () => {
    document.getElementById("sql-schema-box").classList.add("hidden");
    document.getElementById("sql-hint-box").classList.toggle("hidden");
  });
  document.getElementById("btn-toggle-schema").addEventListener("click", () => {
    document.getElementById("sql-hint-box").classList.add("hidden");
    document.getElementById("sql-schema-box").classList.toggle("hidden");
  });
  document.getElementById("btn-preview-rows").addEventListener("click", () => {
    executeUserSql("SELECT order_id, city, payment_mode, category, gross_rev_inr, order_status, delivery_mins FROM kirankart_orders LIMIT 5;", false);
  });
  document.getElementById("btn-sql-run").addEventListener("click", () => executeUserSql(undefined, true));
  document.getElementById("btn-sql-grade").addEventListener("click", gradeActiveDrill);
  document.getElementById("btn-sql-reset").addEventListener("click", () => selectDrill(activeDrillId));
  document.getElementById("btn-sql-solution").addEventListener("click", () => {
    const d = SQL_DRILLS.find((x) => x.id === activeDrillId);
    document.getElementById("sql-editor").value = d.solution;
    executeUserSql(undefined, true);
  });
  document.getElementById("sql-editor").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      executeUserSql(undefined, true);
    }
  });

  /* ==================== MODULE 3: A/B SRM & SIMPSON'S PARADOX ==================== */
  let activeSrmView = "detector";
  document.querySelectorAll("[data-srm-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSrmView = btn.dataset.srmView;
      document.querySelectorAll("[data-srm-view]").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("srm-view-detector").classList.toggle("hidden", activeSrmView !== "detector");
      document.getElementById("srm-view-paradox").classList.toggle("hidden", activeSrmView !== "paradox");
      if (activeSrmView === "detector") updateSrm();
      else updateSimpsons();
    });
  });

  function erfcApprox(x) {
    const z = Math.abs(x);
    const t = 1 / (1 + 0.5 * z);
    const ans =
      t *
      Math.exp(
        -z * z -
          1.26551223 +
          t *
            (1.00002368 +
              t *
                (0.37409196 +
                  t *
                    (0.09678418 +
                      t *
                        (-0.18628806 +
                          t *
                            (0.27886807 +
                              t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))
      );
    return x >= 0 ? ans : 2 - ans;
  }

  function updateSrm() {
    const nc = Math.max(1, Number(document.getElementById("srm-nc").value) || 0);
    const nt = Math.max(1, Number(document.getElementById("srm-nt").value) || 0);
    const pExp = Number(document.getElementById("srm-split").value) || 0.5;
    const total = nc + nt;
    const ec = total * pExp;
    const et = total * (1 - pExp);
    const chi2 = Math.pow(nc - ec, 2) / ec + Math.pow(nt - et, 2) / et;
    const pval = chi2 <= 0 ? 1.0 : erfcApprox(Math.sqrt(chi2 / 2));

    const obsC = (100 * nc) / total;
    const obsT = (100 * nt) / total;
    document.getElementById("srm-obs-c-lbl").textContent = `Control: ${obsC.toFixed(2)}% (${nc.toLocaleString("en-IN")})`;
    document.getElementById("srm-obs-t-lbl").textContent = `Variant: ${obsT.toFixed(2)}% (${nt.toLocaleString("en-IN")})`;
    document.getElementById("srm-bar-c").style.width = `${obsC}%`;
    document.getElementById("srm-bar-t").style.width = `${obsT}%`;

    document.getElementById("srm-chi2").textContent = chi2.toFixed(2);
    document.getElementById("srm-pval").textContent = pval < 0.0001 ? "< 0.0001" : pval.toFixed(4);
    document.getElementById("srm-formula").textContent = `=CHIDIST(${chi2.toFixed(2)}, 1)`;

    const badge = document.getElementById("srm-top-badge");
    const exp = document.getElementById("srm-explanation");
    if (pval < 0.001) {
      if (activeSrmView === "detector") { badge.className = "live-badge fail"; badge.textContent = "SRM FAIL (INVALID)"; }
      exp.innerHTML = `<strong>Invalidate before shipping or killing.</strong> χ² = ${chi2.toFixed(2)} (p ${pval < 0.0001 ? "< 0.0001" : "= " + pval.toFixed(4)}) means less than 0.1% chance this split is random. Audit logging drops, redirects, or Android/iOS bucketing first.`;
    } else if (pval < 0.01) {
      if (activeSrmView === "detector") { badge.className = "live-badge warn"; badge.textContent = "BORDERLINE (CHECK)"; }
      exp.innerHTML = `<strong>Watch closely (p = ${pval.toFixed(4)}).</strong> Monitor 24h more and verify segment-level SRM across OS and city tier.`;
    } else {
      if (activeSrmView === "detector") { badge.className = "live-badge"; badge.textContent = "✓ HEALTHY SPLIT"; }
      exp.innerHTML = `<strong>Randomization looks clean (p = ${pval.toFixed(4)}).</strong> Safe to read conversion lift — remember to also check Segment SRM in the Simpson's Paradox view!`;
    }
  }

  const SRM_PRESETS = {
    healthy: { nc: 50120, nt: 49880, split: "0.50" },
    android: { nc: 50000, nt: 48200, split: "0.50" },
    redirect: { nc: 40000, nt: 37900, split: "0.50" },
  };
  document.querySelectorAll("[data-srm-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = SRM_PRESETS[btn.dataset.srmPreset];
      document.getElementById("srm-nc").value = p.nc;
      document.getElementById("srm-nt").value = p.nt;
      document.getElementById("srm-split").value = p.split;
      updateSrm();
    });
  });
  ["srm-nc", "srm-nt", "srm-split"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateSrm);
    document.getElementById(id).addEventListener("change", updateSrm);
  });

  function updateSimpsons() {
    const t2ShareB = Number(document.getElementById("sp-t2-share").value) / 100;
    const lift1 = Number(document.getElementById("sp-lift1").value);
    const lift2 = Number(document.getElementById("sp-lift2").value);

    document.getElementById("sp-mix-val").textContent = `${Math.round(t2ShareB * 100)}%`;
    document.getElementById("sp-lift1-val").textContent = `${lift1 >= 0 ? "+" : ""}${lift1.toFixed(1)} pp`;
    document.getElementById("sp-lift2-val").textContent = `${lift2 >= 0 ? "+" : ""}${lift2.toFixed(1)} pp`;

    const nA = 10000, nB = 10000, aT1 = 8000, aT2 = 2000;
    const bT2 = Math.round(nB * t2ShareB), bT1 = nB - bT2;
    const rA1 = 12.0, rA2 = 5.0;
    const rB1 = Math.max(0.5, rA1 + lift1), rB2 = Math.max(0.5, rA2 + lift2);
    const pooledA = (aT1 * rA1 + aT2 * rA2) / nA;
    const pooledB = (bT1 * rB1 + bT2 * rB2) / nB;
    const pooledDiff = pooledB - pooledA;

    const totT1 = aT1 + bT1;
    const chiT1 = Math.pow(aT1 - totT1 / 2, 2) / (totT1 / 2) + Math.pow(bT1 - totT1 / 2, 2) / (totT1 / 2);
    const isParadox = (lift1 > 0 && lift2 > 0 && pooledDiff < 0) || (lift1 < 0 && lift2 < 0 && pooledDiff > 0);

    if (activeSrmView === "paradox") {
      const badge = document.getElementById("srm-top-badge");
      badge.className = `live-badge ${isParadox ? "fail" : ""}`;
      badge.textContent = isParadox ? "PARADOX ACTIVE" : "✓ NO REVERSAL";
    }

    const groups = [
      { id: "g0", name: "Tier-1 Cities (Bengaluru / Mumbai / Delhi)", a: rA1, b: rB1, note: `A: ${aT1.toLocaleString("en-IN")} vs B: ${bT1.toLocaleString("en-IN")}` },
      { id: "g1", name: "Tier-2 Cities (Jaipur / Indore / Kochi)", a: rA2, b: rB2, note: `A: ${aT2.toLocaleString("en-IN")} vs B: ${bT2.toLocaleString("en-IN")}` },
      { id: "g2", name: "Pooled Overall (Naive Dashboard)", a: pooledA, b: pooledB, note: `Net: ${pooledDiff >= 0 ? "+" : ""}${pooledDiff.toFixed(2)} pp` },
    ];
    const container = document.getElementById("sp-bars");
    if (!container.children.length) {
      container.innerHTML = groups
        .map((g) => `<div class="pbar-group" data-g="${g.id}">
          <div class="pbar-head"><span>${g.name}</span><span class="muted" data-note></span></div>
          <div class="pbar-line"><span>Control A</span><div class="pbar-bg"><div class="pbar-fill-a" data-fa></div></div><strong data-va></strong></div>
          <div class="pbar-line"><span>Variant B</span><div class="pbar-bg"><div class="pbar-fill-b" data-fb></div></div><strong data-vb></strong></div>
        </div>`)
        .join("");
    }
    groups.forEach((g) => {
      const row = container.querySelector(`[data-g="${g.id}"]`);
      row.querySelector("[data-note]").textContent = g.note;
      row.querySelector("[data-fa]").style.width = `${Math.min(100, g.a * 5)}%`;
      row.querySelector("[data-va]").textContent = `${g.a.toFixed(1)}%`;
      const fb = row.querySelector("[data-fb]");
      fb.style.width = `${Math.min(100, g.b * 5)}%`;
      fb.classList.toggle("losing", g.b < g.a);
      row.querySelector("[data-vb]").textContent = `${g.b.toFixed(1)}%`;
    });

    document.getElementById("sp-agg-srm").textContent = "0.00 (10K vs 10K Clean)";
    document.getElementById("sp-seg-srm").textContent = `${chiT1.toFixed(1)} (${chiT1 > 10.83 ? "SEVERE FAIL" : "PASS"})`;

    const verdict = document.getElementById("sp-verdict-box");
    if (isParadox && chiT1 > 10.83) {
      verdict.innerHTML = `<strong>Interview Winning Answer:</strong> Neither "Kill it" nor "Ship it"! Variant B beats Control A in both tiers, yet <code>Segment SRM χ² = ${chiT1.toFixed(0)}</code> proves traffic randomization broke across city tiers. <strong>Invalidate and re-run with stratified 50/50 randomization.</strong>`;
    } else if (chiT1 > 10.83) {
      verdict.innerHTML = `<strong>Segment SRM Alert:</strong> Aggregate 10K vs 10K looks fine, but Tier-1 allocation is skewed (χ² = ${chiT1.toFixed(0)}). Always audit segment splits.`;
    } else {
      verdict.innerHTML = `<strong>Balanced Allocation:</strong> Both aggregate and city splits are balanced, so pooled lift (${pooledDiff >= 0 ? "+" : ""}${pooledDiff.toFixed(2)} pp) reflects true impact.`;
    }
  }
  ["sp-t2-share", "sp-lift1", "sp-lift2"].forEach((id) => document.getElementById(id).addEventListener("input", updateSimpsons));

  /* ==================== MODULE 4: GOOGLE-XYZ RESUME GRADER ==================== */
  const XYZ_PRESETS = {
    weak: "Worked on an Excel sales dashboard project using ecommerce data and created pivot tables and charts to show monthly revenue.",
    medium: "Analyzed 100 quick-commerce orders in SQL and Excel to find city revenue and cancellation rates and built a dashboard for stakeholders.",
    strong: "Diagnosed a 15.4% COD return leak across 10 Indian cities by building a zero-macro Excel & SQLite P&L workbook (8,358 formulas), surfacing ₹1.8L/mo recoverable margin and an SLA cliff past 25 minutes.",
  };

  const STRONG_VERBS = /\b(built|engineered|diagnosed|automated|quantified|designed|reduced|increased|identified|uncovered|isolated|modeled|optimized|streamlined|eliminated|boosted|accelerated|recovered|architected|led)\b/i;
  const WEAK_VERBS = /^(worked on|helped|assisted|made|did|responsible for|participated in|involved in)\b/i;
  const METRIC_RE = /(₹\s?\d|\$\s?\d|\d+(\.\d+)?\s?(%|pp|x|hrs?|hours?|mins?|minutes?|days?|weeks?|k|l|lakhs?|cr|crores?|m|rows|orders|skus|queries|formulas))/i;
  const TOOL_RE = /\b(sql|sqlite|postgresql|mysql|excel|google sheets|xlookup|sumifs|index|match|pivot|power query|cte|window function|python|pandas|chi-?square|srm|cohort|rfm|ab test|a\/b|power bi|tableau|dbt|regex)\b/gi;
  const OUTCOME_RE = /\b(margin|revenue|profit|churn|rto|return|cancel|sla|aov|conversion|retention|nrr|grr|cost|cac|ltv|accuracy|turnaround|latency|pipeline|leak|recovery|efficiency|drop-?off|lift)\b/i;

  function gradeXyz() {
    const raw = (document.getElementById("xyz-input").value || "").trim();
    const words = raw ? raw.split(/\s+/).filter(Boolean) : [];
    document.getElementById("xyz-word-count").textContent = `${words.length} words (ideal: 18–32)`;
    if (!raw) return;

    const scores = [];
    const feedback = [];

    let vScore = 10;
    if (WEAK_VERBS.test(raw)) { vScore = 4; feedback.push({ ok: false, text: "Replace passive opener ('Worked on / Helped / Made') with a high-agency verb like Diagnosed, Engineered, or Automated." }); }
    else if (STRONG_VERBS.test(raw.split(/\s+/).slice(0, 3).join(" "))) { vScore = 20; feedback.push({ ok: true, text: "Strong action verb right at the front." }); }
    else if (STRONG_VERBS.test(raw)) { vScore = 15; feedback.push({ ok: false, text: "Move your strongest action verb to Word #1 for instant recruiter scan." }); }
    else { vScore = 8; feedback.push({ ok: false, text: "Open with a concrete verb (Built, Quantified, Diagnosed, Automated)." }); }
    scores.push({ name: "Action Verb", pts: vScore, max: 20 });

    const metricMatches = raw.match(new RegExp(METRIC_RE.source, "gi")) || [];
    const xScore = metricMatches.length >= 2 ? 25 : metricMatches.length === 1 ? 18 : 4;
    feedback.push(metricMatches.length >= 2
      ? { ok: true, text: `Strong quantification (${metricMatches.length} concrete metrics detected).` }
      : { ok: false, text: "Include BOTH scale (orders/cities/rows) AND quantified impact (% or ₹) to hit 25/25." });
    scores.push({ name: "Quantified Impact [X]", pts: xScore, max: 25 });

    const toolMatches = Array.from(new Set((raw.match(TOOL_RE) || []).map((s) => s.toLowerCase())));
    const zScore = toolMatches.length >= 3 ? 20 : toolMatches.length === 2 ? 16 : toolMatches.length === 1 ? 11 : 3;
    feedback.push(toolMatches.length >= 2
      ? { ok: true, text: `Concrete technical stack detected: ${toolMatches.slice(0, 4).join(", ")}.` }
      : { ok: false, text: "Name exact methods [Z] (SQLite CTEs, Window Functions, Excel SUMIFS/XLOOKUP, Chi-Square SRM)." });
    scores.push({ name: "Method & Stack [Z]", pts: zScore, max: 20 });

    const yScore = OUTCOME_RE.test(raw) ? 20 : 5;
    feedback.push(yScore === 20
      ? { ok: true, text: "Tied cleanly to a business KPI instead of just a task." }
      : { ok: false, text: "Add a business KPI [Y]: margin, churn, RTO, SLA breach, conversion, or hours saved." });
    scores.push({ name: "Business Outcome [Y]", pts: yScore, max: 20 });

    const cScore = words.length >= 16 && words.length <= 36 ? 15 : 9;
    feedback.push(cScore === 15
      ? { ok: true, text: `Ideal recruiter scan length (${words.length} words).` }
      : { ok: false, text: `Aim for 18–32 words (currently ${words.length}) so it fits cleanly on 2 resume lines.` });
    scores.push({ name: "Scan Conciseness", pts: cScore, max: 15 });

    const total = scores.reduce((a, b) => a + b.pts, 0);
    const letter = total >= 90 ? "A+" : total >= 82 ? "A" : total >= 72 ? "B+" : total >= 60 ? "B" : total >= 45 ? "C" : "D";

    animateNumber(document.getElementById("xyz-total-score"), total, 520, (v) => `${Math.round(v)} / 100`);
    document.getElementById("xyz-letter-grade").textContent = letter;
    const pill = document.getElementById("xyz-grade-pill");
    pill.className = `live-badge ${total >= 80 ? "" : total >= 60 ? "warn" : "fail"}`;
    pill.textContent = `${total}/100 · Grade ${letter}`;

    document.getElementById("xyz-rubric-bars").innerHTML = scores
      .map((s, idx) => `<div>
        <div class="rubric-head"><span>${s.name}</span><span>${s.pts}/${s.max}</span></div>
        <div class="rubric-track"><div class="rubric-fill" style="width:${(100 * s.pts) / s.max}%; animation-delay:${idx * 65}ms"></div></div>
      </div>`)
      .join("");
    document.getElementById("xyz-feedback-list").innerHTML = feedback
      .map((f) => `<div class="fb-row ${f.ok ? "good" : "fix"}">${f.ok ? "✓" : "→"} ${escapeHtml(f.text)}</div>`)
      .join("");

    const stackStr = toolMatches.length ? toolMatches.slice(0, 3).map((t) => t.toUpperCase()).join(" + ") : "SQLite + Excel (SUMIFS/XLOOKUP)";
    document.getElementById("xyz-rewrite-text").textContent =
      `Diagnosed a [X% leak / ₹YL opportunity] across [N Indian orders], as measured by [Y: contribution margin / COD RTO %], by building a [${stackStr}] workflow that cut manual reporting by [Z hrs/wk].`;
    document.getElementById("xyz-results-area").classList.remove("hidden");

    if (state.bestXyz === null || total > state.bestXyz) {
      state.bestXyz = total;
      saveState();
    }
  }

  document.querySelectorAll("[data-xyz-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("xyz-input").value = XYZ_PRESETS[btn.dataset.xyzPreset];
      gradeXyz();
    });
  });
  document.getElementById("btn-xyz-grade").addEventListener("click", gradeXyz);
  document.getElementById("xyz-input").addEventListener("input", () => {
    const w = (document.getElementById("xyz-input").value || "").trim().split(/\s+/).filter(Boolean).length;
    document.getElementById("xyz-word-count").textContent = `${w} words (ideal: 18–32)`;
  });
  document.getElementById("btn-xyz-copy").addEventListener("click", () => {
    const txt = document.getElementById("xyz-rewrite-text").textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
    const b = document.getElementById("btn-xyz-copy");
    b.textContent = "Copied!";
    setTimeout(() => (b.textContent = "Copy Template"), 1400);
  });

  /* ==================== MODULE 5: 14 DSA PATTERNS — SAMPLE C (4-PHASE ROADMAP) ==================== */
  const DSA_PHASES = [
    {
      id: 0,
      wk: "Phase 1 · Wk 1–2",
      name: "Foundations",
      patterns: [
        { idx: 0, name: "Arrays & Intervals", prompts: 12, trigger: "Two Pointers, Prefix/Suffix, Kadane, Merge Intervals" },
        { idx: 1, name: "Sliding Window", prompts: 8, trigger: "Contiguous subarray / substring with positive constraints" },
        { idx: 2, name: "Strings & Hashing", prompts: 10, trigger: "Frequency maps, anagrams, rolling hash, palindrome" },
        { idx: 3, name: "Binary Search", prompts: 9, trigger: "Monotonic condition / minimize the maximum" },
      ],
    },
    {
      id: 1,
      wk: "Phase 2 · Wk 3–4",
      name: "Linear & Trees",
      patterns: [
        { idx: 4, name: "Linked Lists", prompts: 9, trigger: "Fast & Slow pointers, dummy head, in-place reversal" },
        { idx: 5, name: "Stacks & Queues", prompts: 8, trigger: "Next Greater Element → Monotonic Stack; sliding max → Deque" },
        { idx: 6, name: "Trees & BST", prompts: 12, trigger: "DFS recursion (height/diameter/LCA), BFS level order" },
        { idx: 7, name: "Heaps & Priority Queue", prompts: 6, trigger: "Top-K elements, K-way merge, streaming median" },
      ],
    },
    {
      id: 2,
      wk: "Phase 3 · Wk 5–6",
      name: "Graphs & DP",
      patterns: [
        { idx: 8, name: "Backtracking", prompts: 7, trigger: "Permutations, combinations, subsets, N-Queens (n ≤ 20)" },
        { idx: 9, name: "Graphs & DSU", prompts: 12, trigger: "BFS shortest path, Dijkstra, Topo Sort, Union-Find" },
        { idx: 10, name: "Dynamic Programming", prompts: 14, trigger: "1D/2D Grid, Knapsack, LIS/LCS, state transitions" },
      ],
    },
    {
      id: 3,
      wk: "Phase 4 · Wk 7–8",
      name: "OA Polish",
      patterns: [
        { idx: 11, name: "Greedy", prompts: 5, trigger: "Activity selection, interval scheduling, jump game" },
        { idx: 12, name: "Tries", prompts: 3, trigger: "Prefix search, autocomplete, XOR bit trie" },
        { idx: 13, name: "Bits & Math", prompts: 5, trigger: "XOR single number, bitmasks, fast exponentiation" },
      ],
    },
  ];
  const ALL_DSA = DSA_PHASES.flatMap((ph) => ph.patterns);
  const dsaConfidence = new Array(14).fill(1);
  let activeDsaPhase = 0;
  let dsaDays = 60;
  let dsaHours = 2;

  function confToFrac(c) {
    return c === 5 ? 1.0 : c === 4 ? 0.8 : c === 3 ? 0.5 : c === 2 ? 0.25 : 0.0;
  }

  function renderDsaRoadmap(animateRows) {
    const totalPrompts = ALL_DSA.reduce((a, p) => a + p.prompts, 0);
    let totalWeighted = 0;
    let remaining = 0;
    ALL_DSA.forEach((p) => {
      const f = confToFrac(dsaConfidence[p.idx]);
      totalWeighted += p.prompts * f;
      remaining += Math.round(p.prompts * (1 - f));
    });
    const overallPct = Math.round((100 * totalWeighted) / totalPrompts);
    const pace = remaining / dsaDays;
    const cap = dsaHours * 1.4;
    const ok = pace <= cap;
    const tight = !ok && pace <= cap * 1.35;

    const pill = document.getElementById("dsa-feasibility-pill");
    pill.className = `live-badge ${ok ? "" : tight ? "warn" : "fail"}`;
    pill.textContent = `${overallPct}% Mastered · ${ok ? "✓ On Track" : tight ? "Tight Sprint" : "+1 hr/day"}`;

    document.getElementById("dsa-pace-summary").textContent =
      `${remaining} of ${totalPrompts} prompts left · ${pace.toFixed(1)}/day over ${dsaDays}d (${dsaHours}h/day)`;

    // Render 4 Phase cards
    const grid = document.getElementById("dsa-phase-grid");
    grid.innerHTML = DSA_PHASES.map((ph) => {
      const pTot = ph.patterns.reduce((a, p) => a + p.prompts, 0);
      const pDone = ph.patterns.reduce((a, p) => a + p.prompts * confToFrac(dsaConfidence[p.idx]), 0);
      const pPct = Math.round((100 * pDone) / pTot);
      return `<button type="button" class="phase-card ${ph.id === activeDsaPhase ? "active" : ""}" data-phase="${ph.id}">
        <div class="p-wk">${ph.wk}</div>
        <div class="p-name">${ph.name}</div>
        <div class="p-prog">${pTot} prompts · ${pPct}%${pPct >= 80 ? " ✓" : ""}</div>
      </button>`;
    }).join("");
    grid.querySelectorAll(".phase-card").forEach((card) => {
      card.addEventListener("click", () => {
        activeDsaPhase = Number(card.dataset.phase);
        renderDsaRoadmap(true);
      });
    });

    // Render ONLY active phase's 3-4 rows with tactile 5-dot ratings
    const rowsEl = document.getElementById("dsa-roadmap-rows");
    if (animateRows && !REDUCED_MOTION) {
      rowsEl.classList.remove("slide-in");
      void rowsEl.offsetWidth;
      rowsEl.classList.add("slide-in");
    }
    const ph = DSA_PHASES[activeDsaPhase];
    rowsEl.innerHTML = ph.patterns
      .map((p) => {
        const c = dsaConfidence[p.idx];
        const nextDays = c <= 2 ? "+3d" : c === 3 ? "+7d" : "+21d";
        const chipCls = c >= 4 ? "mint" : c <= 2 ? "amber" : "";
        const dots = [1, 2, 3, 4, 5]
          .map((lvl) => {
            const filled = lvl <= c;
            const mintCls = filled && c >= 4 ? "mint" : "";
            return `<button type="button" class="conf-dot ${filled ? "fill" : ""} ${mintCls}" data-pidx="${p.idx}" data-lvl="${lvl}" title="Confidence ${lvl}/5" aria-label="${p.name} confidence ${lvl} of 5"></button>`;
          })
          .join("");
        return `<div class="r-item">
          <div>
            <div class="r-title">${p.name} <span>(${p.prompts} prompts)</span></div>
            <div class="r-meta">Trigger: ${p.trigger}</div>
          </div>
          <div class="r-right">
            <div class="conf-dots">${dots}</div>
            <span class="rev-chip ${chipCls}">${nextDays}</span>
          </div>
        </div>`;
      })
      .join("");

    rowsEl.querySelectorAll(".conf-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        dsaConfidence[Number(dot.dataset.pidx)] = Number(dot.dataset.lvl);
        renderDsaRoadmap(false);
      });
    });
  }

  document.querySelectorAll("[data-dsa-days]").forEach((btn) => {
    btn.addEventListener("click", () => {
      dsaDays = Number(btn.dataset.dsaDays);
      document.querySelectorAll("[data-dsa-days]").forEach((b) => b.classList.toggle("active", b === btn));
      renderDsaRoadmap(false);
    });
  });
  document.querySelectorAll("[data-dsa-hrs]").forEach((btn) => {
    btn.addEventListener("click", () => {
      dsaHours = Number(btn.dataset.dsaHrs);
      document.querySelectorAll("[data-dsa-hrs]").forEach((b) => b.classList.toggle("active", b === btn));
      renderDsaRoadmap(false);
    });
  });
  document.getElementById("btn-dsa-toggle-ref").addEventListener("click", () => {
    document.getElementById("dsa-ref-drawer").classList.toggle("hidden");
  });
  document.getElementById("btn-dsa-mid").addEventListener("click", () => {
    [4, 4, 3, 3, 4, 3, 2, 1, 2, 2, 1, 3, 2, 2].forEach((v, i) => (dsaConfidence[i] = v));
    activeDsaPhase = 1;
    renderDsaRoadmap(true);
  });
  document.getElementById("btn-dsa-reset").addEventListener("click", () => {
    dsaConfidence.fill(1);
    activeDsaPhase = 0;
    renderDsaRoadmap(true);
  });

  /* ==================== BOOT ==================== */
  updateProgressBadges();
  renderSchema();
  selectDrill("S-01");
  updateSrm();
  updateSimpsons();
  renderQuizStep(false);
  renderDsaRoadmap(false);
  initSqlite();

  // Respect URL hash deep-link (#sql, #srm, #xyz, #dsa, #quiz); default = 60s Check
  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  activateTab(VALID_TABS.includes(initialHash) ? initialHash : "quiz", false);
  requestAnimationFrame(positionNavPill);
  window.addEventListener("load", positionNavPill);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(positionNavPill));
  }
  const segNavEl = document.getElementById("seg-nav");
  if (segNavEl && typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => positionNavPill()).observe(segNavEl);
  }
})();
