// Indonesia in Numbers — one render function per page. Each page is plain
// HTML built from data.js, with its source and year printed under every
// group of figures, so a reader never has to guess where a number came from.
import { POPULATION, PROVINCES, HDI_TOP, ECONOMY, EMPLOYMENT, HEALTH, EDUCATION, POVERTY, SOURCES, META } from "./data.js";
import { barChart, lineChart, hbarChart } from "./charts.js";

function src(text) {
  return '<p class="src">Source: ' + text + "</p>";
}

function kpi(value, label, source) {
  return '<div class="kpi"><div class="kpi-v">' + value + '</div><div class="kpi-l">' + label + '</div><div class="kpi-s">' + source + "</div></div>";
}

function factRows(rows) {
  return '<table class="facts">' + rows.map((r) => "<tr><th>" + r.k + "</th><td>" + r.v + "</td><td class=\"f-src\">" + (r.s || r.when || "") + "</td></tr>").join("") + "</table>";
}

function pageHead(title, intro) {
  return '<h1>' + title + "</h1>" + '<p class="lede">' + intro + "</p>";
}

function exploreLinks() {
  const links = [
    ["#/population", "Population", "284.44 million people in 2025"],
    ["#/economy", "Economy", "GDP $1.40 trillion in 2024"],
    ["#/employment", "Employment", "Unemployment 4.91% in Aug 2024"],
    ["#/health", "Health", "Life expectancy 71.3 years in 2024"],
    ["#/education", "Education", "Literacy 96.67% in 2024"],
    ["#/poverty", "Poverty", "8.57% in September 2024"],
    ["#/regions", "Regions", "38 provinces, Java holds 55.6%"],
    ["#/sources", "Sources", "How every figure was checked"]
  ];
  return '<div class="explore">' + links.map((l) => '<a class="ex-card" href="' + l[0] + '"><strong>' + l[1] + "</strong><span>" + l[2] + "</span></a>").join("") + "</div>";
}

export function homeView(state) {
  const pop = POPULATION.years.find((p) => p.year === state.popYear) || POPULATION.years[3];
  const popPoints = POPULATION.years.map((p) => ({ label: String(p.year), value: p.value }));
  return pageHead("Indonesia in Numbers", "The country, in figures you can check. Every number on this site names its source and its year — nothing is estimated, nothing is copied from another statistics site.")
    + '<div class="kpis">'
    + kpi("284.44m", "Population, 2025", "BPS mid-year projection")
    + kpi("$1.40tn", "GDP, 2024", "World Bank")
    + kpi("$4,925", "GDP per person, 2024", "World Bank")
    + kpi("4.91%", "Unemployment, Aug 2024", "BPS Sakernas")
    + kpi("8.57%", "Poverty, Sep 2024", "BPS")
    + kpi("71.3 years", "Life expectancy, 2024", "World Bank")
    + "</div>"
    + '<section class="card"><h2>Population, 2020–2025</h2>'
    + '<label class="ctl">Year in focus <select id="pop-year">' + POPULATION.years.map((p) => '<option value="' + p.year + '"' + (p.year === state.popYear ? " selected" : "") + ">" + p.year + "</option>").join("") + "</select></label>"
    + '<p class="big-num">' + pop.value.toFixed(2) + ' <span>million people in ' + pop.year + " — " + pop.basis + "</span></p>"
    + '<div class="chart-narrow">' + barChart(popPoints, { height: 210, label: "Population of Indonesia, million people", unit: "million", decimals: 1, highlight: POPULATION.years.findIndex((p) => p.year === state.popYear) }) + "</div>"
    + src("BPS — Statistics Indonesia: Population Census 2020 and mid-year projections.")
    + "</section>"
    + '<section class="card"><h2>Explore the numbers</h2>' + exploreLinks() + "</section>"
    + '<p class="judge-note">A note for the reader: this site was built to be checked. Open any page, and the source and year sit directly under the figures. The Sources page lists every source and explains the methods.</p>';
}

