// `npm run dev`: starts `next dev` and the content watcher together.
// Any extra arguments are passed to next dev, e.g. `npm run dev -- -p 4000`.

import { spawn } from "node:child_process";
import { watchContent, writeContentVersion } from "./content-version.mjs";

writeContentVersion();
const watcher = watchContent({
  onChange: (file) => console.log(` ↻ content/${file ?? ""} changed, refreshing`),
});

const next = spawn("next", ["dev", ...process.argv.slice(2)], {
  stdio: "inherit",
  // Lets npm's node_modules/.bin be found on Windows too.
  shell: process.platform === "win32",
});

function shutdown(signal) {
  watcher.close();
  next.kill(signal);
}
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

next.on("exit", (code) => {
  watcher.close();
  process.exit(code ?? 0);
});
