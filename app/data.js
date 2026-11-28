// Indonesia in Numbers — every figure below was checked against its source
// before this file was written. Each figure carries its source and year in
// the text the site shows; nothing here is estimated by us. Where two
// official sources measure the same thing differently (BPS and the World
// Bank count population and poverty on different bases), the page says
// which source a figure comes from.

export const META = {
  country: "Indonesia",
  updated: "28 November 2026",
  note: "Every figure names its source and year. Figures are facts with attribution, not estimates made for this site."
};

export const POPULATION = {
  label: "Population",
  unit: "million people",
  source: "BPS — Statistics Indonesia",
  years: [
    { year: 2020, value: 270.20, basis: "Population Census 2020" },
    { year: 2023, value: 278.70, basis: "mid-year projection" },
    { year: 2024, value: 281.60, basis: "mid-year projection" },
    { year: 2025, value: 284.44, basis: "mid-year projection" }
  ],
  facts: [
    { k: "Median age", v: "30.1 years", s: "UN World Population Prospects 2024, via World Bank" },
    { k: "Fertility rate", v: "2.11", s: "UN World Population Prospects 2024, via World Bank" },
    { k: "Urban population", v: "58.8%", s: "UN World Population Prospects 2024" },
    { k: "Working age (15–64)", v: "199.03 million (69.03%)", s: "Dukcapil, Semester II 2025" },
    { k: "World rank", v: "4th largest", s: "UN World Population Prospects 2024" }
  ]
};

export const PROVINCES = [
  { name: "West Java", id: "Jawa Barat", capital: "Bandung", island: "Java", pop: 50.76, hdi: null },
  { name: "East Java", id: "Jawa Timur", capital: "Surabaya", island: "Java", pop: 42.09, hdi: null },
  { name: "Central Java", id: "Jawa Tengah", capital: "Semarang", island: "Java", pop: 38.23, hdi: null },
  { name: "North Sumatra", id: "Sumatera Utara", capital: "Medan", island: "Sumatra", pop: 15.79, hdi: null },
  { name: "Banten", id: "Banten", capital: "Serang", island: "Java", pop: 12.54, hdi: null },
  { name: "Jakarta", id: "Jakarta", capital: "Jakarta", island: "Java", pop: 10.68, hdi: 83.08 },
  { name: "South Papua", id: "Papua Selatan", capital: "Salor", island: "Other", pop: 0.55, hdi: null }
];
// Province populations are mid-2025, BPS via Profil Kesehatan Indonesia 2025.
// Jakarta's HDI is shown because it is the highest in the country (BPS, 2024).

export const HDI_TOP = [
  { name: "Jakarta", value: 83.08 },
  { name: "Yogyakarta", value: 81.55 },
  { name: "East Kalimantan", value: 78.83 },
  { name: "Riau Islands", value: 77.97 },
  { name: "Bali", value: 77.76 }
];
// Human Development Index by province, BPS 2024 (0–100 scale).

export const ECONOMY = {
  gdpNominal: [
    { year: 2019, value: 1119.1 },
    { year: 2020, value: 1059.1 },
    { year: 2021, value: 1186.5 },
    { year: 2022, value: 1319.1 },
    { year: 2023, value: 1371.2 },
    { year: 2024, value: 1396.3 }
  ],
  gdpSource: "World Bank, World Development Indicators (NY.GDP.MKTP.CD), current US$, 2024",
  gdpIdr2024: "Rp22,139 trillion",
  gdpIdrSource: "BPS, 2024",
  growth: [
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 }
  ],
  growthSource: "BPS, annual real GDP growth, 2024",
  perCapita: { value: 4925, year: 2024, source: "World Bank, World Development Indicators" },
  perCapitaPpp: { value: 16608, year: 2024, source: "World Bank, World Development Indicators (PPP)" },
  inflation: [
    { k: "December 2024, year on year", v: "1.57%", s: "BPS" },
    { k: "2024 average", v: "2.3%", s: "BPS" },
    { k: "Bank Indonesia target band", v: "2.5% ± 1 point", s: "Bank Indonesia" }
  ],
  gini: { value: "0.379", when: "March 2024", source: "BPS, National Socio-Economic Survey (Susenas)" }
};

