/* MALAYSIA STATBOOK — chart renderers (charts.js)
   All charts are inline SVG built from local data. No libraries, no fetch.
   Every chart carries Y-axis numbers and gridlines; value labels never collide
   with benchmark lines (the benchmark label sits in the chart's top margin). */
"use strict";

var CHART_COLORS = {
  ink: "#16233a", muted: "#5a6b7f", grid: "#d8dee7",
  cobalt: "#2f5da8", cobaltDeep: "#244a92", sky: "#7fa8d9",
  teal: "#0f766e", amber: "#c77f2a", amberSoft: "#f3bc65",
  green: "#177245", red: "#b3402f", navy: "#0e223d"
};

function chartEscape(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function chartNiceMax(max, min) {
  var span = max - min;
  var step = Math.pow(10, Math.floor(Math.log10(span)));
  var norm = span / step;
  var nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return { max: Math.ceil(max / (step * nice / 5)) * (step * nice / 5), step: step * nice / 5 };
}

/* Vertical bar chart. data: [{label, value}]. opts: width, height, ymin, ymax,
   yLabel, benchmark {value, label}, colorFn(value, i), valueDecimals, barGap. */
function renderBarChart(el, data, opts) {
  var W = opts.width || 560, H = opts.height || 280;
  var padL = 44, padR = 10, padT = 26, padB = 30;
  var yminAuto = opts.ymin === undefined;
  var ymaxAuto = opts.ymax === undefined;
  var ymin = yminAuto ? Math.min(0, Math.min.apply(null, data.map(function (d) { return d.value; }))) : opts.ymin;
  var ymax = ymaxAuto ? Math.max.apply(null, data.map(function (d) { return d.value; })) : opts.ymax;
  if (ymax === ymin) { ymax = ymin + 1; }
  if (yminAuto || ymaxAuto) {
    var yPad = (ymax - ymin) * 0.12;
    if (ymaxAuto) { ymax = ymax + yPad; }
    if (yminAuto && ymin < 0) { ymin = ymin - yPad; }
  }
  var iw = W - padL - padR, ih = H - padT - padB;
  function y(v) { return padT + ih - ((v - ymin) / (ymax - ymin)) * ih; }
  var n = data.length;
  var slot = iw / n;
  var bw = Math.min(46, slot * 0.62);
  var ticks = 4, s = "";
  var i, v, tv;
  for (i = 0; i <= ticks; i++) {
    tv = ymin + ((ymax - ymin) * i) / ticks;
    s += '<line x1="' + padL + '" y1="' + y(tv).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y(tv).toFixed(1) + '" stroke="' + CHART_COLORS.grid + '" stroke-width="1"/>';
    s += '<text x="' + (padL - 6) + '" y="' + (y(tv) + 4).toFixed(1) + '" font-size="11" fill="' + CHART_COLORS.muted + '" text-anchor="end">' + tv.toFixed(opts.valueDecimals || 0) + '</text>';
  }
  if (opts.benchmark) {
    var by = y(opts.benchmark.value);
    s += '<line x1="' + padL + '" y1="' + by.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + by.toFixed(1) + '" stroke="' + CHART_COLORS.amber + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
    s += '<text x="' + (W - padR) + '" y="14" font-size="11" font-weight="700" fill="' + CHART_COLORS.amber + '" text-anchor="end">' + chartEscape(opts.benchmark.label) + '</text>';
  }
  for (i = 0; i < n; i++) {
    var d = data[i];
    var x = padL + slot * i + (slot - bw) / 2;
    var y0 = y(Math.max(0, ymin)), y1 = y(d.value);
    var top = Math.min(y0, y1), h = Math.abs(y0 - y1);
    var col = opts.colorFn ? opts.colorFn(d.value, i) : CHART_COLORS.cobalt;
    s += '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(h, 1.5).toFixed(1) + '" rx="2" fill="' + col + '"/>';
    s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (top - 5).toFixed(1) + '" font-size="12" font-weight="700" fill="' + CHART_COLORS.ink + '" text-anchor="middle">' + d.value.toFixed(opts.valueDecimals === undefined ? 1 : opts.valueDecimals) + '</text>';
    s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 10) + '" font-size="11" fill="' + CHART_COLORS.muted + '" text-anchor="middle">' + chartEscape(d.label) + '</text>';
  }
  if (ymin < 0) {
    s += '<line x1="' + padL + '" y1="' + y(0).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y(0).toFixed(1) + '" stroke="' + CHART_COLORS.ink + '" stroke-width="1"/>';
  }
  el.innerHTML = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + chartEscape(opts.ariaLabel || "Bar chart") + '">' + s + '</svg>';
}

