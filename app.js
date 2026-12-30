// Friendship PCS Unified Data Dashboard — Interactive Prototype by DynamicDuo LLC
// All metrics below are illustrative synthetic sample data (zero real student PII).

const CAMPUSES = [
  { id: "armstrong", name: "Armstrong Elementary & Middle", short: "Armstrong", grades: "PreK3–8", bands: ["elem", "middle"], ward: "Ward 5 (NW)", scholars: 486, ada: 94.6, chronic: 12.1, ela: 56.4, math: 51.8, growth: 64, tier1: 72, tier2: 19, tier3: 9 },
  { id: "blow-pierce", name: "Blow Pierce Elementary & Middle", short: "Blow Pierce", grades: "PreK3–8", bands: ["elem", "middle"], ward: "Ward 5 (NE)", scholars: 542, ada: 93.8, chronic: 14.5, ela: 52.1, math: 48.3, growth: 61, tier1: 68, tier2: 21, tier3: 11 },
  { id: "chamberlain", name: "Chamberlain Elementary & Middle", short: "Chamberlain", grades: "PreK3–8", bands: ["elem", "middle"], ward: "Ward 6 (SE)", scholars: 618, ada: 94.2, chronic: 13.4, ela: 55.8, math: 50.2, growth: 63, tier1: 70, tier2: 20, tier3: 10 },
  { id: "ideal", name: "Ideal Elementary & Middle", short: "Ideal", grades: "PreK3–8", bands: ["elem", "middle"], ward: "Ward 4 (NW)", scholars: 448, ada: 95.1, chronic: 10.6, ela: 59.2, math: 54.6, growth: 68, tier1: 76, tier2: 16, tier3: 8 },
  { id: "southeast", name: "Southeast Elementary & Middle", short: "Southeast", grades: "PreK3–8", bands: ["elem", "middle"], ward: "Ward 8 (SE)", scholars: 524, ada: 92.4, chronic: 17.8, ela: 47.6, math: 43.9, growth: 59, tier1: 62, tier2: 23, tier3: 15 },
  { id: "woodridge", name: "Woodridge International E&M", short: "Woodridge", grades: "PreK3–8", bands: ["elem", "middle"], ward: "Ward 5 (NE)", scholars: 512, ada: 94.9, chronic: 11.2, ela: 58.0, math: 53.1, growth: 66, tier1: 74, tier2: 18, tier3: 8 },
  { id: "online", name: "Friendship Online Academy", short: "Online K–8", grades: "K–8", bands: ["elem", "middle"], ward: "Citywide Virtual", scholars: 318, ada: 93.1, chronic: 15.2, ela: 53.5, math: 49.4, growth: 60, tier1: 67, tier2: 22, tier3: 11 },
  { id: "collegiate", name: "Collegiate Academy & Online", short: "Collegiate HS", grades: "9–12", bands: ["high"], ward: "Ward 7 (NE)", scholars: 716, ada: 91.8, chronic: 18.9, ela: 51.4, math: 46.2, growth: 62, tier1: 64, tier2: 22, tier3: 14 },
  { id: "tech-prep", name: "Technology Preparatory High", short: "Tech Prep HS", grades: "9–12", bands: ["high"], ward: "Ward 8 (SE)", scholars: 484, ada: 92.6, chronic: 16.4, ela: 49.8, math: 45.7, growth: 60, tier1: 65, tier2: 22, tier3: 13 }
];

const SCHOLARS = [
  { id: "SCH-27-1042", campusId: "southeast", grade: "4", band: "elem", tier: 3, ada: 81.2, absences: 17, elaGrowth: 38, mathGrowth: 34, signal: "17 YTD absences; 4 consecutive Mondays missed", sources: "PowerSchool SIS + Attendance + NWEA MAP", outreach: "Pending family call" },
  { id: "SCH-27-1189", campusId: "collegiate", grade: "10", band: "high", tier: 3, ada: 78.5, absences: 19, elaGrowth: 41, mathGrowth: 31, signal: "Chronic absenteeism + 2 failing core courses in LMS", sources: "PowerSchool SIS + Canvas LMS + MAP", outreach: "Counselor scheduled" },
  { id: "SCH-27-1304", campusId: "blow-pierce", grade: "7", band: "middle", tier: 3, ada: 83.0, absences: 15, elaGrowth: 44, mathGrowth: 39, signal: "Attendance dropped -9.4% since November benchmark", sources: "PowerSchool SIS + Attendance", outreach: "Home visit queued" },
  { id: "SCH-27-1422", campusId: "tech-prep", grade: "11", band: "high", tier: 3, ada: 80.4, absences: 18, elaGrowth: 47, mathGrowth: 35, signal: "Off-track for Algebra II credit; 18 absences", sources: "PowerSchool SIS + LMS + DC CAPE", outreach: "Pending advisor call" },
  { id: "SCH-27-1551", campusId: "chamberlain", grade: "6", band: "middle", tier: 2, ada: 88.6, absences: 10, elaGrowth: 48, mathGrowth: 45, signal: "Approaching 10% chronic absenteeism threshold", sources: "PowerSchool SIS + Attendance", outreach: "SMS nudge sent" },
  { id: "SCH-27-1608", campusId: "armstrong", grade: "3", band: "elem", tier: 2, ada: 89.2, absences: 9, elaGrowth: 42, mathGrowth: 54, signal: "ELA reading fluency tier drop (-6 RIT pts)", sources: "NWEA MAP + PowerSchool SIS", outreach: "Reading lab assigned" },
  { id: "SCH-27-1790", campusId: "online", grade: "8", band: "middle", tier: 2, ada: 87.4, absences: 11, elaGrowth: 51, mathGrowth: 41, signal: "Virtual login gaps (3 live sessions missed this week)", sources: "Clever SSO + LMS + Attendance", outreach: "Family tech check" },
  { id: "SCH-27-1834", campusId: "woodridge", grade: "5", band: "elem", tier: 2, ada: 89.8, absences: 9, elaGrowth: 55, mathGrowth: 43, signal: "Math benchmark below 50th growth percentile", sources: "NWEA MAP + PowerSchool SIS", outreach: "Small-group math" },
  { id: "SCH-27-1915", campusId: "ideal", grade: "7", band: "middle", tier: 2, ada: 90.1, absences: 8, elaGrowth: 46, mathGrowth: 49, signal: "Early attendance drift (4 absences in 3 weeks)", sources: "PowerSchool SIS + Attendance", outreach: "Check-in scheduled" },
  { id: "SCH-27-2011", campusId: "southeast", grade: "8", band: "middle", tier: 3, ada: 82.1, absences: 16, elaGrowth: 39, mathGrowth: 36, signal: "High school transition risk (Attendance + Math)", sources: "PowerSchool SIS + MAP + LMS", outreach: "MTSS team review" },
  { id: "SCH-27-2144", campusId: "collegiate", grade: "9", band: "high", tier: 2, ada: 88.0, absences: 11, elaGrowth: 52, mathGrowth: 44, signal: "9th Grade On-Track alert (1 missing credit)", sources: "PowerSchool SIS + Canvas LMS", outreach: "Advisor conference" },
  { id: "SCH-27-2207", campusId: "tech-prep", grade: "10", band: "high", tier: 2, ada: 88.9, absences: 10, elaGrowth: 49, mathGrowth: 46, signal: "Tardy-to-absent escalation pattern", sources: "PowerSchool SIS + Attendance", outreach: "Parent call logged" }
];