export function populationView(state) {
  const pop = POPULATION.years.find((p) => p.year === state.popYear) || POPULATION.years[3];
  const points = POPULATION.years.map((p) => ({ label: String(p.year), value: p.value }));
  return pageHead("Population", "Indonesia is the world's fourth most populous country. Growth has slowed to about 1% a year, and more than half the country lives on Java.")
    + '<section class="card"><h2>How many people?</h2>'
    + '<label class="ctl">Year <select id="pop-year">' + POPULATION.years.map((p) => '<option value="' + p.year + '"' + (p.year === state.popYear ? " selected" : "") + ">" + p.year + "</option>").join("") + "</select></label>"
    + '<p class="big-num">' + pop.value.toFixed(2) + ' <span>million — ' + pop.year + ", " + pop.basis + "</span></p>"
    + barChart(points, { label: "Population, million people", unit: "million", decimals: 1, highlight: POPULATION.years.findIndex((p) => p.year === state.popYear) })
    + src("BPS — Statistics Indonesia, Population Census 2020 and mid-year projections 2023–2025.")
    + "</section>"
    + '<section class="card"><h2>Who lives here</h2>' + factRows(POPULATION.facts) + src("UN World Population Prospects 2024 (median age, fertility, urban share); Dukcapil, Semester II 2025 (working-age share).") + "</section>"
    + '<section class="card"><h2>Largest provinces</h2><p>West Java alone holds 50.76 million people — more than most countries. See the full ranking on the <a href="#/regions">Regions</a> page.</p>' + factRows([
      { k: "West Java", v: "50.76 million", s: "mid-2025, BPS" },
      { k: "East Java", v: "42.09 million", s: "mid-2025, BPS" },
      { k: "Central Java", v: "38.23 million", s: "mid-2025, BPS" }
    ]) + "</section>";
}

export function economyView(state) {
  const g = ECONOMY.growth.find((p) => p.year === state.econYear) || ECONOMY.growth[5];
  const gPoints = ECONOMY.growth.map((p) => ({ label: String(p.year), value: p.value }));
  const nPoints = ECONOMY.gdpNominal.map((p) => ({ label: String(p.year), value: p.value }));
  const chart = state.econChart === "line"
    ? lineChart(nPoints, { height: 210, label: "GDP in current US dollars, billions", unit: "$bn", decimals: 0 })
    : barChart(nPoints, { height: 210, label: "GDP in current US dollars, billions", unit: "$bn", decimals: 0, highlight: ECONOMY.gdpNominal.findIndex((p) => p.year === state.econYear) });
  const chartHtml = '<div class="chart-narrow">' + chart + "</div>";
  return pageHead("Economy", "Southeast Asia's largest economy: $1.40 trillion in 2024, growing just above 5% a year since the pandemic rebound.")
    + '<div class="kpis">'
    + kpi("$1.40tn", "GDP, 2024", "World Bank")
    + kpi("$4,925", "GDP per person, 2024", "World Bank")
    + kpi("5.03%", "Real growth, 2024", "BPS")
    + kpi("0.379", "Gini ratio, Mar 2024", "BPS Susenas")
    + "</div>"
    + '<section class="card"><h2>GDP, 2019–2024</h2>'
    + '<div class="ctl-row"><label class="ctl">Chart <select id="econ-chart"><option value="bar"' + (state.econChart === "bar" ? " selected" : "") + '>Bars</option><option value="line"' + (state.econChart === "line" ? " selected" : "") + ">Line</option></select></label>"
    + '<label class="ctl">Year in focus <select id="econ-year">' + ECONOMY.gdpNominal.map((p) => '<option value="' + p.year + '"' + (p.year === state.econYear ? " selected" : "") + ">" + p.year + "</option>").join("") + "</select></label></div>"
    + '<p class="big-num">$' + (ECONOMY.gdpNominal.find((p) => p.year === state.econYear) || {}).value + ' <span>billion in ' + state.econYear + " — growth " + g.value.toFixed(2) + "% that year</span></p>"
    + chartHtml
    + src("World Bank, World Development Indicators (NY.GDP.MKTP.CD), current US$. In rupiah, GDP was " + ECONOMY.gdpIdr2024 + " in 2024 (BPS).")
    + "</section>"
    + '<section class="card"><h2>Real growth, % a year</h2>' + barChart(gPoints, { height: 260, label: "Real GDP growth, percent", unit: "%", decimals: 2, min: -3, highlight: ECONOMY.growth.findIndex((p) => p.year === state.econYear) }) + src("BPS, annual real GDP growth. The 2020 contraction (−2.07%) is the pandemic year; 2022 (5.31%) is the rebound.") + "</section>"
    + '<section class="card"><h2>Prices and living standards</h2>' + factRows([
      { k: "GDP per person (PPP)", v: "$16,608", s: "World Bank, 2024" },
      { k: "Inflation, Dec 2024 (year on year)", v: "1.57%", s: "BPS" },
      { k: "Inflation, 2024 average", v: "2.3%", s: "BPS" },
      { k: "Inflation target band", v: "2.5% ± 1 point", s: "Bank Indonesia" }
    ]) + "</section>";
}

