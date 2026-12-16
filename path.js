import { vowels, lessons } from "./content.js";
import { consonants, joined, meiGardens, stages } from "./course.js";
export const items = [...vowels, ...consonants, ...joined];
export const gardens = lessons.map((group, index) => ({
  group,
  index,
  level: 1,
  title: "Garden " + (index + 1),
}));
for (const [offset, list] of [meiGardens, stages].entries())
  for (const garden of list)
    gardens.push({ ...garden, index: gardens.length, level: offset + 2 });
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
  for (const level of [1, 2, 3]) {
    const list = byLevel(level);
    if (
      list.length &&
      list.filter((g) => s.flowers.includes(g.index)).length >=
        Math.round(list.length * (level === 3 ? 0.6 : 1))
    )
      open.push(level + 1);
  }
  s.unlocked = [...new Set(open)];
}
export function nextGarden(s) {
  return (
    s.active?.index ??
    gardens.find(
      (g) => s.unlocked.includes(g.level) && !s.flowers.includes(g.index),
    )?.index ??
    0
  );
}
