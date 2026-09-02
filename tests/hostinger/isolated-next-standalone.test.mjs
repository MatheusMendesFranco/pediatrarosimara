import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import test from "node:test";
import { readNextRuntime } from "../../scripts/next-runtime.mjs";
import { startProductionServer } from "../helpers/production-server.mjs";

const runtime = await readNextRuntime();
test("isolated native standalone serves pages, CSS, animations and favicon without source dependencies", {
  skip: runtime.mode !== "standalone" ? "Requires a standalone build" : false,
  timeout: 30_000,
}, async t => {
  const temporary = await mkdtemp(join(tmpdir(), "clinic-standalone-"));
  let server;
  t.after(async () => {
    if (server) await server.stop();
    await rm(temporary, { recursive: true, force: true });
  });
  const standaloneRoot = join(runtime.dist, "standalone");
  await cp(standaloneRoot, temporary, { recursive: true });
  const app = join(temporary, relative(standaloneRoot, runtime.standalone));
  server = await startProductionServer({ command: process.execPath, args: [join(app, "server.js")], cwd: temporary });
  const home = await server.get("/");
  assert.equal(home.status, 200);
  const html = await home.text();
  assert.match(html, /Pediatra em Alcântara com experiência,/);
  assert.match(html, /Suas dúvidas <br\s*\/>também importam\./);
  const styles = [...html.matchAll(/href="(\/_next\/static\/[^"?]+\.css)"/g)].map(m => m[1]);
  assert.ok(styles.length > 0);
  for (const path of [...styles, "/site.js", "/favicon.svg", "/contato", "/privacidade", "/termos"]) {
    const response = await server.get(path);
    assert.equal(response.status, 200, path);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.ok(bytes.length > 0);
    if (path === "/favicon.svg" || path === "/site.js") {
      assert.deepEqual(bytes, await readFile(new URL(`../../public${path}`, import.meta.url)));
    }
  }
});