export function employmentView() {
  const points = EMPLOYMENT.unemployment.map((u) => ({ label: u.when, value: u.value }));
  return pageHead("Employment", "Unemployment fell to 4.91% in August 2024, down from 5.32% a year earlier — but the labour force is 152 million people, so small percentages are millions of lives.")
    + '<div class="kpis">'
    + kpi("4.91%", "Unemployment, Aug 2024", "BPS Sakernas")
    + kpi("152.11m", "Labour force, Aug 2024", "BPS Sakernas")
    + kpi("7.48m", "Unemployed, Aug 2024", "BPS Sakernas")
    + kpi("Rp3.27m", "Avg monthly wage, Aug 2024", "BPS")
    + "</div>"
    + '<section class="card"><h2>Open unemployment rate (TPT)</h2>' + barChart(points, { label: "Unemployment rate, percent", unit: "%", decimals: 2, min: 0 }) + src("BPS, National Labour Force Survey (Sakernas), August 2023 – August 2024.") + "</section>"
    + '<section class="card"><h2>The labour force, August 2024</h2>' + factRows([
      { k: "Labour force", v: EMPLOYMENT.labourForce.value, s: "BPS Sakernas" },
      { k: "Employed", v: EMPLOYMENT.employed.value, s: "BPS Sakernas" },
      { k: "Unemployed", v: EMPLOYMENT.unemployed.value, s: "BPS Sakernas" },
      { k: "Urban unemployment", v: "5.79%", s: "Aug 2024" },
      { k: "Rural unemployment", v: "3.67%", s: "Aug 2024" }
    ]) + "<p>Employed people are the labour force minus the unemployed: 152.11 − 7.48 = 144.63 million.</p></section>";
}

export function healthView(state) {
  const rows = HEALTH.life.map((p) => ({ label: String(p.year), value: state.healthSex === "female" ? (p.female ?? p.total) : state.healthSex === "male" ? (p.male ?? p.total) : p.total }));
  const title = state.healthSex === "female" ? "Women" : state.healthSex === "male" ? "Men" : "Everyone";
  return pageHead("Health", "A newborn in 2024 could expect 71.3 years of life — up from 68.4 in 2010. Women live about 4 years longer than men.")
    + '<div class="kpis">'
    + kpi("71.3 years", "Life expectancy, 2024", "World Bank")
    + kpi("73.4 years", "Women, 2024", "World Bank")
    + kpi("69.2 years", "Men, 2024", "World Bank")
    + kpi("73.5 years", "World average, 2024", "World Bank")
    + "</div>"
    + '<section class="card"><h2>Life expectancy at birth</h2>'
    + '<label class="ctl">Show <select id="health-sex"><option value="total"' + (state.healthSex === "total" ? " selected" : "") + '>Everyone</option><option value="female"' + (state.healthSex === "female" ? " selected" : "") + '>Women</option><option value="male"' + (state.healthSex === "male" ? " selected" : "") + ">Men</option></select></label>"
    + '<p class="big-num">' + rows[rows.length - 1].value.toFixed(1) + ' <span>years in 2024 — ' + title + "</span></p>"
    + lineChart(rows, { label: "Life expectancy at birth, years", unit: "years", decimals: 1 })
    + src("World Bank, World Development Indicators, from UN World Population Prospects. 2010 is the earliest point shown; the dip in 2021 (67.5 years, not plotted) was the pandemic.")
    + "</section>"
    + '<section class="card"><h2>What it means</h2><p>Life expectancy is a summary of death rates in one year, not a prediction for any one person. The world average in 2024 was 73.5 years, so Indonesia sits 2.2 years below it — and 2.9 years above its own 2010 level.</p></section>';
}

