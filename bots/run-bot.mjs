#!/usr/bin/env node
// In-repo check bots. Each role is a fixed list of commands; every run leaves
// meta.json, summary.json, summary.md and run.log in a folder outside the repo.
//
//   node bots/run-bot.mjs --role <role> [--dry-run] [--out <dir>]
//   node bots/run-bot.mjs --report            # one table over all past runs
//
// Exit: 0 every step passed, 1 a step failed, 2 bad usage.
import { execFileSync, spawn } from "node:child_process";
import { createWriteStream, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const results = resolve(process.env.UAT_RESULTS_DIR ?? join(homedir(), "ns-buddha-uat", "results"));

const STEPS = {
  data: { dir: "web", cmd: ["python3", "../scripts/build-web.py"], about: "compile Typst into web/public/data" },
  build: { dir: "web", cmd: ["npm", "run", "build"], about: "type check, bundle, prerender" },
  integrity: { dir: "web", cmd: ["node", "--test", "test/data-integrity.test.mjs"], about: "content files and catalog" },
  unit: { dir: "web", cmd: ["npm", "test"], about: "mapping, SEO and integrity tests" },
  e2e: { dir: "web", cmd: ["npm", "run", "test:e2e"], about: "browser tests on the built site" },
  invariants: { dir: "formal", cmd: ["bash", "run-tests.sh"], about: "navigation property tests" },
  specs: { dir: "formal", cmd: ["bash", "run-specs.sh"], about: "TLA+ models (needs Java)" },
  "uat-local": { dir: "web", cmd: ["node", "uat/run.mjs", "--target", "local", "--record", "--out", "{out}/uat"], about: "recorded UAT on wrangler pages dev" },
  "uat-prod": { dir: "web", cmd: ["node", "uat/run.mjs", "--target", "prod", "--record", "--out", "{out}/uat"], about: "recorded UAT on phat.gnas.dev" },
};

const ROLES = {
  content: ["data", "build", "integrity"],
  formal: ["data", "invariants", "specs"],
  uat: ["data", "build", "uat-local"],
  "prod-watch": ["uat-prod"],
  gate: ["data", "build", "unit", "e2e", "invariants", "specs", "uat-local"],
};

const usage = (message) => {
  console.error(`${message}\nusage: node bots/run-bot.mjs --role ${Object.keys(ROLES).join("|")} [--dry-run] [--out dir] | --report`);
  process.exit(2);
};

const args = process.argv.slice(2);
let role;
let out;
let dryRun = false;
let report = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--role") role = args[++i];
  else if (args[i] === "--out") out = args[++i];
  else if (args[i] === "--dry-run") dryRun = true;
  else if (args[i] === "--report") report = true;
  else usage(`unknown argument: ${args[i]}`);
}

if (report) {
  const rows = (existsSync(results) ? readdirSync(results).sort() : [])
    .map((name) => join(results, name, "summary.json"))
    .filter(existsSync)
    .map((file) => ({ file, ...JSON.parse(readFileSync(file, "utf8")) }))
    .filter((run) => run.role);
  console.log("| run | role | commit | result | failed steps |\n| --- | --- | --- | --- | --- |");
  for (const run of rows) {
    const failed = run.steps.filter((s) => s.status !== "PASS").map((s) => s.name);
    console.log(`| ${run.started} | ${run.role} | ${run.commit} | ${run.ok ? "PASS" : "FAIL"} | ${failed.join(", ")} |`);
  }
  process.exit(0);
}

if (!Object.hasOwn(ROLES, role ?? "")) usage(role ? `unknown role: ${role}` : "missing --role");

const started = new Date().toISOString();
const stamp = started.replace(/[-:]/g, "").replace("T", "-").slice(0, 15);
const outDir = resolve(out ?? join(results, `${stamp}-${role}`));
if (!relative(root, outDir).startsWith("..")) usage(`results must stay outside the repository: ${outDir}`);

const plan = ROLES[role].map((name) => ({ name, ...STEPS[name], cmd: STEPS[name].cmd.map((a) => a.replace("{out}", outDir)) }));
if (dryRun) {
  for (const step of plan) console.log(`${step.name.padEnd(11)} (${step.dir}) ${step.cmd.join(" ")}  # ${step.about}`);
  console.log(`results would go to ${outDir}`);
  process.exit(0);
}

const git = (...a) => {
  try {
    return execFileSync("git", a, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "unknown";
  }
};
const meta = { role, started, commit: git("rev-parse", "--short", "HEAD"), dirty: git("status", "--porcelain") !== "", node: process.version };
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "meta.json"), JSON.stringify(meta, null, 2) + "\n");
const log = createWriteStream(join(outDir, "run.log"));

function runStep(step) {
  log.write(`\n=== ${step.name}: ${step.cmd.join(" ")}\n`);
  const t0 = Date.now();
  return new Promise((done) => {
    const child = spawn(step.cmd[0], step.cmd.slice(1), { cwd: join(root, step.dir), stdio: ["ignore", "pipe", "pipe"] });
    child.stdout.pipe(log, { end: false });
    child.stderr.pipe(log, { end: false });
    const finish = (code) => done({ name: step.name, status: code === 0 ? "PASS" : "FAIL", code, seconds: Math.round((Date.now() - t0) / 1000) });
    child.on("error", (error) => {
      log.write(`${error.message}\n`);
      finish(127);
    });
    child.on("close", finish);
  });
}

const steps = [];
let blocked = false;
for (const step of plan) {
  // Without data or a build the later steps would only repeat the same failure.
  const result = blocked ? { name: step.name, status: "SKIP", code: null, seconds: 0 } : await runStep(step);
  if (result.status === "FAIL" && (step.name === "data" || step.name === "build")) blocked = true;
  steps.push(result);
  console.log(`${result.status} ${result.name} (${result.seconds}s)`);
}
log.end();

const summary = { ...meta, ok: steps.every((s) => s.status === "PASS"), steps };
writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
writeFileSync(
  join(outDir, "summary.md"),
  [
    `# ${role} — ${summary.ok ? "PASS" : "FAIL"}`,
    "",
    `commit ${meta.commit}${meta.dirty ? " (uncommitted changes)" : ""}, ${meta.started}`,
    "",
    "| step | result | seconds |",
    "| --- | --- | --- |",
    ...steps.map((s) => `| ${s.name} | ${s.status} | ${s.seconds} |`),
    "",
  ].join("\n"),
);
console.log(`RESULT_DIR=${outDir}`);
process.exit(summary.ok ? 0 : 1);
