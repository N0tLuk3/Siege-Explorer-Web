// Bug report / feature request form. Three ways out, best first:
// 1. the server posts it as a GitHub issue from the site's bot account (/api/report): visitors
//    need no GitHub account,
// 2. without the bot: the repo's "new issue" page opens prefilled, the visitor posts it,
// 3. without a GitHub repo: an e-mail.
const MAIL = "mail@r6siege.net";
const $ = (s) => document.querySelector(s);

let repo = ""; // https://github.com/owner/name, from /api/site
let bot = false; // server posts issues itself
let openedAt = 0;
let t = (k) => k;
let context = () => ({});

export async function setupReport(opts) {
  t = opts.t;
  context = opts.context;
  let mapsRepo = "";
  try {
    const [s, r] = await Promise.all([fetch("api/site"), fetch("api/report/info")]);
    if (s.ok) { const j = await s.json(); repo = j.repo || ""; mapsRepo = j.maps || ""; }
    if (r.ok) bot = !!(await r.json()).enabled;
  } catch { /* static host: no /api */ }
  for (const [id, url] of [["#foot-repo", repo], ["#foot-maps", mapsRepo]]) {
    if (url) { $(id).href = url; $(id).hidden = false; }
  }

  const dlg = $("#report");
  const form = $("#report-form");
  $("#open-report").addEventListener("click", () => {
    form.reset();
    showDone(null);
    refresh();
    openedAt = Date.now();
    dlg.showModal();
    form.elements.title.focus();
  });
  $("#report-close").addEventListener("click", () => dlg.close());
  $("#report-cancel").addEventListener("click", () => dlg.close());
  $("#rep-done-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // click on the backdrop
  form.addEventListener("change", refresh);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (bot) { await post(form); return; }
    openExternal(form);
    dlg.close();
  });
}

/** language switch: texts that are built in code */
export function refreshReport() { if ($("#report").open) refresh(); }

function isGitHub() { return /^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(repo); }
function mode() { return bot ? "bot" : isGitHub() ? "gh" : "mail"; }

function systemInfo() {
  const c = context();
  return [
    `Browser: ${navigator.userAgent}`,
    `WebGPU: ${"gpu" in navigator ? "yes" : "no"}${c.bc === false ? " (no BC texture support)" : ""}`,
    `Screen: ${screen.width}×${screen.height} @${window.devicePixelRatio || 1}x`,
    `Page language: ${document.documentElement.lang}`,
    c.map ? `Last map: ${c.map}` : "",
    c.error ? `Last error: ${c.error}` : "",
  ].filter(Boolean).join("\n");
}

function refresh() {
  const form = $("#report-form");
  const bug = form.kind.value === "bug";
  document.querySelectorAll(".rep-bug").forEach((el) => { el.hidden = !bug; });
  $("#rep-sys").hidden = !bug || !form.sys.checked;
  $("#rep-sys").textContent = systemInfo();
  $("#rep-submit").textContent = t(`rep.submit.${mode()}`);
  $("#rep-note").textContent = t(`rep.note.${mode()}`);
  $("#rep-note").classList.remove("bad");
}

/** the form's fields as one object */
function fields(form) {
  const bug = form.kind.value === "bug";
  return {
    kind: bug ? "bug" : "feature",
    title: form.elements.title.value.trim(),
    desc: form.desc.value.trim(),
    steps: bug ? form.steps.value.trim() : "",
    sys: bug && form.sys.checked ? systemInfo() : "",
    website: form.website.value, // honeypot, stays empty for people
    elapsed: Date.now() - openedAt,
  };
}

async function post(form) {
  const btn = form.querySelector('button[type="submit"]');
  const note = $("#rep-note");
  btn.disabled = true;
  note.classList.remove("bad");
  note.textContent = t("rep.sending");
  try {
    const r = await fetch("api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fields(form)) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(r.status === 429 ? t("rep.err.rate") : t("rep.err.send"));
    showDone(j.url || "");
  } catch (err) {
    note.classList.add("bad");
    note.textContent = err.message;
  } finally {
    btn.disabled = false;
  }
}

/** success view instead of the form (null: back to the form) */
function showDone(url) {
  $("#report-form").hidden = url !== null;
  $("#rep-done").hidden = url === null;
  if (url === null) return;
  const a = $("#rep-done-link");
  a.hidden = !url;
  a.href = url || "#";
}

function openExternal(form) {
  const f = fields(form);
  const bug = f.kind === "bug";
  const title = `${bug ? "[Bug]" : "[Feature]"} ${f.title}`;
  const parts = [`### ${bug ? "Description" : "Request"}\n\n${f.desc}`];
  if (f.steps) parts.push(`### Steps to reproduce\n\n${f.steps}`);
  if (f.sys) parts.push(`### System\n\n\`\`\`\n${f.sys}\n\`\`\``);
  parts.push(`_Sent from the report form on ${location.host}_`);
  let body = parts.join("\n\n");
  if (isGitHub()) {
    // GitHub refuses very long URLs: keep the prefilled text reasonable
    if (body.length > 6000) body = body.slice(0, 6000) + "\n\n…";
    const q = new URLSearchParams({ title, body, labels: bug ? "bug" : "enhancement" });
    window.open(`${repo}/issues/new?${q}`, "_blank", "noopener");
  } else {
    location.href = `mailto:${MAIL}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }
}
