import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { readNextRuntime } from "../scripts/next-runtime.mjs";

async function fixture(t, manifest) {
  const root = await mkdtemp(join(tmpdir(), "next-mode-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, ".next"));
  await writeFile(join(root, ".next", "required-server-files.json"), JSON.stringify(manifest));
  return root;
}

test("standard build remains standard even if old standalone files exist", async t => {
  const root = await fixture(t, { config: { distDir: ".next" } });
  await mkdir(join(root, ".next", "standalone"));
  const runtime = await readNextRuntime(root);
  assert.equal(runtime.mode, "standard");
  assert.equal(runtime.standalone, null);
});

test("native standalone is accepted and keeps working after relocating the package", async t => {
  const root = await fixture(t, { appDir: "/build/clinic", relativeAppDir: "", config: { distDir: "/build/clinic/.next", output: "standalone" } });
  const runtime = await readNextRuntime(root);
  assert.equal(runtime.mode, "standalone");
  assert.equal(runtime.standalone, join(root, ".next", "standalone"));
});

test("standalone supports a project within the host tracing root", async t => {
  const root = await fixture(t, { appDir: "/build/pediatrarosimara-main", relativeAppDir: "pediatrarosimara-main", config: { distDir: ".next", output: "standalone" } });
  assert.equal((await readNextRuntime(root)).standalone, join(root, ".next", "standalone", "pediatrarosimara-main"));
});

test("export and custom output directories remain unsupported by the server launcher", async t => {
  for (const config of [{ distDir: ".next", output: "export" }, { distDir: "dist" }]) {
    const root = await fixture(t, { config });
    await assert.rejects(readNextRuntime(root), /Unsupported Next.js server output|Unexpected Next.js output directory/);
  }
});

test("standalone tracing path cannot escape its generated directory", async t => {
  const root = await fixture(t, { relativeAppDir: "../outside", config: { distDir: ".next", output: "standalone" } });
  await assert.rejects(readNextRuntime(root), /inside its tracing root/);
});
