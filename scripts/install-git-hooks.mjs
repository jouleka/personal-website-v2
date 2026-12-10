import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

if (existsSync(".git")) {
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
  const common = git("rev-parse", "--path-format=absolute", "--git-common-dir");
  const target = join(common, "portfolio-secret-hooks");
  const configured = spawnSync("git", ["config", "--get", "core.hooksPath"], { encoding: "utf8" });
  const defaultHooks = join(common, "hooks");
  const hasExistingHooks = existsSync(defaultHooks) &&
    readdirSync(defaultHooks).some((name) => !name.endsWith(".sample"));
  if (configured.stdout.trim() === target || (configured.status === 1 && !hasExistingHooks)) {
    // Keep hooks outside the working tree so older branches and linked worktrees are protected too.
    mkdirSync(target, { recursive: true });
    for (const script of ["check-git-secrets.mjs", "resend-key-pattern.mjs"]) {
      copyFileSync(join("scripts", script), join(target, script));
    }
    for (const name of ["pre-commit", "pre-push"]) {
      const hook = join(target, name);
      const args = name === "pre-push" ? ' push "$1"' : "";
      writeFileSync(hook, `#!/bin/sh\nexec node "$(dirname "$0")/check-git-secrets.mjs"${args}\n`);
      chmodSync(hook, 0o755);
    }
    git("config", "--local", "core.hooksPath", target);
  } else {
    console.warn("Existing Git hooks detected. Run scripts/check-git-secrets.mjs before commits and pass push plus the remote name before pushes.");
  }
}
