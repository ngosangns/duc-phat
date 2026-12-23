// UAT harness: one recorded browser context per story and viewport, PASS / FAIL /
// SKIP per step, evidence kept outside the repository. The site is read-only, so
// the same stories run against a local Cloudflare Pages emulation or production.
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { homedir, hostname } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

export const PROD_URL = "https://phat.gnas.dev";

export const VIEWPORTS = {
  desktop: { viewport: { width: 1280, height: 800 } },
  tablet: { viewport: { width: 768, height: 1024 }, hasTouch: true },
  mobile: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
};

export function resultsRoot() {
  return process.env.UAT_RESULTS_DIR ?? join(homedir(), "ns-buddha-uat", "results");
}

function freePort() {
  return new Promise((done, fail) => {
    const server = createServer();
    server.once("error", fail);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => done(port));
    });
  });
}

/** `wrangler pages dev` runs the real _redirects, clean URLs, 404.html and /note/* worker. */
export async function startPages(webDir, logFile) {
  const port = await freePort();
  const child = spawn(
    "wrangler",
    ["pages", "dev", "dist", "--port", String(port), "--ip", "127.0.0.1", "--inspector-port", String(await freePort()), "--compatibility-date", "2025-01-01"],
    { cwd: webDir, stdio: ["ignore", "pipe", "pipe"], detached: true },
  );
  let log = "";
  const keep = (chunk) => (log += chunk);
  child.stdout.on("data", keep);
  child.stderr.on("data", keep);
  const base = `http://127.0.0.1:${port}`;
  const stop = () => {
    try {
      process.kill(-child.pid, "SIGTERM");
    } catch {}
    writeFileSync(logFile, log);
  };
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null) break;
    try {
      if ((await fetch(base)).ok) return { base, stop };
    } catch {}
    await new Promise((done) => setTimeout(done, 500));
  }
  stop();
  throw new Error(`wrangler pages dev did not start; see ${logFile}`);
}

class Skip extends Error {}

/** Wait for a reader page to finish rendering the sutta of the current URL. */
export async function ready(page) {
  await page.waitForSelector('#sutta[role="tabpanel"]');
  await page.waitForFunction(() => {
    const body = document.querySelector(".sutta-body");
    return body?.dataset.page === decodeURIComponent(location.pathname).slice(1) && !body.getAnimations().length;
  });
  // The reader restores the saved place two frames after the text lands.
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
}

