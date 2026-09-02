import { readFile, stat } from "node:fs/promises";

// Fail the build here, instead of handing the host an incompatible directory.
for (const path of ["BUILD_ID", "routes-manifest.json", "prerender-manifest.json", "required-server-files.json", "server/app/index.html"]) {
  if (!(await stat(new URL(`../.next/${path}`, import.meta.url))).isFile()) {
    throw new Error(`Native Next.js output missing: .next/${path}`);
  }
}
const runtime = JSON.parse(await readFile(new URL("../.next/required-server-files.json", import.meta.url), "utf8"));
if (runtime.config.distDir !== ".next" || runtime.config.output === "standalone") {
  throw new Error("Hostinger requires the standard .next build served by next start.");
}
console.log("HOSTINGER_READY: native Next.js in .next/ — start with npm start");
