// Language for the landing page and the weapon viewer (maps.js keeps its own copy of this).
// The choice is shared through localStorage, so all pages open in the same language.
import { TEXT } from "./i18n.js";

let lang = "en";
try { lang = localStorage.getItem("lang") || (navigator.language || "en").slice(0, 2); } catch { /* storage blocked */ }
if (!TEXT[lang]) lang = "en";
const listeners = [];

export const getLang = () => lang;

export function t(key, vars = {}) {
  let s = (TEXT[lang] && TEXT[lang][key]) ?? TEXT.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

/** fills data-i18n texts, then calls every onLang listener */
export function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  // legal pages hold both languages: link straight to the matching part
  document.querySelectorAll('a[href*="impressum.html"], a[href*="datenschutz.html"], a[href*="lizenzen.html"]').forEach((a) => { a.hash = lang === "de" ? "" : "en"; });
  for (const f of listeners) f();
}
export const onLang = (f) => listeners.push(f);

document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  try { localStorage.setItem("lang", lang); } catch { /* storage blocked */ }
  applyLang();
}));
