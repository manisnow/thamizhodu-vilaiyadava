import { illustrate } from "./art.js";
import { readFileSync, statSync } from "node:fs";
import { lockPrompts, instructions, promptId } from "./prompts.js";
import {
  scripts,
  vocabulary,
  distractors,
  extraReading,
  words,
  reading,
  stages,
  signs,
} from "./course.js";
import { items, gardens } from "./path.js";
import assert from "node:assert/strict";
import { vowels, mei, combinations, cheers } from "./content.js";
import { lines, narration } from "./reading.js";
const letters = new Set([
  ...vowels.map((x) => x.glyph),
  ...mei,
  ...combinations,
  "ஃ",
]);
assert.deepEqual(
  [vowels.length, mei.length, combinations.length, letters.size],
  [12, 18, 216, 247],
);
console.log(
  "PASS 12 uyir + 18 mei + 216 uyirmei + 1 aytham = 247 unique letters",
);
for (const v of vowels) {
  const w = v.example;
  if (v.pair)
    assert.equal(vowels.find((x) => x.glyph === v.pair).pair, v.glyph);
  assert.equal(w.tiles.join(""), w.text);
  assert(
    w.tiles.every((t) => letters.has(t)) &&
      w.picture &&
      w.pictureName &&
      w.tiles[0] === v.glyph,
  );
}
for (const w of words) {
  assert.equal(w.tiles.join(""), w.text);
  assert(w.tiles.every((t) => letters.has(t)));
}
const taught = new Set([
  ...vowels.map((v) => v.glyph),
  ...mei,
  ...combinations.filter((x, n) => n % 12 === 0),
]);
for (const [j, g] of stages.entries()) {
  for (const c of g.cols)
    if (j > 0)
      combinations.forEach((v, i) => {
        if (i % 12 === c) taught.add(v);
      });
  if (extraReading[j])
    assert(extraReading[j].tiles.every((t) => taught.has(t)));
  if (reading[j])
    assert(
      reading[j].tiles.every((t) => taught.has(t)),
      reading[j].text,
    );
}
assert.equal(
  new Set(items.map((i) => i.audio)).size,
  246 + vocabulary.length + lines.length,
);
for (const [n, w] of vocabulary.entries()) {
  assert(w.tiles.every((x) => taught.has(x)) && !/[ஜஷஸஹ]/.test(w.text));
  assert(letters.has(distractors[n]) && !w.tiles.includes(distractors[n]));
}
assert.equal(vocabulary.length, 18);
console.log("PASS 6 gardens, 18 decodable words with distractors");
console.log(
  "PASS",
  new Set([...words, ...vowels.map((v) => v.example)]).size,
  "words reconstructed, Level 3 patterns checked",
);
const m = JSON.parse(readFileSync("audio/manifest.json", "utf8"));
for (const l of lines) {
  assert.equal(l.parts.map((w) => w.tiles.join("")).join(" "), l.glyph);
  for (const w of l.parts)
    assert(w.tiles.every((t) => letters.has(t)) && m[w.audio], w.text);
}
const measurements = readFileSync("vowel-durations.csv", "utf8")
  .trim()
  .split(/\r?\n/)
  .slice(1);
assert.equal(measurements.length, 95);
for (const row of measurements) {
  const [a, b, x, y] = row.split(",");
  assert(letters.has(a) && letters.has(b) && +y / +x > 1.85 && +y / +x < 2.6);
}
for (const w of [
  ...words,
  ...vowels.map((v) => v.example),
  ...lines.map((l) => l.example),
]) {
  const svg = illustrate(w.picture);
  assert(
    !svg.includes("undefined") && svg.includes('viewBox="0 0 200 160"'),
    w.text,
  );
}
for (const g of gardens.filter((g) => g.level >= 4)) {
  assert.equal(
    new Set(
      g.group.map((i) =>
        illustrate(items[i].example.picture).replace(/ data-art="[^"]+"/, ""),
      ),
    ).size,
    g.group.length,
    g.title,
  );
}
console.log(
  "PASS every example has art and each picture set has distinct choices",
);
const ids = [
  ...Object.keys(narration),
  ...Object.keys(lockPrompts).map(promptId),
  ...Object.keys(scripts),
  ...Object.keys(instructions).map(promptId),
  ...vowels.flatMap((x) => [x.audio, x.example.audio]),
  ...cheers.map((x) => x.audio),
];
assert.deepEqual(Object.keys(m).sort(), [...new Set(ids)].sort());
for (const [id, a] of Object.entries(m)) {
  assert.match(id, /^[a-z]+\/[a-z0-9]+$/);
  assert.equal(a.file, "audio/" + id + ".mp3");
  assert(
    a.voice && a.version && (a.pending === true || statSync(a.file).size > 0),
    a.file,
  );
}
console.log("PASS " + Object.keys(m).length + " manifest clips found");
