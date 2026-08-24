/* =====================================================================
   HireSmart AI — UI components & app shell helpers
   ===================================================================== */
(function () {
  "use strict";
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------- Router state ---------- */
  HS.state = {
    route: { name: "dashboard", params: {} },
    authed: false,
    selectedJobId: "JOB-1042",
    selectedCandidateId: null,
    shortlisted: {},      // candidateId -> true (runtime toggles)
    rejected: {},         // candidateId -> true
    sidebarOpen: false,
    screeningDone: true,
    interviewForCandidate: null,
  };

  /* ---------- Helpers ---------- */
  HS.getCandidate = (id) => HS.candidates.find((c) => c.id === id);
  HS.getJob = (id) => HS.JOBS.find((j) => j.id === id);
  HS.jobCandidates = (jobId) => HS.candidates.filter((c) => c.jobId === jobId);

  HS.candidateStatus = (c) => {
    if (HS.state.rejected[c.id]) return "Rejected";
    if (HS.state.shortlisted[c.id]) return "Shortlisted";
    return c.status;
  };

  function scoreClass(v) {
    return v >= 85 ? "score--high" : v >= 65 ? "score--mid" : "score--low";
  }
  function scoreBandLabel(v) {
    return v >= 85 ? "Strong Match" : v >= 65 ? "Moderate" : v >= 50 ? "Low Match" : "Weak";
  }
  HS.scoreClass = scoreClass;
  HS.scoreBand = scoreBandLabel;

  HS.barColor = (v) => (v >= 85 ? "#16a34a" : v >= 65 ? "#f59e0b" : v >= 50 ? "#f97316" : "#dc2626");

  function statusBadge(status) {
    const map = {
      Active: "green", Draft: "slate", Closed: "red",
      Shortlisted: "blue", Interview: "violet", Selected: "green",
      Screened: "cyan", Rejected: "red", New: "slate",
      Scheduled: "blue", Completed: "green", Rescheduled: "amber", Cancelled: "red", "Pending": "slate",
    };
    const color = map[status] || "slate";
    return `<span class="badge badge--${color}"><span class="bdot"></span>${status}</span>`;
  }
  HS.statusBadge = statusBadge;

  function avatar(c, size) {
    size = size || "sm";
    const color = (c && c.avatarColor) || "#2563eb";
    const txt = (c && c.initials) || "?";
    return `<div class="avatar avatar--${size}" style="background:${color}">${txt}</div>`;
  }
  HS.avatar = avatar;

  HS.scorePill = (v) => `<span class="score ${scoreClass(v)}"><span class="score__dot"></span>${v}%</span>`;

  /* ---------- Toast ---------- */
  function toast(msg, kind) {
    let wrap = $(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const el = document.createElement("div");
    el.className = "toast";
    const ic = kind === "error" ? icon("alert") : icon("check");
    el.innerHTML = `<span style="color:${kind === "error" ? "#fca5a5" : "#86efac"}">${ic}</span><span>${msg}</span>`;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity .3s, transform .3s";
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      setTimeout(() => el.remove(), 300);
    }, 2600);
  }
  HS.toast = toast;

  /* ---------- Modal ---------- */
  HS.modal = function (opts) {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    const close = () => overlay.remove();
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    const head = opts.title
      ? `<div class="modal__head"><div><div class="modal__title">${opts.title}</div>${opts.sub ? `<div class="modal__sub">${opts.sub}</div>` : ""}</div>
         <button class="icon-btn" data-close>${icon("close")}</button></div>`
      : `<div class="modal__head"><div></div><button class="icon-btn" data-close>${icon("close")}</button></div>`;
    const foot = opts.footer ? `<div class="modal__foot">${opts.footer}</div>` : "";
    overlay.innerHTML = `<div class="modal ${opts.size === "lg" ? "modal--lg" : ""}">
      ${head}<div class="modal__body">${opts.body || ""}</div>${foot}</div>`;
    document.body.appendChild(overlay);
    $("[data-close]", overlay).addEventListener("click", close);
    if (opts.onMount) opts.onMount(overlay, close);
    return { overlay, close };
  };

  /* ---------- Navigation ---------- */
  HS.navigate = function (name, params) {
    HS.state.route = { name, params: params || {} };
    HS.state.sidebarOpen = false;
    HS.render();
    document.querySelector(".main").scrollTop = 0;
    window.scrollTo(0, 0);
  };

  HS.link = function (name, params) {
    return `href="#" data-nav="${name}" ${params ? `data-params='${JSON.stringify(params)}'` : ""}`;
  };

  /* global click handler for data-nav */
  document.addEventListener("click", (e) => {
    const navEl = e.target.closest("[data-nav]");
    if (navEl) {
      e.preventDefault();
      const name = navEl.getAttribute("data-nav");
      let params = {};
      try { params = JSON.parse(navEl.getAttribute("data-params") || "{}"); } catch (err) {}
      if (name === "logout") { HS.state.authed = false; HS.render(); return; }
      HS.navigate(name, params);
      return;
    }
    const actEl = e.target.closest("[data-act]");
    if (actEl) {
      e.preventDefault();
      const act = actEl.getAttribute("data-act");
      const payload = actEl.getAttribute("data-payload") || "";
      HS.actions && HS.actions(act, payload, actEl);
    }
  });

  /* ---------- Sidebar ---------- */
  function navItem(name, label, ic, badge) {
    const active = HS.state.route.name === name ? " active" : "";
    const bd = badge ? `<span class="nav__badge ${badge.hot ? "hot" : ""}">${badge.text}</span>` : "";
    return `<a class="nav__item${active}" data-nav="${name}">${icon(ic)}<span>${label}</span>${bd}</a>`;
  }

  HS.renderSidebar = function () {
    const jobsBadge = HS.JOBS.filter((j) => j.status === "Active").length;
    const interviewsBadge = HS.interviews.filter((i) => i.status === "Scheduled").length;
    return `<aside class="sidebar ${HS.state.sidebarOpen ? "open" : ""}">
      <div class="sidebar__brand">
        <div class="brand__mark">${icon("sparkles", 20)}</div>
        <div>
          <div class="brand__name">HireSmart AI</div>
          <div class="brand__sub">Talent Intelligence</div>
        </div>
      </div>
      <nav class="sidebar__nav">
        <div class="nav__group-label">Workspace</div>
        ${navItem("dashboard", "Dashboard", "dashboard")}
        ${navItem("jobs", "Jobs", "briefcase", { text: jobsBadge, hot: false })}
        ${navItem("candidates", "Candidates", "users")}
        ${navItem("screening", "Resume Screening", "scan", { text: "AI", hot: true })}
        <div class="nav__group-label">Process</div>
        ${navItem("interviews", "Interviews", "calendar", { text: interviewsBadge, hot: false })}
        ${navItem("analytics", "Analytics", "chart")}
        ${navItem("settings", "Settings", "settings")}
      </nav>
      <div class="sidebar__foot">
        <div class="fair-card">
          ${icon("shield", 18)}
          <p><strong>Fair Hiring</strong><br>AI uses only job-relevant criteria. Recruiters make final decisions.</p>
        </div>
      </div>
    </aside>`;
  };

  /* ---------- Topbar ---------- */
  HS.renderTopbar = function () {
    return `<header class="topbar">
      <button class="icon-btn mobile-top" data-act="toggle-sidebar">${icon("menu")}</button>
      <div class="search" style="cursor:pointer" onclick="HS.openCommand()">
        ${icon("search", 16)}
        <span style="flex:1;color:var(--text-faint)">Search candidates, jobs, or run a command…</span>
        <kbd>⌘K</kbd>
      </div>
      <div class="topbar__spacer"></div>
      <button class="btn btn--secondary btn--sm" data-nav="screening">
        ${icon("sparkles", 16)} AI Screening
      </button>
      <button class="theme-toggle" data-act="toggle-theme" title="Toggle dark mode">
        ${HS.theme && HS.theme.current === "dark" ? icon("sun") : icon("moon")}
      </button>
      <button class="icon-btn" data-act="notifications">${icon("bell")}<span class="dot"></span></button>
      <div class="topbar__profile" data-act="profile-menu">
        ${avatar(HS.recruiter, "sm")}
        <div style="line-height:1.2">
          <div class="profile__name">${HS.recruiter.name}</div>
          <div class="profile__role">${HS.recruiter.role}</div>
        </div>
        ${icon("chevronDown", 16)}
      </div>
    </header>`;
  };

  /* ---------- Actions dispatcher ---------- */
  HS.actions = function (act, payload, el) {
    switch (act) {
      case "toggle-sidebar":
        HS.state.sidebarOpen = !HS.state.sidebarOpen;
        HS.render();
        break;
      case "notifications":
        HS.openNotifications();
        break;
      case "profile-menu":
        HS.openProfileMenu();
        break;
      case "shortlist": {
        const c = HS.getCandidate(payload);
        HS.state.shortlisted[payload] = true;
        delete HS.state.rejected[payload];
        toast(`${c.name} shortlisted`);
        HS.render();
        break;
      }
      case "reject": {
        const c = HS.getCandidate(payload);
        HS.state.rejected[payload] = true;
        delete HS.state.shortlisted[payload];
        toast(`${c.name} moved to rejected`, "error");
        HS.render();
        break;
      }
      case "schedule-interview":
        HS.openSchedule(payload);
        break;
      case "download-resume":
        toast(`Downloading ${HS.getCandidate(payload).resumeFile}…`);
        break;
      case "why-score":
        HS.openWhyScore(payload);
        break;
      case "generate-jd":
        HS.openGenerateJD();
        break;
      case "start-screening":
        HS.openStartScreening();
        break;
      case "view-rankings":
        HS.navigate("ranking", { jobId: HS.state.selectedJobId });
        break;
      case "screen-job":
        HS.state.selectedJobId = payload;
        HS.navigate("upload", { jobId: payload });
        break;
      case "view-candidate":
        HS.navigate("profile", { candidateId: payload });
        break;
      case "add-feedback":
        HS.navigate("feedback", { interviewId: payload });
        break;
      case "reschedule":
        toast("Reschedule flow opened (prototype)");
        break;
      case "create-job":
        HS.navigate("createjob");
        break;
      case "demo-login":
        HS.state.authed = true;
        HS.navigate("dashboard");
        if (HS.confetti) setTimeout(() => HS.confetti(), 180);
        break;
      case "toggle-theme":
        HS.theme.toggle();
        break;
      case "open-command":
        HS.openCommand();
        break;
      default:
        break;
    }
  };

  /* ---------- Notifications drawer ---------- */
  HS.openNotifications = function () {
    const overlay = document.createElement("div");
    overlay.className = "drawer-overlay";
    const items = HS.notifications
      .map(
        (n) => `<div style="display:flex;gap:11px;padding:13px 0;border-bottom:1px solid var(--border-soft)">
        <span style="width:9px;height:9px;border-radius:50%;background:var(--${n.color}-500);margin-top:6px;flex-shrink:0"></span>
        <div>
          <div style="font-weight:600;font-size:13px">${n.t}</div>
          <div style="font-size:12.5px;color:var(--text-soft)">${n.d}</div>
          <div style="font-size:11.5px;color:var(--text-faint);margin-top:3px">${n.time}</div>
        </div>
      </div>`
      )
      .join("");
    overlay.innerHTML = `<div class="drawer">
      <div class="modal__head"><div><div class="modal__title">Notifications</div><div class="modal__sub">2 unread</div></div>
        <button class="icon-btn" data-close>${icon("close")}</button></div>
      <div style="padding:8px 22px;flex:1;overflow:auto">${items}</div></div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.closest("[data-close]")) overlay.remove();
    });
  };

  HS.openProfileMenu = function () {
    HS.modal({
      title: HS.recruiter.name,
      sub: HS.recruiter.role + " · " + HS.recruiter.company,
      body: `<div class="row" style="margin-bottom:16px">${avatar(HS.recruiter, "md")}
        <div><div class="fw-600">${HS.recruiter.email}</div><div class="text-soft text-sm">${HS.recruiter.company} · Gurgaon</div></div></div>
        <a class="setting-row" data-nav="settings" style="cursor:pointer">${icon("settings")}<div style="flex:1"><div class="setting-row__t">Account Settings</div><div class="setting-row__s">Profile, company & preferences</div></div>${icon("chevronRight")}</a>
        <a class="setting-row" data-nav="analytics" style="cursor:pointer">${icon("chart")}<div style="flex:1"><div class="setting-row__t">My Analytics</div></div>${icon("chevronRight")}</a>
        <a class="setting-row" data-nav="logout" style="cursor:pointer;color:var(--red-600)">${icon("logout")}<div style="flex:1"><div class="setting-row__t" style="color:var(--red-600)">Sign out</div></div></a>`,
      footer: `<button class="btn btn--secondary" data-close>Close</button>`,
    });
  };

  /* ---------- Shared page header ---------- */
  HS.pageHead = function (title, sub, actionsHtml, crumb) {
    return `<div class="page__head">
      ${crumb || ""}
      <div class="page__bar">
        <div><div class="page__title">${title}</div>${sub ? `<div class="page__subtitle">${sub}</div>` : ""}</div>
        ${actionsHtml ? `<div class="row gap-sm">${actionsHtml}</div>` : ""}
      </div>
    </div>`;
  };

  HS.crumb = function (items) {
    return `<div class="breadcrumb">${items
      .map((it, i) => {
        const sep = i < items.length - 1 ? `<span class="sep">/</span>` : "";
        if (it.nav) return `<a data-nav="${it.nav}" ${it.params ? `data-params='${JSON.stringify(it.params)}'` : ""}>${it.label}</a>${sep}`;
        return `<span>${it.label}</span>${sep}`;
      })
      .join("")}</div>`;
  };
})();