const PIPELINES = [
  { name: "Student Information System (SIS)", tech: "PowerSchool / Infinite Campus REST API", status: "HEALTHY", schedule: "Every 60 min (delta)", records: "4,648 active scholars", match: "99.98%", checks: "Schema + USI uniqueness + enrollment dates" },
  { name: "Daily Attendance & Truancy Feed", tech: "Automated SFTP / API + dbt Staging", status: "HEALTHY", schedule: "Daily 06:00 AM & 11:30 AM ET", records: "836,410 scholar-days", match: "99.95%", checks: "DC OSSE code mapping + 10% chronic flag" },
  { name: "Benchmark Assessments (NWEA MAP)", tech: "Scheduled CSV/API + Golden ID Join", status: "HEALTHY", schedule: "Nightly during test windows", records: "13,890 RIT scores", match: "99.91%", checks: "Fall/Winter/Spring norm percentile validation" },
  { name: "State Summative (DC CAPE / OSSE)", tech: "OSSE SLED Import + Historical Warehouse", status: "HEALTHY", schedule: "Seasonal + annual refresh", records: "5-year cohort archive", match: "99.94%", checks: "Subgroup suppression (<10 n-size) enforced" },
  { name: "Learning Management System (LMS)", tech: "Canvas / Google Classroom Webhook", status: "HEALTHY", schedule: "Nightly 02:00 AM ET", records: "41,280 course enrollments", match: "99.89%", checks: "Course grade & missing assignment rollups" },
  { name: "Identity, SSO & RBAC Directory", tech: "Google Workspace / Entra ID (SAML 2.0 / OIDC)", status: "HEALTHY", schedule: "Real-time SCIM / OIDC claims", records: "612 staff roles synced", match: "100.0%", checks: "Campus-scoped row-level security (FERPA)" }
];

const MONTHS = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];

const state = {
  role: "executive",
  campus: "all",
  grade: "all",
  term: "sy2627",
  risk: "all",
  tab: "overview",
  campusSearch: "",
  scholarSearch: "",
  selectedScholarId: null
};

const ROLE_META = {
  executive: {
    title: "Network Executive Command View",
    desc: "Cross-campus strategic visibility across all 15 Friendship PCS campuses (4,600+ scholars, PreK3–12), equity variance, and automated warehouse health.",
    rbac: "RBAC Scope: Network-Wide · Aggregate + Approved Drilldown"
  },
  principal: {
    title: "Campus Principal Operations View",
    desc: "Focused on daily attendance, chronic absenteeism early-warning interventions, and grade-level benchmark progress for your assigned campus.",
    rbac: "RBAC Scope: Single-Campus Row-Level Security (FERPA)"
  },
  instructional: {
    title: "Instructional Lead & Academic Growth View",
    desc: "Prioritizes ELA & Math proficiency, NWEA MAP conditional growth percentiles, and MTSS Tier 2/3 small-group intervention rosters.",
    rbac: "RBAC Scope: Assigned Grade Band & Academic Cohorts"
  }
};

function termOffset() {
  return state.term === "sy2526" ? { ada: -0.9, chronic: +1.6, ela: -2.4, math: -2.1, growth: -3 } : { ada: 0, chronic: 0, ela: 0, math: 0, growth: 0 };
}

function gradeOffset() {
  if (state.grade === "elem") return { ada: +0.7, chronic: -1.5, ela: +2.1, math: +2.4, growth: +2 };
  if (state.grade === "middle") return { ada: -0.3, chronic: +0.8, ela: -0.6, math: -1.0, growth: 0 };
  if (state.grade === "high") return { ada: -1.4, chronic: +2.9, ela: -1.8, math: -2.6, growth: -1 };
  return { ada: 0, chronic: 0, ela: 0, math: 0, growth: 0 };
}

function getFilteredCampuses() {
  const t = termOffset();
  const g = gradeOffset();
  return CAMPUSES.filter(c => {
    if (state.campus !== "all" && c.id !== state.campus) return false;
    if (state.grade !== "all" && !c.bands.includes(state.grade)) return false;
    if (state.campusSearch && !c.name.toLowerCase().includes(state.campusSearch.toLowerCase()) && !c.ward.toLowerCase().includes(state.campusSearch.toLowerCase())) return false;
    return true;
  }).map(c => ({
    ...c,
    ada: +(Math.min(99, Math.max(82, c.ada + t.ada + (state.grade === "all" ? 0 : g.ada * 0.4)))).toFixed(1),
    chronic: +(Math.max(4, c.chronic + t.chronic + (state.grade === "all" ? 0 : g.chronic * 0.4))).toFixed(1),
    ela: +(Math.min(92, Math.max(30, c.ela + t.ela + (state.grade === "all" ? 0 : g.ela * 0.4)))).toFixed(1),
    math: +(Math.min(92, Math.max(28, c.math + t.math + (state.grade === "all" ? 0 : g.math * 0.4)))).toFixed(1),
    growth: Math.round(c.growth + t.growth + g.growth)
  }));
}