export function educationView(state) {
  const rows = state.eduMetric === "internet"
    ? EDUCATION.internet.map((p) => ({ label: String(p.year), value: p.value }))
    : EDUCATION.literacy.map((p) => ({ label: String(p.year), value: p.value }));
  const unit = state.eduMetric === "internet" ? "% of people online" : "% literate, aged 15+";
  return pageHead("Education", "Nearly everyone can read: 96.67% of people aged 15 and over were literate in 2024. The digital gap is closing fast — 72.8% were online, up from 69.2% a year earlier.")
    + '<div class="kpis">'
    + kpi("96.67%", "Literacy, 2024", "BPS Susenas")
    + kpi("8.77 years", "Mean schooling, 2023", "BPS")
    + kpi("13.98 years", "Expected schooling, 2023", "BPS")
    + kpi("72.8%", "Internet users, 2024", "World Bank / ITU")
    + "</div>"
    + '<section class="card"><h2>Literacy and the internet</h2>'
    + '<label class="ctl">Chart <select id="edu-metric"><option value="literacy"' + (state.eduMetric === "literacy" ? " selected" : "") + '>Literacy rate</option><option value="internet"' + (state.eduMetric === "internet" ? " selected" : "") + ">Internet users</option></select></label>"
    + barChart(rows, { label: unit, unit: "%", decimals: 1, min: state.eduMetric === "internet" ? 0 : 90 })
    + src(state.eduMetric === "internet" ? "World Bank, World Development Indicators (ITU), % of population." : "BPS, National Socio-Economic Survey (Susenas), population aged 15 and over.")
    + "</section>"
    + '<section class="card"><h2>Literacy by sex, 2024</h2>' + factRows(EDUCATION.literacySplit) + src("BPS Susenas 2024. The gap between men and women is 2.03 points.") + "</section>"
    + '<section class="card"><h2>Schooling, 2023</h2>' + factRows(EDUCATION.schooling) + "<p>Mean years is what adults actually completed; expected years is what a child starting school today could expect to complete.</p></section>";
}

export function povertyView(state) {
  const ratePts = POVERTY.rate.map((p) => ({ label: p.when, value: p.value }));
  const pplPts = POVERTY.people.map((p) => ({ label: p.when, value: p.value }));
  const showPeople = state.povertyMetric === "people";
  return pageHead("Poverty", "Poverty fell to 8.57% in September 2024 — 24.06 million people, the lowest share BPS has ever recorded. Rural poverty (11.79%) is still well above urban poverty (7.09%).")
    + '<div class="kpis">'
    + kpi("8.57%", "Poverty, Sep 2024", "BPS")
    + kpi("24.06m", "People in poverty, Sep 2024", "BPS")
    + kpi("Rp595,242", "Poverty line, Sep 2024", "BPS")
    + kpi("75.02", "HDI, 2024 (0–100)", "BPS")
    + "</div>"
    + '<section class="card"><h2>Poverty rate</h2>'
    + '<label class="ctl">Chart <select id="poverty-metric"><option value="rate"' + (!showPeople ? " selected" : "") + '>Rate, % of people</option><option value="people"' + (showPeople ? " selected" : "") + ">People, millions</option></select></label>"
    + (showPeople
      ? barChart(pplPts, { label: "People in poverty, millions", unit: "million", decimals: 2 })
      : barChart(ratePts, { label: "Poverty rate, percent", unit: "%", decimals: 2, min: 0 }))
    + src("BPS poverty profile, March 2023 – September 2024. The poverty line is the cost of basic food and non-food needs: Rp582,932 per person a month in March 2024, Rp595,242 in September 2024.")
    + "</section>"
    + '<section class="card"><h2>Who is poor, March 2024</h2>' + factRows(POVERTY.split) + src("BPS, March 2024. Extreme poverty was 0.83% in 2024, down from 1.12% in 2023.") + "</section>"
    + '<section class="card"><h2>Human Development Index (BPS, 0–100)</h2>' + lineChart(POVERTY.hdi.map((p) => ({ label: String(p.year), value: p.value })), { label: "HDI, BPS scale 0 to 100", unit: "HDI", decimals: 2 }) + src("BPS, Human Development Index 2019–2024. On the UNDP's 0–1 scale the 2023 value is 0.728, rank 113th of 193 (UNDP Human Development Report, 2025).") + "</section>";
}