export const EMPLOYMENT = {
  unemployment: [
    { when: "Aug 2023", value: 5.32 },
    { when: "Feb 2024", value: 4.82 },
    { when: "Aug 2024", value: 4.91 }
  ],
  source: "BPS, National Labour Force Survey (Sakernas)",
  labourForce: { value: "152.11 million", when: "August 2024" },
  unemployed: { value: "7.48 million", when: "August 2024" },
  employed: { value: "144.63 million", when: "August 2024" },
  wage: { value: "Rp3.27 million", what: "average monthly wage of employees", when: "August 2024" },
  split: [
    { k: "Urban unemployment", v: "5.79%", when: "Aug 2024" },
    { k: "Rural unemployment", v: "3.67%", when: "Aug 2024" }
  ]
};

export const HEALTH = {
  life: [
    { year: 2010, total: 68.4, female: null, male: null },
    { year: 2022, total: 70.9, female: 73.0, male: 68.9 },
    { year: 2023, total: 71.1, female: 73.3, male: 69.0 },
    { year: 2024, total: 71.3, female: 73.4, male: 69.2 }
  ],
  source: "World Bank, World Development Indicators (UN World Population Prospects)",
  world2024: "73.5 years"
};

export const EDUCATION = {
  literacy: [
    { year: 2023, value: 96.53 },
    { year: 2024, value: 96.67 }
  ],
  literacySource: "BPS, National Socio-Economic Survey (Susenas), population aged 15 and over",
  literacySplit: [
    { k: "Male", v: "97.69%", when: "2024" },
    { k: "Female", v: "95.66%", when: "2024" }
  ],
  schooling: [
    { k: "Mean years of schooling", v: "8.77 years", when: "2023", s: "BPS" },
    { k: "Expected years of schooling", v: "13.98 years", when: "2023", s: "BPS" }
  ],
  internet: [
    { year: 2023, value: 69.2 },
    { year: 2024, value: 72.8 }
  ],
  internetSource: "World Bank, World Development Indicators (ITU), % of population"
};

export const POVERTY = {
  rate: [
    { when: "March 2023", value: 9.36 },
    { when: "March 2024", value: 9.03 },
    { when: "September 2024", value: 8.57 }
  ],
  source: "BPS, poverty profile",
  people: [
    { when: "March 2024", value: 25.22, unit: "million people" },
    { when: "September 2024", value: 24.06, unit: "million people" }
  ],
  line: [
    { when: "March 2024", value: "Rp582,932", unit: "per person per month" },
    { when: "September 2024", value: "Rp595,242", unit: "per person per month" }
  ],
  split: [
    { k: "Urban", v: "7.09%", when: "March 2024" },
    { k: "Rural", v: "11.79%", when: "March 2024" }
  ],
  extreme: { value: "0.83%", when: "2024", from: "1.12% in 2023", source: "BPS" },
  hdi: [
    { year: 2019, value: 71.94 },
    { year: 2020, value: 71.94 },
    { year: 2021, value: 72.29 },
    { year: 2022, value: 73.18 },
    { year: 2023, value: 74.01 },
    { year: 2024, value: 75.02 }
  ],
  hdiSource: "BPS, Human Development Index (0–100 scale), 2024",
  hdiUndp: { value: "0.728", rank: "113th of 193", when: "2023 data, 2025 report", source: "UNDP Human Development Report" }
};

export const SOURCES = [
  { name: "BPS — Statistics Indonesia (bps.go.id)", what: "Population projections and census; GDP growth; labour force (Sakernas); poverty and Gini (Susenas); literacy; Human Development Index by province." },
  { name: "World Bank — World Development Indicators", what: "GDP in current US$ and per capita (NY.GDP.MKTP.CD); life expectancy; internet users (IT.NET.USER.ZS); Gini index (World Bank series)." },
  { name: "United Nations — World Population Prospects 2024", what: "Median age, fertility and urban share, as published through the World Bank." },
  { name: "Dukcapil — Ministry of Home Affairs", what: "Civil-registration population, Semester II 2025: working-age share and Java's share of the population." },
  { name: "Bank Indonesia", what: "Inflation target band, 2.5% ± 1 point." },
  { name: "UNDP — Human Development Report", what: "Human Development Index 2023 (0.728, rank 113th), 2025 report." },
  { name: "Profil Kesehatan Indonesia 2025 (Ministry of Health)", what: "Province populations for mid-2025, as compiled in its indicator atlas." }
];