function aggregateMetrics(list) {
  if (!list.length) return { scholars: 0, ada: 0, chronic: 0, ela: 0, math: 0, growth: 0, tier1: 0, tier2: 0, tier3: 0 };
  const scholars = list.reduce((s, c) => s + c.scholars, 0);
  const wAvg = (fn) => +(list.reduce((s, c) => s + fn(c) * c.scholars, 0) / scholars).toFixed(1);
  return {
    scholars,
    ada: wAvg(c => c.ada),
    chronic: wAvg(c => c.chronic),
    ela: wAvg(c => c.ela),
    math: wAvg(c => c.math),
    growth: Math.round(wAvg(c => c.growth)),
    tier1: Math.round(wAvg(c => c.tier1)),
    tier2: Math.round(wAvg(c => c.tier2)),
    tier3: Math.round(wAvg(c => c.tier3))
  };
}

function getFilteredScholars() {
  return SCHOLARS.filter(s => {
    if (state.campus !== "all" && s.campusId !== state.campus) return false;
    if (state.grade !== "all" && s.band !== state.grade) return false;
    if (state.risk !== "all" && String(s.tier) !== state.risk) return false;
    if (state.scholarSearch) {
      const q = state.scholarSearch.toLowerCase();
      if (!s.id.toLowerCase().includes(q) && !s.signal.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

function populateCampusDropdown() {
  const sel = document.getElementById("campusFilter");
  sel.innerHTML = '<option value="all">All Campuses (Network Rollup — 15 Sites)</option>' +
    CAMPUSES.map(c => `<option value="${c.id}">${c.name} (${c.grades})</option>`).join("");
  sel.value = state.campus;
}

function renderRoleContext() {
  const meta = ROLE_META[state.role];
  const campusLabel = state.campus === "all" ? "All Campuses" : (CAMPUSES.find(c => c.id === state.campus)?.name || "");
  const roleContextEl = document.getElementById("roleContext");
  const roleContextHtml = `
    <div>
      <div class="role-context-title">${meta.title} <span style="font-weight:500;color:var(--ink-muted);font-size:13px;">· ${campusLabel}</span></div>
      <div class="role-context-desc">${meta.desc}</div>
    </div>
    <span class="rbac-badge">${meta.rbac}</span>
  `;
  // Keep the prerendered markup when it already matches, so the LCP element is not repainted by script.
  if (roleContextEl.innerHTML !== roleContextHtml) roleContextEl.innerHTML = roleContextHtml;
}

function renderKPIs(agg, alertsCount) {
  const cards = [
    { label: "Active Scholars", value: agg.scholars.toLocaleString(), sub: state.campus === "all" ? "15 campuses · PreK3–12" : "Selected campus scope", delta: "+2.1% YoY", cls: "up", bar: "" },
    { label: "Avg Daily Attendance", value: agg.ada.toFixed(1) + "%", sub: "Network Target: 95.0%", delta: agg.ada >= 94 ? "On Pace" : (agg.ada - 95).toFixed(1) + "% vs Goal", cls: agg.ada >= 94 ? "up" : "warn", bar: "teal" },
    { label: "Chronic Absenteeism", value: agg.chronic.toFixed(1) + "%", sub: "10%+ missed instructional days", delta: state.term === "sy2627" ? "-1.6 pts YoY" : "Baseline SY25-26", cls: agg.chronic <= 13 ? "up" : "down", bar: "alert" },
    { label: "ELA / Math Proficiency", value: `${agg.ela.toFixed(0)}% / ${agg.math.toFixed(0)}%`, sub: "DC CAPE / MAP Benchmark", delta: "+2.4 pts ELA", cls: "up", bar: "teal" },
    { label: "Median Growth %ile", value: agg.growth + "th", sub: `${alertsCount} scholars in active alert queue`, delta: "Above 50th norm", cls: "up", bar: "gold" }
  ];
  const kpiHtml = cards.map(c => `
    <div class="kpi-card ${c.bar}">
      <div class="kpi-label"><span>${c.label}</span></div>
      <div class="kpi-value">${c.value}</div>
      <div class="kpi-meta">
        <span>${c.sub}</span>
        <span class="delta ${c.cls}">${c.delta}</span>
      </div>
    </div>
  `).join("");
  const kpiEl = document.getElementById("kpiGrid");
  if (kpiEl.innerHTML !== kpiHtml) kpiEl.innerHTML = kpiHtml;
}

function showTooltip(e, title, rows) {
  const tt = document.getElementById("chartTooltip");
  tt.innerHTML = `<div class="tt-title">${title}</div>` +
    rows.map(([k, v]) => `<div class="tt-row"><span>${k}</span><strong>${v}</strong></div>`).join("");
  tt.classList.add("visible");
  const x = Math.min(window.innerWidth - 250, e.clientX + 14);
  const y = Math.max(12, e.clientY - 24);
  tt.style.left = x + "px";
  tt.style.top = y + "px";
}
function hideTooltip() {
  document.getElementById("chartTooltip").classList.remove("visible");
}

function renderAttendanceChart(agg) {
  const baseAda = agg.ada || 93.8;
  const baseChr = agg.chronic || 14.0;
  const adaSeries = [1.4, 0.9, 0.4, -0.5, -1.2, -0.8, -0.2, 0.2, 0.5, 0.7].map(d => +(Math.min(98.5, Math.max(85, baseAda + d))).toFixed(1));
  const chrSeries = [-3.1, -2.0, -0.8, 0.6, 1.9, 1.4, 0.5, 0.1, -0.3, -0.6].map(d => +(Math.max(4, baseChr + d)).toFixed(1));

  const W = 680, H = 250, padL = 44, padR = 44, padT = 18, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const xAt = i => padL + (i / (MONTHS.length - 1)) * plotW;
  const yAda = v => padT + ((100 - v) / 16) * plotH; // 84% to 100%
  const yChr = v => padT + ((28 - v) / 28) * plotH;  // 0% to 28%

  const adaPath = adaSeries.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAda(v).toFixed(1)}`).join(" ");
  const adaArea = `${adaPath} L${xAt(MONTHS.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L${xAt(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
  const chrPath = chrSeries.map((v, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yChr(v).toFixed(1)}`).join(" ");
  const targetY = yAda(95.0);

  let grid = "";
  [100, 96, 92, 88, 84].forEach(v => {
    const y = yAda(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E6ECF5" stroke-width="1" />`;
    grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#73839C" font-size="10.5" font-family="JetBrains Mono">${v}%</text>`;
  });

  let xLabels = "";
  MONTHS.forEach((m, i) => {
    xLabels += `<text x="${xAt(i)}" y="${H - 10}" text-anchor="middle" fill="#526075" font-size="11" font-family="Inter">${m}</text>`;
  });

  let dots = "";
  MONTHS.forEach((m, i) => {
    dots += `<circle cx="${xAt(i)}" cy="${yAda(adaSeries[i])}" r="4.5" fill="#13294B" stroke="#FFFFFF" stroke-width="1.5" class="tt-pt" data-m="${m}" data-ada="${adaSeries[i]}" data-chr="${chrSeries[i]}" style="cursor:pointer" />`;
    dots += `<circle cx="${xAt(i)}" cy="${yChr(chrSeries[i])}" r="3.8" fill="#C83E3B" stroke="#FFFFFF" stroke-width="1.5" class="tt-pt" data-m="${m}" data-ada="${adaSeries[i]}" data-chr="${chrSeries[i]}" style="cursor:pointer" />`;
  });

  const el = document.getElementById("attendanceChart");
  el.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly attendance and chronic absenteeism chart">
      <defs>
        <linearGradient id="adaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#13294B" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#13294B" stop-opacity="0.01" />
        </linearGradient>
      </defs>
      ${grid}
      <line x1="${padL}" y1="${targetY}" x2="${W - padR}" y2="${targetY}" stroke="#E5A823" stroke-width="1.8" stroke-dasharray="5 4" />
      <text x="${W - padR - 4}" y="${targetY - 5}" text-anchor="end" fill="#9A6D08" font-size="10" font-weight="700" font-family="JetBrains Mono">95.0% TARGET</text>
      <path d="${adaArea}" fill="url(#adaGrad)" />
      <path d="${adaPath}" fill="none" stroke="#13294B" stroke-width="2.5" stroke-linejoin="round" />
      <path d="${chrPath}" fill="none" stroke="#C83E3B" stroke-width="2" stroke-dasharray="4 3" />
      ${dots}
      ${xLabels}
    </svg>
  `;
  el.querySelectorAll(".tt-pt").forEach(pt => {
    pt.addEventListener("mousemove", e => showTooltip(e, pt.dataset.m + " Attendance Snapshot", [
      ["Daily Attendance (ADA)", pt.dataset.ada + "%"],
      ["Chronic Absenteeism", pt.dataset.chr + "%"],
      ["Network Target", "95.0%"]
    ]));
    pt.addEventListener("mouseleave", hideTooltip);
  });
}

function renderTierBreakdown(agg) {
  const rows = [
    { name: "Attendance & Engagement", t1: agg.tier1, t2: agg.tier2, t3: agg.tier3 },
    { name: "ELA Benchmark Mastery", t1: Math.min(82, agg.tier1 - 4), t2: agg.tier2 + 3, t3: agg.tier3 + 1 },
    { name: "Math Benchmark Mastery", t1: Math.min(80, agg.tier1 - 7), t2: agg.tier2 + 4, t3: agg.tier3 + 3 },
    { name: "On-Track Promotion / Graduation", t1: Math.min(88, agg.tier1 + 5), t2: Math.max(8, agg.tier2 - 3), t3: Math.max(4, agg.tier3 - 2) }
  ];
  document.getElementById("tierBreakdown").innerHTML = rows.map(r => `
    <div class="tier-stack-row">
      <div class="tier-stack-head">
        <span>${r.name}</span>
        <span class="mono" style="font-size:11.5px;color:var(--ink-secondary)">T1 ${r.t1}% · T2 ${r.t2}% · T3 ${r.t3}%</span>
      </div>
      <div class="tier-stack-bar">
        <div class="tier-seg-1" style="width:${r.t1}%" title="Tier 1 On-Track: ${r.t1}%"></div>
        <div class="tier-seg-2" style="width:${r.t2}%" title="Tier 2 Watchlist: ${r.t2}%"></div>
        <div class="tier-seg-3" style="width:${r.t3}%" title="Tier 3 Intensive: ${r.t3}%"></div>
      </div>
    </div>
  `).join("") + `
    <div class="legend" style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border);">
      <span class="legend-item"><span class="swatch" style="background:#0E8A7D"></span>Tier 1 — On Track</span>
      <span class="legend-item"><span class="swatch" style="background:#E5A823"></span>Tier 2 — Targeted Watchlist</span>
      <span class="legend-item"><span class="swatch" style="background:#C83E3B"></span>Tier 3 — Intensive MTSS Support</span>
    </div>
  `;
}

function renderProficiencyChart(list) {
  const display = list.slice(0, 7);
  const W = 560, H = 240, padL = 40, padR = 16, padT = 18, padB = 46;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const groupW = plotW / Math.max(1, display.length);
  const barW = Math.min(22, groupW * 0.3);
  const yAt = v => padT + ((80 - Math.min(80, v)) / 80) * plotH;

  let grid = "";
  [80, 60, 40, 20, 0].forEach(v => {
    const y = yAt(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E6ECF5" stroke-width="1" />`;
    grid += `<text x="${padL - 7}" y="${y + 4}" text-anchor="end" fill="#73839C" font-size="10" font-family="JetBrains Mono">${v}%</text>`;
  });

  let bars = "";
  display.forEach((c, i) => {
    const cx = padL + i * groupW + groupW / 2;
    const hEla = padT + plotH - yAt(c.ela);
    const hMath = padT + plotH - yAt(c.math);
    bars += `<rect x="${(cx - barW - 2).toFixed(1)}" y="${yAt(c.ela).toFixed(1)}" width="${barW}" height="${hEla.toFixed(1)}" rx="3" fill="#13294B" class="prof-bar" data-name="${c.name}" data-ela="${c.ela}" data-math="${c.math}" style="cursor:pointer" />`;
    bars += `<rect x="${(cx + 2).toFixed(1)}" y="${yAt(c.math).toFixed(1)}" width="${barW}" height="${hMath.toFixed(1)}" rx="3" fill="#0E8A7D" class="prof-bar" data-name="${c.name}" data-ela="${c.ela}" data-math="${c.math}" style="cursor:pointer" />`;
    bars += `<text x="${cx.toFixed(1)}" y="${H - 14}" text-anchor="middle" fill="#4A5A73" font-size="10" font-family="Inter">${c.short}</text>`;
  });

  const el = document.getElementById("proficiencyChart");
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="ELA and Math proficiency chart">${grid}${bars}</svg>`;
  el.querySelectorAll(".prof-bar").forEach(b => {
    b.addEventListener("mousemove", e => showTooltip(e, b.dataset.name, [
      ["ELA Proficiency", b.dataset.ela + "%"],
      ["Math Proficiency", b.dataset.math + "%"]
    ]));
    b.addEventListener("mouseleave", hideTooltip);
  });
}

function renderGrowthChart(agg) {
  const bands = [
    { label: "PreK3–2", ela: agg.growth + 4, math: agg.growth + 1 },
    { label: "Grades 3–5", ela: agg.growth + 2, math: agg.growth - 1 },
    { label: "Grades 6–8", ela: agg.growth - 1, math: agg.growth - 3 },
    { label: "Grades 9–12", ela: agg.growth + 1, math: agg.growth - 2 }
  ];
  const W = 560, H = 240, padL = 42, padR = 20, padT = 18, padB = 42;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const xAt = i => padL + (i + 0.5) * (plotW / bands.length);
  const yAt = v => padT + ((85 - Math.min(85, Math.max(30, v))) / 55) * plotH;

  let grid = "";
  [80, 70, 60, 50, 40].forEach(v => {
    const y = yAt(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${v === 50 ? '#C3CFE0' : '#E6ECF5'}" stroke-width="${v === 50 ? 1.5 : 1}" stroke-dasharray="${v === 50 ? '4 4' : ''}" />`;
    grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#73839C" font-size="10" font-family="JetBrains Mono">${v}th</text>`;
  });

  const elaPath = bands.map((b, i) => `${i === 0 ? "M" : "L"}${xAt(i)},${yAt(b.ela)}`).join(" ");
  const mathPath = bands.map((b, i) => `${i === 0 ? "M" : "L"}${xAt(i)},${yAt(b.math)}`).join(" ");
  let nodes = "";
  bands.forEach((b, i) => {
    nodes += `<circle cx="${xAt(i)}" cy="${yAt(b.ela)}" r="5" fill="#0E8A7D" stroke="#FFF" stroke-width="1.5" class="g-pt" data-lbl="${b.label}" data-ela="${b.ela}" data-math="${b.math}" style="cursor:pointer" />`;
    nodes += `<circle cx="${xAt(i)}" cy="${yAt(b.math)}" r="5" fill="#E5A823" stroke="#FFF" stroke-width="1.5" class="g-pt" data-lbl="${b.label}" data-ela="${b.ela}" data-math="${b.math}" style="cursor:pointer" />`;
    nodes += `<text x="${xAt(i)}" y="${H - 12}" text-anchor="middle" fill="#4A5A73" font-size="11" font-family="Inter">${b.label}</text>`;
  });

  const el = document.getElementById("growthChart");
  el.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Cohort growth percentile chart">
      ${grid}
      <text x="${W - padR - 4}" y="${yAt(50) - 5}" text-anchor="end" fill="#73839C" font-size="9.5" font-family="JetBrains Mono">50TH NATIONAL NORM</text>
      <path d="${elaPath}" fill="none" stroke="#0E8A7D" stroke-width="2.6" />
      <path d="${mathPath}" fill="none" stroke="#E5A823" stroke-width="2.6" />
      ${nodes}
    </svg>
  `;
  el.querySelectorAll(".g-pt").forEach(pt => {
    pt.addEventListener("mousemove", e => showTooltip(e, pt.dataset.lbl + " Growth Percentile", [
      ["ELA Median Growth", pt.dataset.ela + "th %ile"],
      ["Math Median Growth", pt.dataset.math + "th %ile"]
    ]));
    pt.addEventListener("mouseleave", hideTooltip);
  });
}

function renderCampusTable(list) {
  document.getElementById("campusTableBody").innerHTML = list.map(c => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td class="mono">${c.grades}</td>
      <td>${c.ward}</td>
      <td class="mono">${c.scholars}</td>
      <td>
        <div class="bar-inline">
          <div class="bar-track"><div class="bar-fill" style="width:${c.ada}%;background:${c.ada >= 94 ? '#0E8A7D' : '#E5A823'}"></div></div>
          <span class="mono">${c.ada.toFixed(1)}%</span>
        </div>
      </td>
      <td><span class="tier-pill ${c.chronic >= 16 ? 'tier-3' : c.chronic >= 13 ? 'tier-2' : 'tier-1'}">${c.chronic.toFixed(1)}%</span></td>
      <td class="mono">${c.ela.toFixed(1)}%</td>
      <td class="mono">${c.math.toFixed(1)}%</td>
      <td class="mono">${c.growth}th</td>
      <td><div class="row-actions"><button class="action-link" data-drill="${c.id}">Principal</button><button class="action-link action-scholar" data-campus-scholar="${c.id}">Scholar Drawer →</button></div></td>
    </tr>
  `).join("") || '<tr><td colspan="10" style="text-align:center;color:var(--ink-muted);padding:24px;">No campuses match the selected filters.</td></tr>';

  document.querySelectorAll("[data-campus-scholar]").forEach(btn => {
    btn.addEventListener("click", () => {
      const cid = btn.dataset.campusScholar;
      const match = SCHOLARS.find(s => s.campusId === cid) || SCHOLARS[0];
      if (match) openScholarModal(match.id);
    });
  });

  document.querySelectorAll("[data-drill]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.role = "principal";
      state.campus = btn.dataset.drill;
      syncControls();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function renderAlertTable(scholars) {
  document.getElementById("alertTableBody").innerHTML = scholars.map(s => {
    const camp = CAMPUSES.find(c => c.id === s.campusId)?.short || s.campusId;
    return `
      <tr>
        <td class="mono"><strong>${s.id}</strong></td>
        <td>${camp}</td>
        <td class="mono">Gr ${s.grade}</td>
        <td><span class="tier-pill tier-${s.tier}">Tier ${s.tier}</span></td>
        <td class="mono">${s.ada.toFixed(1)}%</td>
        <td class="mono">${s.absences} days</td>
        <td class="mono">ELA ${s.elaGrowth}th / Math ${s.mathGrowth}th</td>
        <td>${s.signal}</td>
        <td><button class="action-link action-scholar" data-scholar="${s.id}">Scholar Drill-Down →</button></td>
      </tr>
    `;
  }).join("") || '<tr><td colspan="9" style="text-align:center;color:var(--ink-muted);padding:24px;">No scholars match the active alert filters.</td></tr>';

  document.querySelectorAll("[data-scholar]").forEach(btn => {
    btn.addEventListener("click", () => openScholarModal(btn.dataset.scholar));
  });
}

function renderPipelines() {
  document.getElementById("pipelineGrid").innerHTML = PIPELINES.map(p => `
    <div class="pipe-card">
      <div class="pipe-head">
        <div class="pipe-name">${p.name}</div>
        <span class="pipe-status">${p.status}</span>
      </div>
      <div class="pipe-meta">${p.tech} · <strong>${p.schedule}</strong></div>
      <div class="pipe-stats">
        <div><div class="pipe-stat-lbl">Synced Volume</div><div class="pipe-stat-val">${p.records}</div></div>
        <div><div class="pipe-stat-lbl">Golden ID Match</div><div class="pipe-stat-val">${p.match}</div></div>
      </div>
      <div style="margin-top:9px;font-size:11.5px;color:var(--ink-muted);">Validation: ${p.checks}</div>
    </div>
  `).join("");
}

function ensureScholarDrillData(s) {
  if (s._drillReady) return;
  const baseAda = s.ada;
  s.monthlyAda = [
    { m: "Sep", v: Math.min(99, +(baseAda + 3.2).toFixed(1)) },
    { m: "Oct", v: Math.min(99, +(baseAda + 1.4).toFixed(1)) },
    { m: "Nov", v: Math.max(68, +(baseAda - 1.1).toFixed(1)) },
    { m: "Dec", v: +baseAda.toFixed(1) }
  ];
  const baseRitEla = 192 + (Number(s.grade) || 6) * 3;
  const baseRitMath = 188 + (Number(s.grade) || 6) * 3;
  s.assessments = {
    mapEla: { fall: baseRitEla - 5, winter: baseRitEla, springGoal: baseRitEla + 7, pct: s.elaGrowth },
    mapMath: { fall: baseRitMath - 4, winter: baseRitMath, springGoal: baseRitMath + 6, pct: s.mathGrowth },
    parccLevel: s.tier === 3 ? "Level 2 (Partially Met — Targeted Support)" : s.tier === 2 ? "Level 3 (Approaching Expectations)" : "Level 4 (Met Expectations)"
  };
  s.interventions = s.tier === 3 ? [
    { name: "Tier 3 Attendance Check-In / Check-Out (CICO)", owner: "Attendance Counselor", status: "Active" },
    { name: "Small-Group Foundational Reading / Math Lab (4x/wk)", owner: "Interventionist", status: "Active" },
    { name: "Family Care Coordination & Transit Barrier Check", owner: "Social Worker", status: "Scheduled" }
  ] : [
    { name: "Tier 2 Targeted MAP Skill Group (2x/wk)", owner: "Instructional Coach", status: "Active" },
    { name: "Weekly Advisory Goal-Setting Conference", owner: "Homeroom Advisor", status: "Monitoring" }
  ];
  s.notes = [
    { date: "Dec 18, 2026", author: "Ms. R. Carter (Counselor)", text: "Scholar engaged strongly in advisory; morning transit delay noted on Mondays." },
    { date: "Dec 11, 2026", author: "Mr. D. Brooks (ELA Lead)", text: "Showed +5 RIT gain on winter MAP informational text strand after small-group work." }
  ];
  s.outreachLog = [
    { date: "Dec 19, 2026 · 3:15 PM", channel: "Phone Call", summary: "Spoke with guardian; confirmed winter break reading packet & January morning check-in." },
    { date: "Dec 10, 2026 · 9:40 AM", channel: "SMS / ParentSquare", summary: "Shared biweekly attendance summary and positive advisory recognition." }
  ];
  s._drillReady = true;
}

function renderScholarDrawerBody(s) {
  ensureScholarDrillData(s);
  const camp = CAMPUSES.find(c => c.id === s.campusId)?.name || s.campusId;
  const barsHtml = s.monthlyAda.map(pt => {
    const h = Math.max(18, Math.round(((pt.v - 65) / 35) * 76));
    const col = pt.v >= 95 ? "#0E8A7D" : pt.v >= 90 ? "#E5A823" : "#C93B3B";
    return `
      <div class="mini-bar-col">
        <span class="mono mini-bar-val">${pt.v}%</span>
        <div class="mini-bar-track"><div class="mini-bar-fill" style="height:${h}px;background:${col}"></div></div>
        <span class="mini-bar-lbl">${pt.m}</span>
      </div>
    `;
  }).join("");

  document.getElementById("scholarModalTitle").textContent = `Scholar Drill-Down — ${s.id} (Illustrative Sample)`;
  document.getElementById("scholarModalBody").innerHTML = `
    <div class="ferpa-banner" role="note">
      <strong>FERPA-Safe Synthetic Sample Record:</strong> Illustrative scholar profile for RFP evaluation — zero real student PII.
    </div>

    <div class="drill-kpi-grid">
      <div class="pipe-card"><div class="pipe-stat-lbl">Campus</div><div style="font-weight:700;color:var(--navy)">${camp}</div></div>
      <div class="pipe-card"><div class="pipe-stat-lbl">Grade &amp; MTSS Tier</div><div><span class="mono">Grade ${s.grade}</span> · <span class="tier-pill tier-${s.tier}">MTSS Tier ${s.tier}</span></div></div>
      <div class="pipe-card"><div class="pipe-stat-lbl">YTD Attendance</div><div class="mono" style="font-weight:700">${s.ada.toFixed(1)}% (${s.absences} absences)</div></div>
      <div class="pipe-card"><div class="pipe-stat-lbl">PARCC Readiness</div><div style="font-size:12px;font-weight:600">${s.assessments.parccLevel}</div></div>
    </div>

    <div class="drill-two-col">
      <div class="pipe-card">
        <div class="pipe-stat-lbl">Monthly Attendance Trend (Target 95%)</div>
        <div class="mini-bar-chart">${barsHtml}</div>
      </div>
      <div class="pipe-card">
        <div class="pipe-stat-lbl">NWEA MAP Growth Trajectory (RIT)</div>
        <div class="map-traj-row">
          <span><strong>ELA</strong> (${s.assessments.mapEla.pct}th %ile)</span>
          <span class="mono">Fall ${s.assessments.mapEla.fall} → Win ${s.assessments.mapEla.winter} → Goal ${s.assessments.mapEla.springGoal}</span>
        </div>
        <div class="map-traj-row">
          <span><strong>Math</strong> (${s.assessments.mapMath.pct}th %ile)</span>
          <span class="mono">Fall ${s.assessments.mapMath.fall} → Win ${s.assessments.mapMath.winter} → Goal ${s.assessments.mapMath.springGoal}</span>
        </div>
        <div style="margin-top:8px;font-size:11.5px;color:var(--ink-muted)">Signal: ${s.signal}</div>
      </div>
    </div>

    <div class="pipe-card" style="margin-bottom:12px;">
      <div class="pipe-stat-lbl">Active MTSS Tier ${s.tier} Interventions</div>
      <ul class="drill-list">
        ${s.interventions.map(iv => `<li><span><strong>${iv.name}</strong> <span class="muted-xs">(${iv.owner})</span></span><span class="pipe-status">${iv.status}</span></li>`).join("")}
      </ul>
    </div>

    <div class="pipe-card" style="margin-bottom:12px;">
      <div class="pipe-stat-lbl">Counselor &amp; Teacher Notes</div>
      <ul class="drill-notes-list">
        ${s.notes.map(n => `<li><div class="muted-xs"><strong>${n.author}</strong> · ${n.date}</div><div>${n.text}</div></li>`).join("")}
      </ul>
      <div class="drill-inline-form">
        <input type="text" id="newScholarNoteInput" placeholder="Add illustrative counselor/teacher note..." aria-label="Add counselor or teacher note" />
        <button type="button" class="btn" id="btnAddScholarNote">Add Note</button>
      </div>
    </div>

    <div class="pipe-card">
      <div class="pipe-stat-lbl">Family Outreach Log · <span id="outreachStatus" class="mono" style="color:var(--teal-ink);">${s.outreach}</span></div>
      <ul class="drill-notes-list">
        ${s.outreachLog.map(o => `<li><div class="muted-xs"><strong>${o.channel}</strong> · ${o.date}</div><div>${o.summary}</div></li>`).join("")}
      </ul>
      <div class="drill-inline-form">
        <select id="outreachChannelSelect" aria-label="Outreach channel">
          <option value="Phone Call">Phone Call</option>
          <option value="SMS / ParentSquare">SMS / ParentSquare</option>
          <option value="Home Visit">Home Visit</option>
          <option value="Family Conference">Family Conference</option>
        </select>
        <input type="text" id="newOutreachInput" placeholder="Log family outreach note..." aria-label="Family outreach note" />
        <button type="button" class="btn btn-primary" id="btnAddOutreachEntry">Log</button>
      </div>
    </div>
  `;

  document.getElementById("btnAddScholarNote")?.addEventListener("click", () => {
    const inp = document.getElementById("newScholarNoteInput");
    const txt = (inp?.value || "").trim();
    if (!txt) return;
    s.notes.unshift({ date: "Dec 23, 2026", author: "Staff Demo User", text: txt });
    renderScholarDrawerBody(s);
  });

  document.getElementById("btnAddOutreachEntry")?.addEventListener("click", () => {
    const ch = document.getElementById("outreachChannelSelect")?.value || "Phone Call";
    const inp = document.getElementById("newOutreachInput");
    const txt = (inp?.value || "").trim() || "Completed family check-in regarding attendance and winter MAP goals.";
    const ts = "Dec 23, 2026 · " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    s.outreachLog.unshift({ date: ts, channel: ch, summary: txt });
    s.outreach = ch + " logged (" + ts + ")";
    renderScholarDrawerBody(s);
  });
}

function openScholarModal(id) {
  const s = SCHOLARS.find(x => x.id === id);
  if (!s) return;
  state.selectedScholarId = id;
  renderScholarDrawerBody(s);
  document.getElementById("scholarBackdrop").classList.add("open");
}

function buildSummaryText(list, agg, alerts) {
  const campusLabel = state.campus === "all" ? "All 15 Campuses (Network Rollup)" : (CAMPUSES.find(c => c.id === state.campus)?.name || "");
  return [
    "================================================================",
    "FRIENDSHIP PUBLIC CHARTER SCHOOL — UNIFIED DATA EXECUTIVE BRIEF",
    "Interactive Prototype by DynamicDuo LLC | ILLUSTRATIVE SAMPLE DATA",
    "================================================================",
    `Active Role View : ${ROLE_META[state.role].title}`,
    `Campus Scope     : ${campusLabel}`,
    `Grade Band       : ${document.getElementById("gradeFilter").selectedOptions[0].text}`,
    `School Year      : ${document.getElementById("termFilter").selectedOptions[0].text}`,
    `Generated        : ${new Date().toLocaleString()}`,
    "",
    "1. KEY NETWORK / CAMPUS METRICS",
    `   - Active Scholars          : ${agg.scholars.toLocaleString()}`,
    `   - Average Daily Attendance : ${agg.ada.toFixed(1)}% (Target: 95.0%)`,
    `   - Chronic Absenteeism Rate : ${agg.chronic.toFixed(1)}% (10%+ missed days)`,
    `   - ELA Proficiency          : ${agg.ela.toFixed(1)}%`,
    `   - Math Proficiency         : ${agg.math.toFixed(1)}%`,
    `   - Median RIT Growth %ile   : ${agg.growth}th percentile`,
    "",
    "2. EARLY-WARNING INTERVENTION SUMMARY",
    `   - Active Alert Queue Count : ${alerts.length} scholars`,
    `   - Tier 3 (Intensive)       : ${alerts.filter(a => a.tier === 3).length} scholars`,
    `   - Tier 2 (Watchlist)       : ${alerts.filter(a => a.tier === 2).length} scholars`,
    "",
    "3. CAMPUS SNAPSHOT (TOP FILTERED SITES)",
    ...list.slice(0, 6).map(c => `   - ${c.short.padEnd(15)} | ADA ${c.ada.toFixed(1)}% | Chronic ${c.chronic.toFixed(1)}% | ELA ${c.ela.toFixed(1)}% | Math ${c.math.toFixed(1)}%`),
    "",
    "NOTE: All metrics are synthetic illustrative sample data prepared for",
    "the Friendship PCS Unified Data Dashboard Design & Development RFP."
  ].join("\n");
}

function downloadCsv(list) {
  const header = "Campus,Grades,Ward,Scholars,ADA_Pct,Chronic_Absenteeism_Pct,ELA_Prof_Pct,Math_Prof_Pct,Median_Growth_Pctile\n";
  const rows = list.map(c => `"${c.name}","${c.grades}","${c.ward}",${c.scholars},${c.ada},${c.chronic},${c.ela},${c.math},${c.growth}`).join("\n");
  const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `fpcs-unified-dashboard-sample-${state.campus}-${state.term}.csv`;
  a.click();
}

function syncControls() {
  document.querySelectorAll(".role-btn").forEach(b => {
    const active = b.dataset.role === state.role;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });
  document.getElementById("campusFilter").value = state.campus;
  document.getElementById("gradeFilter").value = state.grade;
  document.getElementById("termFilter").value = state.term;
  document.getElementById("riskFilter").value = state.risk;
}

function render() {
  const list = getFilteredCampuses();
  const agg = aggregateMetrics(list);
  const alerts = getFilteredScholars();
  renderRoleContext();
  renderKPIs(agg, alerts.length);
  renderAttendanceChart(agg);
  renderTierBreakdown(agg);
  renderProficiencyChart(list);
  renderGrowthChart(agg);
  renderCampusTable(list);
  renderAlertTable(alerts);
  renderPipelines();
  document.getElementById("summaryPre").textContent = buildSummaryText(list, agg, alerts);
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  populateCampusDropdown();

  document.querySelectorAll(".role-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.role = btn.dataset.role;
      if (state.role === "principal" && state.campus === "all") state.campus = "southeast";
      if (state.role === "executive") state.campus = "all";
      syncControls();
      render();
    });
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach(b => { b.classList.toggle("active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
      ["overview", "alerts", "warehouse"].forEach(t => {
        document.getElementById("tab-" + t).classList.toggle("hidden", t !== state.tab);
      });
    });
  });

  document.getElementById("campusFilter").addEventListener("change", e => { state.campus = e.target.value; render(); });
  document.getElementById("gradeFilter").addEventListener("change", e => { state.grade = e.target.value; render(); });
  document.getElementById("termFilter").addEventListener("change", e => { state.term = e.target.value; render(); });
  document.getElementById("riskFilter").addEventListener("change", e => { state.risk = e.target.value; render(); });
  document.getElementById("campusSearch").addEventListener("input", e => { state.campusSearch = e.target.value; render(); });
  document.getElementById("scholarSearch").addEventListener("input", e => { state.scholarSearch = e.target.value; render(); });

  document.getElementById("btnDownloadCsv").addEventListener("click", () => downloadCsv(getFilteredCampuses()));

  const expBg = document.getElementById("exportBackdrop");
  document.getElementById("btnExportModal").addEventListener("click", () => expBg.classList.add("open"));
  document.getElementById("closeExportModal").addEventListener("click", () => expBg.classList.remove("open"));
  document.getElementById("btnDoneModal").addEventListener("click", () => expBg.classList.remove("open"));
  document.getElementById("btnCopyBrief").addEventListener("click", () => {
    navigator.clipboard?.writeText(document.getElementById("summaryPre").textContent || "");
    const btn = document.getElementById("btnCopyBrief");
    btn.textContent = "Copied!";
    setTimeout(() => btn.textContent = "Copy Summary", 1500);
  });
  document.getElementById("btnPrintBrief").addEventListener("click", () => window.print());

  const schBg = document.getElementById("scholarBackdrop");
  document.getElementById("closeScholarModal").addEventListener("click", () => schBg.classList.remove("open"));
  document.getElementById("btnCloseScholar").addEventListener("click", () => schBg.classList.remove("open"));
  document.getElementById("btnLogOutreach").addEventListener("click", () => {
    const s = SCHOLARS.find(x => x.id === state.selectedScholarId);
    if (s) {
      s.outreach = "Outreach logged (" + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + ")";
      const el = document.getElementById("outreachStatus");
      if (el) el.textContent = s.outreach;
    }
  });


  // ==================== WCAG 2.1 AA ACCESSIBILITY TOOLBAR ====================
  const A11Y_KEY = "fpcs_a11y_prefs_v1";
  const a11yPrefs = (() => {
    try { return JSON.parse(localStorage.getItem(A11Y_KEY) || "{}"); } catch { return {}; }
  })();

  function applyA11yPrefs() {
    const font = a11yPrefs.font || "100";
    const contrast = Boolean(a11yPrefs.contrast);
    const focus = Boolean(a11yPrefs.focus);
    document.documentElement.setAttribute("data-a11y-font", font);
    document.documentElement.classList.toggle("a11y-high-contrast", contrast);
    document.documentElement.classList.toggle("a11y-enhanced-focus", focus);

    document.querySelectorAll("button[data-a11y-font]").forEach(btn => {
      const active = btn.dataset.a11yFont === font;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const hcBtn = document.getElementById("btnHighContrast");
    if (hcBtn) {
      hcBtn.classList.toggle("active", contrast);
      hcBtn.setAttribute("aria-pressed", String(contrast));
    }
    const fcBtn = document.getElementById("btnFocusOutlines");
    if (fcBtn) {
      fcBtn.classList.toggle("active", focus);
      fcBtn.setAttribute("aria-pressed", String(focus));
    }
    try { localStorage.setItem(A11Y_KEY, JSON.stringify({ font, contrast, focus })); } catch {}
  }

  document.querySelectorAll("button[data-a11y-font]").forEach(btn => {
    btn.addEventListener("click", () => {
      a11yPrefs.font = btn.dataset.a11yFont;
      applyA11yPrefs();
    });
  });
  document.getElementById("btnHighContrast")?.addEventListener("click", () => {
    a11yPrefs.contrast = !a11yPrefs.contrast;
    applyA11yPrefs();
  });
  document.getElementById("btnFocusOutlines")?.addEventListener("click", () => {
    a11yPrefs.focus = !a11yPrefs.focus;
    applyA11yPrefs();
  });
  document.getElementById("btnResetA11y")?.addEventListener("click", () => {
    a11yPrefs.font = "100";
    a11yPrefs.contrast = false;
    a11yPrefs.focus = false;
    applyA11yPrefs();
  });
  applyA11yPrefs();

  render();
});

(function () {
  var t = document.getElementById("btnHighContrast");
  var toggle = document.getElementById("a11yPanelToggle");
  var bar = document.querySelector(".a11y-toolbar");
  if (!toggle || !bar) return;
  toggle.addEventListener("click", function () {
    toggle.setAttribute("aria-expanded", String(bar.classList.toggle("is-open")));
  });
})();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
