import { lessons, contrasts, vowels } from "./content.js";
export const key = "tamil-world.uyir.v1";
export function fresh() {
  return {
    version: 1,
    profiles: [{ name: "Player" }],
    itemState: {},
    unlocked: [1],
    settings: { paused: false },
    days: [],
    flowers: [],
    attempt: 0,
    active: null,
  };
}
export const mastered = (r) =>
  !!r && r.sessions.length >= 2 && r.types.length >= 2;
export function begin(s) {
  if (s.active) return;
  const lesson = lessons.findIndex((_, j) => !s.flowers.includes(j));
  const index = lesson < 0 ? s.attempt % lessons.length : lesson;
  const focus = lessons[index],
    prior = lessons.slice(0, index).flat();
  const taught = [...prior, ...focus];
  const near = (i) =>
    contrasts.find((c) => c.includes(i)).filter((n) => taught.includes(n));
  const review = prior
    .slice()
    .sort(
      (x, y) =>
        s.itemState[vowels[x].audio].due - s.itemState[vowels[y].audio].due,
    );
  const tasks = [];
  function add(mode, i) {
    const options = [...new Set([i, ...near(i), ...review, ...focus])].slice(
      0,
      3,
    );
    const shift = Math.floor(Math.random() * options.length);
    tasks.push({
      mode,
      i,
      options: options.slice(shift).concat(options.slice(0, shift)),
    });
  }
  for (const i of focus) add("Meet", i);
  add("Word", focus[0]);
  if (focus.length === 1) add("Word", prior.at(-1));
  add("See", focus[s.attempt % focus.length]);
  for (const i of focus) add("Listen", i);
  for (const i of focus) add("Build", i);
  if (focus.length === 1) {
    for (const i of near(focus[0])) add("Mix", i);
  } else {
    add("Mix", review[0] ?? focus[0]);
    if (!review.length) add("Mix", focus[1]);
  }
  s.active = {
    index,
    tasks,
    pos: 0,
    missed: [],
    id: ++s.attempt,
    feedback: null,
  };
}
export function record(s, correct) {
  const a = s.active;
  if (a.feedback !== null) return;
  const task = a.tasks[a.pos],
    { mode, i } = task;
  const day = new Date().toDateString();
  if (!s.days.includes(day)) s.days.push(day);
  const r = (s.itemState[vowels[i].audio] ??= {
    box: 0,
    lastSeen: 0,
    due: 0,
    sessions: [],
    types: [],
  });
  r.lastSeen = Date.now();
  if (["Meet", "Word", "Build"].includes(mode)) {
    advance(s);
    return;
  }
  a.feedback = correct;
  if (!correct) {
    r.sessions = r.sessions.filter((id) => id !== a.id);
    r.box = Math.max(0, r.box - 1);
    r.due = r.lastSeen + 86400000;
    // Keep every missed target in the review queue. A guided retry is practice only.
    if (!a.missed.includes(i)) {
      a.missed.push(i);
      const retry = { ...task, mode: "Mix", guided: true };
      a.tasks.push(retry);
    }
  } else if (!a.missed.includes(i)) {
    const type = mode === "See" ? "visual" : "listening";
    if (!r.sessions.includes(a.id)) {
      r.sessions.push(a.id);
      r.box = Math.min(3, r.box + 1);
    }
    if (!r.types.includes(type)) r.types.push(type);
    r.due = r.lastSeen + [1, 1, 3, 7][r.box] * 86400000;
  }
}
export function advance(s) {
  const a = s.active;
  a.feedback = null;
  a.pos++;
  if (a.pos === a.tasks.length && !s.flowers.includes(a.index))
    s.flowers.push(a.index);
}