async function runStory(browser, base, story, viewportName, outDir, options) {
  const id = `${story.id}-${viewportName}`;
  const shape = VIEWPORTS[viewportName];
  const context = await browser.newContext({
    ...shape,
    locale: "vi-VN",
    baseURL: base,
    reducedMotion: "reduce",
    ...(options.record ? { recordVideo: { dir: join(outDir, "videos", ".raw"), size: shape.viewport } } : {}),
  });
  context.setDefaultTimeout(15_000);
  // Comments are a third-party module; stories check the library, not that host.
  await context.route("https://comments.sang.id.vn/**", (route) =>
    route.fulfill({
      status: 200,
      headers: { "access-control-allow-origin": "*" },
      contentType: route.request().url().endsWith(".css") ? "text/css" : "text/javascript",
      body: route.request().url().endsWith(".css") ? "" : "export function mountComments(){return{updateAppearance(){},replacePage(){},dispose(){}}}",
    }),
  );
  await context.tracing.start({ screenshots: true, snapshots: true });
  const page = await context.newPage();
  const problems = [];
  const allow404 = new Set();
  page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const url = message.location().url;
    if (allow404.has(url) || url.includes("cloudflareinsights")) return;
    problems.push(`console: ${message.text()} @ ${url}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400 && response.url().startsWith(base) && !allow404.has(response.url())) {
      problems.push(`${response.status()} ${response.url()}`);
    }
  });

  const steps = [];
  let broken = false;
  const step = async (name, body) => {
    if (broken) {
      steps.push({ name, status: "SKIP", reason: "an earlier step failed" });
      return;
    }
    const started = Date.now();
    try {
      await body();
      steps.push({ name, status: "PASS", ms: Date.now() - started });
    } catch (error) {
      if (error instanceof Skip) {
        steps.push({ name, status: "SKIP", reason: error.message });
        return;
      }
      broken = true;
      const shot = join("screenshots", `${id}-${steps.length + 1}.png`);
      await page.screenshot({ path: join(outDir, shot) }).catch(() => {});
      steps.push({ name, status: "FAIL", reason: String(error.message).split("\n").slice(0, 8).join("\n"), screenshot: shot });
    }
  };
  const tools = {
    page,
    base,
    step,
    viewport: viewportName,
    skip: (reason) => {
      throw new Skip(reason);
    },
    expect404: (path) => allow404.add(new URL(path, base).href),
    open: async (path) => {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await ready(page);
    },
  };
  try {
    await story.run(tools);
  } catch (error) {
    steps.push({ name: "story crashed", status: "FAIL", reason: String(error.message) });
    broken = true;
  }
  if (problems.length) {
    broken = true;
    steps.push({ name: "no page errors or failed requests", status: "FAIL", reason: [...new Set(problems)].slice(0, 8).join("\n") });
  } else steps.push({ name: "no page errors or failed requests", status: "PASS" });

  const keepTrace = broken || options.record;
  await context.tracing.stop(keepTrace ? { path: join(outDir, "traces", `${id}.zip`) } : undefined).catch(() => {});
  const video = page.video();
  await context.close();
  let videoFile;
  if (options.record && video) {
    videoFile = join("videos", `${id}.webm`);
    await video.saveAs(join(outDir, videoFile));
    await video.delete();
  }
  return { story: story.id, title: story.title, viewport: viewportName, steps, video: videoFile };
}

export async function runUat({ base, stories, outDir, record, headed, meta }) {
  for (const dir of ["videos", "traces", "screenshots"]) mkdirSync(join(outDir, dir), { recursive: true });
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }), headless: !headed });
  const results = [];
  const started = new Date();
  try {
    for (const story of stories) {
      for (const viewport of story.viewports) {
        const result = await runStory(browser, base, story, viewport, outDir, { record });
        const failed = result.steps.filter((s) => s.status === "FAIL");
        console.log(`${failed.length ? "FAIL" : "PASS"} ${story.id} [${viewport}] ${result.steps.length} steps`);
        for (const s of failed) console.log(`     ✖ ${s.name}: ${s.reason}`);
        results.push(result);
      }
    }
  } finally {
    await browser.close();
  }
  rmSync(join(outDir, "videos", ".raw"), { recursive: true, force: true });
  const all = results.flatMap((r) => r.steps);
  const counts = Object.fromEntries(["PASS", "FAIL", "SKIP"].map((status) => [status, all.filter((s) => s.status === status).length]));
  const summary = { ...meta, base, host: hostname(), started: started.toISOString(), finished: new Date().toISOString(), runs: results.length, counts, results };
  writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
  const lines = [
    `# UAT ${meta.target}: ${counts.FAIL ? "FAIL" : "PASS"}`,
    "",
    `- Base: ${base}`,
    `- Commit: ${meta.commit}`,
    `- Started: ${summary.started}`,
    `- Story runs: ${results.length}; steps: ${counts.PASS} pass, ${counts.FAIL} fail, ${counts.SKIP} skip`,
    "",
    "| Story | Viewport | Step | Result | Detail |",
    "| --- | --- | --- | --- | --- |",
    ...results.flatMap((r) =>
      r.steps.map((s) => `| ${r.story} | ${r.viewport} | ${s.name} | ${s.status} | ${(s.reason ?? "").replace(/\n/g, "<br>").replace(/\|/g, "\\|")} |`),
    ),
  ];
  writeFileSync(join(outDir, "summary.md"), lines.join("\n") + "\n");
  return summary;
}
