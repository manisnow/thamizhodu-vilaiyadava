import { firstLine, checkIndex, firstWord, items } from "./path.js";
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
export function focusFor(g, s) {
  if (g.kind !== "Combine") return g.group;
  const visit = s.visits[g.index] ?? 0;
  const batch = visit % 3;
  return [
    [0, 8, 9, 6, 12, 13],
    [2, 4, 7, 10, 11, 14],
    [1, 3, 5, 15, 16, 17],
  ][batch].map((r, n) =>
    syllable(r, g.cols[(n + Math.floor(visit / 3)) % g.cols.length]),
  );
}
export function plan(g, s) {
  if (g.index === checkIndex) return decoding(s);
  const { kind } = g;
  const group = focusFor(g, s);
  const tasks = [];
  function add(mode, i, pool = group, extra = {}) {
    tasks.push({ mode, i, options: choices(i, pool), ...extra });
  }
  if (g.level >= 5) {
    if (kind === "Story") {
      group.forEach((i, j) => {
        add("Page", i);
        if (j === 1) add(group[0] === firstLine + 12 ? "Water" : "Fish", i);
      });
      if (s.visits[g.index]) for (const i of group) add("ReadScene", i);
      group.forEach((i, j) => add("Retell", i, shuffle(group), { order: j }));
    } else {
      for (const i of group) add("Line", i);
      for (const mode of g.index % 2
        ? ["HearScene", "ReadScene"]
        : ["ReadScene", "HearScene"])
        for (const i of group) add(mode, i);
      group.forEach((i, j) => {
        const other = group[(j + 1) % 3];
        add("Arrange", i, group, {
          other,
          placed: [],
          tray: shuffle([...items[i].parts.map((_, k) => k), -1]),
        });
        if (g.level === 5) add("Swap", other, group, { from: i });
      });
      if (g.level === 5) {
        const pool = [
          [261, 262, 263],
          [252, 253, 254],
          [246, 247, 248],
        ][(group[0] - firstLine) / 3];
        add("Review", pool[s.attempt % 3], pool);
      }
    }
    return tasks;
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
    add(["Memory", "Odd", "Scene"][g.index % 3], group[s.attempt % 3]);
    const older = items
      .map((v, i) => ({ i, r: s.itemState[v.audio] }))
      .filter(
        (x) =>
          x.i < firstLine && x.i >= firstWord && !group.includes(x.i) && x.r,
      )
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
    for (const n of [20, 21]) add("Pulli", n, [n, syllable(n - 12, 0)]);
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
    const across = group.map((i) => syllable(base(i), g.cols[0]));
    const down = cols.map((c) => syllable(base(group[0]), c));
    add("Patterns", group[0], group, {
      samples: [...new Set([...down, ...across, ...group, ...group.map((i)=>syllable(base(i),0))])],
    });
    for (const i of group.slice(0, 3)) add("Meet", i);
    const link = (w) =>
      items.findIndex(
        (x) =>
          x.glyph ===
          w.tiles.find((tile) =>
            items.some(
              (y, i) =>
                i >= 30 &&
                i < firstWord &&
                g.cols.includes(column(i)) &&
                tile === y.glyph,
            ),
          ),
      );
    add("Read", link(reading[j]) < 0 ? group[0] : link(reading[j]), group, {
      word: reading[j].audio,
    });
    if (extraReading[j])
      add(
        "Read",
        link(extraReading[j]) < 0 ? group[1] : link(extraReading[j]),
        group,
        { word: extraReading[j].audio },
      );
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
