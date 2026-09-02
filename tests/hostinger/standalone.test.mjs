import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

for (const output of ["dist/standalone", ".next"]) {
test(`Hostinger ${output} starts outside the repository and serves the complete site`, { timeout: 30_000 }, async (t) => {
  const temporary = await mkdtemp(join(tmpdir(), "rosimara-hostinger-"));
  let server;
  t.after(async () => {
    if (server && server.exitCode === null && server.signalCode === null) {
      const exited = once(server, "exit");
      server.kill("SIGTERM");
      const fallback = setTimeout(() => server.kill("SIGKILL"), 2_000);
      await exited;
      clearTimeout(fallback);
    }
    await rm(temporary, { recursive: true, force: true });
  });

  // Isolate the output so missing modules cannot resolve from the source's
  // node_modules. Hostinger must be able to run just this directory.
  const app = join(temporary, "app");
  await cp(new URL(`../../${output}/`, import.meta.url), app, { recursive: true });
  server = spawn(process.execPath, [join(app, "server.js")], {
    cwd: temporary,
    env: { ...process.env, NODE_ENV: "production", NODE_PATH: "", HOST: "127.0.0.1", PORT: "0", VINEXT_TRUST_PROXY: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let logs = "";
  const base = await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error(`Standalone did not start: ${logs}`)), 10_000);
    const onOutput = (chunk) => {
      logs += chunk.toString();
      const match = logs.match(/http:\/\/127\.0\.0\.1:(\d+)/);
      if (match) {
        clearTimeout(timeout);
        resolve(match[0]);
      }
    };
    server.stdout.on("data", onOutput);
    server.stderr.on("data", onOutput);
    server.once("error", (error) => { clearTimeout(timeout); reject(error); });
    server.once("exit", (code) => {
      clearTimeout(timeout);
      reject(new Error(`Standalone exited (${code}): ${logs}`));
    });
  });

  const home = await fetch(base, { headers: { "Accept-Encoding": "br", "X-Forwarded-Proto": "https" } });
  assert.equal(home.status, 200);
  assert.equal(home.headers.get("x-content-type-options"), "nosniff");
  assert.equal(home.headers.get("x-robots-tag"), "noindex, nofollow");
  assert.equal(home.headers.get("strict-transport-security"), "max-age=31536000");
  assert.match(home.headers.get("content-security-policy"), /frame-ancestors 'none'/);
  assert.equal(home.headers.get("content-encoding"), "br");
  const html = await home.text();
  assert.match(html, /Pediatra em Alcântara com experiência,/);
  assert.match(html, /Suas dúvidas <br\s*\/>também importam\./);
  assert.match(html, /Consultório Medico/);
  assert.doesNotMatch(html, /studio/i);

  for (const path of ["/contato", "/privacidade", "/termos", "/robots.txt", "/sitemap.xml"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    await response.arrayBuffer();
  }

  const assets = new Set([
    "/favicon.svg", "/site.js",
    ...[...html.matchAll(/(?:src|href)="(\/assets\/[^"?]+\.(?:css|js))"/g)].map((match) => match[1]),
  ]);
  assert.ok([...assets].some((path) => path.endsWith(".css")), "HTML must reference compiled CSS");
  for (const path of assets) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type"), /javascript|css|image\/svg\+xml/, path);
    assert.ok((await response.arrayBuffer()).byteLength > 0, path);
  }

  for (const path of ["/missing-page", "/package.json", "/.env", "/.openai/hosting.json", "/node_modules/vinext/package.json"]) {
    const response = await fetch(base + path, { redirect: "manual" });
    assert.equal(response.status, 404, path);
    await response.arrayBuffer();
  }
});
}
