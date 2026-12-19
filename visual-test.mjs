import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { extname } from "node:path";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";

import { key, fresh } from "./lesson.js";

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

// Test the shipped static files at the real project path. Never click or
// populate a personal browser profile. Set FROG_BROWSER=msedge to repeat there.
const sizes = [
  [320, 568],
  [375, 667],
  [390, 844],
  [768, 1024],
  [1280, 720],
  [1366, 768],
  [1920, 1080],
];
const output = ".tools/p0";
const url = "http://127.0.0.1:" + server.address().port + prefix;
const results = [];
const errors = [];
async function snapshot(page, name) {
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: output + "/" + name + ".png", fullPage: true });
}

// Runs inside the page, after fonts load. Check the painted controls and
// their ancestors, including the point that receives real pointer events.
async function layout({ step, feedback, minimum, count }) {
  await document.fonts.ready;
  const one = (selector) => document.querySelector(selector);
  const bounds = (el) => el.getBoundingClientRect();
  const check = (test, msg) => {
    if (!test)
      throw Error(
        innerWidth + " × " + innerHeight + " step " + step + ": " + msg,
      );
  };
  const view = { top: 0, left: 0, right: innerWidth, bottom: innerHeight };
  function contains(outer, inner, axis = "xy") {
    return (
      (!axis.includes("x") ||
        (inner.left >= outer.left - 1 && inner.right <= outer.right + 1)) &&
      (!axis.includes("y") ||
        (inner.top >= outer.top - 1 && inner.bottom <= outer.bottom + 1))
    );
  }
  function visible(el, click = false) {
    check(el, "Missing element");
    const r = bounds(el),
      name = el.id || el.getAttribute("class");
    check(
      r.width > 0 && r.height > 0 && contains(view, r),
      name + " offscreen " + JSON.stringify(r),
    );
    for (let node = el; node; node = node.parentElement) {
      const css = getComputedStyle(node);
      check(
        css.visibility === "visible" &&
          Number(css.opacity) > 0 &&
          css.display !== "none",
        name + " hidden by " + node.className,
      );
      const axis =
        (css.overflowX === "visible" ? "" : "x") +
        (css.overflowY === "visible" ? "" : "y");
      if (axis && node !== el)
        check(
          contains(bounds(node), r, axis),
          name + " clipped by " + node.className,
        );
    }
    if (click) {
      const hit = document.elementFromPoint(
        r.left + r.width / 2,
        r.top + r.height / 2,
      );
      check(
        !el.disabled && hit?.closest("button") === el,
        name + " center intercepted by " + hit?.tagName + " " + hit?.className,
      );
      check(r.width >= 43.9 && r.height >= 43.9, name + " small touch area");
    }
    return r;
  }
  const doc = document.documentElement;
  check(
    doc.scrollHeight <= innerHeight + 1 &&
      doc.scrollWidth <= innerWidth + 1 &&
      scrollY === 0 &&
      scrollX === 0,
    "page scroll " +
      doc.scrollWidth +
      " x " +
      doc.scrollHeight +
      " offset " +
      scrollY,
  );
  const title = one(".arcade-top h1");
  for (const el of [title, one(".arcade-meter progress"), one(".arcade-label")])
    visible(el);
  for (const el of document.querySelectorAll(
    ".arcade-top button,#g-replay,#g-next,.arcade-fix button",
  )) {
    visible(el, true);
    check(
      parseFloat(getComputedStyle(el).borderRadius) >= 10,
      el.id + " lacks control styling",
    );
  }
  for (const el of [
    title,
    one(".arcade-label"),
    one("#g-pause"),
    one("#g-exit"),
  ]) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode;
      for (const m of n.data.matchAll(/\S+/gu)) {
        const range = document.createRange();
        range.setStart(n, m.index);
        range.setEnd(n, m.index + m[0].length);
        check(
          range.getClientRects().length === 1 &&
            contains(bounds(el), range.getBoundingClientRect()),
          "split or overflowing word " + m[0],
        );
      }
    }
  }
  const pond = visible(one(".arcade-pond")),
    frog = visible(one(".arcade-jumper .friend-body"));
  check(pond.height >= minimum * innerHeight, "collapsed pond " + pond.height);
  check(contains(pond, frog) && frog.width > 40, "frog not contained");
  const pads = [...document.querySelectorAll(".arcade-pad")];
  check(pads.length === (count ?? (step <= 6 ? 2 : 3)), "unexpected pad count");
  const rects = pads.map((pad) => {
    const r = visible(pad, !feedback);
    check(contains(pond, r), "pad outside pond");
    const leaf = visible(pad.querySelector(".arcade-leaf"));
    check(contains(r, leaf), "leaf outside button");
    const letter = pad.querySelector(".arcade-glyph");
    check(
      letter.lang === "ta" && /[஀-௿]/u.test(letter.textContent),
      "missing Tamil letter",
    );
    check(
      letter.textContent === pad.getAttribute("aria-label"),
      "wrong accessible answer",
    );
    check(
      contains(r, visible(letter)),
      "letter outside button " + letter.textContent,
    );
    check(
      document.fonts.check('600 24px "Noto Sans Tamil"', letter.textContent),
      "font not ready",
    );
    return r;
  });
  for (const [i, a] of rects.entries())
    for (const b of rects.slice(i + 1)) {
      check(
        a.right <= b.left ||
          a.left >= b.right ||
          a.top >= b.bottom ||
          a.bottom <= b.top,
        "pads overlap",
      );
    }
  const meter = one(".arcade-meter progress");
  check(
    meter.max === 16 && one(".arcade-meter span").textContent === step + "/16",
    "question goal or position changed",
  );
  return {
    width: innerWidth,
    height: innerHeight,
    documentHeight: doc.scrollHeight,
    wrapper: one(".game-page-wrapper").clientHeight,
    pond: one(".arcade-pond").clientHeight,
    pads: one(".arcade-pads").clientHeight,
    button: pads[0].clientHeight,
    frog: Math.round(frog.height),
    header: one(".arcade-top").clientHeight,
    letters: pads.map((b) => b.getAttribute("aria-label")),
  };
}

