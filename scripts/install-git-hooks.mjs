import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";

const git = (...args) => spawnSync("git", args, { encoding: "utf8" });
if (existsSync(".git")) {
  const configured = git("config", "--get", "core.hooksPath");
  const hooksDir = git("rev-parse", "--git-path", "hooks").stdout.trim();
  if (configured.status === 1 && (!existsSync(hooksDir) || readdirSync(hooksDir).every((name) => name.endsWith(".sample")))) {
    process.exitCode = git("config", "--local", "core.hooksPath", ".githooks").status ?? 1;
  } else if (configured.stdout.trim() !== ".githooks") {
    console.warn("Existing Git hooks detected. Chain .githooks/pre-commit and .githooks/pre-push into your hooks for secret protection.");
  }
}