/* Line chart with points. data: [{label, value}]. */
function renderLineChart(el, data, opts) {
  var W = opts.width || 560, H = opts.height || 260;
  var padL = 44, padR = 14, padT = 24, padB = 30;
  var vals = data.map(function (d) { return d.value; });
  var yminAuto = opts.ymin === undefined;
  var ymaxAuto = opts.ymax === undefined;
  var ymin = yminAuto ? Math.min.apply(null, vals) : opts.ymin;
  var ymax = ymaxAuto ? Math.max.apply(null, vals) : opts.ymax;
  if (yminAuto || ymaxAuto) {
    var yPad = (ymax - ymin) * 0.15 || 1;
    if (yminAuto) { ymin -= yPad; }
    if (ymaxAuto) { ymax += yPad; }
  }
  var iw = W - padL - padR, ih = H - padT - padB;
  function x(i) { return padL + (iw * i) / (data.length - 1); }
  function y(v) { return padT + ih - ((v - ymin) / (ymax - ymin)) * ih; }
  var s = "", i, tv;
  for (i = 0; i <= 4; i++) {
    tv = ymin + ((ymax - ymin) * i) / 4;
    s += '<line x1="' + padL + '" y1="' + y(tv).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y(tv).toFixed(1) + '" stroke="' + CHART_COLORS.grid + '" stroke-width="1"/>';
    s += '<text x="' + (padL - 6) + '" y="' + (y(tv) + 4).toFixed(1) + '" font-size="11" fill="' + CHART_COLORS.muted + '" text-anchor="end">' + tv.toFixed(opts.valueDecimals || 0) + '</text>';
  }
  var pts = data.map(function (d, i) { return x(i).toFixed(1) + "," + y(d.value).toFixed(1); }).join(" ");
  s += '<polyline points="' + pts + '" fill="none" stroke="' + CHART_COLORS.cobalt + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  data.forEach(function (d, i) {
    s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(d.value).toFixed(1) + '" r="4" fill="#ffffff" stroke="' + CHART_COLORS.cobaltDeep + '" stroke-width="2"/>';
    if (opts.showValues !== false) {
      s += '<text x="' + x(i).toFixed(1) + '" y="' + (y(d.value) - 10).toFixed(1) + '" font-size="11" font-weight="700" fill="' + CHART_COLORS.ink + '" text-anchor="middle">' + d.value.toFixed(opts.valueDecimals === undefined ? 1 : opts.valueDecimals) + '</text>';
    }
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 10) + '" font-size="11" fill="' + CHART_COLORS.muted + '" text-anchor="middle">' + chartEscape(d.label) + '</text>';
  });
  el.innerHTML = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + chartEscape(opts.ariaLabel || "Line chart") + '">' + s + '</svg>';
}

