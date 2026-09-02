import { cp, rm, stat } from "node:fs/promises";

const source = new URL("../dist/standalone/", import.meta.url);
const destination = new URL("../.next/", import.meta.url);

// Validate the new package before replacing the previous build output.
for (const [path, directory] of [
  ["server.js", false],
  ["package.json", false],
  ["dist/server/index.js", false],
  ["dist/client", true],
  ["node_modules/vinext", true],
]) {
  const entry = await stat(new URL(path, source));
  if (directory ? !entry.isDirectory() : !entry.isFile()) {
    throw new Error(`Incomplete Hostinger package: ${path}`);
  }
}

// Both paths are fixed generated-output directories inside this project.
// Replace instead of merging to avoid retaining assets from previous builds.
await rm(destination, { recursive: true, force: true });
await cp(source, destination, { recursive: true, dereference: true });
console.log("Hostinger output ready: .next/ (entry: .next/server.js)");
