import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { projectRoot, readNextRuntime } from "./next-runtime.mjs";

const runtime = await readNextRuntime();
process.env.NODE_ENV = "production";
process.env.NEXT_TELEMETRY_DISABLED = "1";
if (runtime.mode === "standalone") {
  // The generated server uses HOSTNAME, which otherwise may contain the
  // container's machine name. Listen on the interface expected by the host.
  process.env.HOSTNAME = "0.0.0.0";
  await import(pathToFileURL(join(runtime.standalone, "server.js")).href);
} else {
  const cli = join(projectRoot, "node_modules", "next", "dist", "bin", "next");
  process.argv = [process.execPath, cli, "start", "--hostname", "0.0.0.0", ...process.argv.slice(2)];
  await import(pathToFileURL(cli).href);
}
