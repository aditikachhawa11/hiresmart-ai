/* =====================================================================
   HireSmart AI — SVG Charts (no dependencies)
   ===================================================================== */
(function () {
  "use strict";

  function polar(cx, cy, r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  /* ---------- Donut ---------- */
  function donut(data, opts) {
    opts = opts || {};
    const size = opts.size || 180;
    const cx = size / 2, cy = size / 2;
    const r = size / 2 - (opts.stroke || 18);
    const total = data.reduce((a, d) => a + d.value, 0) || 1;
    let angle = 0;
    const segs = data.map((d) => {
      const portion = (d.value / total) * 360;
      const seg = { ...d, start: angle, end: angle + portion, large: portion > 180 ? 1 : 0 };
      angle += portion;
      return seg;
    });
    const arcs = segs.map((s) => {
      const a = polar(cx, cy, r, s.start);
      const b = polar(cx, cy, r, s.end);
      return `<path d="M ${a.x} ${a.y} A ${r} ${r} 0 ${s.large} 1 ${b.x} ${b.y}" stroke="${s.color}" stroke-width="${opts.stroke || 18}" fill="none" stroke-linecap="butt"/>`;
    }).join("");
    const center = opts.centerLabel
      ? `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="${opts.centerSize || 22}" font-weight="800" fill="#1e293b">${opts.centerLabel}</text>
         <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#64748b" font-weight="600">${opts.centerSub || ""}</text>`
      : "";
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${arcs}${center}</svg>`;
  }

  /* ---------- Bar chart (vertical, grouped option) ---------- */
  function bars(series, opts) {
    opts = opts || {};
    const w = opts.width || 560, h = opts.height || 230;
    const pad = { t: 20, r: 16, b: 34, l: 40 };
    const cw = w - pad.l - pad.r, ch = h - pad.t - pad.b;
    const labels = series[0].points.map((p) => p.x);
    const max = opts.max || Math.max(...series.flatMap((s) => s.points.map((p) => p.y))) * 1.15;
    const groupW = cw / labels.length;
    const barGap = 6;
    const nSeries = series.length;
    const barW = (groupW - barGap * 2) / nSeries;

    const yTicks = 4;
    let grid = "";
    for (let i = 0; i <= yTicks; i++) {
      const y = pad.t + (ch / yTicks) * i;
      const val = Math.round(max - (max / yTicks) * i);
      grid += `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#eef2f7" stroke-width="1"/>
               <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#94a3b8">${val}</text>`;
    }

    let barsHtml = "";
    labels.forEach((lab, gi) => {
      series.forEach((s, si) => {
        const p = s.points[gi];
        const bh = (p.y / max) * ch;
        const x = pad.l + gi * groupW + barGap + si * barW;
        const y = pad.t + ch - bh;
        const rx = Math.min(4, barW / 2);
        barsHtml += `<rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="${rx}" fill="${s.color}">
          <title>${lab}: ${p.y}</title></rect>`;
      });
      const lx = pad.l + gi * groupW + groupW / 2;
      barsHtml += `<text x="${lx}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#64748b" font-weight="600">${lab}</text>`;
    });

    return `<svg width="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">${grid}${barsHtml}</svg>`;
  }

  /* ---------- Horizontal bars ---------- */
  function hbars(data, opts) {
    opts = opts || {};
    const rowH = opts.rowH || 34;
    const gap = 9;
    const labelW = 130;
    const valW = 50;
    const w = opts.width || 460;
    const h = data.length * (rowH + gap) + 4;
    const trackX = labelW;
    const trackW = w - labelW - valW;
    let rows = "";
    data.forEach((d, i) => {
      const y = i * (rowH + gap);
      const fw = (d.value / (opts.max || Math.max(...data.map((x) => x.value)))) * trackW;
      rows += `<text x="0" y="${y + rowH / 2 + 4}" font-size="12" fill="#334155" font-weight="600">${d.label}</text>
        <rect x="${trackX}" y="${y + 4}" width="${trackW}" height="${rowH - 8}" rx="7" fill="#f1f5f9"/>
        <rect x="${trackX}" y="${y + 4}" width="${fw}" height="${rowH - 8}" rx="7" fill="${d.color}">
          <title>${d.label}: ${d.value}${opts.suffix || ""}</title></rect>
        <text x="${w - 6}" y="${y + rowH / 2 + 4}" text-anchor="end" font-size="12" fill="#475569" font-weight="700">${d.value}${opts.suffix || ""}</text>`;
    });
    return `<svg width="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">${rows}</svg>`;
  }

  /* ---------- Line / area chart ---------- */
  function line(series, opts) {
    opts = opts || {};
    const w = opts.width || 560, h = opts.height || 230;
    const pad = { t: 20, r: 16, b: 34, l: 40 };
    const cw = w - pad.l - pad.r, ch = h - pad.t - pad.b;
    const labels = series[0].points.map((p) => p.x);
    const max = opts.max || Math.max(...series.flatMap((s) => s.points.map((p) => p.y))) * 1.2;
    const stepX = cw / (labels.length - 1 || 1);

    const yTicks = 4;
    let grid = "";
    for (let i = 0; i <= yTicks; i++) {
      const y = pad.t + (ch / yTicks) * i;
      const val = Math.round(max - (max / yTicks) * i);
      grid += `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="#eef2f7" stroke-width="1"/>
               <text x="${pad.l - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#94a3b8">${val}</text>`;
    }

    let xLabels = "";
    labels.forEach((lab, i) => {
      xLabels += `<text x="${pad.l + stepX * i}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#64748b" font-weight="600">${lab}</text>`;
    });

    const paths = series.map((s) => {
      const pts = s.points.map((p, i) => [pad.l + stepX * i, pad.t + ch - (p.y / max) * ch]);
      const linePath = pts.map((p, i) => (i === 0 ? "M" : "L") + " " + p[0] + " " + p[1]).join(" ");
      const areaPath = linePath + ` L ${pts[pts.length - 1][0]} ${pad.t + ch} L ${pts[0][0]} ${pad.t + ch} Z`;
      const dots = pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#fff" stroke="${s.color}" stroke-width="2"/>`).join("");
      const gradId = "g" + Math.random().toString(36).slice(2, 8);
      return `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${s.color}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${s.color}" stop-opacity="0"/>
        </linearGradient></defs>
        <path d="${areaPath}" fill="url(#${gradId})"/>
        <path d="${linePath}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${dots}`;
    }).join("");

    return `<svg width="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">${grid}${paths}${xLabels}</svg>`;
  }

  /* ---------- Gauge (single value ring) ---------- */
  function gauge(value, opts) {
    opts = opts || {};
    const size = opts.size || 150;
    const cx = size / 2, cy = size / 2;
    const r = size / 2 - 14;
    const circ = 2 * Math.PI * r;
    const pct = Math.max(0, Math.min(100, value)) / 100;
    const color = value >= 85 ? "#16a34a" : value >= 70 ? "#f59e0b" : value >= 55 ? "#f97316" : "#dc2626";
    const bg = "#eef2f7";
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${bg}" stroke-width="13"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="13" stroke-linecap="round"
        stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct)}" transform="rotate(-90 ${cx} ${cy})"
        style="transition:stroke-dashoffset .5s ease"/>
      <text x="${cx}" y="${cy + 2}" text-anchor="middle" font-size="${opts.font || 30}" font-weight="800" fill="#1e293b">${value}</text>
      <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="13" fill="#94a3b8" font-weight="600">${opts.label || "%"}</text>
    </svg>`;
  }

  window.HS = window.HS || {};
  window.HS.charts = { donut, bars, hbars, line, gauge };
})();