async function journey(browser, width, height) {
  const touch = width <= 768;
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
    reducedMotion: "reduce",
  });
  const use = (locator) => (touch ? locator.tap() : locator.click());
  const click = (sel) => use(page.locator(sel));
  const read = () =>
    page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  const verify = (step, feedback = false) =>
    page.evaluate(layout, { step, feedback, minimum: feedback ? 0.3 : 0.5 });
  const tag = width + "x" + height;
  page.setDefaultTimeout(9000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (!r.ok() && r.status() !== 304) errors.push(r.url());
  });
  try {
    await page.goto(url);
    await page.locator("#games").waitFor();
    // Returning learner with a flower and an outfit. Keep the normal UI path.
    const s = fresh();
    s.flowers = [0];
    s.hat = 1;
    s.pond = { 0: { position: 1, color: 2 } };
    await page.evaluate(
      ([k, s]) => localStorage.setItem(k, JSON.stringify(s)),
      [key, s],
    );
    await page.reload();
    await click("#games");
    await click("[data-open-game=frog]");
    await click('[data-g-level="0"]');
    await page.locator(".arcade-pad").first().waitFor();
    const first = await verify(1);
    await snapshot(page, tag);
    assert.match(
      await page.locator(".arcade-top h1").innerText(),
      /தவளையின் பயணம்/,
    );
    assert.match(
      await page.locator(".arcade-top h1").innerText(),
      /Frog Jump Adventure/,
    );
    const target = await page.locator("#g-visual .arcade-glyph").textContent();
    await click("#g-replay");
    await use(
      page.locator(".arcade-pad").filter({ hasNotText: target }).first(),
    );
    assert.equal(await page.locator(".arcade-fix button").count(), 2);
    assert.equal(
      await page
        .locator(".arcade-fix button .arcade-glyph")
        .last()
        .textContent(),
      target,
    );
    assert.equal(await page.locator("progress").getAttribute("value"), "0");
    await verify(1, true);
    await snapshot(page, tag + "-help");
    await click("#g-next");
    await verify(1);
    assert.equal(
      await page
        .locator(".arcade-pad:has(.arcade-tip)")
        .getAttribute("aria-label"),
      target,
    );
    for (let n = 1; n <= 16; n++) {
      if (n === 2) {
        await verify(2);
        assert.equal(await page.locator("#g-visual").isVisible(), false);
        await click("#g-pause");
        assert.equal(await page.locator(".arcade-pond").count(), 0);
        await snapshot(page, tag + "-pause");
        await click("#g-resume");
        await verify(2);
        // The public mute control reveals the matching glyph on listening rounds.
        await click("#sound");
      }
      const info = await verify(n);
      if (n === 7) {
        first.threePads = info.pads;
        await snapshot(page, tag + "-three");
      }
      const answer = await page
        .locator("#g-visual .arcade-glyph")
        .textContent();
      await click('.arcade-pad[aria-label="' + answer + '"]');
      await verify(n, true);
      assert.equal(await page.locator(".arcade-jumper.landed").count(), 1);
      assert.equal(
        await page.locator("progress").getAttribute("value"),
        String(n),
      );
      if (n === 1) await snapshot(page, tag + "-landed");
      await click("#g-next");
    }
    assert.equal(
      await page.locator(".arcade-reward .arcade-flower").count(),
      16,
    );
    await snapshot(page, tag + "-reward");
    await click("#g-exit");
    await page.reload();
    await page.locator("#games").waitFor();
    const saved = await read();
    assert.deepEqual(saved.games.frog, { rounds: 16, completed: 1, best: 15 });
    assert.equal(saved.hat, 1);
    assert.deepEqual(saved.flowers, [0]);
    assert.deepEqual(saved.pond, s.pond);
    await click("#games");
    await click("[data-open-game=frog]");
    await click('[data-g-level="0"]');
    await click("#g-exit");
    await page.locator("#games").waitFor();
    assert.deepEqual((await read()).games.frog, saved.games.frog);
    results.push(first);
    console.log(
      "PASS",
      tag,
      first.pond + "px pond, 16 rounds, retry, pause, exit, reward, reload",
    );
  } catch (e) {
    await snapshot(page, tag + "-error");
    throw e;
  } finally {
    await page.context().close();
  }
}
async function motionAndLanguages(browser) {
  const page = await browser.newPage({
    viewport: { width: 320, height: 568 },
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  page.setDefaultTimeout(10000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (!r.ok() && r.status() !== 304) errors.push(r.url());
  });
  await page.goto(url);
  await page.locator("#games").waitFor();
  const assets = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .map((e) => new URL(e.name))
      .filter((u) => /\.(css|js)$/.test(u.pathname))
      .map((u) => u.pathname + u.search),
  );
  const version = assets
    .find((x) => x.startsWith(prefix + "garden.css?"))
    .split("?")[1];
  assert.notEqual(version, "v=11");
  for (const file of [
    "garden.css",
    "games.css",
    "i18n.css",
    "games.js",
    "games-art.js",
    "games-engine.js",
    "games-content.js",
  ]) {
    assert(
      assets.includes(prefix + file + "?" + version),
      file + " missing or unversioned",
    );
  }
  for (const [language, level] of [
    ["ta", 1],
    ["en", 2],
    ["bi", 2],
  ]) {
    const s = fresh();
    s.settings.language = language;
    s.settings.muted = true;
    await page.evaluate(
      ([k, s]) => localStorage.setItem(k, JSON.stringify(s)),
      [key, s],
    );
    await page.reload();
    await page.tap("#games");
    await page.tap("[data-open-game=frog]");
    await page.tap('[data-g-level="' + level + '"]');
    const title = await page.locator(".arcade-top h1").innerText();
    assert.equal(title.includes("Frog Jump Adventure"), language !== "ta");
    assert.equal(title.includes("தவளையின் பயணம்"), language !== "en");
    await page.evaluate(layout, { step: 1, minimum: 0.5, count: 3 });
    await snapshot(page, "mode-" + language);
    const answer = await page.locator("#g-visual .arcade-glyph").textContent();
    await page
      .locator('.arcade-pad[aria-label="' + answer + '"]')
      .press("Enter");
    await page.evaluate(() => {
      const jumper = document.querySelector(".arcade-jumper");
      const jump = jumper
        .getAnimations()
        .find((a) => a.animationName === "pond-jump");
      if (!jump) throw Error("No jump animation");
      jump.pause();
      const pond = document
        .querySelector(".arcade-pond")
        .getBoundingClientRect();
      for (let f = 0; f <= 20; f++) {
        jump.currentTime = (jump.effect.getTiming().duration * f) / 20;
        const r = jumper.getBoundingClientRect();
        if (
          r.left < pond.left ||
          r.top < pond.top ||
          r.right > pond.right ||
          r.bottom > pond.bottom
        )
          throw Error("jump left pond");
      }
      const lily = document
        .querySelector(".arcade-pad:has(.arcade-tip)")
        .getBoundingClientRect();
      const frog = jumper.getBoundingClientRect();
      if (Math.abs(frog.left + frog.width / 2 - lily.left - lily.width / 2) > 1)
        throw Error("missed landing");
      jump.play();
    });
    await page.evaluate(layout, {
      step: 1,
      feedback: true,
      minimum: 0.3,
      count: 3,
    });
    await page.tap("#g-exit");
  }
  console.log(
    "PASS versioned CSS and game modules, Tamil, English, bilingual, keyboard, 3-pad jumps and landings",
  );
  await page.context().close();
}
let browser;
try {
  await mkdir(output, { recursive: true });
  browser = await chromium.launch({
    channel: process.env.FROG_BROWSER || "chrome",
  });
  console.log(await browser.version(), prefix);
  await motionAndLanguages(browser);
  for (const [width, height] of sizes) await journey(browser, width, height);
  assert.deepEqual(errors, []);
  console.log("PASS no failed responses or page errors");
} finally {
  await writeFile(output + "/results.json", JSON.stringify(results, null, 2));
  await browser?.close();
  server.close();
}
