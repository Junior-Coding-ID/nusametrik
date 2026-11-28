/* MALAYSIA STATBOOK — regional observations (data-states.js)
   96 cells: 6 indicators x 16 states/territories, all from OpenDOSM CSVs.
   R01 population_state.csv (2025-01-01, both, overall, overall)
   R02 poverty: PUBLICATION values from DOSM "Poverty in Malaysia 2024",
        Jadual 5 (Kedah 8.5, Terengganu 4.8 — the CSV reads 8.4 / 5.8;
        see sources.js note CSV-vs-publication). All other states match
        both CSV and publication.
   R03 hies_state.csv income_median (2024-01-01)
   R04 hh_access_internet.csv proportion (2025-01-01, overall)
   R05 share of population aged 65+ (2025), computed from population_state.csv
        5-year bands (65-69..85+) / overall population per state
   R06 gini coefficient, hh_inequality_state.csv (2024-01-01)
   Cartogram grid (gx, gy): west coast left, east coast right, peninsula runs
   north-south; Sabah at (5,1) per build errata. */
"use strict";

var STATES = [
  { code: "PLS", name: "Perlis", group: "Peninsular", gx: 0, gy: 0, population: 297.0, poverty: 3.6, income: 4950, internet: 96.9, age65: 8.6, gini: 0.334 },
  { code: "KDH", name: "Kedah", group: "Peninsular", gx: 1, gy: 0, population: 2227.1, poverty: 8.5, income: 4895, internet: 96.7, age65: 9.4, gini: 0.334 },
  { code: "KTN", name: "Kelantan", group: "Peninsular", gx: 3, gy: 0, population: 1906.9, poverty: 11.5, income: 4083, internet: 95.4, age65: 7.4, gini: 0.356 },
  { code: "PNG", name: "Pulau Pinang", group: "Peninsular", gx: 0, gy: 1, population: 1804.3, poverty: 1.9, income: 7386, internet: 99.7, age65: 8.4, gini: 0.311 },
  { code: "PRK", name: "Perak", group: "Peninsular", gx: 1, gy: 1, population: 2573.8, poverty: 6.9, income: 4687, internet: 96.1, age65: 10.3, gini: 0.298 },
  { code: "TRG", name: "Terengganu", group: "Peninsular", gx: 3, gy: 1, population: 1245.8, poverty: 4.8, income: 6627, internet: 95.4, age65: 6.3, gini: 0.263 },
  { code: "LBN", name: "W.P. Labuan", group: "East Malaysia", gx: 4, gy: 1, population: 100.9, poverty: 2.0, income: 7383, internet: 99.8, age65: 5.5, gini: 0.327 },
  { code: "SBH", name: "Sabah", group: "East Malaysia", gx: 5, gy: 1, population: 3754.5, poverty: 17.7, income: 4890, internet: 91.6, age65: 6.3, gini: 0.405 },
  { code: "SGR", name: "Selangor", group: "Peninsular", gx: 1, gy: 2, population: 7408.7, poverty: 0.9, income: 10726, internet: 99.6, age65: 8.4, gini: 0.332 },
  { code: "KUL", name: "W.P. Kuala Lumpur", group: "Peninsular", gx: 2, gy: 2, population: 2075.2, poverty: 1.0, income: 10802, internet: 100.0, age65: 7.1, gini: 0.375 },
  { code: "PHG", name: "Pahang", group: "Peninsular", gx: 3, gy: 2, population: 1676.8, poverty: 5.9, income: 4975, internet: 96.1, age65: 7.1, gini: 0.319 },
  { code: "SWK", name: "Sarawak", group: "East Malaysia", gx: 4, gy: 2, population: 2528.9, poverty: 8.4, income: 5504, internet: 91.7, age65: 9.2, gini: 0.361 },
  { code: "NSN", name: "Negeri Sembilan", group: "Peninsular", gx: 1, gy: 3, population: 1243.9, poverty: 4.0, income: 5591, internet: 97.0, age65: 8.1, gini: 0.343 },
  { code: "PJY", name: "W.P. Putrajaya", group: "Peninsular", gx: 2, gy: 3, population: 120.7, poverty: 0.2, income: 10769, internet: 100.0, age65: 2.1, gini: 0.324 },
  { code: "MLK", name: "Melaka", group: "Peninsular", gx: 1, gy: 4, population: 1052.0, poverty: 3.0, income: 6891, internet: 97.3, age65: 7.3, gini: 0.337 },
  { code: "JHR", name: "Johor", group: "Peninsular", gx: 2, gy: 4, population: 4204.1, poverty: 2.5, income: 7712, internet: 99.0, age65: 7.7, gini: 0.348 }
];

var REGIONAL_META = {
  national: {
    population: 34220.6, poverty: 5.1, income: 7017, internet: 97.1,
    age65: 8.0, gini: 0.390
  },
  indicators: [
    { key: "population", label: "Population 2025", unit: "thousand people", decimals: 1, benchmark: 34220.6, higherIs: "bigger", format: "k" },
    { key: "poverty", label: "Absolute poverty 2024", unit: "% of households", decimals: 1, benchmark: 5.1, higherIs: "worse", format: "pct" },
    { key: "income", label: "Median household income 2024", unit: "RM / month", decimals: 0, benchmark: 7017, higherIs: "bigger", format: "rm" },
    { key: "internet", label: "Household internet access 2025", unit: "% of households", decimals: 1, benchmark: 97.1, higherIs: "bigger", format: "pct" },
    { key: "age65", label: "Population aged 65+ 2025", unit: "% of population", decimals: 1, benchmark: 8.0, higherIs: "bigger", format: "pct" },
    { key: "gini", label: "Gini coefficient 2024", unit: "0–1", decimals: 3, benchmark: 0.390, higherIs: "worse", format: "gini" }
  ],
  notes: [
    "Kuala Lumpur and Putrajaya are two separate territories for all six indicators.",
    "Regional GDP is not shown: the OpenDOSM GDP file merges Kuala Lumpur and Putrajaya.",
    "Kuala Lumpur and Putrajaya are fully urban; missing rural data is never shown as 0%.",
    "The Malaysia row in the internet CSV is the national benchmark, not a 17th region.",
    "National median income is not the average of the 16 regional medians.",
    "Population total of the 16 regions is 34,220.6 thousand; the published national total is 34,220.5 thousand — a 0.1 thousand rounding difference.",
    "Poverty values follow the DOSM publication (Jadual 5), not the OpenDOSM CSV, for Kedah (8.5 vs CSV 8.4) and Terengganu (4.8 vs CSV 5.8).",
    "All OpenDOSM datasets are used under CC BY 4.0."
  ]
};
