/* Page: Jobs */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  HS.pages = HS.pages || {};

  function jobCard(j) {
    const cands = HS.jobCandidates(j.id);
    const stack = cands.slice(0, 4).map((c) => HS.avatar(c, "sm")).join("");
    return `<div class="job-card">
      <div class="job-card__top">
        <div>
          <div class="row gap-sm">
            <span class="t-num text-xs">${j.id}</span>
            ${HS.statusBadge(j.status)}
          </div>
          <div class="job-card__title mt-1">${j.title}</div>
          <div class="job-card__meta">
            <span class="m">${icon("building", 13)} ${j.department}</span>
            <span class="m">${icon("mapPin", 13)} ${j.location}</span>
            <span class="m">${icon("briefcase", 13)} ${j.experience}</span>
          </div>
        </div>
        <div style="text-align:right">
          <div class="fw-700" style="font-size:18px;color:var(--blue-600)">${cands.length}</div>
          <div class="text-xs text-faint">applicants</div>
        </div>
      </div>
      <div class="job-card__skills">${j.requiredSkills.slice(0, 4).map((s) => `<span class="chip chip--blue">${s}</span>`).join("")}</div>
      <div class="job-card__foot">
        <div class="row">
          <div class="applicant-stack">${stack}</div>
          ${cands.length > 4 ? `<span class="applicant-count">+${cands.length - 4} more</span>` : `<span class="applicant-count">${cands.length} applied</span>`}
        </div>
        <span class="text-xs text-faint">${j.salaryRange}</span>
      </div>
      <div class="row gap-sm mt-3">
        <button class="btn btn--primary btn--sm" data-act="screen-job" data-payload="${j.id}" style="flex:1">${icon("scan", 15)} Screen Candidates</button>
        <button class="btn btn--secondary btn--sm" data-nav="createjob" title="Edit">${icon("edit", 15)}</button>
        <button class="btn btn--secondary btn--sm" data-nav="jobdetail" data-params='{"jobId":"${j.id}"}' title="View">${icon("eye", 15)}</button>
      </div>
    </div>`;
  }

  HS.pages.jobs = function () {
    const activeCount = HS.JOBS.filter((j) => j.status === "Active").length;
    const totalApplicants = HS.candidates.length;
    const draftCount = HS.JOBS.filter((j) => j.status === "Draft").length;

    const cards = HS.JOBS.map(jobCard).join("");

    return `${HS.pageHead(
      "Jobs",
      `${HS.JOBS.length} openings · ${activeCount} active · ${totalApplicants} total applicants`,
      `<div class="filter-bar">
        <div class="search-mini">${icon("search", 15)}<input placeholder="Search jobs…" /></div>
        <select class="select"><option>All Departments</option><option>Human Resources</option><option>Finance</option><option>Sales</option><option>Operations</option><option>Technology</option></select>
        <select class="select"><option>All Status</option><option>Active</option><option>Draft</option><option>Closed</option></select>
        <button class="btn btn--primary btn--sm" data-act="create-job">${icon("plus", 16)} Create Job</button>
      </div>`
    )}

    <div class="grid grid-3 mb-3">
      <div class="stat"><div class="stat__icon accent-blue">${icon("briefcase")}</div><div class="stat__value">${HS.JOBS.length}</div><div class="stat__label">Total Jobs</div></div>
      <div class="stat"><div class="stat__icon accent-green">${icon("checkBadge")}</div><div class="stat__value">${activeCount}</div><div class="stat__label">Active Openings</div></div>
      <div class="stat"><div class="stat__icon accent-violet">${icon("users")}</div><div class="stat__value">${totalApplicants}</div><div class="stat__label">Total Applicants</div></div>
    </div>

    <div class="job-grid">${cards}</div>`;
  };

  /* ---------- Job detail ---------- */
  HS.pages.jobdetail = function (params) {
    const j = HS.getJob(params.jobId);
    if (!j) return HS.pages.jobs();
    const cands = HS.jobCandidates(j.id);
    const table = cands.slice(0, 8).map((c) => `<tr class="clickable" data-nav="profile" data-params='{"candidateId":"${c.id}"}'>
      <td>${HS.avatar(c, "sm")}</td><td><div class="fw-600">${c.name}</div><div class="text-xs text-faint">${c.email}</div></td>
      <td>${HS.scorePill(c.matchScore)}</td><td>${c.experienceLabel}</td><td>${HS.statusBadge(HS.candidateStatus(c))}</td>
    </tr>`).join("");

    return `${HS.pageHead(
      j.title,
      `${j.id} · ${j.department} · ${j.location}`,
      `<button class="btn btn--secondary btn--sm" data-nav="createjob">${icon("edit", 15)} Edit</button>
       <button class="btn btn--primary btn--sm" data-act="screen-job" data-payload="${j.id}">${icon("scan", 15)} Screen Candidates</button>`
    )}
    ${HS.crumb([{ label: "Jobs", nav: "jobs" }, { label: j.title }])}
    <div class="grid grid-3 mb-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><div class="card__title">Job Description</div>${HS.statusBadge(j.status)}</div>
        <div class="card__body">
          <p class="text-soft mb-3">${j.description}</p>
          <div class="section-title">Responsibilities</div>
          <ul style="display:flex;flex-direction:column;gap:8px">${j.responsibilities.map((r) => `<li class="row" style="gap:9px;align-items:flex-start"><span style="color:var(--blue-600);margin-top:2px">${icon("chevronRight", 14)}</span><span class="text-sm">${r}</span></li>`).join("")}</ul>
          <div class="section-title mt-3">Requirements</div>
          <ul style="display:flex;flex-direction:column;gap:8px">${j.requirements.map((r) => `<li class="row" style="gap:9px;align-items:flex-start"><span style="color:var(--green-600);margin-top:1px">${icon("check", 15)}</span><span class="text-sm">${r}</span></li>`).join("")}</ul>
        </div>
      </div>
      <div class="stack">
        <div class="card"><div class="card__head"><div class="card__title">Details</div></div><div class="card__body">
          <div class="setting-row"><div class="text-soft text-sm">Department</div><div class="fw-600">${j.department}</div></div>
          <div class="setting-row"><div class="text-soft text-sm">Location</div><div class="fw-600">${j.location}</div></div>
          <div class="setting-row"><div class="text-soft text-sm">Employment</div><div class="fw-600">${j.employmentType}</div></div>
          <div class="setting-row"><div class="text-soft text-sm">Experience</div><div class="fw-600">${j.experience}</div></div>
          <div class="setting-row"><div class="text-soft text-sm">Openings</div><div class="fw-600">${j.openings}</div></div>
          <div class="setting-row"><div class="text-soft text-sm">Salary</div><div class="fw-600">${j.salaryRange}</div></div>
        </div></div>
        <div class="card"><div class="card__head"><div class="card__title">Skills</div></div><div class="card__body">
          <div class="section-title" style="margin-bottom:8px">Required</div>
          <div class="row row--wrap gap-sm">${j.requiredSkills.map((s) => `<span class="chip chip--blue">${s}</span>`).join("")}</div>
          <div class="section-title mt-3" style="margin-bottom:8px">Preferred</div>
          <div class="row row--wrap gap-sm">${j.preferredSkills.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
        </div></div>
      </div>
    </div>
    <div class="card">
      <div class="card__head"><div class="card__title">Applicants <span class="tab__count">${cands.length}</span></div>
        <button class="btn btn--secondary btn--sm" data-act="screen-job" data-payload="${j.id}">${icon("scan", 15)} Screen with AI</button></div>
      <div class="table-wrap"><table class="table"><thead><tr><th>Candidate</th><th>Match</th><th>Experience</th><th>Status</th></tr></thead>
        <tbody>${table}</tbody></table></div>
    </div>`;
  };
})();
