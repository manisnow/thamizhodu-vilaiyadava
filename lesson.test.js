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
            if (t.mode === "Mix" && [4, 6].includes(index))
              assert.deepEqual(
                t.options.slice().sort((a, b) => a - b),
                index === 4 ? [6, 7, 8] : [9, 10, 11],
              );
          }
          record(s, ok);
          s = JSON.parse(JSON.stringify(s));
          if (s.active.feedback !== null) {
            const before = JSON.stringify(s);
            record(s, true);
            assert.equal(JSON.stringify(s), before);
            advance(s);
          }
        }
        assert(s.active.tasks.length >= 8 && s.active.tasks.length <= 12);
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
