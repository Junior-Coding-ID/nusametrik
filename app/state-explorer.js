/* MALAYSIA STATBOOK — State Explorer (state-explorer.js)
   S1 cartogram tiles + S2 ranked bars + S3 two-state comparison + data table.
   All controls work on local data only. A click on a tile hidden by the
   region filter switches the filter automatically (never a dead click). */
"use strict";

var EXPLORER = {
  indicator: "poverty",
  sort: "desc",
  region: "all",
  search: "",
  compareA: "SBH",
  compareB: "SGR",
  selected: "SBH"
};

function explorerIndicator() {
  var list = REGIONAL_META.indicators;
  for (var i = 0; i < list.length; i++) {
    if (list[i].key === EXPLORER.indicator) { return list[i]; }
  }
  return list[0];
}

function explorerFilteredRows() {
  var q = EXPLORER.search.trim().toLowerCase();
  var rows = STATES.filter(function (s) {
    if (EXPLORER.region !== "all" && s.group !== EXPLORER.region) { return false; }
    if (q && s.name.toLowerCase().indexOf(q) === -1 && s.code.toLowerCase().indexOf(q) === -1) { return false; }
    return true;
  });
  var key = EXPLORER.indicator;
  rows = rows.slice().sort(function (a, b) {
    return EXPLORER.sort === "desc" ? b[key] - a[key] : a[key] - b[key];
  });
  return rows;
}

function explorerColorScale(rows, key) {
  var vals = rows.map(function (r) { return r[key]; });
  var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
  return { min: min, max: max };
}

function explorerTileColor(value, min, max) {
  var t = (max === min) ? 0.5 : (value - min) / (max - min);
  var stops = [[220, 232, 245], [127, 168, 217], [47, 93, 168], [36, 74, 146]];
  var seg = t * (stops.length - 1);
  var i = Math.min(stops.length - 2, Math.floor(seg));
  var f = seg - i;
  var c = [];
  for (var k = 0; k < 3; k++) {
    c.push(Math.round(stops[i][k] + (stops[i + 1][k] - stops[i][k]) * f));
  }
  return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
}

function renderCartogram() {
  var host = document.getElementById("cartogram");
  if (!host) { return; }
  var ind = explorerIndicator();
  var scale = explorerColorScale(STATES, ind.key);
  var grid = document.createElement("div");
  grid.className = "tile-grid";
  grid.setAttribute("role", "group");
  grid.setAttribute("aria-label", "Cartogram of 16 states and territories");
  var placed = {};
  STATES.forEach(function (s) { placed[s.gy * 6 + s.gx] = s; });
  for (var row = 0; row < 5; row++) {
    for (var col = 0; col < 6; col++) {
      var s = placed[row * 6 + col];
      if (!s) {
        var blank = document.createElement("span");
        blank.setAttribute("aria-hidden", "true");
        grid.appendChild(blank);
        continue;
      }
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "tile";
      tile.style.background = explorerTileColor(s[ind.key], scale.min, scale.max);
      var dark = (s[ind.key] - scale.min) / ((scale.max - scale.min) || 1) > 0.55;
      tile.style.color = dark ? "#ffffff" : "#16233a";
      if (EXPLORER.selected === s.code) { tile.setAttribute("aria-pressed", "true"); }
      if (EXPLORER.region !== "all" && s.group !== EXPLORER.region) { tile.classList.add("dim"); }
      tile.innerHTML =
        '<span class="t-code">' + s.code + '</span><br>' +
        '<span class="t-name">' + s.name + '</span><br>' +
        '<span class="t-val">' + formatStateValue(ind.key, s[ind.key]) + '</span>';
      tile.title = s.name + " — " + ind.label + ": " + formatStateValue(ind.key, s[ind.key]);
      tile.addEventListener("click", (function (st) {
        return function () {
          if (EXPLORER.region !== "all" && st.group !== EXPLORER.region) {
            EXPLORER.region = "all";
            var seg = document.getElementById("region-filter");
            if (seg) { syncRegionSeg(seg); }
          }
          EXPLORER.selected = st.code;
          EXPLORER.compareA = st.code;
          var selA = document.getElementById("compare-a");
          if (selA) { selA.value = st.code; }
          renderExplorer();
        };
      })(s));
      grid.appendChild(tile);
    }
  }
  host.innerHTML = "";
  host.appendChild(grid);
  var legend = document.getElementById("cartogram-legend");
  if (legend) {
    legend.textContent = "Low " + formatStateValue(ind.key, scale.min) + " — High " + formatStateValue(ind.key, scale.max) +
      " · National benchmark " + formatStateValue(ind.key, REGIONAL_META.national[ind.key]) +
      " · Tile colour = " + ind.label.toLowerCase();
  }
}

