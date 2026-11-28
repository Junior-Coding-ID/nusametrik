/* MALAYSIA STATBOOK — shared behaviour (core.js)
   Navigation active state, light/dark theme, number formatting,
   CSV/JSON downloads. No network, no cookies, no analytics. */
"use strict";

function formatInt(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function formatDecimal(n, decimals) {
  return Number(n).toFixed(decimals === undefined ? 1 : decimals);
}

function formatRM(n) {
  return "RM" + formatInt(n);
}

function formatStateValue(key, value) {
  if (key === "population") { return formatDecimal(value, 1) + "k"; }
  if (key === "income") { return "RM" + formatInt(value); }
  if (key === "gini") { return formatDecimal(value, 3); }
  return formatDecimal(value, 1) + "%";
}

function initTheme() {
  var saved = null;
  try { saved = window.localStorage.getItem("statbook-theme"); } catch (e) { saved = null; }
  if (saved === "dark" || saved === "light") {
    document.documentElement.setAttribute("data-theme", saved);
  }
  var btn = document.getElementById("theme-toggle");
  if (btn) {
    updateThemeButton(btn);
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { window.localStorage.setItem("statbook-theme", next); } catch (e) { /* storage unavailable */ }
      updateThemeButton(btn);
    });
  }
}

function updateThemeButton(btn) {
  var dark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = dark ? "Light mode" : "Dark mode";
  btn.setAttribute("aria-pressed", dark ? "true" : "false");
}

function initMenu() {
  var btn = document.getElementById("menu-toggle");
  var nav = document.getElementById("mainnav");
  if (!btn || !nav) { return; }
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

function initNav() {
  var path = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".mainnav a");
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) {
      links[i].classList.add("active");
      links[i].setAttribute("aria-current", "page");
    }
  }
}

function downloadText(filename, text, mime) {
  var blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

function statesToCSV(rows, indicatorKey) {
  var head = "state,code,group," + indicatorKey + "\n";
  var lines = rows.map(function (r) {
    return '"' + r.name + '",' + r.code + ',"' + r.group + '",' + r[indicatorKey];
  });
  return head + lines.join("\n") + "\n";
}

function initPage() {
  initTheme();
  initMenu();
  initNav();
}

document.addEventListener("DOMContentLoaded", initPage);
