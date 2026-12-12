// Local preview of web/ (bun serve.ts). The web space runs the PHP files in web/api; here they do
// not run: the page then uses maps.json, and the report form opens GitHub.
// For a preview with PHP: php -S 127.0.0.1:8080 -t web
const root = import.meta.dir.replaceAll("\\", "/") + "/web/";
const port = Number(process.env.PORT ?? 8080);
Bun.serve({
  port,
  hostname: "127.0.0.1",
  development: false,
  async fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);
    if (path.includes("..") || path.includes("/.") || path.startsWith("/api/")) return new Response("not found", { status: 404 });
    if (path.endsWith("/")) path += "index.html";
    const file = Bun.file(root + path.slice(1));
    if (!(await file.exists())) return new Response("not found", { status: 404 });
    return new Response(file, { headers: { "Cache-Control": "no-cache" } });
  },
});
console.log(`Siege Explorer on http://127.0.0.1:${port}/`);
