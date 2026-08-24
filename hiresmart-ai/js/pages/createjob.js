/* Page: Create Job + Generate JD modal */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  HS.pages = HS.pages || {};

  HS.pages.createjob = function () {
    return `${HS.pageHead(
      "Create Job Opening",
      "Define the role, requirements and screening criteria.",
      `<button class="btn btn--secondary btn--sm" data-nav="jobs">${icon("chevronLeft", 16)} Back</button>
       <button class="btn btn--ai btn--sm" data-act="generate-jd">${icon("sparkles", 16)} Generate JD with AI</button>`
    )}
    ${HS.crumb([{ label: "Jobs", nav: "jobs" }, { label: "Create Job" }])}

    <div class="grid grid-3">
      <div style="grid-column:span 2" class="stack">
        <div class="card">
          <div class="card__head"><div class="card__title">Basic Information</div></div>
          <div class="card__body">
            <div class="field"><label>Job Title</label><input class="input" placeholder="e.g. HR Recruiter" value="HR Recruiter" /></div>
            <div class="field-row">
              <div class="field"><label>Department</label>
                <select class="select"><option>Human Resources</option><option>Finance</option><option>Sales</option><option>Operations</option><option>Technology</option></select>
              </div>
              <div class="field"><label>Location</label><input class="input" value="Gurgaon" /></div>
            </div>
            <div class="field-row-3">
              <div class="field"><label>Employment Type</label><select class="select"><option>Full-time</option><option>Contract</option><option>Internship</option><option>Part-time</option></select></div>
              <div class="field"><label>Experience Required</label><input class="input" value="0–2 years" /></div>
              <div class="field"><label>Openings</label><input class="input" type="number" value="3" /></div>
            </div>
            <div class="field-row">
              <div class="field"><label>Education</label><select class="select"><option>Graduate</option><option>Postgraduate</option><option>B.Tech</option><option>Any</option></select></div>
              <div class="field"><label>Salary Range</label><input class="input" value="₹3.5 – 5.5 LPA" /></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card__head"><div class="card__title">Skills</div></div>
          <div class="card__body">
            <div class="field">
              <label>Required Skills</label>
              <div class="tag-input" id="reqSkills">
                <span class="chip chip-removable">Recruitment<button type="button" data-tag-rm>×</button></span>
                <span class="chip chip-removable">Candidate Sourcing<button type="button" data-tag-rm>×</button></span>
                <span class="chip chip-removable">Communication<button type="button" data-tag-rm>×</button></span>
                <span class="chip chip-removable">Excel<button type="button" data-tag-rm>×</button></span>
                <span class="chip chip-removable">HR Operations<button type="button" data-tag-rm>×</button></span>
                <input placeholder="Add skill + Enter" />
              </div>
            </div>
            <div class="field">
              <label>Preferred Skills</label>
              <div class="tag-input">
                <span class="chip chip-removable">ATS / HRMS<button type="button" data-tag-rm>×</button></span>
                <span class="chip chip-removable">Onboarding<button type="button" data-tag-rm>×</button></span>
                <input placeholder="Add preferred skill" />
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card__head"><div class="card__title">Job Description</div><button class="btn btn--ghost btn--sm" data-act="generate-jd">${icon("sparkles", 15)} AI Assist</button></div>
          <div class="card__body">
            <div class="field"><label>Job Description</label><textarea class="textarea" placeholder="Describe the role…" rows="4">We are looking for an enthusiastic HR Recruiter to join our talent acquisition team in Gurgaon. You will manage end-to-end recruitment and deliver a great candidate experience.</textarea></div>
            <div class="field"><label>Responsibilities</label><textarea class="textarea" rows="4">• Manage full-cycle recruitment across roles&#10;• Source candidates via LinkedIn, Naukri, Indeed&#10;• Screen resumes & conduct initial interviews&#10;• Coordinate interviews and maintain ATS</textarea></div>
            <div class="field"><label>Requirements</label><textarea class="textarea" rows="4">• Graduate; MBA/PG in HR is a plus&#10;• 0–2 years of recruitment experience&#10;• Strong written & verbal communication&#10;• Hands-on with MS Excel and an ATS/HRMS</textarea></div>
          </div>
        </div>

        <div class="row between">
          <button class="btn btn--ghost" data-nav="jobs">Cancel</button>
          <div class="row gap-sm">
            <button class="btn btn--secondary">Save as Draft</button>
            <button class="btn btn--primary" onclick="HS.toast('Job opening published &mdash; HR Recruiter (JOB-1050)')">Create Job</button>
          </div>
        </div>
      </div>

      <div class="stack">
        <div class="card">
          <div class="card__head"><div class="card__title">AI Screening Criteria</div></div>
          <div class="card__body">
            <div class="notice notice--info mb-3">${icon("info", 16)}<div>Configure how AI weights candidates. These weights power the match score.</div></div>
            <div class="field"><label>Minimum Match Score: <b id="minScoreLbl">65%</b></label>
              <input type="range" min="40" max="95" value="65" id="minScore" oninput="document.getElementById('minScoreLbl').textContent=this.value+'%'" style="width:100%;accent-color:var(--blue-600)" /></div>
            <div class="field"><label>Skills Weight</label><div class="skill-row"><div class="skill-row__bar"><div class="bar"><div class="bar__fill" style="width:70%;background:var(--blue-600)"></div></div></div><div class="skill-row__pct">35%</div></div></div>
            <div class="field"><label>Experience Weight</label><div class="skill-row"><div class="skill-row__bar"><div class="bar"><div class="bar__fill" style="width:40%;background:var(--violet-600)"></div></div></div><div class="skill-row__pct">20%</div></div></div>
            <div class="field"><label>Education Weight</label><div class="skill-row"><div class="skill-row__bar"><div class="bar"><div class="bar__fill" style="width:30%;background:var(--cyan-600)"></div></div></div><div class="skill-row__pct">15%</div></div></div>
          </div>
        </div>
        <div class="card">
          <div class="card__head"><div class="card__title">Preview</div></div>
          <div class="card__body">
            <div class="fw-700 mb-1">HR Recruiter</div>
            <div class="text-soft text-sm mb-2">Human Resources · Gurgaon · Full-time</div>
            <div class="row row--wrap gap-sm">${["Recruitment", "Candidate Sourcing", "Communication", "Excel", "HR Operations"].map((s) => `<span class="chip chip--blue">${s}</span>`).join("")}</div>
            <hr class="divider" />
            <div class="row between text-sm"><span class="text-soft">Salary</span><span class="fw-600">₹3.5 – 5.5 LPA</span></div>
            <div class="row between text-sm mt-1"><span class="text-soft">Openings</span><span class="fw-600">3</span></div>
          </div>
        </div>
      </div>
    </div>`;
  };

  HS.pages.createjobMount = function (root) {
    // tag-input add/remove
    root.querySelectorAll("[data-tag-rm]").forEach((b) =>
      b.addEventListener("click", (e) => e.target.closest(".chip").remove())
    );
    root.querySelectorAll(".tag-input").forEach((ti) => {
      const input = ti.querySelector("input");
      input &&
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter" && input.value.trim()) {
            e.preventDefault();
            const chip = document.createElement("span");
            chip.className = "chip chip-removable";
            chip.innerHTML = `${input.value.trim()}<button type="button" data-tag-rm>×</button>`;
            chip.querySelector("button").addEventListener("click", () => chip.remove());
            ti.insertBefore(chip, input);
            input.value = "";
          }
        });
    });
  };

  HS.openGenerateJD = function () {
    HS.modal({
      title: "Generate Job Description with AI",
      sub: "Describe the role in a few words and let AI draft a polished JD",
      body: `<div class="field"><label>Brief</label>
          <textarea class="textarea" id="jdBrief" placeholder="e.g. HR Recruiter for a consulting firm in Gurgaon, 0-2 years, handling IT and non-IT hiring">HR Recruiter for a management consulting firm in Gurgaon. 0-2 years experience. Will handle end-to-end recruitment across IT and non-IT roles.</textarea></div>
        <div class="field-row-3">
          <div class="field"><label>Tone</label><select class="select"><option>Professional</option><option>Friendly</option><option>Formal</option></select></div>
          <div class="field"><label>Length</label><select class="select"><option>Standard</option><option>Concise</option><option>Detailed</option></select></div>
          <div class="field"><label>Seniority</label><select class="select"><option>Entry</option><option>Mid</option><option>Senior</option></select></div>
        </div>
        <div class="notice notice--info">${icon("info", 16)}<div>Prototype: AI-generated content is simulated. Connect an LLM/NLP backend to enable real generation.</div></div>
        <div id="jdOut" style="display:none;margin-top:16px"></div>`,
      footer: `<button class="btn btn--secondary" data-close>Cancel</button>
        <button class="btn btn--ai" id="jdGen">${icon("sparkles", 16)} Generate</button>`,
      onMount: (ov) => {
        const gen = ov.querySelector("#jdGen");
        const out = ov.querySelector("#jdOut");
        gen.addEventListener("click", () => {
          gen.innerHTML = `<span class="spinner"></span> Generating…`;
          gen.disabled = true;
          setTimeout(() => {
            out.style.display = "block";
            out.innerHTML = `<div class="card"><div class="card__head"><div class="card__title">AI-Generated JD</div><span class="badge badge--green"><span class="bdot"></span>Generated</span></div>
              <div class="card__body">
                <div class="fw-700 mb-1">HR Recruiter</div>
                <p class="text-soft text-sm mb-3">Gurgaon · Full-time · 0–2 years · ₹3.5–5.5 LPA</p>
                <p id="jdDesc" class="text-sm mb-2" data-text="We are seeking a motivated HR Recruiter to drive full-cycle recruitment across IT and non-IT mandates for our consulting practice. You will partner with hiring managers, source top talent, and own the candidate experience end to end."></p>
                <div class="section-title">Key Responsibilities</div>
                <ul style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">
                  <li class="text-sm">• Manage end-to-end recruitment for 15+ open mandates</li>
                  <li class="text-sm">• Source candidates via LinkedIn, Naukri, Indeed and referrals</li>
                  <li class="text-sm">• Screen profiles and conduct initial telephonic interviews</li>
                  <li class="text-sm">• Coordinate interviews and maintain ATS hygiene</li>
                </ul>
                <div class="section-title">Requirements</div>
                <ul style="display:flex;flex-direction:column;gap:6px">
                  <li class="text-sm">• Graduate; MBA/PG in HR preferred</li>
                  <li class="text-sm">• 0–2 years in recruitment or talent acquisition</li>
                  <li class="text-sm">• Excellent communication and Excel skills</li>
                </ul>
              </div></div>
              <div class="row gap-sm mt-2" style="justify-content:flex-end">
                <button class="btn btn--secondary btn--sm" onclick="this.closest('#jdOut').style.display='none'">Discard</button>
                <button class="btn btn--primary btn--sm" onclick="HS.toast('JD applied to form')">Use This JD</button>
              </div>`;
            const descEl = out.querySelector("#jdDesc");
            if (descEl && HS.streamText) HS.streamText(descEl, descEl.getAttribute("data-text"), 9);
            gen.innerHTML = `${icon("sparkles", 16)} Regenerate`;
            gen.disabled = false;
          }, 1400);
        });
      },
    });
  };
})();
