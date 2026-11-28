/* MALAYSIA STATBOOK — national observations (data-national.js)
   Every figure verified against its DOSM / OpenDOSM / World Bank primary release.
   Full citations live in sources.js. Years are observation years, never relabelled. */
"use strict";

var NATIONAL = {
  country: "Malaysia",
  edition: "2025 Annual Edition",
  updated: "28 November 2026",
  population: {
    totalK: 34220.6, totalLabel: "34.2M", yoy: "+0.5%",
    citizensK: 30900, citizensShare: 90.1, nonCitizensK: 3380, nonCitizensShare: 9.9,
    year: 2025, source: "DOSM Current Population Estimates, 2025 (31 Jul 2025)"
  },
  ageStructure: {
    age014: 21.6, age1564: 70.4, age65plus: 8.0,
    medianAge: 31.3, dependency: 42.1, youngDep: 30.7, oldDep: 11.4,
    sexRatio: 110, ageingStates: 12, oldestState: "Perak", oldestStateShare: 10.3,
    klShare65: 7.1, year: 2025, source: "DOSM Current Population Estimates, 2025"
  },
  gdp: {
    realGrowth: 5.2, realGrowth2024: 5.2, vintage: "15 May 2026",
    series2020_2025: [
      { year: 2020, v: -5.5 }, { year: 2021, v: 3.3 }, { year: 2022, v: 9.0 },
      { year: 2023, v: 3.6 }, { year: 2024, v: 5.2 }, { year: 2025, v: 5.2 }
    ],
    series2016_2025: [
      { year: 2016, v: 4.4 }, { year: 2017, v: 5.8 }, { year: 2018, v: 4.8 },
      { year: 2019, v: 4.4 }, { year: 2020, v: -5.5 }, { year: 2021, v: 3.3 },
      { year: 2022, v: 9.0 }, { year: 2023, v: 3.6 }, { year: 2024, v: 5.2 },
      { year: 2025, v: 5.2 }
    ],
    nominalT: 2.03, realB: 1737.0, gniPerCapita: 57200, gniPerCapita2024: 54870,
    servicesManufacturingShare: 82.5, year: 2025,
    source: "DOSM Gross Domestic Product 2025 (15 May 2026)"
  },
  sectors: [
    { name: "Construction", growth: 12.2 },
    { name: "Services", growth: 5.4 },
    { name: "Manufacturing", growth: 4.5 },
    { name: "Agriculture", growth: 2.2 },
    { name: "Mining & quarrying", growth: 0.6 }
  ],
  cpi: {
    annual2025: 1.4, annual2024: 1.8, urban2025: 1.5,
    series2015_2025: [
      { year: 2015, v: 2.1 }, { year: 2016, v: 2.1 }, { year: 2017, v: 3.7 },
      { year: 2018, v: 1.0 }, { year: 2019, v: 0.7 }, { year: 2020, v: -1.2 },
      { year: 2021, v: 2.5 }, { year: 2022, v: 3.3 }, { year: 2023, v: 2.5 },
      { year: 2024, v: 1.8 }, { year: 2025, v: 1.4 }
    ],
    year: 2025, source: "DOSM Analysis of Annual CPI, Malaysia, 2025 (29 Apr 2026), Table 8.2"
  },
  aseanInflation: [
    { name: "Viet Nam", v: 3.3 }, { name: "Cambodia", v: 2.5 },
    { name: "Indonesia", v: 1.9 }, { name: "Philippines", v: 1.7 },
    { name: "Malaysia", v: 1.4 }, { name: "Singapore", v: 0.9 },
    { name: "Timor-Leste", v: 0.5 }, { name: "Thailand", v: -0.1 },
    { name: "Brunei", v: -0.3 }
  ],
  labour: {
    unemployment2025: 3.0, unemployment2024: 3.2, highestState: "Sabah",
    highestStateRate: 7.2, youth1524: 9.6, year: 2025,
    source: "DOSM Labour Force Survey 2025 (26 Jun 2026)"
  },
  trade: {
    totalT: 3.1, totalGrowth: 6.3, exportsT: 1.6, exportsGrowth: 6.6,
    domesticExportsT: 1.2, domesticShare: 77.2, reExportsM: 366.8,
    reExportShare: 22.8, reExportGrowth: 25.1, importsGrowth: 6.0,
    surplusB: 156.8, surplusYears: 28, surplusSince: 1998,
    partners: [
      { name: "China", valueM: 542.2, growth: 12.0 },
      { name: "Singapore", valueM: 402.8, growth: 1.6 },
      { name: "United States", valueM: 365.8, growth: 12.5 }
    ],
    top3Share: 42.8, year: 2025,
    source: "DOSM External Trade Statistics Malaysia 2025"
  },
  life: {
    overall: 75.3, overall2024: 74.9, overall2023: 74.0,
    male: 73.1, female: 77.9, gap: 4.8,
    highestState: "Selangor", lowestState: "Terengganu", year: 2025,
    source: "DOSM Abridged Life Tables Malaysia, 2025 (30 Sep 2025)"
  },
  vital: {
    tfr2025: 1.5, tfr2024: 1.6, tfr2023: 1.7,
    tfrByEthnic: [
      { name: "Malay", v: 1.9 }, { name: "Other Bumiputera", v: 1.5 },
      { name: "Indian", v: 1.1 }, { name: "Chinese", v: 0.7 }
    ],
    tfrHighestState: "Terengganu", tfrHighest: 2.5,
    tfrSecondState: "Kelantan", tfrSecond: 2.3,
    tfrThirdState: "Pahang", tfrThird: 1.8,
    tfrLowestState: "Pulau Pinang", tfrLowest: 1.1,
    births: 396175, births2024: 414918, birthsChange: -4.5, cbr: 11.6, cbr2024: 12.2,
    deaths: 199807, deaths2024: 198992, deathsChange: 0.4, cdr: 5.8,
    year: 2025, source: "DOSM Vital Statistics, Malaysia, 2026 (2025 data)"
  },
  povertyIncome: {
    poverty2024: 5.1, poverty2022: 6.2, medianIncome: 7017, gini2024: 0.390,
    gini2022: 0.404, year: 2024,
    source: "DOSM Poverty in Malaysia 2024; Household Income Survey Report 2024"
  },
  digital: {
    householdInternet2025: 97.1, householdInternet2024: 96.8,
    urban2025: 99.0, rural2025: 90.7, urbanRuralGap: 8.3,
    individual2025: 98.3, individual2024: 98.0,
    mobileUse2025: 99.6, computerUse2025: 81.5,
    electricity2024: 99.9, electricityUrban2024: 100.0, electricityRural2024: 99.4,
    year: 2025,
    source: "DOSM ICT Use and Access by Individuals and Households Survey Report 2025 (23 Apr 2026)"
  },
  density: {
    kl: 8546, sarawak: 20, method: "DOSM 2025 population / official land area (KL 243 km2; Sarawak 124,450 km2)"
  },
  global: {
    odinRank: 1, odinOf: 198, odinScore: 90, odinPrevRank: 67, odinEdition: "2024/25",
    usdGdpB: 472.2, usdGdpPerCapita: 13125,
    usdSource: "World Bank Malaysia Economic Monitor / MPO, August 2026"
  }
};
