import { checkIndex, firstWord, items } from "./path.js";
import {
  column,
  distractors,
  extraReading,
  base,
  syllable,
  reading,
  stages,
  words,
} from "./course.js";
function choices(i, pool) {
  const options = [...new Set([i, ...pool])].slice(0, 3);
  const shift = Math.floor(Math.random() * options.length);
  return options.slice(shift).concat(options.slice(0, shift));
}
function shuffle(values) {
  const a = values.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[j], a[i]] = [a[i], a[j]];
  }
  return a;
}
function decoding(s) {
  // Reserve combinations shown as examples or in reading cards for distractors.
  const demonstrated = new Set(words.flatMap((w) => w.tiles));
  const rank = (i) =>
    Number(!!s.itemState[items[i].audio]) * 2 +
    Number(demonstrated.has(items[i].glyph));
  const unseen = shuffle(Array.from({ length: 216 }, (_, i) => i + 30)).sort(
    (i, j) => rank(i) - rank(j),
  );
  const targets = unseen.slice(0, 20);
  return targets.map((i, j) => {
    const pool = unseen.filter(
      (n) =>
        !targets.includes(n) &&
        (j % 2 ? base(i) === base(n) : column(i) === column(n)),
    );
    return {
      mode: "Decode",
      i,
      options: choices(i, shuffle(pool.length >= 2 ? pool : unseen.slice(20))),
    };
  });
}
export function plan(g, s) {
  if (g.index === checkIndex) return decoding(s);
  const { group, kind } = g;
  const tasks = [];
  function add(mode, i, pool = group, extra = {}) {
    tasks.push({ mode, i, options: choices(i, pool), ...extra });
  }
  if (g.level === 4) {
    for (const i of group) add("Say", i);
    for (const i of group) add("Picture", i);
    for (const i of group) {
      const word = items[i].example;
      const tiles = [...word.tiles, distractors[i - firstWord]].map((tile) =>
        items.findIndex((x) => x.glyph === tile),
      );
      add("Spell", i, group, { tiles: shuffle(tiles), placed: [] });
    }
    const older = items
      .map((v, i) => ({ i, r: s.itemState[v.audio] }))
      .filter((x) => x.i >= firstWord && !group.includes(x.i) && x.r)
      .sort(
        (a, b) =>
          Number(!!b.r.needsReview) - Number(!!a.r.needsReview) ||
          a.r.due - b.r.due,
      );
    add("Silent", group[s.attempt % group.length]);
    add("Silent", group[(s.attempt + 1) % group.length]);
    const last = older[0]?.i ?? group[(s.attempt + 2) % group.length];
    add("Review", last, shuffle(group));
    return tasks;
  }
  const due = items
    .map((v, i) => ({ i, r: s.itemState[v.audio] }))
    .filter(
      (x) =>
        x.i < firstWord &&
        x.r &&
        !group.includes(x.i) &&
        x.r.lastSeen &&
        (x.r.needsReview || x.r.due <= Date.now()),
    )
    .sort(
      (a, b) =>
        Number(!!b.r.needsReview) - Number(!!a.r.needsReview) ||
        a.r.due - b.r.due,
    );
  function mix() {
    const target = due[0]?.i ?? group[0];
    const known = items
      .map((_, i) => i)
      .filter(
        (i) =>
          i < firstWord &&
          s.itemState[items[i].audio] &&
          Math.sign(i - 11.5) === Math.sign(target - 11.5),
      );
    add("Mix", target, [...group, ...known]);
  }
  if (kind === "Pulli") {
    add("Pulli", 12);
    for (const i of group) add("Meet", i);
    add("See", 12);
    for (const i of group) add("Listen", i);
    add("Build", 12);
    for (const i of group) add("Mix", i);
  } else if (kind === "Family" || kind === "Compare") {
    for (const i of group) add("Meet", i);
    if (kind === "Compare") add("Compare", group[0]);
    else
      add(
        "See",
        group.find(
          (i) => !s.itemState[items[i].audio]?.types.includes("visual"),
        ) ?? group[0],
      );
    for (const i of group) add("Listen", i);
    add("Build", group[0]);
    if (kind === "Family")
      add(
        "Sort",
        group.find(
          (i) =>
            !s.itemState[items[i].audio]?.types.includes("Sort") &&
            i !== tasks.find((t) => t.mode === "See").i,
        ) ?? group[1],
      );
    else for (const i of group) add("Mix", i);
    mix();
  } else if (kind === "Chant") {
    add("Chant", 30);
    for (const i of group.slice(0, 3)) add("Meet", i);
    add("Listen", 31);
    add("Listen", 32);
    add("Combine", 31, [30, 31, 32]);
    add("Puzzle", 32, [30, 31, 32]);
    add("Mix", 30);
  } else if (kind === "Inside") {
    const words = ["words/appa", "words/akka", "words/paal"];
    group.forEach((i, j) => add("Read", i, group, { word: words[j] }));
    for (const i of group) add("Listen", i);
    group.forEach((i, j) => add("Inside", i, group, { word: words[j] }));
    mix();
  } else {
    const j = stages.findIndex((x) => x.title === g.title);
    const cols = [...new Set([...g.cols, 0, 1, 2])].slice(0, 3);
    const across = [0, 8, 9, 6, 12, 13].map((r) => syllable(r, g.cols[0]));
    const down = cols.map((c) => syllable(0, c));
    add("Patterns", group[0], group, {
      samples: [...new Set([...down, ...across, ...group])],
    });
    for (const i of group.slice(0, 3)) add("Meet", i);
    add("Read", group[0], group, { word: reading[j].audio });
    if (extraReading[j])
      add("Read", group[1], group, { word: extraReading[j].audio });
    add("Listen", down[0], down);
    add("Listen", across[1], across);
    add("Combine", group[0], down);
    add(
      "Puzzle",
      group[1],
      cols.map((c) => syllable(base(group[1]), c)),
    );
    add(
      "Mix",
      group[2],
      cols.map((c) => syllable(base(group[2]), c)),
    );
    mix();
  }
  return tasks;
}