function renderRankedBars() {
  var host = document.getElementById("ranked-bars");
  if (!host) { return; }
  var rows = explorerFilteredRows();
  var ind = explorerIndicator();
  if (rows.length === 0) {
    host.innerHTML = '<div class="empty-state">No state matches “' + chartEscape(EXPLORER.search) + '”. Clear the search to see all 16 regions.</div>';
    return;
  }
  var data = rows.map(function (r) {
    return { label: r.code, value: r[ind.key] };
  });
  renderHBarChart(host, data, {
    width: 360, barH: 15, gap: 5, labelW: 44,
    valueDecimals: ind.decimals,
    benchmark: REGIONAL_META.national[ind.key],
    benchmarkLabel: "National " + formatStateValue(ind.key, REGIONAL_META.national[ind.key]),
    ariaLabel: "Ranked bars, " + ind.label
  });
}

function stateByCode(code) {
  for (var i = 0; i < STATES.length; i++) {
    if (STATES[i].code === code) { return STATES[i]; }
  }
  return STATES[0];
}

function renderComparison() {
  var host = document.getElementById("comparison");
  if (!host) { return; }
  var a = stateByCode(EXPLORER.compareA), b = stateByCode(EXPLORER.compareB);
  var shortLabel = { population: "Population", poverty: "Poverty", income: "Median income", internet: "Internet", age65: "Aged 65+", gini: "Gini" };
  var rows = REGIONAL_META.indicators.map(function (ind) {
    var av = a[ind.key], bv = b[ind.key];
    var delta = av - bv;
    var deltaTxt = (delta > 0 ? "+" : "") + formatDecimal(delta, ind.decimals);
    if (ind.key === "income") { deltaTxt = (delta > 0 ? "+" : "") + "RM" + formatInt(delta); }
    return "<tr><td>" + shortLabel[ind.key] + "</td><td class=\"num\">" + formatStateValue(ind.key, av) +
      "</td><td class=\"num\">" + formatStateValue(ind.key, bv) +
      "</td><td class=\"num\">" + deltaTxt + "</td></tr>";
  }).join("");
  host.innerHTML =
    '<p class="sub"><span class="vs">' + a.name + " vs " + b.name + "</span> — " + a.group + " vs " + b.group + "</p>" +
    '<table class="data"><thead><tr><th>Indicator</th><th class="num">' + a.code +
    '</th><th class="num">' + b.code + '</th><th class="num">Δ</th></tr></thead><tbody>' +
    rows + "</tbody></table>" +
    '<p class="footnote">Difference = ' + a.code + " minus " + b.code +
    ". For poverty and Gini, lower is better; for income, internet, population and 65+ share, the reading depends on the question asked.</p>";
}

