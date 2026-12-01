import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

// Entry point for the nine-seconds bounty: copy POST.json into the output
// directory the grader mounts. The output directory itself is never removed
// (the grader mounts it as a volume); only its children are cleared first.
const root = process.env.MAKEFUN_BOT_DIR ?? ".";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const postPath = join(root, "POST.json");
const post = JSON.parse(readFileSync(postPath, "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !post.url.startsWith("https://x.com/")) {
  throw new Error(`POST.json has no valid X post url: ${postPath}`);
}

mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}
copyFileSync(postPath, join(out, "POST.json"));
