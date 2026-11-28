/* MALAYSIA STATBOOK — source catalogue (sources.js)
   Every figure on this site traces to one row below: institution, publication,
   release date, observation year, definition and the exact release URL.
   No Wikipedia, no generic domains, no secondary aggregator as a data source. */
"use strict";

var SOURCES = [
  {
    id: "S01", topic: "Population & age structure",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "Current Population Estimates, Malaysia, 2025",
    released: "31 July 2025", observed: "2025",
    definition: "Mid-year population estimates by state, sex, age and ethnicity.",
    url: "https://www.dosm.gov.my/portal-main/release-content/current-population-estimates-2025",
    covers: "Population 34.2M; age structure 21.6 / 70.4 / 8.0%; median age 31.3; dependency ratio 42.1"
  },
  {
    id: "S02", topic: "GDP & sectors",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "Gross Domestic Product 2025",
    released: "15 May 2026", observed: "2025",
    definition: "Real GDP growth at constant 2015 prices; nominal GDP at current prices; sector growth.",
    url: "https://www.dosm.gov.my/portal-main/release-content/gross-domestic-product-2025",
    covers: "Real GDP +5.2%; nominal RM2.03T; real RM1.74T; GNI per capita RM57,200; sectors +12.2 / +5.4 / +4.5 / +2.2 / +0.6%"
  },
  {
    id: "S03", topic: "Consumer prices",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "Analysis of Annual Consumer Price Index, Malaysia, 2025",
    released: "29 April 2026", observed: "2015–2025",
    definition: "Annual CPI inflation (all items), Malaysia and by state; ASEAN comparison table.",
    url: "https://www.dosm.gov.my/portal-main/release-content/analysis-of-annual-consumer-price-index-malaysia-2025",
    covers: "CPI 1.4% in 2025; 11-year series 2.1 / 2.1 / 3.7 / 1.0 / 0.7 / -1.2 / 2.5 / 3.3 / 2.5 / 1.8 / 1.4; ASEAN 9-country 2025 rates"
  },
  {
    id: "S04", topic: "Labour force",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "Labour Force Survey Report, Malaysia, 2025",
    released: "26 June 2026", observed: "2025",
    definition: "Unemployment rate (labour force basis); state and youth breakdowns.",
    url: "https://www.dosm.gov.my/portal-main/release-content/labour-force-survey-2025",
    covers: "Unemployment 3.0% (2024: 3.2%); Sabah 7.2% highest; youth 15–24: 9.6%"
  },
  {
    id: "S05", topic: "External trade",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "External Trade Statistics Malaysia 2025",
    released: "2026", observed: "2025",
    definition: "Total trade, exports, imports and balance of trade; trade partners.",
    url: "https://www.dosm.gov.my/portal-main/release-content/external-trade-statistics-malaysia2025",
    covers: "Total trade RM3.1T (+6.3%); exports RM1.6T; surplus RM156.8B, 28th straight year since 1998; China RM542.2B, Singapore RM402.8B, US RM365.8B"
  },
  {
    id: "S06", topic: "Life expectancy",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "Abridged Life Tables, Malaysia, 2025",
    released: "30 September 2025", observed: "2025",
    definition: "Life expectancy at birth, total and by sex, state and ethnic group.",
    url: "https://www.dosm.gov.my/site/downloadrelease?id=abridged-life-tables-malaysia-2025&lang=English&admin_view=",
    covers: "Life expectancy 75.3 years (male 73.1, female 77.9); Selangor highest, Terengganu lowest"
  },
  {
    id: "S07", topic: "Vital statistics & fertility",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "Vital Statistics, Malaysia, 2026",
    released: "2026", observed: "2025",
    definition: "Live births, deaths, crude rates and total fertility rate by ethnic group and state.",
    url: "https://www.dosm.gov.my/portal-main/release-content/vital-statistics-malaysia2026",
    covers: "TFR 1.5 (Malay 1.9, Other Bumiputera 1.5, Indian 1.1, Chinese 0.7; Terengganu 2.5, Pulau Pinang 1.1); births 396,175 (CBR 11.6); deaths 199,807 (CDR 5.8)"
  },
  {
    id: "S08", topic: "Poverty, income & inequality",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "Poverty in Malaysia 2024",
    released: "October 2025", observed: "2024",
    definition: "Incidence of absolute poverty by state and strata (Jadual 5); median household income; Gini coefficient.",
    url: "https://www.dosm.gov.my/uploads/release-content/file_20260326080542.pdf",
    covers: "Poverty 5.1% (2022: 6.2%); median income RM7,017/month; Gini 0.390; state poverty incl. Kedah 8.5% and Terengganu 4.8% (publication column)"
  },
  {
    id: "S09", topic: "ICT use & access",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "ICT Use and Access by Individuals and Households Survey Report 2025",
    released: "23 April 2026", observed: "2025",
    definition: "Household internet access and individual internet use (age 15+), by strata.",
    url: "https://open.dosm.gov.my/data-catalogue/hh_access_internet",
    covers: "Household internet 97.1% (urban 99.0%, rural 90.7%); individual use 98.3% (2024: 98.0%); mobile use 99.6%; computer use 81.5%"
  },
  {
    id: "S10", topic: "Basic amenities",
    publisher: "Department of Statistics Malaysia (DOSM)",
    title: "Basic Amenities Survey Report 2024",
    released: "24 December 2025", observed: "2024",
    definition: "Household access to electricity and other basic amenities, by strata.",
    url: "https://www.dosm.gov.my/portal-main/release-content/basic-amenities-survey-report-2024",
    covers: "Electricity access 99.9% (urban 100.0%, rural 99.4%)"
  },
  {
    id: "S11", topic: "Regional datasets (CSV)",
    publisher: "OpenDOSM (Department of Statistics Malaysia)",
    title: "OpenDOSM data catalogue — population, poverty, income, internet, inequality",
    released: "Catalogue updates 31 Jul 2026 / 31 Dec 2025 / 30 Sep 2026", observed: "2024–2025",
    definition: "Machine-readable state-level series, used under CC BY 4.0.",
    url: "https://open.dosm.gov.my/data-catalogue/population_state",
    covers: "96 regional cells: population_state.csv, hh_poverty_state.csv, hies_state.csv, hh_access_internet.csv, hh_inequality_state.csv"
  },
  {
    id: "S12", topic: "Global context",
    publisher: "Open Data Watch / World Bank",
    title: "Open Data Inventory (ODIN) 2024/25; World Bank Malaysia Economic Monitor (MPO), August 2026",
    released: "2025–2026", observed: "2024/25",
    definition: "ODIN country ranking and score; World Bank USD reference figures.",
    url: "https://storage.dosm.gov.my/analysis/mesr_2025-09_en.pdf",
    covers: "ODIN #1 of 198 countries, score 90 (from #67 in 2022/23); GDP ~USD 472.2B; GDP per capita ~USD 13,125"
  }
];

