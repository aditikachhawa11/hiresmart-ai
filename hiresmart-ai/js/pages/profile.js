/* Page: Candidate Profile + Why This Score modal */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  const charts = HS.charts;
  HS.pages = HS.pages || {};

  HS.pages.profile = function (params) {
    const c = HS.getCandidate((params && params.candidateId) || HS.state.selectedCandidateId);
    if (!c) return HS.pages.ranking({});
    HS.state.selectedCandidateId = c.id;
    const job = HS.getJob(c.jobId);
    const status = HS.candidateStatus(c);

    const skillRows = c.allSkills
      .map((sk) => {
        const v = c.skills[sk] || 0;
        const required = job.requiredSkills.includes(sk);
        return `<div class="skill-row mb-2">
          <div class="skill-row__name">${sk} ${required ? `<span style="color:var(--blue-600);font-size:10px;font-weight:700">●</span>` : ""}</div>
          <div class="skill-row__bar"><div class="bar"><div class="bar__fill" style="width:${v}%;background:${HS.barColor(v)}"></div></div></div>
          <div class="skill-row__pct" style="color:${HS.barColor(v)}">${v}%</div>
        </div>`;
      })
      .join("");

    const matchSkills = c.matchingSkills.length
      ? c.matchingSkills.map((s) => `<span class="chip chip--green">${icon("check", 13)} ${s}</span>`).join("")
      : `<span class="text-soft text-sm">None above threshold</span>`;
    const missing = c.missingSkills.length
      ? c.missingSkills.map((s) => `<span class="chip chip--amber">${icon("alert", 13)} ${s}</span>`).join("")
      : `<span class="chip chip--green">${icon("check", 13)} No critical gaps</span>`;

    const gauge = charts.gauge(c.matchScore, { size: 130, font: 28 });

    return `${HS.pageHead(
      c.name,
      `Candidate profile · AI match analysis for ${c.jobTitle}`,
      `<button class="btn btn--secondary btn--sm" data-nav="ranking" data-params='{"jobId":"${c.jobId}"}'>${icon("chevronLeft", 16)} Back to Rankings</button>`
    )}
    ${HS.crumb([{ label: "Jobs", nav: "jobs" }, { label: "Rankings", nav: "ranking", params: { jobId: c.jobId } }, { label: c.name }])}

    <div class="grid grid-3 mb-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__body">
          <div class="profile-hero">
            <div class="avatar avatar--xl" style="background:${c.avatarColor}">${c.initials}</div>
            <div style="flex:1">
              <div class="row between">
                <div>
                  <div class="fw-700" style="font-size:21px">${c.name}</div>
                  <div class="text-soft">${c.jobTitle} · Applied via ${c.source}</div>
                </div>
                ${HS.statusBadge(status)}
              </div>
              <div class="grid grid-3 mt-3">
                <div class="row gap-sm">${icon("mail", 16)}<div class="text-sm" style="word-break:break-all">${c.email}</div></div>
                <div class="row gap-sm">${icon("phone", 16)}<div class="text-sm">${c.phone}</div></div>
                <div class="row gap-sm">${icon("mapPin", 16)}<div class="text-sm">${c.location}</div></div>
                <div class="row gap-sm">${icon("grad", 16)}<div class="text-sm">${c.educationDegree}</div></div>
                <div class="row gap-sm">${icon("briefcase", 16)}<div class="text-sm">${c.experienceLabel} experience</div></div>
                <div class="row gap-sm">${icon("clock", 16)}<div class="text-sm">Applied ${HS.fmtDate(c.appliedDate)}</div></div>
              </div>
            </div>
          </div>
          <hr class="divider" />
          <div class="row" style="gap:10px;flex-wrap:wrap">
            <button class="btn ${status === "Shortlisted" ? "btn--secondary" : "btn--green"} btn--sm" data-act="shortlist" data-payload="${c.id}">${icon("check", 15)} ${status === "Shortlisted" ? "Shortlisted" : "Shortlist"}</button>
            <button class="btn ${status === "Rejected" ? "btn--secondary" : "btn--outline-red"} btn--sm" data-act="reject" data-payload="${c.id}">${icon("close", 15)} ${status === "Rejected" ? "Rejected" : "Reject"}</button>
            <button class="btn btn--primary btn--sm" data-act="schedule-interview" data-payload="${c.id}">${icon("calendarPlus", 15)} Schedule Interview</button>
            <button class="btn btn--secondary btn--sm" data-act="download-resume" data-payload="${c.id}">${icon("download", 15)} Download Resume</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card__head"><div class="card__title">AI Match Score</div><button class="btn btn--ghost btn--sm" data-act="why-score" data-payload="${c.id}">${icon("info", 15)} Why this score?</button></div>
        <div class="card__body" style="text-align:center">
          <div style="display:inline-block">${gauge}</div>
          <div class="row" style="justify-content:center;margin-top:8px"><span class="badge ${c.matchScore >= 85 ? "badge--green" : c.matchScore >= 65 ? "badge--amber" : "badge--red"}"><span class="bdot"></span>${HS.scoreBand(c.matchScore)}</span></div>
          <div class="notice notice--neutral mt-3" style="text-align:left">${icon("sparkles", 15)}<div class="text-xs"><b>AI Recommendation:</b> ${c.recommendation}</div></div>
        </div>
      </div>
    </div>

    <div class="grid grid-3 mb-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><div class="card__title">Skill Match</div><div class="card__sub">● = required skill for this role</div></div>
        <div class="card__body">${skillRows}</div>
      </div>
      <div class="stack">
        <div class="card">
          <div class="card__head"><div class="card__title">Matching Skills</div></div>
          <div class="card__body"><div class="row row--wrap gap-sm">${matchSkills}</div></div>
        </div>
        <div class="card">
          <div class="card__head"><div class="card__title">Missing / Weak Skills</div></div>
          <div class="card__body"><div class="row row--wrap gap-sm">${missing}</div></div>
        </div>
      </div>
    </div>

    <div class="notice notice--info">${icon("shield", 16)}<div><b>Disclaimer:</b> AI recommendations are decision-support only. Final hiring decisions must be made by a qualified recruiter. Scoring is based exclusively on job-relevant qualifications — never on gender, religion, caste, photograph, marital status or other protected characteristics.</div></div>`;
  };

  /* ---------- Why this score modal ---------- */
  HS.openWhyScore = function (candidateId) {
    const c = HS.getCandidate(candidateId);
    const breakdown = HS.SCORE_WEIGHTS.map((w) => {
      const sub = c.subscores[w.key];
      const contribution = sub * w.weight;
      return `<div style="padding:13px 0;border-bottom:1px solid var(--border-soft)">
        <div class="row between mb-1">
          <div class="row gap-sm"><span class="fw-600 text-sm">${w.label}</span><span class="text-xs text-faint">weight ${Math.round(w.weight * 100)}%</span></div>
          <div class="row gap-sm"><span class="fw-700 text-sm">${sub}%</span><span class="text-xs text-faint">→ ${contribution.toFixed(1)}</span></div>
        </div>
        <div class="bar bar--lg"><div class="bar__fill" style="width:${sub}%;background:${HS.barColor(sub)}"></div></div>
      </div>`;
    }).join("");

    const strengths = c.strengths.map((s) => `<div class="row gap-sm" style="align-items:flex-start"><span style="color:var(--green-600);margin-top:2px">${icon("check", 15)}</span><span class="text-sm">${s}</span></div>`).join("");
    const gaps = c.skillGaps.length ? c.skillGaps.map((s) => `<div class="row gap-sm" style="align-items:flex-start"><span style="color:var(--amber-500);margin-top:2px">${icon("alert", 15)}</span><span class="text-sm">${s}</span></div>`).join("") : `<span class="text-sm text-soft">No significant gaps detected.</span>`;

    const ring = charts.gauge(c.matchScore, { size: 100, font: 22 });

    HS.modal({
      title: "Why this score?",
      sub: `${c.name} — explainable AI match breakdown for ${c.jobTitle}`,
      body: `
        <div class="row" style="gap:18px;align-items:center;margin-bottom:8px">
          <div>${ring}</div>
          <div style="flex:1">
            <div class="text-xs text-soft fw-600" style="text-transform:uppercase;letter-spacing:.04em">Overall Match Score</div>
            <div class="fw-800" style="font-size:30px;color:${HS.barColor(c.matchScore)}">${c.matchScore}%</div>
            <div class="text-sm text-soft">Computed as a weighted sum of six job-relevant factors. Each factor is scored 0–100%.</div>
          </div>
        </div>
        <hr class="divider" />
        <div class="section-title">Score Breakdown</div>
        ${breakdown}
        <div class="row between mt-2" style="padding:12px 14px;background:var(--slate-50);border-radius:10px">
          <span class="fw-700">Total (weighted)</span>
          <span class="fw-800" style="font-size:18px;color:${HS.barColor(c.matchScore)}">${c.matchScore}%</span>
        </div>
        <div class="grid grid-2 mt-3">
          <div class="card card--pad-sm" style="box-shadow:none;border-color:var(--green-100)">
            <div class="card__head" style="padding:0 0 10px;border:none"><div class="card__title" style="color:var(--green-600);font-size:13px">${icon("thumbsUp", 15)} Strengths</div></div>
            <div class="stack" style="gap:8px">${strengths}</div>
          </div>
          <div class="card card--pad-sm" style="box-shadow:none;border-color:var(--amber-100)">
            <div class="card__head" style="padding:0 0 10px;border:none"><div class="card__title" style="color:#b45309;font-size:13px">${icon("alert", 15)} Skill Gaps</div></div>
            <div class="stack" style="gap:8px">${gaps}</div>
          </div>
        </div>
        <div class="notice notice--neutral mt-3">${icon("info", 15)}<div class="text-xs">This breakdown is generated by the HireSmart AI matching engine and is fully auditable. Recruiters can override any score. No protected characteristic is used.</div></div>
      `,
      footer: `<button class="btn btn--secondary" data-close>Close</button>
        <button class="btn btn--primary" data-act="schedule-interview" data-payload="${c.id}" onclick="this.closest('.modal-overlay').remove()">${icon("calendarPlus", 16)} Schedule Interview</button>`,
    });
  };

  /* ---------- Schedule interview modal ---------- */
  HS.openSchedule = function (candidateId) {
    const c = HS.getCandidate(candidateId);
    const rounds = ["HR Screening", "Technical Round", "Managerial Round", "Final Round"];
    HS.modal({
      title: "Schedule Interview",
      sub: `${c.name} — ${c.jobTitle}`,
      body: `<div class="field-row">
          <div class="field"><label>Interview Round</label><select class="select">${rounds.map((r) => `<option>${r}</option>`).join("")}</select></div>
          <div class="field"><label>Mode</label><select class="select"><option>Google Meet</option><option>Microsoft Teams</option><option>Phone</option><option>In-person</option></select></div>
        </div>
        <div class="field-row">
          <div class="field"><label>Date</label><input class="input" type="date" value="2026-08-28" /></div>
          <div class="field"><label>Time</label><input class="input" type="time" value="11:00" /></div>
        </div>
        <div class="field"><label>Interviewer</label><select class="select"><option>Aditi Singh — Head, Talent Acquisition</option><option>Suresh Menon — HR Business Partner</option><option>Kavita Raman — Recruitment Lead</option><option>Deepak Nair — Hiring Manager</option></select></div>
        <div class="field"><label>Notes to candidate</label><textarea class="textarea" placeholder="Add a note…">Please keep your camera on and have a copy of your resume handy.</textarea></div>
        <div class="notice notice--info">${icon("calendar", 16)}<div>A calendar invite and Meet/Teams link will be sent to ${c.email}.</div></div>`,
      footer: `<button class="btn btn--secondary" data-close>Cancel</button>
        <button class="btn btn--primary" id="schedConfirm">${icon("calendarPlus", 16)} Confirm & Send Invite</button>`,
      onMount: (ov, close) => {
        ov.querySelector("#schedConfirm").addEventListener("click", () => {
          close();
          HS.toast(`Interview scheduled with ${c.name}`);
          HS.state.shortlisted[c.id] = true;
          setTimeout(() => HS.navigate("interviews"), 400);
        });
      },
    });
  };
})();
