/* Pages: Interviews + Feedback */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  HS.pages = HS.pages || {};

  const modeIcon = {
    "Google Meet": "video", "Microsoft Teams": "video", Phone: "phone", "In-person": "users",
  };

  HS.pages.interviews = function () {
    const rows = HS.interviews
      .map(
        (iv) => `<tr>
        <td>${HS.avatar({ initials: iv.candidateInitials, avatarColor: iv.candidateColor }, "sm")}</td>
        <td><div class="fw-600">${iv.candidateName}</div><div class="text-xs text-faint">${iv.id}</div></td>
        <td class="text-sm">${iv.position}</td>
        <td class="text-sm">${iv.round}</td>
        <td><div class="text-sm fw-600">${HS.fmtDate(iv.date)}</div><div class="text-xs text-faint">${iv.time}</div></td>
        <td class="text-sm"><div class="row gap-sm">${icon("users", 14)}<div>${iv.interviewer}<div class="text-xs text-faint">${iv.interviewerRole}</div></div></div></td>
        <td><span class="chip chip--blue">${icon(modeIcon[iv.mode] || "video", 13)} ${iv.mode}</span></td>
        <td>${HS.statusBadge(iv.status)}</td>
        <td onclick="event.stopPropagation()">
          ${iv.status === "Completed"
            ? `<button class="btn btn--secondary btn--sm" data-nav="feedback" data-params='{"interviewId":"${iv.id}"}'>${icon("eye", 14)} View</button>`
            : `<div class="row gap-sm">
                <button class="btn btn--primary btn--sm" data-nav="feedback" data-params='{"interviewId":"${iv.id}"}'>${icon("edit", 14)} Feedback</button>
                <button class="btn btn--secondary btn--sm" data-act="reschedule" data-payload="${iv.id}" title="Reschedule">${icon("refresh", 14)}</button>
              </div>`}
        </td>
      </tr>`
      )
      .join("");

    const today = HS.interviews.filter((i) => i.status === "Scheduled").slice(0, 3).map(
      (iv) => `<div class="row" style="padding:11px 0;border-bottom:1px solid var(--border-soft);gap:12px">
        <div class="avatar avatar--sm" style="background:${iv.candidateColor}">${iv.candidateInitials}</div>
        <div style="flex:1;min-width:0"><div class="fw-600 text-sm">${iv.candidateName}</div><div class="text-xs text-faint">${iv.round} · ${iv.mode}</div></div>
        <div style="text-align:right"><div class="text-sm fw-600">${HS.fmtDate(iv.date)}</div><div class="text-xs text-faint">${iv.time} · ${iv.interviewer.split(" ")[0]}</div></div>
      </div>`
    ).join("");

    return `${HS.pageHead(
      "Interviews",
      `${HS.interviews.length} interviews · ${HS.interviews.filter((i) => i.status === "Scheduled").length} upcoming`,
      `<button class="btn btn--primary btn--sm" data-nav="ranking">${icon("calendarPlus", 16)} Schedule Interview</button>`
    )}

    <div class="grid grid-4 mb-3">
      <div class="stat"><div class="stat__icon accent-blue">${icon("calendar")}</div><div class="stat__value">${HS.interviews.length}</div><div class="stat__label">Total Interviews</div></div>
      <div class="stat"><div class="stat__icon accent-indigo">${icon("clock")}</div><div class="stat__value">${HS.interviews.filter((i) => i.status === "Scheduled").length}</div><div class="stat__label">Scheduled</div></div>
      <div class="stat"><div class="stat__icon accent-green">${icon("checkBadge")}</div><div class="stat__value">${HS.interviews.filter((i) => i.status === "Completed").length}</div><div class="stat__label">Completed</div></div>
      <div class="stat"><div class="stat__icon accent-amber">${icon("star")}</div><div class="stat__value">${Math.round(HS.interviews.filter((i) => i.overall).reduce((a, i) => a + i.overall, 0) / Math.max(1, HS.interviews.filter((i) => i.overall).length))}%</div><div class="stat__label">Avg. Score</div></div>
    </div>

    <div class="grid grid-3 mb-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><div class="card__title">All Interviews</div></div>
        <div class="table-wrap"><table class="table">
          <thead><tr><th colspan="2">Candidate</th><th>Position</th><th>Round</th><th>Schedule</th><th>Interviewer</th><th>Mode</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
      </div>
      <div class="card">
        <div class="card__head"><div class="card__title">Upcoming</div></div>
        <div class="card__body" style="padding:8px 20px">${today || `<div class="text-soft text-sm ta-center" style="padding:20px">No upcoming interviews.</div>`}</div>
      </div>
    </div>`;
  };

  /* ---------- Feedback ---------- */
  HS.pages.feedback = function (params) {
    const iv = HS.interviews.find((x) => x.id === (params && params.interviewId)) || HS.interviews[0];
    const c = HS.getCandidate(iv.candidateId);

    const criteria = [
      ["Technical / Role Knowledge", 4],
      ["Communication", 5],
      ["Problem Solving", 3],
      ["Confidence", 4],
      ["Culture Fit", 5],
    ];
    const stars = criteria
      .map(
        ([label, score]) => `<div class="field"><label>${label}</label>
        <div class="row gap-sm" style="gap:4px">
          ${[1, 2, 3, 4, 5].map((n) => `<span style="color:${n <= score ? "#f59e0b" : "#e2e8f0"};font-size:22px;cursor:pointer">★</span>`).join("")}
          <span class="text-soft text-sm" style="margin-left:8px">${score}/5</span>
        </div></div>`
      )
      .join("");

    const overallBar = `<div class="skill-row"><div class="skill-row__name">Overall Score</div><div class="skill-row__bar"><div class="bar bar--lg"><div class="bar__fill" style="width:82%;background:var(--green-600)"></div></div></div><div class="skill-row__pct" style="font-size:18px;color:var(--green-600)">82%</div></div>`;

    return `${HS.pageHead(
      "Interview Feedback",
      `Record structured feedback for ${iv.candidateName}.`,
      `<button class="btn btn--secondary btn--sm" data-nav="interviews">${icon("chevronLeft", 16)} Back</button>`
    )}
    ${HS.crumb([{ label: "Interviews", nav: "interviews" }, { label: "Feedback" }])}

    <div class="grid grid-3">
      <div style="grid-column:span 2" class="stack">
        <div class="card">
          <div class="card__head"><div class="card__title">Interview Details</div></div>
          <div class="card__body">
            <div class="profile-hero">
              <div class="avatar avatar--lg" style="background:${c.avatarColor}">${c.initials}</div>
              <div style="flex:1">
                <div class="fw-700" style="font-size:18px">${c.name}</div>
                <div class="text-soft text-sm">${iv.position}</div>
                <div class="row gap-sm mt-2 row--wrap">
                  <span class="chip chip--blue">${icon(modeIcon[iv.mode] || "video", 13)} ${iv.mode}</span>
                  <span class="chip">${icon("clock", 13)} ${HS.fmtDate(iv.date)} · ${iv.time}</span>
                  <span class="chip">${icon("layers", 13)} ${iv.round}</span>
                  <span class="chip">${icon("users", 13)} ${iv.interviewer}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card__head"><div class="card__title">Evaluation Rubric</div></div>
          <div class="card__body">
            ${stars}
            <hr class="divider" />
            ${overallBar}
          </div>
        </div>

        <div class="card">
          <div class="card__head"><div class="card__title">Recruiter Comments</div></div>
          <div class="card__body">
            <div class="field"><label>Detailed feedback</label><textarea class="textarea" rows="4" placeholder="Share your observations…">Strong communicator with solid recruitment fundamentals. Confident sourcing strategy and good stakeholder awareness. Would benefit from more exposure to niche technical hiring. Recommended to move forward.</textarea></div>
            <div class="field"><label>Decision</label>
              <div class="row gap-sm" style="gap:8px">
                ${["Strong Hire", "Hire", "Hold", "Reject"].map((d, i) => `
                  <label class="row gap-sm" style="padding:10px 16px;border:1px solid ${i === 0 ? "var(--green-600)" : "var(--slate-300)"};border-radius:10px;cursor:pointer;font-weight:600;font-size:13px;background:${i === 0 ? "var(--green-50)" : "#fff"};color:${i === 0 ? "var(--green-600)" : "var(--slate-600)"};flex:1;justify-content:center">
                    <input type="radio" name="decision" ${i === 0 ? "checked" : ""} style="accent-color:var(--green-600)" /> ${d}
                  </label>`).join("")}
              </div>
            </div>
            <div class="row between mt-3">
              <button class="btn btn--secondary">Save Draft</button>
              <button class="btn btn--primary" onclick="HS.toast('Feedback submitted for ${c.name}')">${icon("check", 16)} Submit Feedback</button>
            </div>
          </div>
        </div>
      </div>

      <div class="stack">
        <div class="card">
          <div class="card__head"><div class="card__title">Candidate Snapshot</div></div>
          <div class="card__body" style="text-align:center">
            <div class="avatar avatar--xl" style="background:${c.avatarColor};margin:0 auto 12px">${c.initials}</div>
            <div class="fw-700">${c.name}</div>
            <div class="text-soft text-sm mb-2">${c.jobTitle}</div>
            <div class="row" style="justify-content:center;margin-bottom:10px">${HS.scorePill(c.matchScore)}</div>
            <hr class="divider" />
            <div class="row between text-sm"><span class="text-soft">Experience</span><span class="fw-600">${c.experienceLabel}</span></div>
            <div class="row between text-sm mt-1"><span class="text-soft">Education</span><span class="fw-600">${c.education}</span></div>
            <div class="row between text-sm mt-1"><span class="text-soft">Source</span><span class="fw-600">${c.source}</span></div>
            <button class="btn btn--secondary btn--sm btn--block mt-3" data-act="why-score" data-payload="${c.id}">${icon("info", 15)} View AI Score</button>
          </div>
        </div>
        <div class="card">
          <div class="card__head"><div class="card__title">Quick Actions</div></div>
          <div class="card__body">
            <div class="stack" style="gap:9px">
              <button class="btn btn--green btn--block btn--sm" onclick="HS.toast('Offer initiated for ${c.name}')">${icon("thumbsUp", 15)} Initiate Offer</button>
              <button class="btn btn--primary btn--block btn--sm" data-act="schedule-interview" data-payload="${c.id}">${icon("calendarPlus", 15)} Next Round</button>
              <button class="btn btn--outline-red btn--block btn--sm" data-act="reject" data-payload="${c.id}">${icon("close", 15)} Reject</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  };
})();