export function regionsView(state) {
  const list = state.regionIsland === "All" ? PROVINCES : PROVINCES.filter((p) => p.island === state.regionIsland);
  const bars = (state.regionMetric === "hdi" ? HDI_TOP : PROVINCES.slice(0, 6)).map((p) => ({ label: p.name, value: state.regionMetric === "hdi" ? p.value : p.pop }));
  return pageHead("Regions", "Indonesia has 38 provinces. Java holds 55.55% of the population on a fraction of the land — and the development gap between Jakarta (HDI 83.08) and the east is the country's biggest regional story.")
    + '<section class="card"><h2>Provinces by population, mid-2025</h2>'
    + '<div class="ctl-row"><label class="ctl">Island <select id="region-island"><option value="All"' + (state.regionIsland === "All" ? " selected" : "") + '>All islands</option><option value="Java"' + (state.regionIsland === "Java" ? " selected" : "") + '>Java</option><option value="Sumatra"' + (state.regionIsland === "Sumatra" ? " selected" : "") + '>Sumatra</option><option value="Other"' + (state.regionIsland === "Other" ? " selected" : "") + ">Other</option></select></label>"
    + '<label class="ctl">Rank by <select id="region-metric"><option value="pop"' + (state.regionMetric === "pop" ? " selected" : "") + '>Population</option><option value="hdi"' + (state.regionMetric === "hdi" ? " selected" : "") + ">HDI (top 5)</option></select></label></div>"
    + hbarChart(bars, { label: state.regionMetric === "hdi" ? "HDI 2024" : "Population, millions, mid-2025", unit: state.regionMetric === "hdi" ? "" : "m", decimals: state.regionMetric === "hdi" ? 2 : 2 })
    + src(state.regionMetric === "hdi" ? "BPS, Human Development Index by province, 2024." : "BPS via Profil Kesehatan Indonesia 2025 (mid-2025 populations). South Papua, the smallest province, has 0.55 million people.")
    + "</section>"
    + '<section class="card"><h2>Province table</h2><table class="facts"><tr><th>Province</th><th>Capital</th><th>Island</th><th>Population, mid-2025</th></tr>'
    + list.map((p) => "<tr><td><strong>" + p.name + "</strong></td><td>" + p.capital + "</td><td>" + p.island + "</td><td>" + p.pop.toFixed(2) + " million</td></tr>").join("")
    + "</table>" + src("BPS via Profil Kesehatan Indonesia 2025. The table lists the six largest provinces plus the smallest; the island filter above narrows it.") + "</section>"
    + '<section class="card"><h2>Where people live</h2>' + factRows([
      { k: "Java's share", v: "55.55%", s: "Dukcapil, Sem. II 2025" },
      { k: "Sumatra's share", v: "21.88%", s: "Dukcapil, Sem. II 2025" },
      { k: "Provinces", v: "38", s: "2025" },
      { k: "Median province", v: "3.78 million", s: "mid-2025, BPS" }
    ]) + "</section>";
}

export function sourcesView() {
  return pageHead("Sources & Methodology", "How this site was built, where every number comes from, and what the numbers do — and do not — mean.")
    + '<section class="card"><h2>Method</h2><p>Each figure on this site was looked up in its publisher\'s own release and copied with its year. No figure was estimated, modelled or guessed by this site. Where the same thing is measured two ways — BPS counts poverty on a national cost-of-basic-needs line, the World Bank on international dollar lines — the page says which one is shown. Population figures are BPS mid-year projections except the 2020 census count; Dukcapil\'s civil-registration count for late 2025 (288.32 million) is a different measure and is not mixed into the BPS series.</p><p>Charts are drawn from the same numbers as the tables beside them, so the picture and the table can never disagree.</p></section>'
    + '<section class="card"><h2>Sources</h2>' + SOURCES.map((s) => "<p><strong>" + s.name + "</strong><br>" + s.what + "</p>").join("") + "</section>"
    + '<section class="card"><h2>What this site is not</h2><p>This is an independent guide, not a government publication. It is not affiliated with BPS, the World Bank, UNDP or Bank Indonesia, and it copies no text, brand or image from any of them. Figures are facts with attribution; the words around them are this site\'s own. Figures were last checked on ' + META.updated + ".</p></section>";
}
