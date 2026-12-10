import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { resendKeyPattern } from "./resend-key-pattern.mjs";

const key = new RegExp(resendKeyPattern);
function checkDirectory(path) {
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    const name = join(path, entry.name);
    if (entry.isDirectory()) checkDirectory(name);
    else if (entry.isFile() && key.test(readFileSync(name, "latin1"))) {
      throw new Error("Worker build contains a Resend API key. Check build inputs before deploying.");
    }
  }
}
checkDirectory(".open-next");
