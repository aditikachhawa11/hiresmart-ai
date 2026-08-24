/* Page: Analytics */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  const charts = HS.charts;
  HS.pages = HS.pages || {};

  HS.pages.analytics = function () {
    const a = HS.analytics;

    const kpis = [
      { label: "Time to Hire", value: a.timeToHire + "d", sub: "-2 days", icon: "clock", accent: "blue" },
      { label: "Candidates / Job", value: a.candidatesPerJob, sub: "+4", icon: "users", accent: "violet" },
      { label: "Screening Conversion", value: a.screeningConversion + "%", sub: "+3%", icon: "scan", accent: "cyan" },
      { label: "Interview Conversion", value: a.interviewConversion + "%", sub: "+5%", icon: "calendar", accent: "indigo" },
      { label: "Offer Acceptance", value: a.offerAcceptance + "%", sub: "+2%", icon: "thumbsUp", accent: "green" },
      { label: "Quality of Hire", value: "8.4", sub: "+0.3", icon: "star", accent: "amber" },
    ]
      .map(
        (k) => `<div class="stat"><div class="stat__icon accent-${k.accent}">${icon(k.icon)}</div><div class="stat__value">${k.value}</div><div class="stat__label">${k.label}</div><div class="stat__delta delta--up" style="position:static;margin-top:8px;display:inline-flex">${k.sub}</div></div>`
      )
      .join("");

    // funnel
    const funnelMax = a.funnel[0].count;
    const funnel = a.funnel
      .map((f, i) => {
        const prev = i === 0 ? f.count : a.funnel[i - 1].count;
        const pct = Math.round((f.count / prev) * 100);
        return `<div class="funnel__step">
          <div class="funnel__label">${f.stage}</div>
          <div class="funnel__bar"><div class="funnel__fill" style="width:${(f.count / funnelMax) * 100}%;background:${f.color}">${f.count}</div></div>
          <div class="funnel__pct">${pct}%</div>
        </div>`;
      })
      .join("");

    // source performance bars
    const srcBars = charts.hbars(
      a.sourceEffectiveness.map((s, i) => ({ label: s.name, value: s.rate, color: a.sources[i].color })),
      { suffix: "%" }
    );

    // department hiring donut
    const depDonut = charts.donut(a.departments.map((d) => ({ value: d.count, color: d.color })), { centerLabel: a.departments.reduce((x, d) => x + d.count, 0), centerSub: "Hires", size: 170 });

    // monthly bars
    const monthly = charts.bars(
      [
        { color: "#2563eb", points: a.monthly.map((m) => ({ x: m.m, y: m.screened })) },
        { color: "#22c55e", points: a.monthly.map((m) => ({ x: m.m, y: m.shortlisted })) },
      ],
      { height: 240 }
    );

    // offer acceptance line
    const offerLine = charts.line(
      [{ color: "#16a34a", points: [{ x: "Mar", y: 78 }, { x: "Apr", y: 80 }, { x: "May", y: 76 }, { x: "Jun", y: 84 }, { x: "Jul", y: 86 }, { x: "Aug", y: 86 }] }],
      { height: 200 }
    );

    return `${HS.pageHead(
      "Recruitment Analytics",
      "Hiring performance, funnel conversion and source effectiveness — last 6 months.",
      `<select class="select" style="min-width:120px"><option>Last 6 months</option><option>Last quarter</option><option>This year</option></select>
       <button class="btn btn--secondary btn--sm" onclick="HS.toast('Report exported')">${icon("download", 16)} Export</button>`
    )}

    <div class="stat-grid mb-3">${kpis}</div>

    <div class="grid grid-2 mb-3">
      <div class="card">
        <div class="card__head"><div><div class="card__title">Recruitment Funnel</div><div class="card__sub">Applications → Joined</div></div></div>
        <div class="card__body"><div class="funnel">${funnel}</div></div>
      </div>
      <div class="card">
        <div class="card__head"><div><div class="card__title">Screened vs Shortlisted</div></div>
          <div class="legend"><span class="legend__item"><span class="legend__dot" style="background:#2563eb"></span>Screened</span><span class="legend__item"><span class="legend__dot" style="background:#22c55e"></span>Shortlisted</span></div></div>
        <div class="card__body">${monthly}</div>
      </div>
    </div>

    <div class="grid grid-3 mb-3">
      <div class="card">
        <div class="card__head"><div><div class="card__title">Source Performance</div><div class="card__sub">Offer acceptance rate by source</div></div></div>
        <div class="card__body">${srcBars}</div>
      </div>
      <div class="card">
        <div class="card__head"><div><div class="card__title">Department Hiring</div><div class="card__sub">Openings filled by department</div></div></div>
        <div class="card__body" style="text-align:center">${depDonut}
          <div class="legend" style="justify-content:center">${a.departments.map((d) => `<span class="legend__item"><span class="legend__dot" style="background:${d.color}"></span>${d.name}</span>`).join("")}</div>
        </div>
      </div>
      <div class="card">
        <div class="card__head"><div><div class="card__title">Offer Acceptance</div><div class="card__sub">6-month trend</div></div></div>
        <div class="card__body">${offerLine}</div>
      </div>
    </div>

    <div class="card">
      <div class="card__head"><div class="card__title">Source Effectiveness Matrix</div><div class="card__sub">Volume vs quality across channels</div></div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>Source</th><th>Applications</th><th>Screened</th><th>Shortlisted</th><th>Hired</th><th>Acceptance</th><th>Avg. Match</th></tr></thead>
        <tbody>
          ${a.sources.map((s, i) => {
            const apps = s.count; const screened = Math.round(apps * 0.7); const short = Math.round(screened * 0.4);
            const hired = Math.round(short * (a.sourceEffectiveness[i].rate / 100));
            return `<tr><td><span class="row gap-sm"><span class="legend__dot" style="background:${s.color}"></span><b>${s.name}</b></span></td>
              <td class="t-num">${apps}</td><td class="t-num">${screened}</td><td class="t-num">${short}</td><td class="t-num">${hired}</td>
              <td>${a.sourceEffectiveness[i].rate}%</td><td>${70 + i * 2}%</td></tr>`;
          }).join("")}
        </tbody>
      </table></div>
    </div>`;
  };
})();