function renderStatesTable() {
  var host = document.getElementById("states-table");
  var count = document.getElementById("states-count");
  if (!host) { return; }
  var rows = explorerFilteredRows();
  var ind = explorerIndicator();
  if (count) {
    count.textContent = rows.length + " of 16 regions shown · sorted " +
      (EXPLORER.sort === "desc" ? "highest to lowest" : "lowest to highest") + " by " + ind.label.toLowerCase();
  }
  if (rows.length === 0) {
    host.innerHTML = '<div class="empty-state">No state matches “' + chartEscape(EXPLORER.search) + '”. Clear the search to see all 16 regions.</div>';
    return;
  }
  var maxV = Math.max.apply(null, STATES.map(function (s) { return s[ind.key]; }));
  var body = rows.map(function (r) {
    var pct = Math.max(2, (r[ind.key] / maxV) * 100);
    return "<tr><td><strong>" + r.name + "</strong> (" + r.code + ")</td><td>" + r.group +
      '</td><td class="num">' + formatDecimal(r.population, 1) + "k</td>" +
      '<td class="num">' + formatDecimal(r.poverty, 1) + "%</td>" +
      '<td class="num">RM' + formatInt(r.income) + "</td>" +
      '<td class="num">' + formatDecimal(r.internet, 1) + "%</td>" +
      '<td class="num">' + formatDecimal(r.age65, 1) + "%</td>" +
      '<td class="num">' + formatDecimal(r.gini, 3) + "</td>" +
      '<td><span class="bar-cell"><span class="bar-track"><span class="bar-fill' +
      (r.code === EXPLORER.selected ? " hl" : "") + '" style="display:block;width:' + pct.toFixed(0) +
      '%"></span></span><span class="num">' + formatStateValue(ind.key, r[ind.key]) + "</span></span></td></tr>";
  }).join("");
  host.innerHTML =
    '<div class="table-scroll"><table class="data"><thead><tr><th>State / territory</th><th>Region</th>' +
    '<th class="num">Population 2025</th><th class="num">Poverty 2024</th><th class="num">Median income 2024</th>' +
    '<th class="num">Internet 2025</th><th class="num">Aged 65+ 2025</th><th class="num">Gini 2024</th>' +
    '<th>' + ind.label + "</th></tr></thead><tbody>" + body + "</tbody></table></div>";
}

function syncRegionSeg(seg) {
  var btns = seg.querySelectorAll("button");
  for (var i = 0; i < btns.length; i++) {
    btns[i].setAttribute("aria-pressed", btns[i].dataset.region === EXPLORER.region ? "true" : "false");
  }
}

function renderExplorer() {
  renderCartogram();
  renderRankedBars();
  renderComparison();
  renderStatesTable();
}

function initExplorer() {
  var sel = document.getElementById("indicator-select");
  if (sel) {
    REGIONAL_META.indicators.forEach(function (ind) {
      var o = document.createElement("option");
      o.value = ind.key;
      o.textContent = ind.label + " (" + ind.unit + ")";
      sel.appendChild(o);
    });
    sel.value = EXPLORER.indicator;
    sel.addEventListener("change", function () {
      EXPLORER.indicator = sel.value;
      renderExplorer();
    });
  }
  var search = document.getElementById("state-search");
  if (search) {
    search.addEventListener("input", function () {
      EXPLORER.search = search.value;
      renderExplorer();
    });
  }
  var sort = document.getElementById("sort-select");
  if (sort) {
    sort.addEventListener("change", function () {
      EXPLORER.sort = sort.value;
      renderExplorer();
    });
  }
  var seg = document.getElementById("region-filter");
  if (seg) {
    var btns = seg.querySelectorAll("button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", (function (b) {
        return function () {
          EXPLORER.region = b.dataset.region;
          syncRegionSeg(seg);
          renderExplorer();
        };
      })(btns[i]));
    }
    syncRegionSeg(seg);
  }
  var ca = document.getElementById("compare-a"), cb = document.getElementById("compare-b");
  [ca, cb].forEach(function (s, idx) {
    if (!s) { return; }
    STATES.forEach(function (st) {
      var o = document.createElement("option");
      o.value = st.code;
      o.textContent = st.name + " (" + st.code + ")";
      s.appendChild(o);
    });
    s.value = idx === 0 ? EXPLORER.compareA : EXPLORER.compareB;
    s.addEventListener("change", function () {
      if (idx === 0) { EXPLORER.compareA = s.value; } else { EXPLORER.compareB = s.value; }
      renderComparison();
    });
  });
  var csvBtn = document.getElementById("csv-download");
  if (csvBtn) {
    csvBtn.addEventListener("click", function () {
      var rows = explorerFilteredRows();
      downloadText("malaysia-statbook-" + EXPLORER.indicator + ".csv", statesToCSV(rows, EXPLORER.indicator), "text/csv;charset=utf-8");
    });
  }
  var jsonBtn = document.getElementById("json-download");
  if (jsonBtn) {
    jsonBtn.addEventListener("click", function () {
      var rows = explorerFilteredRows();
      downloadText("malaysia-statbook-states.json", JSON.stringify(rows, null, 2), "application/json;charset=utf-8");
    });
  }
  renderExplorer();
}

document.addEventListener("DOMContentLoaded", initExplorer);
