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
  const samples = [0, 4, 8, 16].flatMap((r) =>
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
      button.className = k < 48 ? "tile mark" : "big";
      const shape = document.createElement("span");
      shape.className = "shape";
      shape.textContent = texts[k];
      button.replaceChildren(shape);
    });
  }, shapes);
  const after = await page.screenshot({ fullPage: true });
  assert(before.equals(after), "Resting glyphs must match the fused reference");
  console.log(
    "PASS 96 pixel comparisons, 12 signs on க / ட / ப / ற at two sizes",
  );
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
  await click("#continue");
  await click("#sound");
  await page.waitForTimeout(600);
  assert(
    await page.evaluate(() => [...window.audit.live].every((x) => x.paused)),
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
  async function at(index, mode) {
    const s = fresh();
    s.overrides = [2, 3, 4, 5, 6];
    begin(s, index);
    const a = s.active;
    a.pos = a.tasks.findIndex((t) => t.mode === mode);
    await load(s);
    await click("#continue");
    return a.tasks[a.pos];
  }
  const spell = await at(28, "Spell");
  const wrong = spell.tiles.findIndex(
    (n) => !items[spell.i].example.tiles.includes(items[n].glyph),
  );
  await click('[data-part="' + wrong + '"]');
  assert.equal(await page.locator(".big .shape").innerText(), "பா");
  await click("#next");
  assert((await state()).tasks.some((t) => t.review && t.i === spell.i));
  await click(
    '[data-part="' +
      spell.tiles.findIndex((n) => items[n].glyph === "பா") +
      '"]',
  );
  await click(
    '[data-part="' +
      spell.tiles.findIndex((n) => items[n].glyph === "ல்") +
      '"]',
  );
  await page.reload();
  await click("#continue");
  assert.equal((await state()).feedback, null);
  const swap = await at(33, "Swap");
  await page.screenshot({ path: ".tools/swap.png" });
  await click('[data-piece="' + swap.from + '"]');
  await click("#next");
  await click('[data-piece="' + swap.i + '"]');
  assert.equal((await state()).feedback, true);
  await at(38, "Page");
  await page.screenshot({ path: ".tools/story.png" });
  await click(".sentence button:first-child");
  await at(7, "Trace");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: ".tools/trace.png" });
  const done = fresh();
  done.flowers = [37, 29];
  done.overrides = [6];
  await load(done);
  await click("#pond");
  await click('[data-bed="0"]');
  await click('[data-bed="5"]');
  await click('[data-hat="1"]');
  await page.reload();
  await click("#pond");
  assert.match(await page.locator('[data-bed="5"]').innerText(), /🪷/);
  await click("#home");
  await click("#shelf");
  await click("#book37");
  for (let j = 0; j < 3; j++) await click("#next");
  await page.locator("#continue").waitFor();
  console.log(
    "PASS பால் piece remediation, reload, swapping, shelf, pond and trace at 360px",
  );
  for (const index of [5, 33]) {
    const state = fresh();
    state.overrides = [5];
    begin(state, index);
    await load(state);
    await page.evaluate(() => {
      const original = HTMLMediaElement.prototype.play;
      window.late = [];
      window.live = new Set();
      window.clips = [];
      HTMLMediaElement.prototype.play = function () {
        const section = document.querySelector("section");
        window.live.add(this);
        this.addEventListener(
          "playing",
          () => {
            if (this.paused) return;
            if (
              !section.isConnected ||
              [...window.live].some((p) => p !== this && !p.paused)
            )
              window.late.push(this.src);
            window.clips.push(this.src);
          },
          { once: true },
        );
        return original.call(this);
      };
      document.querySelector("#continue").click();
      for (let j = 0; j < 3; j++) document.querySelector("#next").click();
    });
    await page.waitForTimeout(3000);
    const audit = await page.evaluate(() => ({
      late: window.late,
      clips: window.clips,
    }));
    assert.deepEqual(audit.late, []);
    assert(
      audit.clips[0].includes(index === 5 ? "see.mp3" : "hearscene.mp3"),
      JSON.stringify(audit),
    );
    await click("#sound");
    await click("#home");
    await page.waitForTimeout(700);
    assert(await page.evaluate(() => [...window.live].every((p) => p.paused)));
  }
  const early = fresh();
  early.overrides = [6];
  await load(early);
  await click("#shelf");
  assert.equal(await page.locator("[id^=book]").count(), 2);
  await click("#home");
  for (const id of ["rush", "daily"]) {
    const heard = page.waitForResponse((r) =>
      r.url().includes(id === "rush" ? "needpractice.mp3" : "needletters.mp3"),
    );
    await click("#" + id);
    await heard;
    await click("#home");
  }
  await click("#listen");
  await click("#run");
  await page.waitForFunction(
    () => document.querySelector("#strip .sing")?.textContent === "ஊ",
    null,
    { timeout: 15000 },
  );
  assert.equal(await page.locator("#strip .shape").last().textContent(), "ஔ");
  await page.screenshot({ path: ".tools/strip5.png" });
  console.log(
    "PASS L1G6 and L5 rapid advance audio, shelf override, spoken review prompts and Uyir strip",
  );
}
