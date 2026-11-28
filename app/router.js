// Indonesia in Numbers — hash router. One page at a time, no network:
// every route is rendered from data.js already in the browser.
import { homeView, populationView, economyView, employmentView, healthView, educationView, povertyView, regionsView, sourcesView } from "./views.js";

const state = {
  popYear: 2025,
  econYear: 2024,
  econChart: "bar",
  healthSex: "total",
  eduMetric: "literacy",
  povertyMetric: "rate",
  regionIsland: "All",
  regionMetric: "pop"
};

const NAV = [
  ["#/population", "Population"],
  ["#/economy", "Economy"],
  ["#/employment", "Employment"],
  ["#/health", "Health"],
  ["#/education", "Education"],
  ["#/poverty", "Poverty"],
  ["#/regions", "Regions"],
  ["#/sources", "Sources"]
];

function route() {
  const hash = location.hash || "#/";
  const name = hash.replace(/^#\/?/, "").split("/")[0] || "home";
  const pages = {
    home: homeView,
    population: populationView,
    economy: economyView,
    employment: employmentView,
    health: healthView,
    education: educationView,
    poverty: povertyView,
    regions: regionsView,
    sources: sourcesView
  };
  const view = pages[name] || homeView;
  const main = document.getElementById("page");
  main.innerHTML = view(state);
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#/" + (name === "home" ? "" : name));
  });
  bindControls();
  window.scrollTo(0, 0);
}

function on(id, event, fn) {
  const el = document.getElementById(id);
  if (el) el.addEventListener(event, fn);
}

function bindControls() {
  on("pop-year", "change", (e) => { state.popYear = Number(e.target.value); route(); });
  on("econ-year", "change", (e) => { state.econYear = Number(e.target.value); route(); });
  on("econ-chart", "change", (e) => { state.econChart = e.target.value; route(); });
  on("health-sex", "change", (e) => { state.healthSex = e.target.value; route(); });
  on("edu-metric", "change", (e) => { state.eduMetric = e.target.value; route(); });
  on("poverty-metric", "change", (e) => { state.povertyMetric = e.target.value; route(); });
  on("region-island", "change", (e) => { state.regionIsland = e.target.value; route(); });
  on("region-metric", "change", (e) => { state.regionMetric = e.target.value; route(); });
}

const nav = document.getElementById("nav");
nav.innerHTML = '<a href="#/">Home</a>' + NAV.map((n) => '<a href="' + n[0] + '">' + n[1] + "</a>").join("");
window.addEventListener("hashchange", route);
route();
