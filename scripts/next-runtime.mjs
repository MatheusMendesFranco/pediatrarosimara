import { readFile } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export async function readNextRuntime(root = projectRoot) {
  const dist = join(root, ".next");
  const manifest = JSON.parse(await readFile(join(dist, "required-server-files.json"), "utf8"));
  const config = manifest.config;
  // Compare against the build-time app directory so relocated artifacts work too.
  const appDir = manifest.appDir || root;
  if (resolve(appDir, config.distDir) !== resolve(appDir, ".next")) {
    throw new Error(`Unexpected Next.js output directory: ${config.distDir}; expected .next`);
  }
  if (config.output && config.output !== "standalone") {
    throw new Error(`Unsupported Next.js server output: ${config.output}`);
  }
  const mode = config.output || "standard";
  const appRelative = manifest.relativeAppDir ?? relative(config.outputFileTracingRoot || appDir, appDir);
  if (isAbsolute(appRelative) || appRelative.split(sep).includes("..")) {
    throw new Error("Standalone application must be inside its tracing root");
  }
  return { mode, dist, standalone: mode === "standalone" ? join(dist, "standalone", appRelative) : null };
}
