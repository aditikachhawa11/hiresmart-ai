/* =====================================================================
   HireSmart AI — Mock Data Layer
   Generates realistic, internally-consistent recruitment data.
   All AI scores are deterministic (seeded) so the UI is explainable.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- deterministic PRNG (mulberry32) ---------- */
  function PRNG(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];

  /* ---------- Score weights (configurable conceptually via Settings) ---------- */
  const SCORE_WEIGHTS = [
    { key: "skills",     label: "Skills Match",            weight: 0.35 },
    { key: "experience", label: "Experience Match",        weight: 0.20 },
    { key: "education",  label: "Education",               weight: 0.15 },
    { key: "semantic",   label: "JD Semantic Similarity",  weight: 0.15 },
    { key: "keywords",   label: "Relevant Keywords",       weight: 0.10 },
    { key: "location",   label: "Location / Availability", weight: 0.05 },
  ];

  /* ---------- Job definitions ---------- */
  const JOBS = [
    {
      id: "JOB-1042",
      title: "HR Recruiter",
      department: "Human Resources",
      location: "Gurgaon",
      employmentType: "Full-time",
      experience: "0–2 years",
      expMax: 2,
      openings: 3,
      educationReq: "Graduate",
      salaryRange: "₹3.5 – 5.5 LPA",
      status: "Active",
      createdDate: "2026-07-28",
      requiredSkills: ["Recruitment", "Candidate Sourcing", "Communication", "Excel", "HR Operations"],
      preferredSkills: ["ATS / HRMS", "Onboarding", "Boolean Search"],
      description:
        "We are looking for an enthusiastic HR Recruiter to join our talent acquisition team in Gurgaon. You will manage end-to-end recruitment for volume and niche roles, partner with hiring managers, and deliver a great candidate experience.",
      responsibilities: [
        "Manage full-cycle recruitment across multiple roles and business units",
        "Source candidates through LinkedIn, Naukri, Indeed and referrals",
        "Screen resumes and conduct initial telephonic interviews",
        "Coordinate interviews and maintain the applicant tracking system",
        "Build and nurture a strong talent pipeline for future hiring needs",
      ],
      requirements: [
        "Graduate in any discipline; MBA/PG in HR is a plus",
        "0–2 years of experience in recruitment or talent acquisition",
        "Strong written and verbal communication skills",
        "Hands-on with MS Excel and an ATS/HRMS",
        "Highly organized with excellent follow-up skills",
      ],
    },
    {
      id: "JOB-1043",
      title: "HR Operations Executive",
      department: "Human Resources",
      location: "Gurgaon",
      employmentType: "Full-time",
      experience: "1–3 years",
      expMax: 3,
      openings: 2,
      educationReq: "Graduate",
      salaryRange: "₹4 – 6 LPA",
      status: "Active",
      createdDate: "2026-07-21",
      requiredSkills: ["HR Operations", "Excel", "Payroll", "HRMS", "Statutory Compliance"],
      preferredSkills: ["Employee Engagement", "Attendance Management"],
      description:
        "Own day-to-day HR operations including employee data, payroll inputs, compliance and HRMS administration for a growing workforce.",
      responsibilities: [
        "Maintain employee records and HRIS data integrity",
        "Coordinate payroll inputs and reimbursement processing",
        "Ensure statutory compliance (PF, ESI, PT) and documentation",
        "Manage onboarding, exit and employee query resolution",
      ],
      requirements: [
        "Graduate; MBA/PG in HR preferred",
        "1–3 years in HR operations / generalist role",
        "Strong Excel and HRMS experience",
        "Good understanding of statutory compliance",
      ],
    },
    {
      id: "JOB-1044",
      title: "Talent Acquisition Associate",
      department: "Human Resources",
      location: "Noida",
      employmentType: "Full-time",
      experience: "1–4 years",
      expMax: 4,
      openings: 2,
      educationReq: "Graduate",
      salaryRange: "₹5 – 8 LPA",
      status: "Active",
      createdDate: "2026-07-15",
      requiredSkills: ["Sourcing", "LinkedIn Recruiter", "Screening", "Negotiation", "Communication"],
      preferredSkills: ["Employer Branding", "Boolean Search"],
      description:
        "Drive strategic sourcing for mid-senior and niche mandates using advanced sourcing techniques and data-driven recruitment.",
      responsibilities: [
        "Develop sourcing strategies for critical roles",
        "Build talent maps and competitor intelligence",
        "Manage candidate pipelines and stakeholder updates",
        "Negotiate offers and drive offer acceptance",
      ],
      requirements: [
        "Graduate; MBA preferred",
        "1–4 years in talent acquisition",
        "Expert in LinkedIn Recruiter and boolean sourcing",
        "Strong negotiation and stakeholder management",
      ],
    },
    {
      id: "JOB-1045",
      title: "Payroll Associate",
      department: "Finance",
      location: "Gurgaon",
      employmentType: "Full-time",
      experience: "2–4 years",
      expMax: 4,
      openings: 1,
      educationReq: "B.Com / Graduate",
      salaryRange: "₹4.5 – 7 LPA",
      status: "Active",
      createdDate: "2026-07-09",
      requiredSkills: ["Payroll", "Excel", "Statutory Compliance", "Taxation", "HRMS"],
      preferredSkills: ["Reconciliation", "TDS"],
      description:
        "Process accurate and timely monthly payroll, ensure statutory compliance, and resolve payroll queries for employees.",
      responsibilities: [
        "Process monthly payroll for ~800 employees",
        "Handle PF, ESI, PT, TDS and full & final settlements",
        "Reconcile payroll reports and bank disbursements",
        "Respond to employee payroll queries",
      ],
      requirements: [
        "B.Com / Graduate",
        "2–4 years payroll experience",
        "Hands-on with Excel and payroll software",
        "Strong knowledge of taxation and statutory compliance",
      ],
    },
    {
      id: "JOB-1046",
      title: "Business Operations Associate",
      department: "Operations",
      location: "Gurgaon",
      employmentType: "Full-time",
      experience: "1–3 years",
      expMax: 3,
      openings: 4,
      educationReq: "Graduate",
      salaryRange: "₹4 – 6.5 LPA",
      status: "Active",
      createdDate: "2026-07-03",
      requiredSkills: ["Operations", "MS Office", "Data Analysis", "Process Improvement", "Communication"],
      preferredSkills: ["SQL", "PowerPoint"],
      description:
        "Support business operations through data analysis, process optimization and cross-functional coordination.",
      responsibilities: [
        "Monitor and report on key operational metrics",
        "Identify process bottlenecks and drive improvements",
        "Coordinate across teams to ensure SLA adherence",
        "Prepare MIS and dashboards for leadership",
      ],
      requirements: [
        "Graduate",
        "1–3 years in operations / business analytics",
        "Strong MS Office and data analysis skills",
        "Excellent problem-solving and communication",
      ],
    },
    {
      id: "JOB-1047",
      title: "Sales Executive",
      department: "Sales",
      location: "Gurgaon",
      employmentType: "Full-time",
      experience: "1–3 years",
      expMax: 3,
      openings: 5,
      educationReq: "Graduate",
      salaryRange: "₹3.5 – 6 LPA + Incentives",
      status: "Active",
      createdDate: "2026-06-28",
      requiredSkills: ["Sales", "Lead Generation", "Negotiation", "CRM", "Communication"],
      preferredSkills: ["B2B Sales", "Cold Calling"],
      description:
        "Drive new business acquisition and account growth in an assigned territory with attractive incentive structure.",
      responsibilities: [
        "Generate and convert leads to meet quarterly targets",
        "Manage the full sales cycle from prospecting to closure",
        "Maintain CRM hygiene and accurate forecasting",
        "Build strong client relationships and upsell",
      ],
      requirements: [
        "Graduate",
        "1–3 years in B2B / field sales",
        "Target-driven with strong negotiation skills",
        "Hands-on with a CRM",
      ],
    },
    {
      id: "JOB-1048",
      title: "HR Generalist",
      department: "Human Resources",
      location: "Jaipur",
      employmentType: "Full-time",
      experience: "2–5 years",
      expMax: 5,
      openings: 1,
      educationReq: "Graduate",
      salaryRange: "₹5 – 8 LPA",
      status: "Active",
      createdDate: "2026-06-20",
      requiredSkills: ["HR Generalist", "Recruitment", "Payroll", "Employee Relations", "Compliance"],
      preferredSkills: ["Performance Management", "L&D"],
      description:
        "Handle a broad HR generalist portfolio covering recruitment, employee relations, compliance and engagement for our Jaipur office.",
      responsibilities: [
        "Manage end-to-end HR for the Jaipur location",
        "Drive recruitment, onboarding and exit formalities",
        "Handle employee grievance and engagement initiatives",
        "Ensure statutory compliance and HR audits",
      ],
      requirements: [
        "Graduate; MBA/PG in HR preferred",
        "2–5 years as HR Generalist",
        "Sound knowledge of labour laws and compliance",
        "Strong interpersonal and conflict-resolution skills",
      ],
    },
    {
      id: "JOB-1049",
      title: "Frontend Developer",
      department: "Technology",
      location: "Gurgaon",
      employmentType: "Full-time",
      experience: "2–5 years",
      expMax: 5,
      openings: 2,
      educationReq: "B.Tech / Graduate",
      salaryRange: "₹8 – 14 LPA",
      status: "Draft",
      createdDate: "2026-08-10",
      requiredSkills: ["JavaScript", "React", "HTML", "CSS", "REST APIs"],
      preferredSkills: ["TypeScript", "Redux", "Testing"],
      description:
        "Build delightful, performant web experiences using modern frontend technologies and a strong component-driven workflow.",
      responsibilities: [
        "Develop responsive web applications with React",
        "Collaborate with designers and backend engineers",
        "Write clean, tested and maintainable code",
        "Optimize applications for speed and accessibility",
      ],
      requirements: [
        "B.Tech / Graduate",
        "2–5 years frontend development",
        "Strong JavaScript, React, HTML & CSS",
        "Experience with REST APIs and modern build tools",
      ],
    },
  ];

  /* ---------- Candidate raw data ----------
     [name, jobIdx, tier, eduCode, expYears, status, source, location]
     tier: 1(excellent) .. 5(low)  eduCode: G | PG | B  */
  const EDU = {
    G: { label: "Graduate", degree: "B.Com — Delhi University", score: 95 },
    PG: { label: "Postgraduate", degree: "MBA (HR) — Symbiosis Pune", score: 100 },
    B: { label: "B.Tech", degree: "B.Tech — NIT Jaipur", score: 98 },
  };
  const LOCATIONS = ["Gurgaon", "Gurugram", "New Delhi", "Noida", "Faridabad", "Ghaziabad", "Jaipur"];
  const SOURCES = ["LinkedIn", "Naukri", "Indeed", "Referral", "Company Website"];

  // status seeds per candidate
  const RAW = [
    ["Priya Sharma", 0, 1, "PG", 1.5, "Interview", "LinkedIn", "Gurgaon"],
    ["Rahul Verma", 0, 1, "G", 1.0, "Shortlisted", "Naukri", "New Delhi"],
    ["Neha Singh", 0, 2, "G", 0.0, "Shortlisted", "Indeed", "Gurgaon"],
    ["Amit Kumar", 0, 3, "G", 0.0, "Screened", "Company Website", "Faridabad"],
    ["Rohan Mehta", 0, 5, "G", 2.0, "Rejected", "Referral", "Ghaziabad"],
    ["Aman Gupta", 0, 2, "PG", 1.5, "Interview", "LinkedIn", "Gurgaon"],
    ["Riya Mehta", 0, 3, "G", 1.0, "Screened", "Naukri", "New Delhi"],
    ["Karan Sharma", 0, 4, "G", 0.5, "New", "Indeed", "Gurugram"],
    ["Sneha Patel", 0, 2, "PG", 2.0, "Shortlisted", "LinkedIn", "Gurgaon"],
    ["Gaurav Saxena", 0, 3, "G", 1.0, "Screened", "Naukri", "Noida"],
    ["Isha Khanna", 0, 2, "G", 1.5, "Shortlisted", "Referral", "Gurgaon"],
    ["Megha Kapoor", 0, 4, "G", 0.0, "New", "Indeed", "Faridabad"],
    ["Yash Agarwal", 0, 3, "G", 1.0, "Screened", "Company Website", "New Delhi"],
    ["Komal Verma", 0, 4, "G", 0.5, "New", "Naukri", "Gurugram"],
    ["Vishal Mehta", 0, 5, "G", 0.0, "Rejected", "Indeed", "Ghaziabad"],

    ["Ananya Jain", 1, 2, "PG", 2.0, "Shortlisted", "LinkedIn", "Gurgaon"],
    ["Rohit Kumar", 1, 2, "G", 2.5, "Interview", "Naukri", "New Delhi"],
    ["Nidhi Bhat", 1, 3, "G", 1.5, "Screened", "Indeed", "Gurgaon"],
    ["Palak Gupta", 1, 2, "PG", 2.0, "Shortlisted", "Referral", "Gurugram"],
    ["Devansh Malhotra", 1, 3, "G", 1.0, "Screened", "Company Website", "Faridabad"],
    ["Ritu Sharma", 1, 2, "G", 1.5, "Shortlisted", "Naukri", "Noida"],

    ["Pooja Reddy", 2, 2, "PG", 3.0, "Shortlisted", "LinkedIn", "Noida"],
    ["Siddharth Gupta", 2, 1, "PG", 4.0, "Selected", "LinkedIn", "Gurgaon"],
    ["Tanvi Desai", 2, 2, "G", 2.5, "Interview", "Naukri", "New Delhi"],
    ["Rishabh Jain", 2, 3, "G", 2.0, "Screened", "Indeed", "Gurgaon"],

    ["Vikram Singh", 3, 2, "G", 3.0, "Shortlisted", "Naukri", "Gurgaon"],
    ["Arjun Nair", 3, 3, "G", 2.5, "Screened", "Indeed", "New Delhi"],
    ["Bhavna Reddy", 3, 2, "B", 3.5, "Interview", "LinkedIn", "Gurgaon"],
    ["Sahil Kapoor", 3, 3, "G", 2.0, "Screened", "Naukri", "Faridabad"],
    ["Aditya Verma", 3, 2, "G", 3.0, "Shortlisted", "Referral", "Gurugram"],

    ["Divya Iyer", 4, 2, "PG", 2.5, "Shortlisted", "LinkedIn", "Gurgaon"],
    ["Kavya Rao", 4, 3, "G", 1.5, "Screened", "Naukri", "New Delhi"],
    ["Abhishek Rao", 4, 2, "B", 2.0, "Interview", "Indeed", "Gurgaon"],
    ["Mohit Sinha", 4, 3, "G", 1.5, "Screened", "Company Website", "Faridabad"],
    ["Saumya Mishra", 4, 2, "G", 2.0, "Shortlisted", "Naukri", "Noida"],

    ["Manish Agarwal", 5, 1, "G", 2.0, "Selected", "LinkedIn", "Gurgaon"],
    ["Shreya Bose", 5, 2, "PG", 2.5, "Shortlisted", "Naukri", "New Delhi"],
    ["Ankit Tiwari", 5, 3, "G", 1.5, "Screened", "Indeed", "Gurgaon"],
    ["Sanya Dutta", 5, 2, "G", 2.0, "Interview", "LinkedIn", "Faridabad"],
    ["Rajat Gupta", 5, 3, "G", 1.0, "Screened", "Naukri", "Gurugram"],

    ["Meera Nair", 6, 2, "PG", 3.0, "Shortlisted", "LinkedIn", "Jaipur"],
    ["Tarun Malhotra", 6, 3, "G", 2.5, "Screened", "Naukri", "Jaipur"],
    ["Tanya Khurana", 6, 2, "PG", 4.0, "Interview", "Indeed", "Jaipur"],
    ["Prateek Yadav", 6, 3, "G", 2.0, "Screened", "Referral", "Jaipur"],
    ["Lubhna Chawla", 6, 2, "G", 3.0, "Shortlisted", "Naukri", "Jaipur"],

    ["Nikhil Joshi", 7, 1, "B", 4.0, "Interview", "LinkedIn", "Gurgaon"],
    ["Varun Chopra", 7, 2, "B", 3.0, "Shortlisted", "Naukri", "New Delhi"],
    ["Harsh Vardhan", 7, 3, "B", 2.5, "Screened", "Indeed", "Gurgaon"],
    ["Simran Kaur", 7, 2, "B", 3.5, "Interview", "LinkedIn", "Noida"],
    ["Ayush Bansal", 7, 3, "B", 2.0, "Screened", "Naukri", "Gurgaon"],
    ["Nisha Pillai", 7, 2, "B", 3.0, "Shortlisted", "Referral", "Faridabad"],
    ["Daksh Agnihotri", 7, 3, "B", 2.0, "Screened", "Company Website", "New Delhi"],
    ["Jhanvi Shah", 7, 4, "B", 1.5, "New", "Indeed", "Gurugram"],
    ["Aakriti Menon", 7, 3, "B", 2.5, "Screened", "Naukri", "Gurgaon"],
  ];

  /* ---------- helpers ---------- */
  const AVATAR_COLORS = [
    "#2563eb", "#7c3aed", "#0891b2", "#059669", "#d97706",
    "#db2777", "#4f46e5", "#0d9488", "#c026d3", "#ea580c",
    "#2563eb", "#7c3aed", "#0891b2", "#059669", "#d97706",
  ];
  function initials(name) {
    return name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  }
  function slug(name) {
    return name.toLowerCase().replace(/\s+/g, ".");
  }
  function phoneFrom(name, i) {
    const s = name.charCodeAt(0) + i * 7;
    return "+91 " + (90000 + (s % 99999)).toString().slice(0, 5) + " " + (10000 + i * 137).toString().slice(0, 5);
  }
  function appliedDate(rng) {
    const day = 1 + Math.floor(rng() * 22);
    return "2026-08-" + String(day).padStart(2, "0");
  }
  function expLabel(years) {
    if (years <= 0) return "Fresher";
    if (years === Math.floor(years)) return years + " year" + (years > 1 ? "s" : "");
    return years + " years";
  }

  /* ---------- build candidates ---------- */
  const TIER_BAND = {
    1: [86, 99], 2: [76, 89], 3: [64, 78], 4: [52, 66], 5: [32, 50],
  };

  const candidates = RAW.map((r, i) => {
    const [name, jobIdx, tier, eduCode, expYears, status, source, location] = r;
    const job = JOBS[jobIdx];
    const rng = PRNG(9173 + i * 6151);

    // skill proficiencies for ALL job skills (required + preferred)
    const allSkills = job.requiredSkills.concat(job.preferredSkills);
    const band = TIER_BAND[tier];
    const skillProf = {};
    allSkills.forEach((sk) => {
      let v = band[0] + rng() * (band[1] - band[0]);
      skillProf[sk] = Math.round(Math.min(99, v));
    });
    // introduce a couple of genuine gaps for lower tiers
    if (tier >= 3 && job.preferredSkills.length) {
      skillProf[job.preferredSkills[0]] = Math.round(35 + rng() * 25);
    }

    // sub-scores
    const skillsScore = Math.round(
      job.requiredSkills.reduce((a, s) => a + (skillProf[s] || 0), 0) / job.requiredSkills.length
    );
    const expBase = { 1: 95, 2: 84, 3: 70, 4: 60, 5: 48 }[tier];
    const experienceScore = Math.round(Math.min(99, expBase + (rng() * 8 - 4)));
    const educationScore = EDU[eduCode].score;
    const semBase = { 1: 90, 2: 82, 3: 72, 4: 62, 5: 48 }[tier];
    const semanticScore = Math.round(Math.min(99, semBase + (rng() * 8 - 4)));
    const keyBase = { 1: 88, 2: 80, 3: 70, 4: 58, 5: 44 }[tier];
    const keywordsScore = Math.round(Math.min(99, keyBase + (rng() * 8 - 4)));
    const locationScore = job.location === location || (job.location === "Gurgaon" && location === "Gurugram") ? 100 : 78;

    const subscores = {
      skills: skillsScore, experience: experienceScore, education: educationScore,
      semantic: semanticScore, keywords: keywordsScore, location: locationScore,
    };
    let total = 0;
    SCORE_WEIGHTS.forEach((w) => (total += subscores[w.key] * w.weight));
    const matchScore = Math.round(total);

    const matchingSkills = job.requiredSkills.filter((s) => (skillProf[s] || 0) >= 70);
    const missingSkills = job.requiredSkills
      .filter((s) => (skillProf[s] || 0) < 65)
      .concat(job.preferredSkills.filter((s) => (skillProf[s] || 0) < 60));

    // recommendation text
    let recommendation;
    if (matchScore >= 85) recommendation = "Strong Match — Recommended for recruiter review.";
    else if (matchScore >= 70) recommendation = "Moderate Match — Consider for screening.";
    else if (matchScore >= 55) recommendation = "Borderline — Review manually before shortlisting.";
    else recommendation = "Low Match — Likely not aligned to current requirements.";

    const eduStrength = educationScore >= 95 ? "Strong Match" : "Match";

    return {
      id: "CAND-" + String(1001 + i),
      name,
      jobIdx,
      jobId: job.id,
      jobTitle: job.title,
      tier,
      initials: initials(name),
      avatarColor: AVATAR_COLORS[i % AVATAR_COLORS.length],
      email: slug(name) + "@email.com",
      phone: phoneFrom(name, i),
      location,
      education: EDU[eduCode].label,
      educationDegree: EDU[eduCode].degree,
      eduStrength,
      expYears,
      experienceLabel: expLabel(expYears),
      source,
      status,
      appliedDate: appliedDate(rng),
      resumeFile: name.replace(/\s+/g, "_") + ".pdf",
      processed: i % 11 === 10 ? "Processing" : "Processed",
      skills: skillProf,
      allSkills,
      subscores,
      matchScore,
      skillsMatchPct: skillsScore,
      matchingSkills,
      missingSkills,
      recommendation,
      strengths:
        matchScore >= 80
          ? ["Relevant industry experience", "Strong keyword alignment with JD", "Required skills well covered"]
          : matchScore >= 65
          ? ["Partial skill coverage", "Reasonable experience"]
          : ["Limited alignment with key requirements"],
      skillGaps:
        matchScore < 70 ? missingSkills.concat(["Lower experience relevance"]) : missingSkills.slice(0, 1),
      dateObj: new Date("2026-08-" + appliedDate(rng).slice(-2)),
    };
  });

  /* ---------- interviews (generated from candidates) ---------- */
  const INTERVIEWERS = [
    ["Aditi Singh", "Head — Talent Acquisition"],
    ["Suresh Menon", "HR Business Partner"],
    ["Kavita Raman", "Recruitment Lead"],
    ["Deepak Nair", "Hiring Manager"],
    ["Priyanka Shah", "Senior Recruiter"],
    ["Rahul Bose", "VP — Human Resources"],
  ];
  const ROUNDS = ["HR Screening", "Technical Round", "Managerial Round", "Final Round"];
  const MODES = ["Google Meet", "Microsoft Teams", "Phone", "In-person"];

  const interviewCandidates = candidates.filter(
    (c) => c.status === "Interview" || c.status === "Selected"
  );
  const someShortlisted = candidates.filter((c) => c.status === "Shortlisted");

  const interviewSeed = [
    ["Completed", -9], ["Completed", -7], ["Scheduled", 2], ["Completed", -5],
    ["Scheduled", 3], ["Completed", -4], ["Rescheduled", 4], ["Completed", -6],
    ["Scheduled", 5], ["Completed", -3], ["Scheduled", 1], ["Cancelled", -2],
    ["Completed", -8], ["Scheduled", 6],
  ];

  const interviews = interviewSeed.map((s, i) => {
    const cand = interviewCandidates[i % interviewCandidates.length] || someShortlisted[i % someShortlisted.length];
    const rng = PRNG(4001 + i * 131);
    const iv = pick(rng, INTERVIEWERS);
    const dayOffset = s[1];
    const d = new Date(2026, 7, 23);
    d.setDate(d.getDate() + dayOffset);
    const hh = 9 + Math.floor(rng() * 8);
    return {
      id: "INT-" + String(2201 + i),
      candidateId: cand.id,
      candidateName: cand.name,
      candidateInitials: cand.initials,
      candidateColor: cand.avatarColor,
      position: cand.jobTitle,
      round: pick(rng, ROUNDS),
      date: d.toISOString().slice(0, 10),
      time: String(hh).padStart(2, "0") + ":" + (rng() > 0.5 ? "00" : "30"),
      interviewer: iv[0],
      interviewerRole: iv[1],
      mode: pick(rng, MODES),
      status: s[0],
      overall: s[0] === "Completed" ? Math.round(70 + rng() * 25) : null,
      decision:
        s[0] === "Completed"
          ? pick(rng, ["Strong Hire", "Hire", "Hire", "Hold"])
          : "Pending",
    };
  });

  /* ---------- recruiter + company ---------- */
  const recruiter = {
    name: "Aditi Singh",
    role: "Head — Talent Acquisition",
    company: "Northbridge Consulting",
    email: "aditi.singh@northbridge.in",
    initials: "AS",
  };

  /* ---------- curated analytics ---------- */
  const analytics = {
    timeToHire: 18,
    candidatesPerJob: 31,
    screeningConversion: 67,
    interviewConversion: 54,
    offerAcceptance: 86,
    funnel: [
      { stage: "Applications", count: 480, color: "#2563eb" },
      { stage: "Screened", count: 312, color: "#0ea5e9" },
      { stage: "Shortlisted", count: 128, color: "#8b5cf6" },
      { stage: "Interviewed", count: 72, color: "#f59e0b" },
      { stage: "Selected", count: 38, color: "#22c55e" },
      { stage: "Joined", count: 33, color: "#16a34a" },
    ],
    sources: [
      { name: "LinkedIn", count: 168, color: "#0a66c2" },
      { name: "Naukri", count: 124, color: "#ff7555" },
      { name: "Indeed", count: 86, color: "#2164f3" },
      { name: "Referral", count: 64, color: "#16a34a" },
      { name: "Company Website", count: 38, color: "#7c3aed" },
    ],
    departments: [
      { name: "HR", count: 14, color: "#2563eb" },
      { name: "Finance", count: 5, color: "#7c3aed" },
      { name: "Sales", count: 5, color: "#0891b2" },
      { name: "Operations", count: 5, color: "#d97706" },
      { name: "Technology", count: 9, color: "#16a34a" },
    ],
    monthly: [
      { m: "Mar", screened: 42, shortlisted: 12 },
      { m: "Apr", screened: 55, shortlisted: 18 },
      { m: "May", screened: 48, shortlisted: 14 },
      { m: "Jun", screened: 67, shortlisted: 22 },
      { m: "Jul", screened: 74, shortlisted: 26 },
      { m: "Aug", screened: 63, shortlisted: 21 },
    ],
    sourceEffectiveness: [
      { name: "Referral", rate: 78 },
      { name: "LinkedIn", rate: 64 },
      { name: "Company Website", rate: 58 },
      { name: "Naukri", rate: 41 },
      { name: "Indeed", rate: 36 },
    ],
  };

  /* ---------- dashboard top-card stats (company-wide snapshot) ---------- */
  const dashboardStats = [
    { label: "Active Jobs", value: 8, delta: "+2", trend: "up", icon: "briefcase", accent: "blue" },
    { label: "Total Candidates", value: 248, delta: "+34", trend: "up", icon: "users", accent: "violet" },
    { label: "Resumes Screened", value: 196, delta: "+28", trend: "up", icon: "scan", accent: "cyan" },
    { label: "Shortlisted", value: 42, delta: "+9", trend: "up", icon: "star", accent: "amber" },
    { label: "Interviews Scheduled", value: 27, delta: "+5", trend: "up", icon: "calendar", accent: "indigo" },
    { label: "Selected Candidates", value: 12, delta: "+3", trend: "up", icon: "check-badge", accent: "green" },
  ];

  const notifications = [
    { t: "AI screening completed", d: "15 resumes analyzed for HR Recruiter", time: "12m ago", color: "green", unread: true },
    { t: "Interview feedback pending", d: "Rohit Kumar — HR Ops Executive", time: "1h ago", color: "amber", unread: true },
    { t: "New applications received", d: "8 candidates applied for Sales Executive", time: "3h ago", color: "blue", unread: false },
    { t: "Offer accepted", d: "Siddharth Gupta — Talent Acquisition", time: "Yesterday", color: "green", unread: false },
  ];

  /* ---------- expose ---------- */
  window.HS = Object.assign(window.HS || {}, {
    PRNG,
    SCORE_WEIGHTS,
    JOBS,
    candidates,
    interviews,
    recruiter,
    analytics,
    dashboardStats,
    notifications,
    SOURCES,
    LOCATIONS,
    statusMeta: {
      Active: { color: "green", label: "Active" },
      Draft: { color: "slate", label: "Draft" },
      Closed: { color: "red", label: "Closed" },
    },
  });
})();
