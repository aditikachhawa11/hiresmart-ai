/* Page: Login */
(function () {
  const HS = (window.HS = window.HS || {});
  const icon = HS.icon;

  HS.pages = HS.pages || {};
  HS.pages.login = function () {
    return `<div class="login-wrap">
      <aside class="login-aside">
        <div class="float-scene">
          <span class="glow-orb g1"></span><span class="glow-orb g2"></span>
          <span class="shape s1"></span><span class="shape s2"></span><span class="shape s3"></span><span class="shape s4"></span>
        </div>
        <div class="login-aside__brand">
          <div class="brand__mark">${icon("sparkles", 22)}</div>
          <div>
            <div class="brand__name">HireSmart AI</div>
            <div class="brand__sub">AI-Powered Recruitment Platform</div>
          </div>
        </div>
        <div class="login-aside__hero">
          <h1>Hire <span class="gradient-text">smarter</span>.<br>Screen <span class="gradient-text">faster</span>.<br>Decide fairly.</h1>
          <p>The modern ATS with AI-assisted resume screening, explainable candidate ranking, and end-to-end hiring workflows built for talent acquisition teams.</p>
          <div class="login-aside__features">
            <div class="laf"><div class="laf__ic">${icon("scan")}</div><div><div class="laf__t">AI Resume Screening</div><div class="laf__s">Rank 50 resumes against any JD in seconds</div></div></div>
            <div class="laf"><div class="laf__ic">${icon("layers")}</div><div><div class="laf__t">Explainable Matching</div><div class="laf__s">See exactly why each candidate scored</div></div></div>
            <div class="laf"><div class="laf__ic">${icon("shield")}</div><div><div class="laf__t">Fair Hiring</div><div class="laf__s">Job-relevant criteria only — no bias</div></div></div>
          </div>
        </div>
        <div class="login-aside__foot">© 2026 Northbridge Consulting · SOC 2 Type II · GDPR & DPDP Act compliant</div>
      </aside>

      <main class="login-main">
        <div class="login-card">
          <div class="brand" style="display:flex;align-items:center;gap:10px;margin-bottom:22px">
            <div class="brand__mark" style="width:38px;height:38px;border-radius:11px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--blue-500),var(--violet-600))">${icon("sparkles", 20)}</div>
            <div class="brand__name" style="font-weight:700;font-size:16px">HireSmart AI</div>
          </div>
          <h2>Welcome back 👋</h2>
          <p class="sub">Sign in to your recruitment workspace</p>

          <div class="demo-creds">
            <div style="display:flex;align-items:center;gap:7px;font-weight:700;margin-bottom:4px">${icon("info", 15)} Demo Credentials</div>
            Email: <b>aditi.singh@northbridge.in</b><br>Password: <b>demo1234</b>
          </div>

          <form style="margin-top:20px" data-act="demo-login">
            <div class="field">
              <label>Work Email</label>
              <input class="input" type="email" value="aditi.singh@northbridge.in" placeholder="you@company.com" />
            </div>
            <div class="field">
              <label>Password</label>
              <div class="input-affix">
                <input class="input" type="password" id="loginPass" value="demo1234" placeholder="••••••••" />
                <button type="button" id="togglePass">${icon("eye", 16)}</button>
              </div>
            </div>
            <div class="row between" style="margin-bottom:18px">
              <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--slate-600);font-weight:500;cursor:pointer">
                <span class="switch"><input type="checkbox" checked><span class="switch__slider"></span></span>
                Remember me
              </label>
              <a style="font-size:13px;color:var(--blue-600);font-weight:600;cursor:pointer">Forgot password?</a>
            </div>
            <button type="submit" class="btn btn--primary btn--block btn--lg">${icon("lock", 17)} Sign In</button>
          </form>

          <div style="text-align:center;margin:18px 0;color:var(--text-faint);font-size:12px;position:relative">
            <span style="background:var(--bg);padding:0 12px;position:relative;z-index:1">or</span>
            <hr style="position:absolute;top:50%;left:0;right:0;border:none;border-top:1px solid var(--border);margin:0">
          </div>

          <button class="btn btn--ai btn--block btn--lg" data-act="demo-login">${icon("rocket", 17)} Continue with Demo Login</button>

          <p style="text-align:center;margin-top:20px;font-size:12.5px;color:var(--text-soft)">
            Don't have an account? <a style="color:var(--blue-600);font-weight:600;cursor:pointer">Request access</a>
          </p>
        </div>
      </main>
    </div>`;
  };

  HS.pages.loginMount = function (root) {
    const toggle = root.querySelector("#togglePass");
    toggle &&
      toggle.addEventListener("click", () => {
        const inp = root.querySelector("#loginPass");
        inp.type = inp.type === "password" ? "text" : "password";
      });
  };
})();
