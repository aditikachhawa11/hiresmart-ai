/* Page: Candidate Ranking */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  HS.pages = HS.pages || {};

  HS.rankingState = HS.rankingState || {
    jobId: null,
    sort: "high",
    minScore: 0,
    expFilter: "all",
    statusFilter: "all",
    q: "",
  };

  HS.pages.ranking = function (params) {
    const jobId = (params && params.jobId) || HS.rankingState.jobId || HS.state.selectedJobId;
    HS.state.selectedJobId = jobId;
    HS.rankingState.jobId = jobId;
    const job = HS.getJob(jobId) || HS.JOBS[0];

    const cands = HS.applyRanking(jobId);
    const rankRows = cands
      .map((c, i) => {
        const rankColor = i === 0 ? "var(--amber-500)" : i === 1 ? "var(--slate-400)" : i === 2 ? "#cd7f32" : "var(--slate-300)";
        const medal = i < 3 ? `<span style="background:${rankColor};color:#fff;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:800">${i + 1}</span>` : `<span class="t-num" style="width:24px;text-align:center;color:var(--text-faint)">${i + 1}</span>`;
        const status = HS.candidateStatus(c);
        const action =
          status === "Shortlisted"
            ? `<button class="btn btn--secondary btn--sm" data-act="schedule-interview" data-payload="${c.id}">${icon("calendarPlus", 14)} Schedule</button>`
            : status === "Rejected"
            ? `<span class="text-xs text-faint">Rejected</span>`
            : `<button class="btn btn--outline-green btn--sm" data-act="shortlist" data-payload="${c.id}">${icon("check", 14)} Shortlist</button>`;
        return `<tr class="clickable" data-nav="profile" data-params='{"candidateId":"${c.id}"}'>
          <td>${medal}</td>
          <td>${HS.avatar(c, "sm")}</td>
          <td><div class="fw-600">${c.name}</div><div class="text-xs text-faint">${c.location} · ${c.source}</div></td>
          <td><div class="row gap-sm"><div style="width:48px"><div class="bar" style="height:6px"><div class="bar__fill" style="width:${c.matchScore}%;background:${HS.barColor(c.matchScore)}"></div></div></div><span class="fw-700 ${HS.scoreClass(c.matchScore).replace("score--", "")}" style="color:${HS.barColor(c.matchScore)}">${c.matchScore}%</span></div></td>
          <td class="text-sm">${c.experienceLabel}</td>
          <td><span class="fw-600 text-sm">${c.skillsMatchPct}%</span> <span class="text-xs ${HS.scoreClass(c.skillsMatchPct)}" style="color:${HS.barColor(c.skillsMatchPct)}">${HS.scoreBand(c.skillsMatchPct)}</span></td>
          <td class="text-sm">${c.education}</td>
          <td>${HS.statusBadge(status)}</td>
          <td onclick="event.stopPropagation()">${action}</td>
        </tr>`;
      })
      .join("");

    return `${HS.pageHead(
      "Candidate Rankings",
      `AI-ranked candidates for <b>${job.title}</b>. ${cands.length} candidates match your filters.`,
      `<button class="btn btn--secondary btn--sm" data-nav="screening">${icon("chevronLeft", 16)} Screening</button>
       <button class="btn btn--primary btn--sm" data-nav="interviews">${icon("calendar", 16)} Interviews</button>`
    )}
    ${HS.crumb([{ label: "Jobs", nav: "jobs" }, { label: "Resume Screening", nav: "screening" }, { label: "Rankings" }])}

    <div class="card mb-3">
      <div class="card__body">
        <div class="filter-bar">
          <select class="select" onchange="HS.navigate('ranking',{jobId:this.value})">
            ${HS.JOBS.map((j) => `<option value="${j.id}" ${j.id === jobId ? "selected" : ""}>${j.title}</option>`).join("")}
          </select>
          <select class="select" onchange="HS.rankingState.sort=this.value;HS.render()">
            <option value="high" ${HS.rankingState.sort === "high" ? "selected" : ""}>Highest Match</option>
            <option value="low" ${HS.rankingState.sort === "low" ? "selected" : ""}>Lowest Match</option>
            <option value="exp" ${HS.rankingState.sort === "exp" ? "selected" : ""}>Experience</option>
            <option value="recent" ${HS.rankingState.sort === "recent" ? "selected" : ""}>Recently Added</option>
          </select>
          <select class="select" onchange="HS.rankingState.expFilter=this.value;HS.render()">
            <option value="all">All Experience</option>
            <option value="fresher">Fresher</option>
            <option value="1-2">1–2 years</option>
            <option value="3+">3+ years</option>
          </select>
          <select class="select" onchange="HS.rankingState.statusFilter=this.value;HS.render()">
            <option value="all">All Status</option>
            <option>Shortlisted</option>
            <option>Interview</option>
            <option>Screened</option>
            <option>New</option>
            <option>Rejected</option>
          </select>
          <div class="search-mini">${icon("search", 15)}<input placeholder="Search name…" oninput="HS.rankingState.q=this.value.toLowerCase();HS.render()" /></div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card__head">
        <div class="card__title">Ranked Candidates <span class="tab__count">${cands.length}</span></div>
        <div class="row gap-sm">
          <span class="badge badge--green"><span class="bdot"></span>Strong ≥85</span>
          <span class="badge badge--amber"><span class="bdot"></span>Review 65–84</span>
          <span class="badge badge--red"><span class="bdot"></span>Low &lt;65</span>
        </div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Rank</th><th colspan="2">Candidate</th><th>Match Score</th><th>Experience</th><th>Skills Match</th><th>Education</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>${rankRows || `<tr><td colspan="9" class="ta-center text-soft" style="padding:40px">No candidates match your filters.</td></tr>`}</tbody>
        </table>
      </div>
    </div>`;
  };

  HS.applyRanking = function (jobId) {
    let list = HS.candidates.filter((c) => c.jobId === jobId);
    const st = HS.rankingState;
    if (st.q) list = list.filter((c) => c.name.toLowerCase().includes(st.q));
    if (st.expFilter === "fresher") list = list.filter((c) => c.expYears <= 0);
    if (st.expFilter === "1-2") list = list.filter((c) => c.expYears > 0 && c.expYears <= 2);
    if (st.expFilter === "3+") list = list.filter((c) => c.expYears >= 3);
    if (st.statusFilter !== "all") list = list.filter((c) => HS.candidateStatus(c) === st.statusFilter);
    if (st.sort === "high") list.sort((a, b) => b.matchScore - a.matchScore);
    if (st.sort === "low") list.sort((a, b) => a.matchScore - b.matchScore);
    if (st.sort === "exp") list.sort((a, b) => b.expYears - a.expYears);
    if (st.sort === "recent") list.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    return list;
  };
})();
