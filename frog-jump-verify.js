// Keep the original command working. Source-text matches cannot prove
// that the rendered pond has a size or that a child can tap a letter.
import { execFileSync } from "node:child_process";
execFileSync(process.execPath, ["--test", "frog-engine.test.js"], {
  stdio: "inherit",
});
await import("./visual-test.mjs");
