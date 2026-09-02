import { cp, mkdir, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { projectRoot, readNextRuntime } from "./next-runtime.mjs";

// Fail the build here, instead of handing the host an incompatible directory.
for (const path of ["BUILD_ID", "routes-manifest.json", "prerender-manifest.json", "required-server-files.json", "server/app/index.html"]) {
  if (!(await stat(new URL(`../.next/${path}`, import.meta.url))).isFile()) {
    throw new Error(`Native Next.js output missing: .next/${path}`);
  }
}
const runtime = await readNextRuntime();
if (runtime.mode === "standalone") {
  // Native Next.js standalone is valid. Hosts can enable it through the
  // environment even when next.config.ts does not declare an output mode.
  if (!(await stat(join(runtime.standalone, "server.js"))).isFile()) {
    throw new Error("Native Next.js standalone server.js is missing");
  }
  // Next.js deliberately leaves these out of its traced package. Include them
  // so the generated server also serves the favicon, animations, CSS and JS.
  for (const [source, destination] of [
    [join(projectRoot, "public"), join(runtime.standalone, "public")],
    [join(runtime.dist, "static"), join(runtime.standalone, ".next", "static")],
  ]) {
    await mkdir(join(runtime.standalone, ".next"), { recursive: true });
    await rm(destination, { recursive: true, force: true });
    await cp(source, destination, { recursive: true });
  }
}
console.log(`HOSTINGER_READY: native Next.js ${runtime.mode} in .next/ — start with npm start`);
