import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test, { after } from "node:test";
import { startProductionServer } from "../helpers/production-server.mjs";
import { readNextRuntime } from "../../scripts/next-runtime.mjs";

const server = await startProductionServer();
after(() => server.stop());

test("Hostinger receives native Next.js manifests in a supported server mode", async () => {
  const runtime = JSON.parse(await readFile(new URL("../../.next/required-server-files.json", import.meta.url), "utf8"));
  assert.equal(runtime.config.distDir, ".next");
  assert.ok(!runtime.config.output || runtime.config.output === "standalone");
  assert.ok(["standard", "standalone"].includes((await readNextRuntime()).mode));
  assert.ok((await readFile(new URL("../../.next/BUILD_ID", import.meta.url), "utf8")).trim());
});

test("npm start serves the site, gzip, security headers and preserved content", async () => {
  const response = await server.get("/", { headers: { "Accept-Encoding": "gzip", "X-Forwarded-Proto": "https" } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-encoding"), "gzip");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
  assert.equal(response.headers.get("strict-transport-security"), "max-age=31536000");
  assert.equal(response.headers.get("x-powered-by"), null);
  assert.match(response.headers.get("content-security-policy"), /frame-ancestors 'none'/);
  const html = await response.text();
  assert.match(html, /Pediatra em Alcântara com experiência,/);
  assert.match(html, /Suas dúvidas <br\s*\/>também importam\./);
  assert.match(html, /Consultório Medico/);
  assert.doesNotMatch(html, /studio/i);
  const assets = new Set([
    "/favicon.svg", "/site.js",
    ...[...html.matchAll(/(?:src|href)="(\/_next\/static\/[^"?]+\.(?:css|js))"/g)].map(match => match[1]),
  ]);
  assert.ok([...assets].some(path => path.endsWith(".css")));
  for (const path of assets) {
    const asset = await server.get(path);
    assert.equal(asset.status, 200, path);
    assert.match(asset.headers.get("content-type"), /javascript|css|image\/svg\+xml/, path);
    const bytes = Buffer.from(await asset.arrayBuffer());
    assert.ok(bytes.length > 0, path);
    if (path.startsWith("/_next/")) assert.match(asset.headers.get("cache-control"), /immutable/, path);
    else assert.deepEqual(bytes, await readFile(new URL(`../../public${path}`, import.meta.url)), path);
  }
});

test("internal files stay private and legal pages and crawler routes are available", async () => {
  for (const path of ["/contato", "/privacidade", "/termos", "/robots.txt", "/sitemap.xml"]) {
    const response = await server.get(path);
    assert.equal(response.status, 200, path);
    await response.arrayBuffer();
  }
  for (const path of ["/missing-page", "/package.json", "/.env", "/.openai/hosting.json", "/.next/BUILD_ID", "/node_modules/next/package.json"]) {
    const response = await server.get(path, { redirect: "manual" });
    assert.equal(response.status, 404, path);
    await response.arrayBuffer();
  }
});