/* Horizontal bar chart. data: [{label, value}]. Sorted by caller. */
function renderHBarChart(el, data, opts) {
  var W = opts.width || 560, barH = opts.barH || 26, gap = opts.gap || 12;
  var labelW = opts.labelW || 150;
  var H = 26 + data.length * (barH + gap) + 8;
  var maxV = Math.max.apply(null, data.map(function (d) { return Math.abs(d.value); }));
  var minV = Math.min.apply(null, data.map(function (d) { return d.value; }));
  var lo = minV < 0 ? minV * 1.15 : 0;
  var hi = maxV * 1.12;
  var plotW = W - labelW - 56;
  function x(v) { return labelW + ((v - lo) / (hi - lo)) * plotW; }
  var s = "";
  data.forEach(function (d, i) {
    var yy = 26 + i * (barH + gap);
    var col = d.value < 0 ? CHART_COLORS.red : (opts.highlight === d.label ? CHART_COLORS.amber : CHART_COLORS.cobalt);
    var bx = x(Math.min(0, d.value)), bw = Math.abs(x(d.value) - x(0));
    s += '<text x="' + (labelW - 8) + '" y="' + (yy + barH / 2 + 4) + '" font-size="12" fill="' + CHART_COLORS.ink + '" text-anchor="end">' + chartEscape(d.label) + '</text>';
    s += '<rect x="' + bx.toFixed(1) + '" y="' + yy + '" width="' + Math.max(bw, 2).toFixed(1) + '" height="' + barH + '" rx="3" fill="' + col + '"/>';
    var vx = d.value < 0 ? bx - 6 : bx + bw + 6;
    var anchor = d.value < 0 ? "end" : "start";
    s += '<text x="' + vx.toFixed(1) + '" y="' + (yy + barH / 2 + 4) + '" font-size="12" font-weight="700" fill="' + CHART_COLORS.ink + '" text-anchor="' + anchor + '">' + d.value.toFixed(opts.valueDecimals === undefined ? 1 : opts.valueDecimals) + '</text>';
  });
  if (opts.benchmark !== undefined) {
    s += '<line x1="' + x(opts.benchmark).toFixed(1) + '" y1="18" x2="' + x(opts.benchmark).toFixed(1) + '" y2="' + (H - 4) + '" stroke="' + CHART_COLORS.amber + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
    s += '<text x="' + x(opts.benchmark).toFixed(1) + '" y="12" font-size="11" font-weight="700" fill="' + CHART_COLORS.amber + '" text-anchor="middle">' + chartEscape(opts.benchmarkLabel || "") + '</text>';
  }
  el.innerHTML = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + chartEscape(opts.ariaLabel || "Horizontal bar chart") + '">' + s + '</svg>';
}

/* Donut chart. parts: [{label, value, color}]. */
function renderDonut(el, parts, opts) {
  var W = opts.width || 300, H = opts.height || 220;
  var cx = 100, cy = H / 2, r = 78, inner = 52;
  var total = parts.reduce(function (a, p) { return a + p.value; }, 0);
  var s = "", a0 = -Math.PI / 2;
  parts.forEach(function (p) {
    var a1 = a0 + (p.value / total) * Math.PI * 2;
    var large = (a1 - a0) > Math.PI ? 1 : 0;
    var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    var xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    var xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    s += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L ' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A ' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) + ' Z" fill="' + p.color + '"/>';
    a0 = a1;
  });
  s += '<text x="' + cx + '" y="' + (cy - 2) + '" font-size="22" font-weight="800" fill="' + CHART_COLORS.ink + '" text-anchor="middle">' + chartEscape(opts.centerTop || "") + '</text>';
  s += '<text x="' + cx + '" y="' + (cy + 16) + '" font-size="11" fill="' + CHART_COLORS.muted + '" text-anchor="middle">' + chartEscape(opts.centerBottom || "") + '</text>';
  var lx = 200;
  parts.forEach(function (p, i) {
    var ly = 52 + i * 34;
    s += '<rect x="' + lx + '" y="' + (ly - 10) + '" width="12" height="12" rx="2" fill="' + p.color + '"/>';
    s += '<text x="' + (lx + 18) + '" y="' + (ly + 1) + '" font-size="12" font-weight="700" fill="' + CHART_COLORS.ink + '">' + p.value.toFixed(1) + '%</text>';
    s += '<text x="' + (lx + 18) + '" y="' + (ly + 16) + '" font-size="11" fill="' + CHART_COLORS.muted + '">' + chartEscape(p.label) + '</text>';
  });
  el.innerHTML = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + chartEscape(opts.ariaLabel || "Donut chart") + '">' + s + '</svg>';
}

/* Small inline sparkline (polyline). values: number[]. */
function renderSparkline(el, values, opts) {
  var W = opts.width || 120, H = opts.height || 30;
  var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
  var span = (max - min) || 1;
  var pts = values.map(function (v, i) {
    var px = 2 + (i * (W - 4)) / (values.length - 1);
    var py = H - 4 - ((v - min) / span) * (H - 8);
    return px.toFixed(1) + "," + py.toFixed(1);
  }).join(" ");
  var color = (values[values.length - 1] >= values[0]) ? CHART_COLORS.teal : CHART_COLORS.red;
  el.innerHTML = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
}
