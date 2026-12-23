#!/usr/bin/env node
// node uat/run.mjs [--target local|prod|<url>] [--record] [--headed] [--only UAT-01,UAT-04]
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PROD_URL, resultsRoot, runUat, startPages } from "./lib/harness.mjs";
import { STORIES } from "./stories.mjs";

const web = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const value = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at < 0 ? fallback : args[at + 1];
};
const known = ["--target", "--record", "--headed", "--only", "--out"];
const unknown = args.filter((arg, i) => !known.includes(arg) && !["--target", "--only", "--out"].includes(args[i - 1]));
if (unknown.length) {
  console.error(`unknown argument: ${unknown.join(" ")}`);
  process.exit(2);
}

const target = value("target", "local");
const only = value("only")?.split(",");
const stories = only ? STORIES.filter((s) => only.includes(s.id)) : STORIES;
if (!stories.length) {
  console.error(`no story matches ${only}`);
  process.exit(2);
}

let commit = "unknown";
try {
  commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: web, encoding: "utf8" }).trim();
} catch {}

const stamp = new Date().toISOString().replace(/[-:]/g, "").replace("T", "-").slice(0, 15);
const label = target === "local" || target === "prod" ? target : "url";
const outDir = value("out", join(resultsRoot(), `${stamp}-uat-${label}`));
mkdirSync(outDir, { recursive: true });

let base = target === "prod" ? PROD_URL : target;
let stop = () => {};
if (target === "local") {
  if (!existsSync(join(web, "dist", "index.html"))) {
    console.error("web/dist is missing: run `task web` first");
    process.exit(4);
  }
  ({ base, stop } = await startPages(web, join(outDir, "pages.log")));
}

let code = 1;
try {
  const summary = await runUat({ base: base.replace(/\/+$/, ""), stories, outDir, record: flag("record"), headed: flag("headed"), meta: { target: label, commit } });
  code = summary.counts.FAIL ? 1 : 0;
  console.log(`\n${summary.counts.PASS} pass, ${summary.counts.FAIL} fail, ${summary.counts.SKIP} skip in ${summary.runs} story runs`);
  console.log(`RESULT_DIR=${outDir}`);
} finally {
  stop();
}
process.exit(code);
