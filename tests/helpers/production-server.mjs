import { spawn } from "node:child_process";
import { once } from "node:events";

export async function startProductionServer() {
  const server = spawn("npm", ["start"], {
    cwd: new URL("../../", import.meta.url),
    env: { ...process.env, NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1", PORT: "0" },
    detached: true,
    stdio: ["ignore", "pipe", "pipe"],
  });
  let logs = "";
  const stop = async () => {
    if (server.exitCode !== null || server.signalCode !== null) return;
    const exited = once(server, "exit");
    process.kill(-server.pid, "SIGTERM");
    const fallback = setTimeout(() => {
      try { process.kill(-server.pid, "SIGKILL"); } catch { /* Already stopped. */ }
    }, 2_000);
    await exited;
    clearTimeout(fallback);
  };
  try {
    const base = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Next.js did not start: ${logs}`)), 15_000);
      const output = chunk => {
        logs += chunk.toString();
        const match = logs.match(/http:\/\/localhost:(\d+)/);
        if (match && logs.includes("Ready in")) {
          clearTimeout(timer);
          resolve(`http://127.0.0.1:${match[1]}`);
        }
      };
      server.stdout.on("data", output);
      server.stderr.on("data", output);
      server.once("error", error => { clearTimeout(timer); reject(error); });
      server.once("exit", code => { clearTimeout(timer); reject(new Error(`Next.js exited (${code}): ${logs}`)); });
    });
    return { base, stop, get: (path, options = {}) => fetch(base + path, { ...options, signal: AbortSignal.timeout(10_000) }) };
  } catch (error) {
    await stop();
    throw error;
  }
}
