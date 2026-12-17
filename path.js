import { vowels, lessons } from "./content.js";
import {
  vocabulary,
  themes,
  consonants,
  joined,
  meiGardens,
  stages,
} from "./course.js";
/** @type {Array<{glyph:string,latin:string,audio:string,example:any,parts?:Array<{text:string,tiles:string[],audio:string}>}>} */
export const items = [...vowels, ...consonants, ...joined];
export const firstWord = items.length;
for (const w of vocabulary)
  items.push({
    glyph: w.text,
    latin: w.audio.slice(6).replaceAll("ee", "ii").replaceAll("oo", "uu"),
    audio: w.audio,
    example: w,
  });
/** @type {Array<{index:number,title:string,level:number,group:number[],kind?:string,cols?:number[]}>} */
export const gardens = lessons.map((group, index) => ({
  group,
  index,
  level: 1,
  title: "Garden " + (index + 1),
}));
for (const [offset, list] of [meiGardens, stages].entries())
  for (const garden of list)
    gardens.push({ ...garden, index: gardens.length, level: offset + 2 });
export const checkIndex = gardens.length;
gardens.push({ title: "Mixed check", level: 3, index: checkIndex, group: [] });
themes.forEach((title, k) =>
  gardens.push({
    title,
    level: 4,
    index: gardens.length,
    group: [0, 1, 2].map((j) => firstWord + 3 * k + j),
  }),
);
import { books, lines } from "./reading.js";
export const firstLine = items.length;
items.push(...lines);
books.forEach(([title], k) =>
  gardens.push({
    title,
    level: k < 3 ? 5 : 6,
    index: gardens.length,
    kind: k < 4 ? "Line" : "Story",
    group: [0, 1, 2].map((n) => firstLine + k * 3 + n),
  }),
);
export const levels = [
  "Uyir · Vowels",
  "Mei · Consonants",
  "Uyirmei · Combinations",
  "Single words",
  "Two words",
  "Sentences",
];
export const byLevel = (l) => gardens.filter((g) => g.level === l);
export function unlock(s) {
  const open = [1, ...s.overrides];
  for (const level of [1, 2, 3, 4, 5]) {
    const list = byLevel(level).filter((g) => g.index !== checkIndex);
    if (
      list.length &&
      list.filter((g) => s.flowers.includes(g.index)).length >=
        Math.round(list.length * (level === 3 ? 0.6 : 1))
    )
      open.push(level + 1);
  }
  s.unlocked = [...new Set(open)];
}
export function blocker(s, index) {
  const g = gardens[index];
  if (!g || !s.unlocked.includes(g.level)) return "level";
  if (
    g.level === 4 ||
    g.level === 5 ||
    s.overrides.includes(g.level) ||
    s.flowers.includes(index)
  )
    return null;
  return (
    byLevel(g.level).find(
      (other) => other.index < index && !s.flowers.includes(other.index),
    ) ?? null
  );
}
export function nextGarden(s) {
  return (
    [s.active, ...s.parked.slice().reverse()].find(
      (a) => a && !blocker(s, a.index),
    )?.index ??
    gardens.find((g) => !blocker(s, g.index) && !s.flowers.includes(g.index))
      ?.index ??
    0
  );
}
