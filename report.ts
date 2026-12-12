// Bug reports from the site's form, posted as GitHub issues by a dedicated bot account, so
// visitors need no GitHub account. The bot's token stays on the server (.env).
//
// .env:  REPORT_GITHUB_TOKEN  token of the bot account (classic token; scope public_repo for a public
//                             repo, repo for a private one the bot can access; add the bot as collaborator for labels)
//        REPORT_REPO          owner/name (default: the website repo, SITE_REPO_URL)
//        REPORT_LIMIT         reports per IP and hour (default 5)
//        TRUST_PROXY          1 = take the visitor IP from X-Forwarded-For (behind a reverse proxy)
const env = process.env;
const token = env.REPORT_GITHUB_TOKEN?.trim() ?? "";
const limit = Number(env.REPORT_LIMIT ?? 5);
const trustProxy = env.TRUST_PROXY === "1";
const api = env.REPORT_GITHUB_API?.trim() || "https://api.github.com"; // override only for tests

function repoFromUrl(s: string) {
  const m = /^https:\/\/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/.exec(s.trim());
  return m ? `${m[1]}/${m[2]}` : "";
}
const repo = env.REPORT_REPO?.trim() || repoFromUrl(env.SITE_REPO_URL ?? "");
export const reportRepo = repo;
export const reportEnabled = token !== "" && /^[\w.-]+\/[\w.-]+$/.test(repo);

// per-IP counter for the last hour (kept in memory; a restart clears it)
const hits = new Map<string, number[]>();
function allowed(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (list.length >= limit) { hits.set(ip, list); return false; }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 10_000) hits.clear(); // keep memory bounded
  return true;
}

// forget IPs whose last report is over an hour old (the privacy notice promises this)
setInterval(() => {
  const now = Date.now();
  for (const [ip, list] of hits) if (!list.some((t) => now - t < 3_600_000)) hits.delete(ip);
}, 5 * 60_000).unref();

/** user text into the issue: no @mentions (no pings), no HTML comments, trimmed and capped */
function clean(s: unknown, max: number) {
  return String(s ?? "").replace(/\r/g, "").replace(/@/g, "@​").replace(/<!--/g, "&lt;!--").trim().slice(0, max);
}

/** Handles POST /api/report; null for other paths. */
export async function handleReport(req: Request, ip: string): Promise<Response | null> {
  const path = new URL(req.url).pathname;
  if (path === "/api/report/info") return Response.json({ enabled: reportEnabled });
  if (path !== "/api/report") return null;
  if (!reportEnabled) return Response.json({ error: "reports are off" }, { status: 404 });
  if (req.method !== "POST") return new Response("POST only", { status: 405 });
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return Response.json({ error: "too large" }, { status: 413 });

  let f: Record<string, unknown>;
  try { f = await req.json(); } catch { return Response.json({ error: "bad request" }, { status: 400 }); }
  // honeypot: a hidden field people never fill; and nobody writes a report in under 3 seconds
  if (f.website || Number(f.elapsed ?? 0) < 3000) return Response.json({ ok: true }); // pretend success to bots
  const clientIp = trustProxy ? (req.headers.get("x-forwarded-for")?.split(",")[0].trim() || ip) : ip;
  if (!allowed(clientIp)) return Response.json({ error: "rate" }, { status: 429 });

  const bug = f.kind !== "feature";
  const title = clean(f.title, 120);
  const desc = clean(f.desc, 5000);
  if (title.length < 3 || desc.length < 5) return Response.json({ error: "missing" }, { status: 400 });
  const parts = [`### ${bug ? "Description" : "Request"}\n\n${desc}`];
  const steps = clean(f.steps, 3000);
  if (bug && steps) parts.push(`### Steps to reproduce\n\n${steps}`);
  const sys = clean(f.sys, 1500).replace(/`/g, "'");
  if (bug && sys) parts.push(`### System\n\n\`\`\`\n${sys}\n\`\`\``);
  parts.push("_Sent anonymously through the report form on the website._");

  const r = await fetch(`${api}/repos/${repo}/issues`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "siege-explorer-report",
    },
    body: JSON.stringify({ title: `${bug ? "[Bug]" : "[Feature]"} ${title}`, body: parts.join("\n\n"), labels: [bug ? "bug" : "enhancement"] }),
    signal: AbortSignal.timeout(15_000),
  }).catch((e) => { console.error(`report: GitHub not reachable: ${(e as Error).message}`); return null; });
  if (!r) return Response.json({ error: "github" }, { status: 502 });
  if (!r.ok) {
    console.error(`report: GitHub answered ${r.status}: ${(await r.text()).slice(0, 300)}`);
    return Response.json({ error: "github" }, { status: 502 });
  }
  const issue = await r.json() as { html_url: string; number: number };
  console.log(`report: issue #${issue.number} created`);
  return Response.json({ ok: true, url: issue.html_url, number: issue.number });
}
