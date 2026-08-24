# HireSmart AI 🎯

> **AI-Powered Recruitment & Resume Screening Platform** — a premium, modern HR SaaS / ATS prototype with a 3D glassmorphism UI.

HireSmart AI lets recruiters create job openings, upload candidate resumes, screen candidates with **AI-assisted explainable matching**, rank applicants, shortlist, schedule interviews, and track recruitment analytics — all in a polished enterprise-grade interface.

---

## ✨ Features

**Modern 3D Design**
- Glassmorphism (frosted cards, sidebar, topbar) with layered depth shadows
- Animated mesh background with drifting color orbs
- Mouse-tracked **3D card tilt** with cursor-following glow
- 3D floating shapes on the login hero + gradient text
- Full **dark / light mode** (remembered across visits)

**Advanced UX**
- ⌘K / Ctrl+K **Command Palette** (fuzzy search across pages, jobs, candidates)
- **Animated count-up** statistics
- **AI text streaming** (JD generation types out like a real LLM)
- Confetti celebrations, staggered entrance animations, shimmer loaders
- Interactive charts (donut, line, bars, funnel, gauge) — zero dependencies

**Recruitment workflow**
- Dashboard, Jobs, Create-Job (with "Generate JD with AI"), Resume Upload (drag & drop)
- **AI Resume Screening** → **Candidate Ranking** (filters + sorting)
- **Candidate Profile** with **"Why this score?"** explainability — a weighted 6-factor breakdown that mathematically sums to the total score
- Interview management, structured feedback rubric, recruitment analytics
- **Ethical / Fair-Hiring design** — scoring uses only job-relevant criteria (never gender, religion, caste, photo, marital status, etc.)

---

## 🚀 Run locally

No build step. Any static file server works:

```bash
# Option A — Python (already installed on most systems)
python3 -m http.server 8000

# Option B — Node
npx serve .
```

Then open <http://localhost:8000>.

> Use the **Demo Login** button (or credentials shown on the login screen).

---

## 🌐 Deploy to GitHub Pages

The app is 100% static and uses only **relative paths**, so it works under any subpath (`username.github.io/<repo>/`).

### Steps
1. **Create a repository** on GitHub (e.g. `hiresmart-ai`). Don't initialize it with a README.
2. **Push this folder** to the repo from your terminal:
   ```bash
   git init
   git add .
   git commit -m "HireSmart AI — initial release"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/hiresmart-ai.git
   git push -u origin main
   ```
3. **Enable Pages** — in the repo go to **Settings → Pages**:
   - **Source: GitHub Actions** (recommended — auto-deploys on every push using the included `.github/workflows/deploy.yml`)
   - *…or* **Source: Deploy from a branch** → `main` / `(root)` (no workflow needed)
4. Wait ~1 minute. Your site is live at **`https://<YOUR_USERNAME>.github.io/hiresmart-ai/`** 🎉

> A `.nojekyll` file is included so GitHub serves the files exactly as-is.

---

## 🗂 Project structure

```
hiresmart/
├── index.html              # App shell & script loader
├── css/
│   └── styles.css          # Full design system (3D glass, dark mode, etc.)
└── js/
    ├── data.js             # All mock data (jobs, candidates, interviews, analytics)
    ├── icons.js            # Inline SVG icon set
    ├── charts.js           # Dependency-free SVG charts
    ├── ui.js               # App shell, sidebar, topbar, modals, actions
    ├── advanced.js         # Command palette, dark mode, count-up, 3D tilt, confetti
    ├── app.js              # Router & bootstrap
    └── pages/              # One file per view (dashboard, ranking, profile, …)
```

---

## 🔌 Connecting a real AI / NLP backend

The AI is intentionally simulated so the prototype runs anywhere. To make it real:

1. Replace the mock scoring in **`js/data.js`** (`subscores`, `matchScore`) with calls to your NLP/LLM service.
2. `SCORE_WEIGHTS` in `js/data.js` defines the explainable scoring formula — keep it server-side for integrity.
3. The UI already renders whatever scores/breakdown your backend returns.

---

## 📄 License

Released for demonstration purposes. Adapt freely for your own prototypes.

Built with ❤️ for talent acquisition teams.
