import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// OpenNext serializes all three Next.js modes into the same Worker bundle.
export function checkBuildEnv() {
  const files = [".env", ".env.local"];
  for (const mode of ["development", "production", "test"]) {
    files.push(`.env.${mode}`, `.env.${mode}.local`);
  }
  for (const file of files) {
    if (!existsSync(file)) continue;
    const contents = readFileSync(file, "utf8");
    const assignments = contents.split(/\r?\n/).map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"));
    const publicSiteKey = /^(?:export\s+)?NEXT_PUBLIC_TURNSTILE_SITE_KEY\s*=\s*(?:[a-zA-Z0-9_-]*|"[a-zA-Z0-9_-]*"|'[a-zA-Z0-9_-]*')\s*(?:#.*)?$/;
    if (assignments.some((line) => !publicSiteKey.test(line) || /re_[A-Za-z0-9_-]{28,}/.test(line))) {
      throw new Error(`OpenNext bundles ${file}. Keep private settings in .dev.vars locally and in Cloudflare Worker secrets in production.`);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) checkBuildEnv();
