import { mkdirSync } from "node:fs";
mkdirSync(".tools", { recursive: true });
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { key } from "./lesson.js";

const prefix = "/thamizhodu-vilaiyadava/";
const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const file = url.pathname.slice(prefix.length) || "index.html";
  if (
    !url.pathname.startsWith(prefix) ||
    !/^[a-z0-9./-]+$/.test(file) ||
    file.includes("..")
  )
    return res.writeHead(404).end();
  try {
    const data = await readFile(file);
    res.setHeader(
      "Content-Type",
      {
        ".html": "text/html",
        ".js": "text/javascript",
        ".css": "text/css",
        ".json": "application/json",
        ".woff2": "font/woff2",
        ".mp3": "audio/mpeg",
      }[extname(file)],
    );
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({
    viewport: { width: 375, height: 812 },
    reducedMotion: "reduce",
  });
  const errors = [],
    clips = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (!r.ok()) errors.push(r.url());
    if (r.url().includes(".mp3")) clips.push(r.url());
  });
  page.setDefaultTimeout(3500);
  await page.goto("http://127.0.0.1:" + server.address().port + prefix);
  const click = (sel) => page.locator(sel).click();
  const state = () =>
    page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  await page.locator("#continue").waitFor();
  assert.equal(await page.locator(".soon").count(), 5);
  await page.screenshot({ path: ".tools/home.png" });
  await click("#side");
  assert.equal(await page.locator(".tile").count(), 12);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: ".tools/vowels.png" });
  await page.evaluate(
    () => (document.querySelector(".tile").textContent = "க்"),
  );
  await page.screenshot({ path: ".tools/pulli.png" });
  await click("#home");
  await page.evaluate(() => {
    const play = HTMLMediaElement.prototype.play;
    window.sounds = [];
    HTMLMediaElement.prototype.play = function () {
      window.sounds.push(this.src);
      return play.call(this);
    };
  });
  for (let j = 0; j < 7; j++) {
    await click("#continue");
    while (true) {
      const s = await state(),
        a = s.active;
      if (!a) break;
      const t = a.tasks[a.pos];
      if (t.mode === "Build") {
        await click("#left");
        await click("#right");
      }
      if (["See", "Listen", "Mix"].includes(t.mode) && a.feedback === null) {
        if (j === 0 && t.mode === "See") {
          await click("#pause");
          assert.equal((await state()).settings.paused, true);
          assert(!clips.some((x) => x.includes("/uyir/i.mp3")));
          await page.screenshot({ path: ".tools/catch.png" });
        }
        const miss = !j && t.mode === "Listen" && t.i === 0;
        await click('[data-choice="' + (miss ? 1 : t.i) + '"]');
        if (miss) {
          await page.waitForFunction(
            () =>
              window.sounds
                .slice(-3)
                .map((x) => x.split("/").pop().split("?")[0])
                .join() === "aa.mp3,a.mp3,a.mp3",
            {},
            { timeout: 10000 },
          );
          await page.reload();
          await click("#continue");
          assert.equal((await state()).active.feedback, false);
        }
      }
      await click("#next");
    }
    await page.locator("#done").waitFor();
    await click("#done");
    assert.equal((await state()).flowers.length, j + 1);
    if (j === 2) await page.setViewportSize({ width: 768, height: 1024 });
  }
  assert.equal((await state()).active, null);
  assert.deepEqual(errors, []);
  console.log(
    "PASS 7 lessons, Pages subpath, pause, miss audio sequence, retry, reload and ending (375px / 768px)",
  );
} finally {
  await browser?.close();
  server.close();
}
