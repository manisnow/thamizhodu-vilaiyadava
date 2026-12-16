import { readFileSync, statSync } from "node:fs";
import assert from "node:assert/strict";
import { vowels, mei, combinations, cheers } from "./content.js";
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
console.log("PASS 12 example words reconstructed from authored tiles");
const m = JSON.parse(readFileSync("audio/manifest.json", "utf8"));
const ids = [
  ...vowels.flatMap((x) => [x.audio, x.example.audio]),
  ...cheers.map((x) => x.audio),
];
assert.deepEqual(Object.keys(m).sort(), ids.sort());
for (const [id, a] of Object.entries(m)) {
  assert.match(id, /^[a-z]+\/[a-z0-9]+$/);
  assert.equal(a.file, "audio/" + id + ".mp3");
  assert(a.voice && a.version && statSync(a.file).size > 0, a.file);
}
console.log(
  "PASS " +
    ids.length +
    " manifest clips found (12 vowels, 12 words, 8 praise lines)",
);
