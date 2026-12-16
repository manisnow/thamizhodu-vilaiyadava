import assert from "node:assert/strict";
import { fresh, begin, key } from "./lesson.js";
import { items } from "./path.js";

export async function playtest(page) {
  const click = (sel) => page.locator(sel).click();
  const load = async (data) => {
    await page.evaluate(
      ([k, data]) => localStorage.setItem(k, JSON.stringify(data)),
      [key, data],
    );
    await page.reload();
    await page.locator("#continue").waitFor();
  };
  await page.setViewportSize({ width: 360, height: 812 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await load(fresh());
  await click("#side");
  await page.evaluate(() => document.fonts.ready);
  const reference = await page
    .locator(".row .shape")
    .evaluateAll((nodes) => nodes.map((n) => n.textContent));
  const samples = [0, 4, 16].flatMap((r) =>
    Array.from({ length: 12 }, (_, c) => 30 + 12 * r + c),
  );
  const s = fresh();
  s.overrides = [3];
  begin(s, 20);
  s.active.tasks[0].samples = samples;
  s.settings.muted = true;
  await load(s);
  await click("#continue");
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const div = document.querySelector(".samples");
    document.body.replaceChildren(div);
    div.className = "lesson";
    div.style.cssText =
      "display:grid;grid-template-columns:repeat(3,1fr);background:white";
    const original = [...div.children];
    for (const b of original) {
      const copy = b.cloneNode(true);
      copy.classList.replace("tile", "big");
      copy.style.gridColumn = "1/-1";
      div.append(copy);
      b.classList.add("mark");
    }
    await Promise.all(document.getAnimations().map((a) => a.finished));
  });
  const shapes = await page.locator(".lesson .shape").allTextContents();
  assert.deepEqual(
    shapes,
    samples.concat(samples).map((i) => reference[i - 30]),
  );
  await page.mouse.move(0, 0);
  const before = await page.screenshot({
    fullPage: true,
    path: ".tools/shape-test.png",
  });
  await page.evaluate((texts) => {
    document.querySelectorAll(".lesson button").forEach((button, k) => {
      button.className = k < 36 ? "tile mark" : "big";
      const shape = document.createElement("span");
      shape.className = "shape";
      shape.textContent = texts[k];
      button.replaceChildren(shape);
    });
  }, shapes);
  const after = await page.screenshot({ fullPage: true });
  assert(before.equals(after), "Resting glyphs must match the fused reference");
  console.log("PASS 72 pixel comparisons, 12 signs on க / ட / ற at two sizes");
  await load(fresh());
  await page.evaluate(() => {
    const play = HTMLMediaElement.prototype.play,
      owners = new WeakMap();
    window.audit = { late: [], started: [], live: new Set() };
    HTMLMediaElement.prototype.play = function () {
      const audit = window.audit;
      if (!owners.has(this)) {
        this.addEventListener("playing", () => {
          const owner = owners.get(this);
          if (
            !this.paused &&
            (!owner.node.isConnected || this.currentSrc !== owner.src)
          )
            audit.late.push(this.currentSrc);
          if (!this.paused) audit.started.push(this.currentSrc);
        });
      }
      owners.set(this, {
        node: document.querySelector("section"),
        src: this.src,
      });
      audit.live.add(this);
      if ([...audit.live].some((x) => x !== this && !x.paused))
        audit.late.push("overlap");
      return play.call(this);
    };
  });
  await click('[data-level="2"]');
  assert.match(
    await page.locator('[data-level="2"]').innerText(),
    /0 of 12 gardens complete[\s\S]*Finish Level 1 to open/,
  );
  await page.waitForFunction(() =>
    window.audit.started.some((x) => x.includes("level2.mp3")),
  );
  await click('[data-level="1"]');
  await click('[data-start="3"]');
  await page.waitForFunction(() =>
    window.audit.started.some((x) => x.includes("garden1.mp3")),
  );
  await click('[data-start="0"]');
  const state = () =>
    page.evaluate((k) => JSON.parse(localStorage.getItem(k)).active, key);
  for (let a = await state(); a; a = await state()) {
    const t = a.tasks[a.pos];
    await page.waitForTimeout(650);
    const expected =
      a.feedback === null
        ? "instructions/" + t.mode.toLowerCase()
        : items[t.i].audio;
    if (!a.feedback)
      assert(
        await page.evaluate(
          (id) =>
            [...window.audit.live].some(
              (el) => !el.paused && el.currentSrc.includes(id + ".mp3"),
            ),
          expected,
        ),
        "wrong screen audio: " + expected,
      );
    if (a.feedback !== null || ["Meet", "Word"].includes(t.mode))
      await click("#next");
    else if (t.mode === "Build") {
      await click("#left");
      await click("#right");
    } else {
      if (t.mode === "See") {
        assert(
          await page.evaluate(
            () =>
              document.querySelector("#pause").getBoundingClientRect().top >
              document.querySelector("progress").getBoundingClientRect().bottom,
          ),
        );
        await click("#pause");
        assert(
          await page.evaluate(() =>
            [...window.audit.live].every((el) => el.paused),
          ),
        );
        await click("#pause");
      }
      await page
        .locator('[data-choice="' + t.i + '"]')
        .evaluate((b) => b.click());
    }
  }
  await click("#done");
  await click("#continue");
  await page.evaluate(() => {
    for (let i = 0; i < 3; i++) document.querySelector("#next").click();
  });
  await page.waitForFunction(() =>
    [...window.audit.live].some(
      (el) => el.currentSrc.includes("/see.mp3") && !el.paused,
    ),
  );
  await click("#home");
  const count = await page.evaluate(() => window.audit.started.length);
  await page.waitForTimeout(3500);
  assert.deepEqual(
    await page.evaluate(() => [
      window.audit.started.length,
      window.audit.late,
      [...window.audit.live].every((el) => el.paused),
    ]),
    [count, [], true],
  );
  console.log(
    "PASS paced garden, rapid Next, no stale playback, pause clearance, spoken locks",
  );
  const old = fresh();
  old.overrides = [2, 3];
  begin(old, 0);
  old.parked.push(old.active);
  old.active = null;
  begin(old, 16);
  old.parked.push(old.active);
  old.active = null;
  begin(old, 19);
  for (const [i, status] of [
    [246, "learning"],
    [247, "mastered"],
  ]) {
    old.itemState[items[i].audio] = {
      sessions: status === "learning" ? [1] : [1, 2],
      types: ["Picture", "Spell"],
      correct: 2,
    };
  }
  await load(old);
  await click("#parents");
  const n = +(await page.locator("form").innerText()).match(/\d+/)[0];
  await page.locator("input").fill(String(n + 18));
  await click("form button");
  assert.match(
    await page.locator("#word-counts").innerText(),
    /Learning · 1\s+Mastered · 1/,
  );
  await page.locator("summary").nth(2).click();
  await page.locator('[data-open="3"]').uncheck();
  await click("#home");
  await page.reload();
  await click("#continue");
  assert.equal((await state()).index, 16);
  console.log(
    "PASS parent learning / mastered counts, re-lock then reload and resume",
  );
}
