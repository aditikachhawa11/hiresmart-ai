/* Pages: Candidates list + Resume Upload + AI Screening */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  const charts = HS.charts;
  HS.pages = HS.pages || {};

  /* ---------- Candidates list ---------- */
  HS.pages.candidates = function () {
    const rows = HS.candidates
      .map(
        (c) => `<tr class="clickable" data-nav="profile" data-params='{"candidateId":"${c.id}"}'>
        <td>${HS.avatar(c, "sm")}</td>
        <td><div class="fw-600">${c.name}</div><div class="text-xs text-faint">${c.email}</div></td>
        <td><div class="text-sm fw-600">${c.jobTitle}</div><div class="text-xs text-faint">${c.location}</div></td>
        <td>${HS.scorePill(c.matchScore)}</td>
        <td class="text-sm">${c.experienceLabel}</td>
        <td><span class="chip chip--blue">${c.source}</span></td>
        <td>${HS.statusBadge(HS.candidateStatus(c))}</td>
      </tr>`
      )
      .join("");

    return `${HS.pageHead(
      "Candidates",
      `${HS.candidates.length} candidates across ${HS.JOBS.length} openings`,
      `<div class="filter-bar">
        <div class="search-mini">${icon("search", 15)}<input placeholder="Search candidates…" /></div>
        <select class="select"><option>All Jobs</option>${HS.JOBS.map((j) => `<option>${j.title}</option>`).join("")}</select>
        <select class="select"><option>All Status</option><option>Shortlisted</option><option>Interview</option><option>Screened</option><option>New</option><option>Rejected</option></select>
        <button class="btn btn--primary btn--sm" data-nav="upload">${icon("upload", 16)} Upload Resumes</button>
      </div>`
    )}
    <div class="card">
      <div class="table-wrap"><table class="table">
        <thead><tr><th>Candidate</th><th>Email</th><th>Role / Location</th><th>Match</th><th>Experience</th><th>Source</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
    </div>`;
  };

  /* ---------- Resume Upload ---------- */
  HS.pages.upload = function (params) {
    const jobId = (params && params.jobId) || HS.state.selectedJobId;
    HS.state.selectedJobId = jobId;
    const job = HS.getJob(jobId);
    const jobSel = HS.JOBS.map((j) => `<option value="${j.id}" ${j.id === jobId ? "selected" : ""}>${j.title} — ${j.location}</option>`).join("");

    // sample uploaded files
    const sample = [
      ["Priya_Sharma.pdf", "Priya Sharma", "pdf", "Processed"],
      ["Rahul_Verma.pdf", "Rahul Verma", "pdf", "Processed"],
      ["Neha_Singh.pdf", "Neha Singh", "pdf", "Processed"],
      ["Aman_Gupta.docx", "Aman Gupta", "doc", "Processed"],
      ["Riya_Mehta.pdf", "Riya Mehta", "pdf", "Processing"],
      ["Sneha_Patel.pdf", "Sneha Patel", "pdf", "Processed"],
    ];
    const list = sample
      .map(
        (s) => `<div class="upload-row">
        <div class="file-ic file-ic--${s[2]}">${icon("file")}</div>
        <div style="flex:1;min-width:0">
          <div class="fw-600 text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s[0]}</div>
          <div class="text-xs text-faint">${s[1]} · uploaded just now</div>
        </div>
        ${s[3] === "Processing"
          ? `<span class="badge badge--amber"><span class="spinner" style="width:11px;height:11px;border-width:1.5px"></span> Processing</span>`
          : `<span class="badge badge--green"><span class="bdot"></span> Processed</span>`}
        <button class="icon-btn">${icon("more")}</button>
      </div>`
      )
      .join("");

    return `${HS.pageHead(
      "Upload Resumes",
      "Drag & drop candidate resumes (PDF or DOCX). AI will parse skills, experience and education.",
      `<button class="btn btn--secondary btn--sm" data-nav="jobs">${icon("chevronLeft", 16)} Back</button>`
    )}
    ${HS.crumb([{ label: "Jobs", nav: "jobs" }, { label: "Upload Resumes" }])}

    <div class="grid grid-3">
      <div style="grid-column:span 2" class="stack">
        <div class="card">
          <div class="card__head"><div class="card__title">Select Job</div></div>
          <div class="card__body">
            <select class="select" onchange="HS.state.selectedJobId=this.value;HS.navigate('upload',{jobId:this.value})">${jobSel}</select>
            ${job ? `<div class="row gap-sm mt-2">${job.requiredSkills.slice(0, 5).map((s) => `<span class="chip chip--blue">${s}</span>`).join("")}</div>` : ""}
          </div>
        </div>

        <div class="card">
          <div class="card__head"><div class="card__title">Upload Zone</div><span class="badge badge--blue">PDF · DOCX · max 10MB each</span></div>
          <div class="card__body">
            <div class="dropzone" id="dropzone" onclick="document.getElementById('fileInput').click()">
              <div class="dropzone__ic">${icon("upload", 28)}</div>
              <div class="fw-700" style="font-size:16px">Drag & drop resumes here</div>
              <div class="text-soft text-sm mt-1">or click to browse · supports multiple files</div>
              <button class="btn btn--primary mt-3" type="button">Browse Files</button>
              <input type="file" id="fileInput" multiple accept=".pdf,.docx" style="display:none" />
            </div>
            <div id="newFiles" class="stack mt-3"></div>
          </div>
        </div>

        <div class="card">
          <div class="card__head"><div class="card__title">Recently Uploaded <span class="tab__count">${sample.length}</span></div></div>
          <div class="card__body"><div class="stack">${list}</div></div>
        </div>
      </div>

      <div class="stack">
        <div class="card">
          <div class="card__head"><div class="card__title">Upload Summary</div></div>
          <div class="card__body">
            <div class="row between mb-2"><span class="text-soft text-sm">Resumes uploaded</span><span class="fw-700">15</span></div>
            <div class="row between mb-2"><span class="text-soft text-sm">Processed</span><span class="fw-700" style="color:var(--green-600)">14</span></div>
            <div class="row between mb-2"><span class="text-soft text-sm">Processing</span><span class="fw-700" style="color:var(--amber-500)">1</span></div>
            <div class="row between mb-2"><span class="text-soft text-sm">Failed</span><span class="fw-700">0</span></div>
            <hr class="divider" />
            <button class="btn btn--ai btn--block btn--lg" data-act="start-screening">${icon("sparkles", 17)} Start AI Screening</button>
          </div>
        </div>
        <div class="card">
          <div class="card__head"><div class="card__title">How AI Screening Works</div></div>
          <div class="card__body">
            <div class="timeline">
              <div class="timeline__item"><div class="timeline__dot"></div><div class="fw-600 text-sm">Parse Resume</div><div class="text-xs text-soft">Extract skills, experience & education</div></div>
              <div class="timeline__item"><div class="timeline__dot"></div><div class="fw-600 text-sm">Match Against JD</div><div class="text-xs text-soft">Semantic + keyword similarity</div></div>
              <div class="timeline__item"><div class="timeline__dot"></div><div class="fw-600 text-sm">Score & Rank</div><div class="text-xs text-soft">Explainable weighted scoring</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  };

  HS.pages.uploadMount = function (root) {
    const dz = root.querySelector("#dropzone");
    const input = root.querySelector("#fileInput");
    const out = root.querySelector("#newFiles");
    ["dragenter", "dragover"].forEach((ev) =>
      dz.addEventListener(ev, (e) => {
        e.preventDefault();
        dz.classList.add("drag");
      })
    );
    ["dragleave", "drop"].forEach((ev) =>
      dz.addEventListener(ev, (e) => {
        e.preventDefault();
        dz.classList.remove("drag");
      })
    );
    const addFiles = (files) => {
      Array.from(files).forEach((f) => {
        const ext = f.name.split(".").pop().toLowerCase();
        const wrap = document.createElement("div");
        wrap.className = "upload-row";
        wrap.innerHTML = `<div class="file-ic file-ic--${ext === "docx" || ext === "doc" ? "doc" : "pdf"}">${icon("file")}</div>
          <div style="flex:1;min-width:0"><div class="fw-600 text-sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.name}</div>
          <div class="text-xs text-faint">${(f.size / 1024).toFixed(0)} KB · uploading…</div></div>
          <span class="badge badge--amber"><span class="spinner" style="width:11px;height:11px;border-width:1.5px"></span> Processing</span>`;
        out.appendChild(wrap);
        setTimeout(() => {
          wrap.querySelector(".badge").className = "badge badge--green";
          wrap.querySelector(".badge").innerHTML = `<span class="bdot"></span> Processed`;
          wrap.querySelector(".text-faint").textContent = "parsed successfully";
        }, 1600);
      });
    };
    dz.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));
    input.addEventListener("change", (e) => addFiles(e.target.files));
  };

  /* ---------- AI Screening page ---------- */
  HS.pages.screening = function () {
    const job = HS.getJob(HS.state.selectedJobId) || HS.JOBS[0];
    const cands = HS.jobCandidates(job.id);
    const processed = cands.length;

    const weights = HS.SCORE_WEIGHTS.map(
      (w) => `<div class="skill-row mb-2">
        <div class="skill-row__name">${w.label}</div>
        <div class="skill-row__bar"><div class="bar"><div class="bar__fill" style="width:${w.weight * 100}%;background:var(--blue-600)"></div></div></div>
        <div class="skill-row__pct">${Math.round(w.weight * 100)}%</div>
      </div>`
    ).join("");

    const ring = charts.gauge(100, { label: "Done", size: 130, font: 26 });

    return `${HS.pageHead(
      "AI Resume Screening",
      "Resumes are parsed, matched against the job description and ranked with explainable scoring.",
      `<button class="btn btn--secondary btn--sm" data-nav="upload">${icon("upload", 16)} Add More</button>
       <button class="btn btn--primary btn--sm" data-act="view-rankings">${icon("layers", 16)} View Rankings</button>`
    )}
    ${HS.crumb([{ label: "Jobs", nav: "jobs" }, { label: "Resume Screening" }])}

    <div class="card mb-3" style="background:linear-gradient(110deg,#13213d,#1c2c4d);color:#fff;border:none">
      <div class="card__body" style="display:flex;gap:24px;align-items:center;flex-wrap:wrap">
        <div style="flex:1;min-width:240px">
          <div class="row gap-sm mb-1"><span class="badge badge--blue" style="background:rgba(59,130,246,.25);color:#bfdbfe"><span class="bdot" style="background:#60a5fa"></span>Selected Job</span></div>
          <div class="fw-700" style="font-size:20px">${job.title} — ${job.location}</div>
          <div style="color:#aab6d4;font-size:13px;margin-top:3px">${job.id} · ${job.department} · ${job.experience}</div>
        </div>
        <div style="display:flex;gap:30px">
          <div style="text-align:center"><div style="font-size:26px;font-weight:800">${processed}</div><div style="color:#8b97b6;font-size:11.5px">Uploaded</div></div>
          <div style="text-align:center"><div style="font-size:26px;font-weight:800">${processed}</div><div style="color:#8b97b6;font-size:11.5px">Processed</div></div>
          <div style="text-align:center"><div style="font-size:26px;font-weight:800">${processed}</div><div style="color:#8b97b6;font-size:11.5px">Analyzed</div></div>
        </div>
      </div>
    </div>

    <div class="grid grid-3 mb-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><div class="card__title">Job Requirements (Matching Criteria)</div></div>
        <div class="card__body">
          <div class="field-row">
            <div>
              <div class="section-title">Required Skills</div>
              <div class="row row--wrap gap-sm">${job.requiredSkills.map((s) => `<span class="chip chip--blue">${s}</span>`).join("")}</div>
              <div class="section-title mt-3">Preferred Skills</div>
              <div class="row row--wrap gap-sm">${job.preferredSkills.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
            </div>
            <div>
              <div class="section-title">Education</div>
              <div class="row gap-sm mb-3">${icon("grad", 16)}<span class="fw-600">${job.educationReq}</span></div>
              <div class="section-title">Experience</div>
              <div class="row gap-sm mb-3">${icon("clock", 16)}<span class="fw-600">${job.experience}</span></div>
              <div class="section-title">Openings</div>
              <div class="row gap-sm">${icon("users", 16)}<span class="fw-600">${job.openings} positions</span></div>
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card__head"><div class="card__title">Screening Weights</div></div>
        <div class="card__body">${weights}
          <div class="notice notice--neutral mt-2">${icon("scale", 15)}<div class="text-xs">Weights are configurable in <b>Settings → AI Screening</b>.</div></div>
        </div>
      </div>
    </div>

    <div class="grid grid-3">
      <div class="card" style="grid-column:span 2">
        <div class="card__head"><div class="card__title">Screening Progress</div></div>
        <div class="card__body" style="display:flex;align-items:center;gap:24px;flex-wrap:wrap">
          <div>${ring}</div>
          <div style="flex:1;min-width:220px">
            <div class="row gap-sm mb-2">${icon("checkBadge", 18)}<span class="fw-700">All ${processed} resumes analyzed</span></div>
            <p class="text-soft text-sm mb-3">AI parsed skills, computed semantic similarity with the JD, and ranked each candidate. ${Math.round(processed * 0.34)} candidates crossed the 70% match threshold.</p>
            <button class="btn btn--ai btn--lg" data-act="view-rankings">${icon("layers", 17)} View Candidate Rankings</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card__head"><div class="card__title">Quick Insights</div></div>
        <div class="card__body">
          <div class="row between mb-2"><span class="text-soft text-sm">Strong matches (≥85%)</span><span class="fw-700" style="color:var(--green-600)">${cands.filter((c) => c.matchScore >= 85).length}</span></div>
          <div class="row between mb-2"><span class="text-soft text-sm">Moderate (65–84%)</span><span class="fw-700" style="color:var(--amber-500)">${cands.filter((c) => c.matchScore >= 65 && c.matchScore < 85).length}</span></div>
          <div class="row between mb-2"><span class="text-soft text-sm">Low (&lt;65%)</span><span class="fw-700" style="color:var(--red-600)">${cands.filter((c) => c.matchScore < 65).length}</span></div>
          <hr class="divider" />
          <div class="row between"><span class="text-soft text-sm">Avg. match score</span><span class="fw-700">${Math.round(cands.reduce((a, c) => a + c.matchScore, 0) / (processed || 1))}%</span></div>
        </div>
      </div>
    </div>`;
  };

  /* ---------- Start screening flow ---------- */
  HS.openStartScreening = function () {
    HS.modal({
      title: "Start AI Screening",
      sub: "Review the job and launch AI analysis on uploaded resumes",
      body: `<div class="field"><label>Screen for Job</label>
          <select class="select" id="scrJob">${HS.JOBS.map((j) => `<option value="${j.id}" ${j.id === HS.state.selectedJobId ? "selected" : ""}>${j.title} — ${j.location}</option>`).join("")}</select></div>
        <div class="field"><label>Screening Mode</label>
          <select class="select"><option>Standard (recommended)</option><option>Strict (high threshold)</option><option>Broad (more candidates)</option></select></div>
        <div class="field"><label>Minimum match score to include</label><input class="input" type="number" value="50" /></div>
        <div class="notice notice--info">${icon("info", 16)}<div>Estimated time: ~12 seconds for 15 resumes. You'll get explainable scores for every candidate.</div></div>`,
      footer: `<button class="btn btn--secondary" data-close>Cancel</button>
        <button class="btn btn--ai" id="scrGo">${icon("sparkles", 16)} Run AI Screening</button>`,
      onMount: (ov, close) => {
        ov.querySelector("#scrJob").addEventListener("change", (e) => (HS.state.selectedJobId = e.target.value));
        ov.querySelector("#scrGo").addEventListener("click", () => {
          close();
          HS.navigate("screening");
        });
      },
    });
  };
})();