var METHOD_NOTES = [
  {
    title: "CSV vs publication — poverty (Kedah & Terengganu)",
    body: "The OpenDOSM CSV hh_poverty_state.csv (row 2024-01-01) reads Kedah 8.4% and Terengganu 5.8%. The DOSM publication 'Poverty in Malaysia 2024', Jadual 5 (Incidence of Absolute Poverty by State and Strata, 2022 and 2024), reads Kedah 8.5% and Terengganu 4.8%. This site follows the publication column everywhere and records the conflict here. All other 14 states agree between CSV and publication."
  },
  {
    title: "Population rounding",
    body: "The 16 regional populations sum to 34,220.6 thousand; the published national total is 34,220.5 thousand. The 0.1 thousand difference is rounding across the 16 published one-decimal figures. KPIs use the national figure; the explorer uses the regional figures. Age-band sums total 34,220.9 thousand for the same reason."
  },
  {
    title: "Ageing share (R05) — derived, not published",
    body: "The 65+ share per state is computed from OpenDOSM population_state.csv: sum of the 5-year bands 65-69, 70-74, 75-79, 80-84 and 85+ divided by the state's overall population (2025-01-01, both sexes, all ethnicities). National result 8.0% matches the published figure."
  },
  {
    title: "Density — derived",
    body: "Population density is DOSM 2025 population divided by official land area (W.P. Kuala Lumpur 243 km2; Sarawak 124,450 km2): 2,075,200 / 243 = 8,546 per km2; 2,528,900 / 124,450 = 20 per km2."
  },
  {
    title: "What is not shown",
    body: "Regional GDP is not shown because the OpenDOSM GDP file merges Kuala Lumpur and Putrajaya into one series and cannot be split. Rural internet/electricity figures for Kuala Lumpur and Putrajaya are not shown as 0% — both territories are fully urban. No figure is interpolated or estimated without a source."
  },
  {
    title: "Licence & attribution",
    body: "All OpenDOSM datasets are used under CC BY 4.0, with attribution to the Department of Statistics Malaysia. This site is an independent, original work — it is not affiliated with DOSM and does not copy any DOSM portal design, text or image."
  }
];
