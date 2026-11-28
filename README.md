[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539) [![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Junior-Coding-ID/nusametrik/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539) [![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Junior-Coding-ID/nusametrik/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# MALAYSIA STATBOOK — National Statistics Portal · 2025 Annual Edition

An original, static national statistics site for Malaysia, built for the
[make.fun "Make the best national statistics site" bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
Five chapters, zero network requests, works from `file://` on desktop and phone.

## What it covers

- **Overview** — 6 KPIs with deltas and sparklines, real GDP growth 2016–2025 (10 bars, labelled benchmark), a 16-state mini-atlas, and the record trade strip (RM3.1T total, RM156.8B surplus).
- **Economy & Trade** — growth by sector, GDP levels and GNI per capita, the 11-year CPI series 2015–2025, the 9-country ASEAN inflation comparison, and the 2025 trade record with top partners.
- **State Explorer** — all 16 states on 6 indicators (population, poverty, income, internet, ageing 65+, Gini): schematic cartogram with correct geography, ranked bars with the national benchmark, a two-state comparison, a full table, and CSV/JSON download that follows the active filter.
- **Demography & Living** — age structure, life expectancy (75.3 years), fertility (TFR 1.5), births and deaths, internet access and use, electricity, and density.
- **Data & Sources** — the full catalogue: publisher, publication, release date, observation year, definition and URL for every figure, plus method notes (including the one genuine conflict: the OpenDOSM poverty CSV vs the DOSM publication for Kedah and Terengganu).

## Data — verified, not estimated

96 regional cells verified against OpenDOSM CSVs (population, poverty, income,
internet, 65+ share, Gini) — **96/96 pass** (`datagate/verify-96-ns-v4.py`).
National figures verified against primary DOSM releases: GDP 2025 (15 May 2026),
Annual CPI 2025 (29 Apr 2026), Labour Force Survey 2025, External Trade 2025,
Abridged Life Tables 2025, Vital Statistics 2026, Poverty in Malaysia 2024
(Jadual 5), ICT Survey Report 2025, Basic Amenities Survey 2024; World Bank MPO
for the USD reference figures only. Full evidence (downloaded primary PDFs and
the verification script) is kept beside the build directory in `ns-v4-datagate/`
and is NOT part of the submitted repository.

Poverty follows the DOSM publication column (Kedah 8.5%, Terengganu 4.8%),
not the OpenDOSM CSV (8.4% / 5.8%); the conflict is recorded on the sources page.

## Run it

```sh
# serve app/ (any static server; app/ is the root)
node serve.ts            # if present, or:
python3 -m http.server 8123 --directory app
# open http://localhost:8123/index.html
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with `buildDossier` from the kit's `vendor/makefun-frontend.ts`
(unchanged). Screenshots are real headless-Chrome renders of this site's own code.

## Layout

```
app/                  the site (5 pages, CSS, data, charts, explorer, logo)
  index.html          Overview
  economy.html        Economy & Trade
  states.html         State Explorer
  people.html         Demography & Living
  sources.html        Data & Sources
  style.css           design system (paper archive canvas, navy masthead)
  data-national.js    national observations N01–N14
  data-states.js      96 regional cells + metadata
  sources.js          source catalogue + method notes
  charts.js           inline-SVG chart renderers
  core.js             theme, nav, formatting, downloads
  state-explorer.js   cartogram, ranked bars, comparison, table
  logo.svg            original mark
screenshots/          4 real renders (1280×800 ×3, 390×844 ×1)
vendor/               makefun-frontend.ts (kit copy, unchanged)
main.ts               hand-in program (Node 22, standard library only)
datagate/             verification script + downloaded primary PDFs
datagate-report-v4.md Jam-1 Data Gate evidence
LICENSE               MIT
```

## Licence

MIT — see `LICENSE`. Data: DOSM & OpenDOSM (CC BY 4.0), World Bank. This site is
an independent, original work, not affiliated with the Department of Statistics
Malaysia.
