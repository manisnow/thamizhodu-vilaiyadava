import { playtest } from "./playtest.mjs";
import { mkdirSync } from "node:fs";
mkdirSync(".tools", { recursive: true });
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { gardens, items } from "./path.js";
import { family } from "./course.js";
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
        ".svg": "image/svg+xml",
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
  browser = await chromium.launch({
    channel: "chrome",
    args: [
      "--use-fake-device-for-media-stream",
      "--use-fake-ui-for-media-stream",
    ],
  });
  const page = await browser.newPage({
    viewport: { width: 360, height: 812 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [],
    clips = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (!r.ok()) errors.push(r.url());
    if (r.url().includes(".mp3")) clips.push(r.url());
  });
  page.setDefaultTimeout(15000);
  await page.goto("http://127.0.0.1:" + server.address().port + prefix);
  if (process.env.ARTTEST) {
    const { artTest } = await import("./art-test.mjs");
    await artTest(page);
    assert.deepEqual(errors, []);
  } else if (process.env.PLAYTEST) {
    await playtest(page);
    assert.deepEqual(errors, []);
  } else {
    let fast = false;
    const click = (sel) =>
      fast
        ? page.locator(sel).evaluate((b) => b.click())
        : page.locator(sel).click();
    const state = () =>
      page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
    await page.locator("#continue").waitFor();
    assert.equal(await page.locator(".soon").count(), 5);
    await click('[data-level="6"]');
    assert.match(
      await page.locator('[data-level="6"]').innerText(),
      /Finish Level 5 to open/,
    );
    await click('[data-level="1"]');
    await click("#home");
    await click("#sound");
    assert((await state()).settings.muted);
    await page.reload();
    await click("#sound");
    await page.screenshot({ path: ".tools/home.png" });
    await click("#side");
    assert.equal(await page.locator(".row .tile").count(), 216);
    await page.locator(".row summary").first().click();
    await page.locator(".row .tile").first().tap();
    await page.evaluate(() => scrollTo(0, 0));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: ".tools/vowels.png" });
    await page.evaluate(
      () => (document.querySelector(".tile").textContent = "க்"),
    );
    await page.screenshot({ path: ".tools/pulli.png" });
    await click("#home");
    async function gate() {
      await click("#parents");
      const numbers = (await page.locator("form").innerText()).match(/\d+/g);
      await page.locator("input").fill(String(+numbers[0] + 18));
      await click("form button");
    }
    await gate();
    for (const l of [2, 3, 4]) {
      const box = page.locator('[data-open="' + l + '"]');
      await box.locator("..").locator("..").locator("summary").click();
      await box.check();
      assert(await box.isVisible());
    }
    await click("#home");
    await page.reload();
    await click('[data-level="3"]');
    await page.locator('[data-start="19"]').tap();
    assert.equal((await state()).active.index, 19);
    await click("#next");
    await click("#home");
    await click('[data-level="2"]');
    await page.locator('[data-start="16"]').press("Enter");
    await click("#switch");
    assert.equal((await state()).active.index, 16);
    await click("#next");
    await page.reload();
    await click("#continue");
    assert.equal((await state()).active.pos, 1);
    await click("#home");
    await click('[data-level="3"]');
    await click('[data-start="19"]');
    await click("#switch");
    assert.equal((await state()).active.pos, 1);
    const touchBuild = async (sel) => {
      await page.locator(sel).tap();
      await page.waitForTimeout(190);
    };
    async function extra(t) {
      if (t.mode === "Trace") {
        await page.locator("#ink").tap();
        assert.match(await page.locator("#next").innerText(), /⭐/);
      }
      if (t.mode === "Feed")
        assert.equal(await page.locator("[data-game]").count(), 3);
      if (t.mode === "Memory") await click("#hide");
      if (["Odd", "Memory", "Pond", "Feed", "Scene"].includes(t.mode))
        await click('[data-game="' + t.i + '"]');
      if (
        ["ReadScene", "HearScene", "Water", "Fish", "Retell"].includes(t.mode)
      )
        await click('[data-match="' + t.i + '"]');
      if (t.mode === "Swap") await click('[data-piece="' + t.i + '"]');
      if (t.mode === "Arrange")
        for (const k of items[t.i].parts.keys())
          await click('[data-piece="' + k + '"]');
    }
    fast = true;
    for (const index of [19, 16]) {
      if (index === 16) await click("#continue");
      for (let a = (await state()).active; a; a = (await state()).active) {
        assert.equal(a.index, index);
        const t = a.tasks[a.pos];
        await extra(t);
        if (t.mode === "Build") {
          await click("#left");
          await click("#right");
          continue;
        }
        if (["Listen", "Mix"].includes(t.mode))
          await click('[data-choice="' + t.i + '"]');
        if (t.mode === "Combine")
          await page
            .locator('[data-sign="' + t.i + '"]')
            .dragTo(page.locator("#base"), { timeout: 12000 });
        if (t.mode === "Puzzle") {
          await touchBuild('[data-sign="' + t.i + '"]');
          await touchBuild("#base");
        }
        await click("#next");
      }
      assert((await state()).flowers.includes(index));
      await click("#done");
    }
    fast = false;
    console.log(
      "PASS touch, Enter, click, Open early, switch, resume, complete 3a / Three N sounds, sign drag",
    );
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    clips.length = 0;
    await page.evaluate(() => {
      const play = HTMLMediaElement.prototype.play;
      const playing = new Set();
      window.overlap = false;
      window.sounds = [];
      HTMLMediaElement.prototype.play = function () {
        playing.add(this);
        if ([...playing].some((el) => el !== this && !el.paused))
          window.overlap = true;
        window.sounds.push(this.src);
        return play.call(this);
      };
    });
    for (let j = 0; j < gardens.length; j++) {
      if (j === 7 || j === 21 || j === 27) {
        await page.setViewportSize({ width: 360, height: 800 });
        await page.emulateMedia({ reducedMotion: "no-preference" });
        await page.reload();
        await click("#continue");
        assert.equal((await state()).active.index, j);
      }
      fast = j > 0;
      if (!j) await click("#continue");
      while (true) {
        const s = await state(),
          a = s.active;
        if (!a) break;
        const t = a.tasks[a.pos];
        await extra(t);
        if (
          items[t.i].parts &&
          ["Swap", "Arrange", "HearScene", "ReadScene", "Retell"].includes(
            t.mode,
          )
        ) {
          assert.equal(
            await page.locator(".example [lang=ta]").innerText(),
            items[t.i].glyph,
          );
          assert.equal(
            await page.locator(".lineTile .shape").innerText(),
            items[t.i].glyph,
          );
        }
        assert(
          await page.locator("progress").evaluate((el) => el.value < el.max),
        );
        if (j === 27 && a.pos === 0) {
          await page.screenshot({ path: ".tools/say.png" });
          // Use a deterministic local tone as microphone input. Exercise the real MediaRecorder.
          await page.evaluate(() => {
            navigator.mediaDevices.getUserMedia = async () => {
              const ctx = new AudioContext(),
                tone = ctx.createOscillator(),
                dest = ctx.createMediaStreamDestination();
              tone.connect(dest);
              tone.start();
              await ctx.resume();
              window.testMic = dest.stream;
              return dest.stream;
            };
          });
          await click("#record");
          await page.waitForFunction(
            () =>
              document.querySelector("#record").textContent.includes("Stop"),
            null,
            { timeout: 15000 },
          );

          await page.waitForTimeout(380);
          await click("#record");
          await page.locator("#mine").waitFor({ timeout: 10000 });
          await click("#mine");
          assert(
            await page.evaluate(() =>
              window.testMic.getTracks().every((t) => t.readyState === "ended"),
            ),
          );
        }
        if (j === 27 && a.pos === 1) {
          await click("#record");
          await page.getByText("■ Stop").waitFor({ timeout: 15000 });
          await click("#next");
          assert(
            await page.evaluate(() =>
              window.testMic.getTracks().every((t) => t.readyState === "ended"),
            ),
          );
          continue;
        }
        if (["Silent", "Review", "Picture"].includes(t.mode))
          await click('[data-match="' + t.i + '"]');
        if (t.mode === "Spell") {
          if (j === 27 && a.pos === 6)
            await page.screenshot({ path: ".tools/tiles.png" });
          const played = [];
          for (const tile of items[t.i].example.tiles) {
            const k = t.tiles.findIndex(
              (n, p) => items[n].glyph === tile && !played.includes(p),
            );
            played.push(k);
            await touchBuild('[data-part="' + k + '"]');
            if (j === 27 && a.pos === 6 && played.length === 1) {
              await page.reload();
              await click("#continue");
              assert.equal((await state()).active.tasks[6].placed.length, 1);
            }
          }
        }
        if (j >= 7)
          assert(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            "overflow " + j + " " + t.mode,
          );
        if (
          [
            "Pulli",
            "Compare",
            "Patterns",
            "Chant",
            "Combine",
            "Inside",
          ].includes(t.mode)
        )
          await page.screenshot({ path: ".tools/" + t.mode + ".png" });
        if (t.mode === "Sort")
          await click('[data-family="' + family(t.i) + '"]');
        if (t.mode === "Inside") await touchBuild('[data-fill="' + t.i + '"]');
        if (["Combine", "Puzzle"].includes(t.mode)) {
          await touchBuild('[data-sign="' + t.i + '"]');
          await touchBuild("#base");
        }

        if (t.mode === "Build") {
          if (j === 5) await touchBuild("#right");
          await touchBuild("#left");
          if (j === 5) {
            await click("#sound");
            await click("#sound");
            await page.reload();
            await click("#continue");
          }
          await touchBuild("#right");
          assert.equal((await state()).active.pos, a.pos + 1);
          continue;
        }
        if (
          ["See", "Listen", "Mix", "Decode"].includes(t.mode) &&
          a.feedback === null
        ) {
          if (j === 0 && t.mode === "See") {
            await page.evaluate(() => {
              for (let i = 0; i < 12; i++)
                document.querySelector(".big").click();
            });
            await click("#pause");
            assert(!(await page.locator(".choices").isVisible()));
            assert.equal((await state()).settings.paused, true);
            assert(!clips.some((x) => x.includes("/uyir/i.mp3")));
            await click("#pause");
            await page.screenshot({ path: ".tools/catch.png" });
          }
          if (j === 16 && t.mode === "Listen" && !a.missed.length) {
            await click(
              '[data-choice="' +
                t.options.find(
                  (x) => x !== t.i && gardens[j].group.includes(x),
                ) +
                '"]',
            );
            await page.locator(".contrast canvas").waitFor();
            await page.screenshot({ path: ".tools/confusion.png" });
            await click("#next");
            continue;
          }
          const miss =
            !a.missed.length && !j && t.mode === "Listen" && t.i === 0;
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
            assert.equal(await page.evaluate(() => window.overlap), false);
            await page.evaluate((k) => {
              const old = JSON.parse(localStorage.getItem(k));
              old.version = 1;
              delete old.confusions;
              delete old.overrides;
              old.settings = { paused: false };
              for (const r of Object.values(old.itemState)) {
                delete r.correct;
                delete r.status;
              }
              localStorage.setItem(k, JSON.stringify(old));
            }, key);
            await page.reload();
            await click("#continue");
            assert.equal((await state()).active.feedback, null);
            continue;
          }
        }
        await click("#next");
      }
      await page.locator("#done").waitFor();
      assert(
        await page.locator("progress").evaluate((el) => el.value === el.max),
      );
      if (j < gardens.length - 1) await click("#another");
      else await click("#done");
      assert.equal((await state()).flowers.length, j + 1);
      if (j === 22) assert((await state()).unlocked.includes(4));
      if (j === 2) await page.setViewportSize({ width: 768, height: 1024 });
    }
    assert.equal((await state()).active, null);
    assert.deepEqual((await state()).unlocked, [1, 2, 3, 4, 5, 6]);
    await click('[data-level="4"]');
    await page.locator('[data-start="27"]').waitFor();
    assert.equal((await state()).bestCheck, 20);
    await click("#home");
    await click("#parents");
    const numbers = (await page.locator("form").innerText()).match(/\d+/g);
    await page.locator("input").fill(String(+numbers[0] + 18));
    await click("form button");
    await click("#latin");
    assert((await state()).settings.latin);
    const backup = await state();
    page.on("dialog", (d) => d.accept());
    await click("#reset");
    await page.locator("#continue").waitFor();
    assert.equal((await state()).flowers.length, 0);
    await click("#parents");
    const sum = (await page.locator("form").innerText()).match(/\d+/g);
    await page.locator("input").fill(String(+sum[0] + 18));
    await click("form button");
    await page.setInputFiles("#import", {
      name: "restore.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(backup)),
    });
    await page.locator("#continue").waitFor();
    assert.equal((await state()).flowers.length, gardens.length);
    await click("#home");
    await click("#listen");
    await click('[data-list="4"]');
    await click("#run");
    await click("#run");
    assert.deepEqual(errors, []);
    console.log(
      "PASS 39 gardens, old save, parents, playlists, word builder, microphone simulation, Pages subpath, pause, miss audio sequence, retry, reload and ending (360px / 768px)",
    );
  }
} finally {
  await browser?.close();
  server.close();
}
