import assert from "node:assert/strict";
import { begin, key, fresh } from "./lesson.js";
import { items, gardens } from "./path.js";

export async function artTest(page) {
  const shot = async (name) => {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: ".tools/lesson-" + name + ".png",
      fullPage: true,
    });
  };
  const load = async (index, mode, position = 0, guide = false) => {
    const s = fresh();
    s.hat = 1;
    s.overrides = [2, 3, 4, 5, 6];
    begin(s, index);
    const group = gardens[index].group;
    const a = s.active;
    a.pos = a.tasks.findIndex(
      (t) => t.mode === mode && (position === null || t.i === group[position]),
    );
    assert(a.pos >= 0, mode);
    const t = a.tasks[a.pos];
    t.guided = guide;
    await page.evaluate(
      ([k, data]) => localStorage.setItem(k, JSON.stringify(data)),
      [key, s],
    );
    await page.reload();
    await page.tap("#continue");
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      index + " " + mode,
    );
    return t;
  };
  await page.locator("#continue").waitFor();
  await shot("map");
  const choice = ".pictureChoices .illustration";
  const state = () =>
    page.evaluate((k) => JSON.parse(localStorage.getItem(k)).active, key);
  for (const width of [360, 768]) {
    await page.setViewportSize({ width, height: 800 });
    const t = await load(35, "HearScene", 2, true);
    await shot("family" + width);
    const names = await page
      .locator(choice)
      .evaluateAll((nodes) => nodes.map((x) => x.dataset.art));
    assert.deepEqual(names.sort(), ["akkaHome", "ammaHome", "appaHome"]);
    assert(
      await page
        .locator(choice)
        .evaluateAll((nodes) =>
          nodes.every((n) => n.getBoundingClientRect().width >= 110),
        ),
    );
    assert.equal(
      await page
        .locator(choice)
        .evaluateAll(
          (nodes) =>
            nodes.flatMap((n) => n.getAnimations({ subtree: true })).length,
        ),
      0,
    );
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page
      .locator(choice)
      .evaluateAll((nodes) =>
        nodes.forEach((n) =>
          n.getAnimations({ subtree: true }).forEach((a) => a.finish()),
        ),
      );
    await page.tap("#prompt");
    await page.waitForFunction(() =>
      [...document.querySelectorAll(".pictureChoices svg")].every((svg) =>
        svg
          .getAnimations({ subtree: true })
          .some((a) => a.playState === "running"),
      ),
    );
    await page.tap('[data-match="' + t.i + '"]');
    assert.equal((await state()).feedback, true);
    await shot("success" + width);
    await page.emulateMedia({ reducedMotion: "reduce" });
  }
  console.log(
    "PASS family members, illustrated hint, motion, reduced motion and correct match",
  );
  await page.setViewportSize({ width: 360, height: 800 });
  for (const [index, mode, pos] of [
    [0, "Meet", 0],
    [27, "Say", 2],
    [27, "Silent", null],
    [33, "ReadScene", 0],
    [34, "ReadScene", 1],
    [35, "Swap", 1],
    [36, "ReadScene", 0],
    [37, "Water", 1],
    [37, "Retell", 0],
    [38, "Page", 1],
    [38, "Fish", 1],
    [38, "Retell", 0],
  ]) {
    const t = await load(index, mode, pos);
    await shot(index + mode);
    if (await page.locator(choice).count()) {
      assert.equal(await page.locator(choice).count(), 3);
      for (const n of t.options) {
        if (mode !== "Water" && mode !== "Fish")
          assert.equal(
            await page
              .locator('[data-match="' + n + '"] svg')
              .getAttribute("data-art"),
            items[n].example.picture,
          );
      }
      assert.equal(await page.locator(".pictureChoices .lookHere").count(), 0);
      if (mode === "Water" || mode === "Fish") {
        const correct = page.locator('[data-match="' + t.i + '"] svg');
        assert.equal(
          await correct.getAttribute("data-art"),
          mode === "Water" ? "waterDrop" : "fish",
        );
      }
      const wrong = t.options.find((n) => n !== t.i);
      await page.tap('[data-match="' + wrong + '"]');
      await page.tap("#next");
      assert.equal(
        await page.locator('[data-match="' + t.i + '"] .lookHere').count(),
        1,
      );
      await page.tap('[data-match="' + t.i + '"]');
      assert.equal((await state()).feedback, true);
    }
  }
  await page.tap("#home");
  await page.tap("#side");
  assert.equal(await page.locator(".wordgrid .illustration").count(), 18);
  await page.tap("#home");
  await page.tap("#listen");
  assert.equal(
    await page.locator('[data-list="12"] .scenePic').innerText(),
    "அ",
  );
  await page.tap('[data-list="2"]');
  await page.locator("#now [data-art=ammaHome]").waitFor();
  await page.tap("#run");
  await shot("listen");
  console.log(
    "PASS picture choices, word and story pages, corrections, Explore and listening thumbnails",
  );
}
