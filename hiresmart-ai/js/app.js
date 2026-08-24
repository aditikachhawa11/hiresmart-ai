/* =====================================================================
   HireSmart AI — App bootstrap & router
   ===================================================================== */
(function () {
  "use strict";
  const HS = (window.HS = window.HS || {});

  HS.render = function () {
    const root = document.getElementById("app");
    const route = HS.state.route.name;

    // background + theme are global
    if (HS.injectMesh) HS.injectMesh();
    if (HS.theme) HS.theme.init();

    // Not authed → login screen
    if (!HS.state.authed) {
      root.innerHTML = HS.pages.login();
      HS.pages.loginMount && HS.pages.loginMount(root);
      if (HS.afterRender) HS.afterRender(root);
      return;
    }

    // Authed app shell
    const pageFn = HS.pages[route] || HS.pages.dashboard;
    let content;
    try {
      content = pageFn(HS.state.route.params);
    } catch (e) {
      console.error("Render error:", e);
      content = `<div class="page"><div class="card"><div class="card__body">Unable to load view: ${e.message}</div></div></div>`;
    }

    root.innerHTML = `
      <div class="app">
        ${HS.renderSidebar()}
        ${HS.state.sidebarOpen ? `<div class="sidebar-backdrop" onclick="HS.state.sidebarOpen=false;HS.render()"></div>` : ""}
        <div class="main">
          ${HS.renderTopbar()}
          <div class="page view">${content}</div>
        </div>
      </div>`;

    // mount hooks
    const mountName = route + "Mount";
    if (HS.pages[mountName]) HS.pages[mountName](root);

    // advanced: count-up, 3D tilt, etc.
    if (HS.afterRender) HS.afterRender(root);

    // mark active nav
    const navMap = { jobdetail: "jobs", upload: "screening", ranking: "screening", profile: "candidates", feedback: "interviews", createjob: "jobs" };
    const activeNav = navMap[route] || route;
    root.querySelectorAll(".nav__item").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-nav") === activeNav);
    });
  };

  function boot() {
    HS.state.authed = false;
    HS.state.route = { name: "login", params: {} };
    HS.render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
