/* Page: Dashboard */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  const charts = HS.charts;

  HS.pages = HS.pages || {};
  HS.pages.dashboard = function () {
    const stats = HS.dashboardStats
      .map(
        (s) => `<div class="stat s-${s.accent}">
        <div class="stat__delta delta--${s.trend}">${icon("trendingUp", 13)} ${s.delta}</div>
        <div class="stat__icon accent-${s.accent}">${icon(s.icon)}</div>
        <div class="stat__value">${s.value}</div>
        <div class="stat__label">${s.label}</div>
      </div>`
      )
      .join("");

    // funnel from analytics
    const funnelMax = HS.analytics.funnel[0].count;
    const funnel = HS.analytics.funnel
      .map((f, i) => {
        const prev = i === 0 ? f.count : HS.analytics.funnel[i - 1].count;
        const pct = Math.round((f.count / prev) * 100);
        return `<div class="funnel__step">
          <div class="funnel__label">${f.stage}</div>
          <div class="funnel__bar"><div class="funnel__fill" style="width:${(f.count / funnelMax) * 100}%;background:${f.color}">${f.count.toLocaleString()}</div></div>
          <div class="funnel__pct">${pct}%</div>
        </div>`;
      })
      .join("");

    // sources donut
    const srcTotal = HS.analytics.sources.reduce((a, s) => a + s.count, 0);
    const srcDonut = charts.donut(
      HS.analytics.sources.map((s) => ({ value: s.count, color: s.color })),
      { centerLabel: srcTotal, centerSub: "Total", stroke: 22, size: 188 }
    );
    const srcLegend = HS.analytics.sources
      .map(
        (s) =>
          `<div class="legend__item"><span class="legend__dot" style="background:${s.color}"></span>${s.name} · <b>${Math.round((s.count / srcTotal) * 100)}%</b></div>`
      )
      .join("");

    // monthly performance
    const monthly = charts.line(
      [
        { color: "#2563eb", points: HS.analytics.monthly.map((m) => ({ x: m.m, y: m.screened })) },
        { color: "#22c55e", points: HS.analytics.monthly.map((m) => ({ x: m.m, y: m.shortlisted })) },
      ],
      { height: 240 }
    );

    // top candidates mini list
    const top = [...HS.candidates]
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5)
      .map(
        (c) => `<tr class="clickable" data-nav="profile" data-params='{"candidateId":"${c.id}"}'>
        <td>${HS.avatar(c, "sm")}</td>
        <td><div class="fw-600">${c.name}</div><div class="text-xs text-faint">${c.jobTitle}</div></td>
        <td>${HS.scorePill(c.matchScore)}</td>
        <td>${HS.statusBadge(HS.candidateStatus(c))}</td>
      </tr>`
      )
      .join("");

    // recent interviews
    const upcoming = HS.interviews
      .filter((i) => i.status === "Scheduled")
      .slice(0, 4)
      .map(
        (i) => `<div class="row" style="padding:11px 0;border-bottom:1px solid var(--border-soft)">
        <div class="avatar avatar--sm" style="background:${i.candidateColor}">${i.candidateInitials}</div>
        <div style="flex:1;min-width:0">
          <div class="fw-600 text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i.candidateName}</div>
          <div class="text-xs text-faint">${i.round} · ${i.mode}</div>
        </div>
        <div style="text-align:right">
          <div class="text-sm fw-600">${HS.fmtDate(i.date)}</div>
          <div class="text-xs text-faint">${i.time}</div>
        </div>
      </div>`
      )
      .join("");

    return `${HS.pageHead(
      "Dashboard",
      "Welcome back, Aditi — here's your hiring overview for August 2026.",
      `<button class="btn btn--secondary btn--sm" data-nav="jobs">${icon("briefcase", 16)} View Jobs</button>
       <button class="btn btn--primary btn--sm" data-nav="upload">${icon("upload", 16)} Upload Resumes</button>`
    )}
    <div class="stat-grid stagger mb-3">${stats}</div>

    <div class="grid grid-3 mb-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><div><div class="card__title">Recruitment Performance</div><div class="card__sub">Monthly candidates screened vs shortlisted</div></div>
          <div class="legend">${icon("chart")}<span class="legend__item"><span class="legend__dot" style="background:#2563eb"></span>Screened</span><span class="legend__item"><span class="legend__dot" style="background:#22c55e"></span>Shortlisted</span></div>
        </div>
        <div class="card__body">${monthly}</div>
      </div>
      <div class="card">
        <div class="card__head"><div><div class="card__title">Candidate Sources</div><div class="card__sub">Where applicants come from</div></div></div>
        <div class="card__body" style="text-align:center">${srcDonut}<div class="legend" style="justify-content:center">${srcLegend}</div></div>
      </div>
    </div>

    <div class="grid grid-3 mb-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><div><div class="card__title">Candidate Funnel</div><div class="card__sub">Conversion across hiring stages</div></div></div>
        <div class="card__body"><div class="funnel">${funnel}</div></div>
      </div>
      <div class="card">
        <div class="card__head"><div class="card__title">Top Candidates</div></div>
        <div class="card__body" style="padding:6px 8px">
          <table class="table"><tbody>${top}</tbody></table>
        </div>
      </div>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <div class="card__head"><div><div class="card__title">Upcoming Interviews</div></div><a class="text-sm fw-600" style="color:var(--blue-600);cursor:pointer" data-nav="interviews">View all ${icon("chevronRight", 14)}</a></div>
        <div class="card__body" style="padding:8px 20px">${upcoming}</div>
      </div>
      <div class="card">
        <div class="card__head"><div><div class="card__title">Quick Actions</div></div></div>
        <div class="card__body">
          <div class="grid grid-2">
            <a class="job-card tilt" data-nav="createjob" style="text-align:center;padding:20px"><div class="stat__icon accent-blue" style="margin:0 auto 10px">${icon("plus")}</div><div class="fw-700">Create Job</div><div class="text-xs text-soft mt-1">Post a new opening</div></a>
            <a class="job-card tilt" data-nav="upload" style="text-align:center;padding:20px"><div class="stat__icon accent-violet" style="margin:0 auto 10px">${icon("upload")}</div><div class="fw-700">Upload Resumes</div><div class="text-xs text-soft mt-1">Drag & drop PDF/DOCX</div></a>
            <a class="job-card tilt" data-nav="screening" style="text-align:center;padding:20px"><div class="stat__icon accent-green" style="margin:0 auto 10px">${icon("sparkles")}</div><div class="fw-700">AI Screening</div><div class="text-xs text-soft mt-1">Rank candidates instantly</div></a>
            <a class="job-card tilt" data-nav="analytics" style="text-align:center;padding:20px"><div class="stat__icon accent-amber" style="margin:0 auto 10px">${icon("chart")}</div><div class="fw-700">Analytics</div><div class="text-xs text-soft mt-1">Hiring insights</div></a>
          </div>
        </div>
      </div>
    </div>`;
  };

  HS.fmtDate = function (iso) {
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };
})();
