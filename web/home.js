// Landing page: language and a random floor plan in the header (as on the map page).
import { t, applyLang, onLang } from "./lang.js";
import { PLANS } from "./plans.js";

const $ = (s) => document.querySelector(s);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const season = pick([...new Set(PLANS.map((p) => p[3]))]);
const [file, map, floor] = pick(PLANS.filter((p) => p[3] === season));
$("#plan").src = `plans/${file}.svg`;
onLang(() => {
  const name = `${map}, ${t("floor." + floor)} (${season})`;
  $("#plan-name").textContent = name;
  $("#plan").alt = t("intro.planalt", { p: name });
});
applyLang();
