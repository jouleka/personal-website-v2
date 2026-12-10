import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const fakeKey = ["re", "A".repeat(8), "B".repeat(24)].join("_");

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), "portfolio-secrets-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  function run(expected, command, ...args) {
    const result = spawnSync(command, args, { cwd: dir, encoding: "utf8" });
    const output = result.stdout + result.stderr;
    assert.ok(!output.includes(fakeKey), "checks must redact the matched value");
    assert.equal(result.status, expected, output);
    return output;
  }
  return { dir, run };
}

test("private inputs stop the build and an embedded key stops deployment", (t) => {
  const { dir, run } = fixture(t);
  const checkEnv = new URL("../scripts/check-build-env.mjs", import.meta.url).pathname;
  const checkBundle = new URL("../scripts/check-worker-output.mjs", import.meta.url).pathname;
  writeFileSync(join(dir, ".dev.vars"), `RESEND_API_KEY=${fakeKey}`);
  writeFileSync(join(dir, ".env.production"), "NEXT_PUBLIC_TURNSTILE_SITE_KEY=public-site-key");
  run(0, process.execPath, checkEnv);
  for (const mode of ["production", "development", "test"]) {
    const path = join(dir, `.env.${mode}.local`);
    writeFileSync(path, `RESEND_API_KEY=${fakeKey}`);
    assert.match(run(1, process.execPath, checkEnv), /OpenNext bundles/);
    rmSync(path);
  }
  mkdirSync(join(dir, ".open-next"));
  run(0, process.execPath, checkBundle);
  writeFileSync(join(dir, ".open-next", "worker.js"), fakeKey);
  assert.match(run(1, process.execPath, checkBundle), /Worker build contains/);
});

test("hooks block staged credentials, forced build output, and secrets removed before push", (t) => {
  const { dir, run } = fixture(t);
  const git = (expected, ...args) => run(expected, "git", ...args);
  git(0, "init", "-q");
  git(0, "config", "user.name", "Hook test");
  git(0, "config", "user.email", "test@example.invalid");
  git(0, "config", "commit.gpgsign", "false");
  for (const path of [".githooks", "scripts", ".gitignore"]) {
    cpSync(new URL(`../${path}`, import.meta.url), join(dir, path), { recursive: true });
  }
  run(0, process.execPath, "scripts/install-git-hooks.mjs");
  git(0, "add", ".githooks", "scripts", ".gitignore");
  git(0, "commit", "-qm", "Clean baseline");
  git(0, "init", "--bare", "-q", "receiver.git");
  git(0, "remote", "add", "receiver", join(dir, "receiver.git"));
  git(0, "push", "-q", "receiver", "HEAD:refs/heads/test");

  mkdirSync(join(dir, ".open-next"));
  writeFileSync(join(dir, ".open-next", "worker.js"), "fixture");
  git(0, "add", "-f", ".open-next");
  assert.match(git(1, "commit", "-qm", "Generated output"), /build output/);
  git(0, "reset", "-q");
  writeFileSync(join(dir, "example.txt"), fakeKey);
  git(0, "add", "example.txt");
  writeFileSync(join(dir, "example.txt"), "clean working copy");
  assert.match(git(1, "commit", "-qm", "Staged key"), /Resend API key/);
  git(0, "-c", "core.hooksPath=/dev/null", "commit", "-qm", "Simulate a skipped hook");
  git(0, "add", "example.txt");
  git(0, "commit", "-qm", "Clean tip");
  assert.match(git(1, "push", "-q", "receiver", "HEAD:refs/heads/test"), /Resend API key/);
});
