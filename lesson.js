import { lessons, contrasts } from "./content.js";
import { items as vowels, gardens, unlock, checkIndex } from "./path.js";
import { plan } from "./plans.js";
export const key = "tamil-world.uyir.v1";
export function fresh() {
  return {
    version: 2,
    confusions: {},
    overrides: [],
    profiles: [{ name: "Player" }],
    itemState: {},
    unlocked: [1],
    settings: { paused: false, muted: false, latin: false },
    days: [],
    flowers: [],
    attempt: 0,
    active: null,
    parked: [],
    bestCheck: 0,
  };
}
export const mastered = (r) =>
  !!r && r.sessions.length >= 2 && r.types.length >= 2;
function status(r) {
  return mastered(r) ? "mastered" : r.correct > 0 ? "learning" : "seen";
}
export function migrate(data) {
  if (
    ![1, 2].includes(data?.version) ||
    !Array.isArray(data.flowers) ||
    !Array.isArray(data.days) ||
    !data.itemState ||
    !data.settings ||
    !Number.isInteger(data.attempt)
  )
    throw Error("Invalid save");
  const s = {
    ...fresh(),
    ...data,
    version: 2,
    settings: { ...fresh().settings, ...data.settings, paused: false },
  };
  for (const r of Object.values(s.itemState)) {
    if (!Array.isArray(r.sessions) || !Array.isArray(r.types))
      throw Error("Invalid letter history");
    r.correct ??= r.sessions.length;
    r.misses ??= 0;
    r.status = status(r);
  }
  unlock(s);
  return s;
}
export function begin(s, requested = undefined) {
  if (s.active) return;
  const resume = s.parked.findIndex((a) => a.index === requested);
  if (resume >= 0) {
    s.active = s.parked.splice(resume, 1)[0];
    return;
  }
  const lesson = lessons.findIndex((_, j) => !s.flowers.includes(j));
  const index = requested ?? (lesson < 0 ? s.attempt % lessons.length : lesson);
  if (index >= lessons.length) {
    s.active = {
      index,
      tasks: plan(gardens[index], s),
      pos: 0,
      missed: [],
      id: ++s.attempt,
      feedback: null,
    };
    return;
  }
  const focus = lessons[index],
    prior = lessons.slice(0, index).flat();
  const taught = [...prior, ...focus];
  const near = (i) =>
    contrasts.find((c) => c.includes(i)).filter((n) => taught.includes(n));
  const review = prior.slice().sort((x, y) => priority(s, x) - priority(s, y));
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
  add(
    "See",
    focus.find(
      (i) => !s.itemState[vowels[i].audio]?.types.includes("visual"),
    ) ?? focus[s.attempt % focus.length],
  );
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
export function priority(s, i) {
  const r = s.itemState[vowels[i].audio];
  return r?.needsReview ? -1 : (r?.due ?? 0);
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
    correct: 0,
    misses: 0,
    status: "seen",
    lastSeen: 0,
    due: 0,
    sessions: [],
    types: [],
  });
  r.lastSeen = Date.now();
  if (mode === "Patterns" || mode === "Chant") {
    const ids = task.samples ?? gardens[a.index].group;
    for (const n of ids) {
      const seen = (s.itemState[vowels[n].audio] ??= {
        box: 0,
        correct: 0,
        misses: 0,
        status: "seen",
        due: Date.now() + 86400000,
        sessions: [],
        types: [],
      });
      seen.lastSeen = r.lastSeen;
    }
  }
  if (
    [
      "Meet",
      "Say",
      "Word",
      "Build",
      "Pulli",
      "Read",
      "Patterns",
      "Chant",
      "Compare",
    ].includes(mode)
  ) {
    advance(s);
    return;
  }
  a.feedback = correct;
  if (correct) r.correct++;
  if (mode === "Decode" && !task.guided && correct)
    a.score = (a.score ?? 0) + 1;
  if (!correct) {
    r.misses++;
    r.needsReview = true;
    if (Number.isInteger(a.pick) && i !== a.pick) {
      const pair = [i, a.pick].sort((x, y) => x - y).join(",");
      s.confusions[pair] = (s.confusions[pair] ?? 0) + 1;
    }
    r.sessions = r.sessions.filter((id) => id !== a.id);
    r.box = Math.max(0, r.box - 1);
    r.due = r.lastSeen + 86400000;
    // Keep every missed target in the review queue. A guided retry is practice only.
    if (!a.missed.includes(i)) {
      a.missed.push(i);
      const retry = {
        ...task,
        placed: [],
        mode: [
          "Sort",
          "Combine",
          "Puzzle",
          "Inside",
          "Picture",
          "Spell",
          "Review",
          "Silent",
          "Decode",
        ].includes(mode)
          ? mode
          : "Mix",
        guided: true,
      };
      a.tasks.push(retry);
    }
  } else if (!a.missed.includes(i)) {
    r.needsReview = false;
    const type =
      mode === "See"
        ? "visual"
        : [
              "Sort",
              "Combine",
              "Puzzle",
              "Inside",
              "Picture",
              "Spell",
              "Silent",
            ].includes(mode)
          ? mode
          : "listening";
    if (!r.sessions.includes(a.id)) {
      r.sessions.push(a.id);
      r.box = Math.min(3, r.box + 1);
    }
    if (!r.types.includes(type)) r.types.push(type);
    r.due = r.lastSeen + [1, 1, 3, 7][r.box] * 86400000;
  }
  r.status = status(r);
}
export function advance(s) {
  const a = s.active;
  a.feedback = null;
  a.pos++;
  if (a.pos === a.tasks.length && a.index === checkIndex) {
    s.bestCheck = Math.max(s.bestCheck, a.score ?? 0);
    if ((a.score ?? 0) < 18) return;
  }
  if (a.pos === a.tasks.length && !s.flowers.includes(a.index)) {
    s.flowers.push(a.index);
    unlock(s);
  }
}
