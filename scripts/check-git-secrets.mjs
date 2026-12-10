import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resendKeyPattern } from "./resend-key-pattern.mjs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
const privatePath = /(^|\/)(?:\.open-next|\.next|\.wrangler)(?:\/|$)|(^|\/)(?:\.env|\.dev\.vars)(?:\.|$)/;

function checkTree(commit) {
  const files = commit ? git("ls-tree", "-rz", "--name-only", commit) : git("ls-files", "-z");
  if (files.split("\0").some((name) => name !== ".env.example" && privatePath.test(name))) {
    throw new Error("Generated build output or a private environment file is tracked.");
  }
  const grep = ["grep", "-a", "-q", "-E", "-e", resendKeyPattern];
  grep.push(commit ?? "--cached", "--");
  const result = spawnSync("git", grep);
  if (result.status === 0) throw new Error("A tracked file contains a Resend API key.");
  if (result.status !== 1) throw new Error("Git could not finish checking tracked content.");
}

function checkPush(remote) {
  const checked = new Set();
  for (const line of readFileSync(0, "utf8").trim().split("\n").filter(Boolean)) {
    const [, local, , previous] = line.split(" ");
    if (/^0+$/.test(local)) continue; // Deletion sends no objects.
    const excludes = [`--remotes=${remote}`];
    if (!/^0+$/.test(previous) && spawnSync("git", ["cat-file", "-e", previous]).status === 0) {
      excludes.push(previous);
    }
    const commits = git("rev-list", local, "--not", ...excludes).trim().split("\n").filter(Boolean);
    for (const commit of commits) {
      if (checked.has(commit)) continue;
      checkTree(commit);
      checked.add(commit);
    }
  }
}

try {
  if (process.argv[2] === "push") checkPush(process.argv[3]);
  else checkTree();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
