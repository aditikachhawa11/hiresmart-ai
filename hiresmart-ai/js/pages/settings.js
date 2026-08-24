/* Page: Settings */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;
  HS.pages = HS.pages || {};

  HS.settingsTab = HS.settingsTab || "ai";

  const TABS = [
    ["profile", "Profile", "settings"],
    ["company", "Company", "building"],
    ["ai", "AI Screening", "sparkles"],
    ["notifications", "Notifications", "bell"],
    ["privacy", "Privacy", "shield"],
    ["security", "Security", "lock"],
  ];

  function tabNav() {
    return `<div class="tabs">${TABS.map(([id, label, ic]) =>
      `<a class="tab ${HS.settingsTab === id ? "active" : ""}" onclick="HS.settingsTab='${id}';HS.render()">${icon(ic, 15)} ${label}</a>`
    ).join("")}</div>`;
  }

  function toggle(checked) {
    return `<span class="switch"><input type="checkbox" ${checked ? "checked" : ""}><span class="switch__slider"></span></span>`;
  }

  const VIEWS = {
    profile: () => `<div class="card"><div class="card__head"><div class="card__title">Recruiter Profile</div></div><div class="card__body">
      <div class="profile-hero mb-3"><div class="avatar avatar--xl" style="background:linear-gradient(135deg,var(--blue-500),var(--violet-600))">${HS.recruiter.initials}</div>
        <div><div class="fw-700" style="font-size:18px">${HS.recruiter.name}</div><div class="text-soft">${HS.recruiter.role}</div></div></div>
      <div class="field-row">
        <div class="field"><label>Full Name</label><input class="input" value="${HS.recruiter.name}" /></div>
        <div class="field"><label>Role</label><input class="input" value="${HS.recruiter.role}" /></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Work Email</label><input class="input" value="${HS.recruiter.email}" /></div>
        <div class="field"><label>Phone</label><input class="input" value="+91 98100 12345" /></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Location</label><input class="input" value="Gurgaon, Haryana" /></div>
        <div class="field"><label>Timezone</label><select class="select"><option>Asia/Kolkata (IST)</option><option>Asia/Dubai (GST)</option></select></div>
      </div>
      <button class="btn btn--primary" onclick="HS.toast('Profile saved')">${icon("check", 16)} Save Changes</button>
    </div></div>`,

    company: () => `<div class="card"><div class="card__head"><div class="card__title">Company</div></div><div class="card__body">
      <div class="field-row">
        <div class="field"><label>Company Name</label><input class="input" value="${HS.recruiter.company}" /></div>
        <div class="field"><label>Industry</label><select class="select"><option>Management Consulting</option><option>IT Services</option><option>Manufacturing</option></select></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Headquarters</label><input class="input" value="Gurgaon, Haryana" /></div>
        <div class="field"><label>Company Size</label><select class="select"><option>500–1000</option><option>1000–5000</option></select></div>
      </div>
      <div class="field"><label>About</label><textarea class="textarea">Northbridge Consulting is a leading management consulting firm with 800+ employees across India.</textarea></div>
      <button class="btn btn--primary" onclick="HS.toast('Company details saved')">${icon("check", 16)} Save Changes</button>
    </div></div>`,

    ai: () => `<div class="card"><div class="card__head"><div class="card__title">AI Screening Settings</div></div><div class="card__body">
      <div class="notice notice--success mb-3">${icon("shield", 16)}<div><b>Fair Hiring Notice:</b> HireSmart AI provides decision-support recommendations based on job-relevant information only. Recruiters remain responsible for final hiring decisions.</div></div>
      <div class="section-title">Thresholds</div>
      <div class="field"><label>Minimum match score to auto-shortlist: <b id="aiMinLbl">70%</b></label>
        <input type="range" min="40" max="95" value="70" oninput="document.getElementById('aiMinLbl').textContent=this.value+'%'" style="width:100%;accent-color:var(--blue-600)" /></div>
      <div class="field-row">
        <div class="field"><label>Flag as "Strong Match" at</label><input class="input" value="85%" /></div>
        <div class="field"><label>Flag as "Low Match" below</label><input class="input" value="55%" /></div>
      </div>
      <hr class="divider" />
      <div class="section-title">Scoring Weights</div>
      ${HS.SCORE_WEIGHTS.map((w) => `<div class="setting-row"><div><div class="setting-row__t">${w.label}</div><div class="setting-row__s">Relative importance in the match score</div></div>
        <div class="row gap-sm" style="width:220px"><input type="range" min="0" max="100" value="${w.weight * 100}" style="width:140px;accent-color:var(--blue-600)" /><span class="fw-700 text-sm" style="width:42px">${Math.round(w.weight * 100)}%</span></div></div>`).join("")}
      <hr class="divider" />
      <div class="section-title">Default Required Skills (global)</div>
      <div class="tag-input mb-3">${["Communication", "MS Office", "Relevant Degree"].map((s) => `<span class="chip chip-removable">${s}<button>×</button></span>`).join("")}<input placeholder="Add skill" /></div>
      <div class="section-title">Automation</div>
      <div class="setting-row"><div><div class="setting-row__t">Auto-screen new resumes</div><div class="setting-row__s">Run AI screening automatically when resumes are uploaded</div></div>${toggle(true)}</div>
      <div class="setting-row"><div><div class="setting-row__t">Explainable scores</div><div class="setting-row__s">Always show "Why this score?" breakdown</div></div>${toggle(true)}</div>
      <div class="setting-row"><div><div class="setting-row__t">Exclude low-confidence parses</div><div class="setting-row__s">Hide candidates where resume parsing confidence &lt; 70%</div></div>${toggle(false)}</div>
      <button class="btn btn--primary mt-2" onclick="HS.toast('AI settings saved')">${icon("check", 16)} Save Settings</button>
    </div></div>`,

    notifications: () => `<div class="card"><div class="card__head"><div class="card__title">Notification Settings</div></div><div class="card__body">
      <div class="section-title">Email</div>
      <div class="setting-row"><div><div class="setting-row__t">AI screening completed</div><div class="setting-row__s">When a batch finishes screening</div></div>${toggle(true)}</div>
      <div class="setting-row"><div><div class="setting-row__t">New applications</div><div class="setting-row__s">Daily digest of new applicants</div></div>${toggle(true)}</div>
      <div class="setting-row"><div><div class="setting-row__t">Interview reminders</div><div class="setting-row__s">1 hour before each interview</div></div>${toggle(true)}</div>
      <div class="section-title">In-app</div>
      <div class="setting-row"><div><div class="setting-row__t">Candidate status changes</div></div>${toggle(true)}</div>
      <div class="setting-row"><div><div class="setting-row__t">Feedback pending</div></div>${toggle(false)}</div>
    </div></div>`,

    privacy: () => `<div class="card"><div class="card__head"><div class="card__title">Privacy & Fair Hiring</div></div><div class="card__body">
      <div class="notice notice--success mb-3">${icon("shield", 16)}<div><b>Fair Hiring Notice:</b> HireSmart AI provides decision-support recommendations based on job-relevant information. Recruiters remain responsible for final hiring decisions.</div></div>
      <div class="section-title">Protected Characteristics — Never Used in Scoring</div>
      <div class="row row--wrap gap-sm mb-3">${["Gender", "Religion", "Caste", "Photograph", "Marital Status", "Age (protected)", "Disability", "National origin"].map((p) => `<span class="chip chip--red">${icon("close", 13)} ${p}</span>`).join("")}</div>
      <div class="setting-row"><div><div class="setting-row__t">Redact photos during screening</div><div class="setting-row__s">Hide candidate photos until recruiter review</div></div>${toggle(true)}</div>
      <div class="setting-row"><div><div class="setting-row__t">Blind screening mode</div><div class="setting-row__s">Hide names & use initials to reduce bias</div></div>${toggle(false)}</div>
      <div class="setting-row"><div><div class="setting-row__t">Audit log</div><div class="setting-row__s">Record every score override for compliance</div></div>${toggle(true)}</div>
    </div></div>`,

    security: () => `<div class="card"><div class="card__head"><div class="card__title">Security</div></div><div class="card__body">
      <div class="section-title">Password</div>
      <div class="field-row">
        <div class="field"><label>Current Password</label><input class="input" type="password" value="demo1234" /></div>
        <div class="field"><label>New Password</label><input class="input" type="password" placeholder="••••••••" /></div>
      </div>
      <div class="section-title">Two-Factor Authentication</div>
      <div class="setting-row"><div><div class="setting-row__t">Authenticator app</div><div class="setting-row__s">Require TOTP at sign-in</div></div>${toggle(true)}</div>
      <div class="section-title">Sessions</div>
      <div class="setting-row"><div><div class="setting-row__t">Active sessions</div><div class="setting-row__s">3 devices · last active 2m ago</div></div><button class="btn btn--secondary btn--sm">Manage</button></div>
      <button class="btn btn--primary mt-2" onclick="HS.toast('Security settings saved')">${icon("check", 16)} Save</button>
    </div></div>`,
  };

  HS.pages.settings = function () {
    return `${HS.pageHead("Settings", "Manage your account, company, AI screening and privacy.")}
    ${tabNav()}
    <div class="view mt-3" style="max-width:780px">${VIEWS[HS.settingsTab]()}</div>`;
  };
})();
