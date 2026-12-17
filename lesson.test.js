import test from "node:test";
import assert from "node:assert/strict";
import { fresh, begin, record, advance, mastered } from "./lesson.js";
import { vowels, lessons } from "./content.js";
for (const ok of [true, false])
  test(
    ok
      ? "Ordered lessons and resumable celebration"
      : "Misses are requeued without mastery or endless retries",
    () => {
      let s = fresh();
      const met = new Set();
      for (let index = 0; index < 7; index++) {
        begin(s);
        assert.equal(s.active.index, index);
        assert.equal(s.active.tasks[0].mode, "Meet");
        for (let j = 0; j < s.active.tasks.length; j++) {
          const t = s.active.tasks[j];
          if (t.mode === "Meet") met.add(t.i);
          if (["See", "Listen", "Mix"].includes(t.mode)) {
            assert(t.options.every((i) => met.has(i)));
            assert(t.options.includes(t.i));
            assert(t.options.length <= 4);
          }
          record(s, ok);
          s = JSON.parse(JSON.stringify(s));
          if (s.active.feedback !== null) {
            const before = JSON.stringify(s);
            record(s, true);
            assert.equal(JSON.stringify(s), before);
            advance(s);
            if (!ok) {
              assert.equal(s.active.pos, j);
              assert(!s.flowers.includes(index));
              record(s, true);
              advance(s);
            }
          }
        }
        assert(s.active.tasks.length >= 8 && s.active.tasks.length <= 22);
        for (const i of s.active.missed)
          assert(s.active.tasks.some((t) => t.guided && t.i === i));
        assert(s.flowers.includes(index));
        s.active = null;
      }
      assert.equal(
        Array.from(met)
          .map((i) => vowels[i].glyph)
          .join(" "),
        "அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ",
      );
      if (!ok) assert(!Object.values(s.itemState).some(mastered));
    },
  );
test("Mastery needs two visits and two retrieval types", () => {
  const s = fresh();
  for (let visit = 0; visit < 2; visit++) {
    begin(s);
    for (const t of s.active.tasks) {
      record(s, true);
      if (s.active.feedback !== null) advance(s);
    }
    assert.equal(mastered(s.itemState["uyir/a"]), visit === 1);
    s.active = null;
    s.flowers = [];
  }
});

import { checkIndex, items, gardens, unlock } from "./path.js";
import { migrate } from "./lesson.js";
test("Only first attempts count toward 18/20, unseen targets and distractors are separate", () => {
  for (const score of [17, 18, 20]) {
    const s = fresh();
    s.flowers = Array.from({ length: 26 }, (_, i) => i);
    for (let i = 30; i < 110; i++)
      s.itemState[items[i].audio] = { lastSeen: 1 };
    begin(s, checkIndex);
    const a = s.active,
      targets = a.tasks.map((t) => t.i);
    assert.equal(new Set(targets).size, 20);
    for (const t of a.tasks.slice()) {
      assert(t.i >= 110);
      assert.equal(t.options.filter((x) => targets.includes(x)).length, 1);
      record(s, a.pos < score);
      if (!a.feedback) {
        advance(s);
        record(s, true);
      }
      advance(s);
    }
    while (a.pos < a.tasks.length) {
      record(s, true);
      advance(s);
    }
    assert.equal(s.bestCheck, score);
    assert.equal(s.flowers.includes(checkIndex), score >= 18);
  }
});
test("Open early starts all combining gardens and Phase 2 saves keep progress", () => {
  const s = migrate({
    version: 2,
    settings: { paused: false },
    attempt: 2,
    days: [],
    flowers: [0],
    itemState: {},
    overrides: [2, 3, 4],
  });
  for (const g of gardens.filter((x) => x.level === 3 || x.index === 16)) {
    begin(s, g.index);
    while (s.active.pos < s.active.tasks.length) {
      record(s, true);
      if (s.active.feedback !== null) advance(s);
    }
    assert(s.flowers.includes(g.index));
    s.active = null;
  }
  assert(s.flowers.includes(0));
});

test("Chant exposure and old zero-correct records stay Seen until retrieval", () => {
  const s = fresh();
  s.overrides = [3];
  begin(s, 19);
  record(s, true);
  for (const i of gardens[19].group)
    assert.equal(s.itemState[items[i].audio].status, "seen");
  const old = JSON.parse(JSON.stringify(s));
  for (const r of Object.values(old.itemState)) r.status = "learning";
  const restored = migrate(old);
  while (restored.active.pos < restored.active.tasks.length) {
    record(restored, true);
    if (restored.active.feedback !== null) advance(restored);
  }
  assert.equal(restored.itemState["uyirmei/kaa"].status, "learning");
  assert.equal(restored.itemState["uyirmei/kau"].status, "learning");
});
test("All garden targets retrieved, sign gardens rotate all rows, and both stories can reach mastery", () => {
  const s = fresh();
  for (let repeat = 0; repeat < 3; repeat++) {
    for (const g of gardens) {
      if (repeat && g.kind !== "Story" && g.kind !== "Combine") continue;
      assert(s.unlocked.includes(g.level));
      begin(s, g.index);
      const a = s.active;
      while (a.pos < a.tasks.length) {
        assert(a.pos < 50);
        record(s, true);
        if (a.feedback !== null) advance(s);
      }
      assert((a.focus ?? g.group).every((n) => a.wins.includes(n)));
      assert(s.flowers.includes(g.index));
      s.active = null;
    }
  }
  for (const g of gardens.filter((g) => g.kind === "Story"))
    assert(g.group.every((n) => mastered(s.itemState[items[n].audio])));
  for (let row = 0; row < 18; row++)
    assert(s.itemState[items[31 + row * 12].audio].correct >= 1);
});
