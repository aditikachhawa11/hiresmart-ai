/* =====================================================================
   HireSmart AI — Advanced features engine
   Dark mode · ⌘K command palette · count-up · 3D tilt · confetti · streaming
   ===================================================================== */
(function () {
  "use strict";
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- 1. Animated mesh background (inject once) ---------- */
  HS.injectMesh = function () {
    if (document.querySelector(".mesh-bg")) return;
    const mesh = document.createElement("div");
    mesh.className = "mesh-bg";
    mesh.innerHTML = '<span class="orb o1"></span><span class="orb o2"></span><span class="orb o3"></span><span class="orb o4"></span>';
    document.body.appendChild(mesh);
  };

  /* ---------- 2. Theme manager ---------- */
  HS.theme = (function () {
    let current = "light";
    try { current = localStorage.getItem("hs-theme") || "light"; } catch (e) {}
    function apply(t) {
      current = t;
      document.documentElement.setAttribute("data-theme", t);
      try { localStorage.setItem("hs-theme", t); } catch (e) {}
    }
    return {
      get current() { return current; },
      toggle() { apply(current === "light" ? "dark" : "light"); HS.render(); },
      init() { apply(current); },
    };
  })();

  /* ---------- 3. Count-up numbers ---------- */
  HS.countUp = function (root) {
    const els = $$(".stat__value, .kpi-mini__value, [data-countup]", root);
    els.forEach((el) => {
      if (el.dataset.counted) return;
      const raw = el.textContent.trim();
      const m = raw.match(/^([₹$]?\s*)([-+]?[\d,]+\.?\d*)(.*)$/);
      if (!m) return;
      const prefix = m[1];
      const target = parseFloat(m[2].replace(/,/g, ""));
      const suffix = m[3];
      if (isNaN(target)) return;
      el.dataset.counted = "1";
      const isFloat = m[2].indexOf(".") >= 0;
      const dur = 850;
      const start = performance.now();
      function frame(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        const shown = isFloat ? val.toFixed(1) : Math.round(val).toLocaleString("en-IN");
        el.textContent = prefix + shown + suffix;
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = prefix + (isFloat ? target.toFixed(1) : target.toLocaleString("en-IN")) + suffix;
      }
      requestAnimationFrame(frame);
    });
  };

  /* ---------- 4. 3D tilt ---------- */
  HS.tilt = function (root) {
    $$(".tilt", root).forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      const glow = document.createElement("span");
      glow.className = "tilt-glow";
      card.appendChild(glow);
      let raf = null;
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 8;
        const ry = (px - 0.5) * 10;
        card.style.setProperty("--mx", px * 100 + "%");
        card.style.setProperty("--my", py * 100 + "%");
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        });
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  };

  /* ---------- 5. Confetti ---------- */
  HS.confetti = function (origin) {
    const colors = ["#3b82f6", "#7c3aed", "#22c55e", "#f59e0b", "#06b6d4", "#ef4444"];
    const cx = origin ? origin.clientX : window.innerWidth / 2;
    const cy = origin ? origin.clientY : window.innerHeight / 3;
    for (let i = 0; i < 80; i++) {
      const p = document.createElement("div");
      p.className = "confetti-piece";
      p.style.background = colors[i % colors.length];
      p.style.left = cx + "px";
      p.style.top = cy + "px";
      p.style.borderRadius = Math.random() > 0.5 ? "2px" : "50%";
      document.body.appendChild(p);
      const angle = Math.random() * Math.PI * 2;
      const vel = 120 + Math.random() * 260;
      const dx = Math.cos(angle) * vel;
      const dy = Math.sin(angle) * vel - 120;
      const rot = (Math.random() - 0.5) * 720;
      const dur = 900 + Math.random() * 700;
      p.animate(
        [
          { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
          { transform: `translate(${dx}px, ${dy + 400}px) rotate(${rot}deg)`, opacity: 0 },
        ],
        { duration: dur, easing: "cubic-bezier(.2,.6,.4,1)" }
      );
      setTimeout(() => p.remove(), dur);
    }
  };

  /* ---------- 6. AI streaming text ---------- */
  HS.streamText = function (el, text, speed, done) {
    speed = speed || 14;
    el.textContent = "";
    let i = 0;
    (function tick() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i += Math.max(1, Math.round(text.length / 160));
        setTimeout(tick, speed);
      } else if (done) done();
    })();
  };

  /* ---------- 7. Command palette ---------- */
  const NAV = [
    { label: "Dashboard", icon: "dashboard", run: () => HS.navigate("dashboard"), group: "Navigate" },
    { label: "Jobs", icon: "briefcase", run: () => HS.navigate("jobs"), group: "Navigate" },
    { label: "Candidates", icon: "users", run: () => HS.navigate("candidates"), group: "Navigate" },
    { label: "Resume Screening", icon: "scan", run: () => HS.navigate("screening"), group: "Navigate" },
    { label: "Interviews", icon: "calendar", run: () => HS.navigate("interviews"), group: "Navigate" },
    { label: "Analytics", icon: "chart", run: () => HS.navigate("analytics"), group: "Navigate" },
    { label: "Settings", icon: "settings", run: () => HS.navigate("settings"), group: "Navigate" },
    { label: "Create Job Opening", icon: "plus", run: () => HS.navigate("createjob"), group: "Actions" },
    { label: "Upload Resumes", icon: "upload", run: () => HS.navigate("upload"), group: "Actions" },
    { label: "Start AI Screening", icon: "sparkles", run: () => HS.openStartScreening(), group: "Actions" },
    { label: "Toggle Dark / Light Mode", icon: "settings", run: () => HS.theme.toggle(), group: "Actions" },
  ];

  HS.openCommand = function () {
    const overlay = document.createElement("div");
    overlay.className = "cmdk-overlay";
    let all = NAV.slice();
    HS.JOBS.forEach((j) => all.push({ label: "Job: " + j.title, sub: j.location + " · " + j.department, icon: "briefcase", group: "Jobs", run: () => HS.navigate("jobdetail", { jobId: j.id }) }));
    [...HS.candidates].sort((a, b) => b.matchScore - a.matchScore).slice(0, 24).forEach((c) => all.push({ label: c.name, sub: c.jobTitle + " · " + c.matchScore + "% match", icon: "user", group: "Candidates", run: () => HS.navigate("profile", { candidateId: c.id }) }));

    let q = "";
    let sel = 0;
    let filtered = all.slice(0, 30);

    function render() {
      filtered = all
        .filter((it) => {
          if (!q) return true;
          const s = (it.label + " " + (it.sub || "") + " " + it.group).toLowerCase();
          return s.indexOf(q) > -1;
        })
        .slice(0, 40);
      sel = Math.min(sel, filtered.length - 1);
      if (sel < 0) sel = 0;
      const groups = {};
      filtered.forEach((it, i) => { (groups[it.group] = groups[it.group] || []).push({ ...it, i }); });
      let html = "";
      Object.keys(groups).forEach((g) => {
        html += `<div class="cmdk__group">${g}</div>`;
        groups[g].forEach((it) => {
          html += `<div class="cmdk__item ${it.i === sel ? "sel" : ""}" data-idx="${it.i}">
            <div class="ic">${icon(it.icon === "user" ? "users" : it.icon, 16)}</div>
            <div><div class="t">${it.label}</div>${it.sub ? `<div class="s">${it.sub}</div>` : ""}</div>
          </div>`;
        });
      });
      if (!filtered.length) html = `<div class="cmdk__group">No results for "${q}"</div>`;
      list.innerHTML = html;
      $$(".cmdk__item", overlay).forEach((node) => {
        node.addEventListener("click", () => {
          const idx = parseInt(node.getAttribute("data-idx"));
          close();
          filtered[idx].run();
        });
        node.addEventListener("mouseenter", () => { sel = parseInt(node.getAttribute("data-idx")); $$(".cmdk__item", overlay).forEach((n) => n.classList.remove("sel")); node.classList.add("sel"); });
      });
      const selNode = $(".cmdk__item.sel", overlay);
      if (selNode) selNode.scrollIntoView({ block: "nearest" });
    }

    overlay.innerHTML = `<div class="cmdk">
      <div class="cmdk__input">${icon("search", 18)}<input placeholder="Search pages, jobs, candidates, or type a command…" autocomplete="off" /></div>
      <div class="cmdk__list"></div>
      <div class="cmdk__foot"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> select</span><span><kbd>esc</kbd> close</span></div>
    </div>`;
    const input = $(".cmdk__input input", overlay);
    const list = $(".cmdk__list", overlay);
    document.body.appendChild(overlay);
    render();
    setTimeout(() => input.focus(), 30);

    function close() { overlay.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) {
      if (e.key === "Escape") { close(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(filtered.length - 1, sel + 1); render(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); render(); }
      else if (e.key === "Enter") { e.preventDefault(); if (filtered[sel]) { const r = filtered[sel].run; close(); r(); } }
    }
    input.addEventListener("input", () => { q = input.value.trim().toLowerCase(); sel = 0; render(); });
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", onKey);
  };

  /* ---------- Global keyboard shortcuts ---------- */
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      HS.openCommand();
    }
  });

  /* ---------- After-render hook ---------- */
  HS.afterRender = function (root) {
    HS.theme.init();
    HS.countUp(root);
    HS.tilt(root);
  };
})();
