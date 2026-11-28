// Indonesia in Numbers — small SVG chart builders. Every chart is drawn
// from the numbers in data.js, so the picture always matches the table
// beside it. No chart library: plain SVG, big labels, value on every bar.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return m * p;
}

// Vertical bars with the value printed on top of each bar.
export function barChart(points, opts) {
  const o = Object.assign({ width: 640, height: 300, unit: "", decimals: 1, highlight: -1, colour: "#0f766e", hiColour: "#c14e24", min: 0 }, opts || {});
  const w = o.width, h = o.height, padL = 44, padB = 30, padT = 30, padR = 10;
  const vals = points.map((p) => p.value);
  const lo = Math.min(o.min, Math.min.apply(null, vals));
  const hi = niceMax(Math.max.apply(null, vals));
  const iw = w - padL - padR, ih = h - padT - padB;
  const bw = iw / points.length;
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const y0 = y(0); // zero line: bars for negative values hang below it
  let s = "";
  s += '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(o.label || "Bar chart") + '">';
  s += '<line x1="' + padL + '" y1="' + y0.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y0.toFixed(1) + '" stroke="#c9bfa8" stroke-width="1"/>';
  s += '<text x="8" y="' + (padT + 4) + '" font-size="12" fill="#5c6b62">' + esc(o.unit) + "</text>";
  points.forEach((p, i) => {
    const x = padL + i * bw + bw * 0.18;
    const bwid = bw * 0.64;
    const top = Math.min(y(p.value), y0);
    const col = i === o.highlight ? o.hiColour : o.colour;
    s += '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bwid.toFixed(1) + '" height="' + Math.max(1, Math.abs(y0 - y(p.value))).toFixed(1) + '" rx="3" fill="' + col + '"/>';
    s += '<text x="' + (x + bwid / 2).toFixed(1) + '" y="' + (top - 7).toFixed(1) + '" font-size="13" font-weight="700" fill="#14261f" text-anchor="middle">' + p.value.toFixed(o.decimals) + "</text>";
    s += '<text x="' + (x + bwid / 2).toFixed(1) + '" y="' + (padT + ih + 20) + '" font-size="12" fill="#3d4a43" text-anchor="middle">' + esc(p.label) + "</text>";
  });
  s += "</svg>";
  return s;
}

// Line chart with dots and a value label above each dot.
export function lineChart(points, opts) {
  const o = Object.assign({ width: 640, height: 300, unit: "", decimals: 1, colour: "#0f766e" }, opts || {});
  const w = o.width, h = o.height, padL = 48, padB = 30, padT = 32, padR = 16;
  const vals = points.map((p) => p.value);
  const lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
  const span = hi - lo || 1;
  const floor = lo - span * 0.25, ceil = hi + span * 0.25;
  const iw = w - padL - padR, ih = h - padT - padB;
  const x = (i) => padL + (points.length === 1 ? iw / 2 : (i / (points.length - 1)) * iw);
  const y = (v) => padT + ih - ((v - floor) / (ceil - floor)) * ih;
  let s = "";
  s += '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(o.label || "Line chart") + '">';
  s += '<text x="8" y="' + (padT - 10) + '" font-size="12" fill="#5c6b62">' + esc(o.unit) + "</text>";
  s += '<polyline points="' + points.map((p, i) => x(i).toFixed(1) + "," + y(p.value).toFixed(1)).join(" ") + '" fill="none" stroke="' + o.colour + '" stroke-width="3" stroke-linejoin="round"/>';
  points.forEach((p, i) => {
    s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1) + '" r="5" fill="#fffdf8" stroke="' + o.colour + '" stroke-width="3"/>';
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (y(p.value) - 11).toFixed(1) + '" font-size="13" font-weight="700" fill="#14261f" text-anchor="middle">' + p.value.toFixed(o.decimals) + "</text>";
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (padT + ih + 20) + '" font-size="12" fill="#3d4a43" text-anchor="middle">' + esc(p.label) + "</text>";
  });
  s += "</svg>";
  return s;
}

// Horizontal bars, for ranked lists such as provinces.
export function hbarChart(rows, opts) {
  const o = Object.assign({ width: 640, rowH: 44, unit: "", decimals: 2, colour: "#0f766e" }, opts || {});
  const max = Math.max.apply(null, rows.map((r) => r.value));
  const h = rows.length * o.rowH + 14;
  const padL = 132, padR = 74;
  let s = "";
  s += '<svg viewBox="0 0 ' + o.width + " " + h + '" role="img" aria-label="' + esc(o.label || "Ranked bars") + '">';
  rows.forEach((r, i) => {
    const y = 8 + i * o.rowH;
    const bw = ((o.width - padL - padR) * r.value) / max;
    s += '<text x="' + (padL - 10) + '" y="' + (y + 19) + '" font-size="13" fill="#14261f" text-anchor="end">' + esc(r.label) + "</text>";
    s += '<rect x="' + padL + '" y="' + (y + 4) + '" width="' + Math.max(2, bw).toFixed(1) + '" height="22" rx="3" fill="' + o.colour + '"/>';
    s += '<text x="' + (padL + bw + 8).toFixed(1) + '" y="' + (y + 20) + '" font-size="13" font-weight="700" fill="#14261f">' + r.value.toFixed(o.decimals) + esc(o.unit) + "</text>";
  });
  s += "</svg>";
  return s;
}
