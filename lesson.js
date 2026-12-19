import { lessons, contrasts } from "./content.js";
import { items as vowels, gardens, unlock, checkIndex } from "./path.js";
import { plan, focusFor } from "./plans.js";
export const key = "tamil-world.uyir.v1";
export function fresh() {
  return {
    version: 2,
    confusions: {},
    overrides: [],
    profiles: [{ name: "Player" }],
    itemState: {},
    unlocked: [1],
    settings: {
      paused: false, muted: false, latin: false, music: false,
      language: "bi", avatar: "frog", ability: 0, onboarded: false,
      speechVolume: 1, musicVolume: 0.4, reducedMotion: false, minutes: 5,
    },
    games: {},
    days: [],
    flowers: [],
    attempt: 0,
    active: null,
    parked: [],
    bestCheck: 0,
    visits: {},
    pond: {},
    hat: 0,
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
    settings: { ...fresh().settings, onboarded: data.attempt > 0 || data.flowers.length > 0, ...data.settings, paused: false },
  };
  for (const r of Object.values(s.itemState)) {
    if (!Array.isArray(r.sessions) || !Array.isArray(r.types))
      throw Error("Invalid letter history");
    r.correct ??= r.sessions.length;
    r.misses ??= 0;
    r.box ??= 0;
    r.lastSeen ??= 0;
    r.due ??= 0;
    r.status = status(r);
  }
  for (const a of [s.active, ...s.parked].filter(Boolean)) {
    for (const task of a.tasks) {
      if (task.word === "words/kaar") task.word = "words/kaal";
      if (task.word === "words/panthu") task.word = "words/thanthai";
    }
    a.wins ??= [
      ...new Set(
        a.tasks
          .filter((t) =>
            s.itemState[vowels[t.i]?.audio]?.sessions?.includes(a.id),
          )
          .map((t) => t.i),
      ),
    ];
    if (a.feedback === true) {
      // Resume through the normal completion gate, even if the last
      // successful card was parked. The answer was already counted.
      const current = s.active;
      s.active = a;
      advance(s);
      s.active = current;
    }
    if (a.feedback === false) {
      a.tasks[a.pos].guided = true;
      a.feedback = null;
    }
  }
  if (s.active && s.active.pos >= s.active.tasks.length) s.active = null;
  s.parked = s.parked.filter(a => a.pos < a.tasks.length);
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
      tasks: vary(plan(gardens[index], s), index, s),
      focus: focusFor(gardens[index], s),
      wins: [],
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
    tasks: vary(tasks, index, s),
    wins: [],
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
      "Line",
      "Page",
      "Trace",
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
  if (correct) {
    r.correct++;
    if (!a.wins.includes(i)) a.wins.push(i);
  }
  if (mode === "Decode" && !task.review && !task.guided && correct)
    a.score = (a.score ?? 0) + 1;
  if (!correct) {
    r.misses++;
    r.needsReview = true;
    if (Number.isInteger(a.pick) && i !== a.pick) {
      const pair = [task.expected ?? i, a.pick].sort((x, y) => x - y).join(",");
      s.confusions[pair] = (s.confusions[pair] ?? 0) + 1;
    }
    r.sessions = r.sessions.filter((id) => id !== a.id);
    r.box = Math.max(0, r.box - 1);
    r.due = r.lastSeen + 86400000;
    // Keep every missed target in the review queue. A guided retry is practice only.
    if (!a.missed.includes(i)) {
      a.missed.push(i);
      const retry = { ...task, placed: [], guided: false, review: true };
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
              "Memory",
              "Odd",
              "Scene",
              "Pond",
              "ReadScene",
              "Arrange",
              "Swap",
              "Retell",
              "Water",
              "Fish",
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
  if (a.feedback === false) {
    const t = a.tasks[a.pos];
    t.guided = true;
    a.feedback = null;
    return;
  }
  a.feedback = null;
  a.pos++;
  if (a.pos === a.tasks.length) {
    const group = a.focus ?? gardens[a.index].group;
    for (const i of group.filter((n) => !a.wins.includes(n))) {
      const pool = group.filter((n) => n !== i).sort(() => Math.random() - 0.5);
      a.tasks.push({
        mode: "Mix",
        i,
        options: [...pool.slice(0, 2), i].sort(() => Math.random() - 0.5),
      });
    }
  }
  if (a.pos === a.tasks.length)
    s.visits[a.index] = (s.visits[a.index] ?? 0) + 1;
  if (a.pos === a.tasks.length && a.index === checkIndex) {
    s.bestCheck = Math.max(s.bestCheck, a.score ?? 0);
    if ((a.score ?? 0) < 18) return;
  }
  if (a.pos === a.tasks.length && !s.flowers.includes(a.index)) {
    s.flowers.push(a.index);
    unlock(s);
  }
}
function vary(tasks, index, s) {
  const rounds = {
    5: [9, 10, 8],
    7: [12, 20, 21],
    19: [30, 31, 32],
    27: [246, 247, 248],
    33: [258, 259, 260],
    36: [252, 253, 254],
  };
  const choices = rounds[index];
  if (choices) {
    const trace = index === 5 ? 9 : 12;
    tasks.splice(
      -1,
      0,
      { mode: "Trace", i: trace, options: [trace] },
      {
        mode: "Feed",
        i: choices[s.attempt % 3],
        options: choices.slice().sort(() => Math.random() - 0.5),
      },
    );
  }
  if (index === checkIndex || gardens[index].level > 3) return tasks;
  for (const t of tasks.filter((t) => ["Listen", "Mix"].includes(t.mode))) {
    const missed = Object.entries(s.confusions)
      .sort((a, b) => Number(b[1]) - Number(a[1]))
      .map(([p]) => p.split(",").map(Number))
      .find(
        (pair) =>
          pair.includes(t.i) &&
          pair.every(
            (j) => j < 246 && j !== undefined && s.itemState[vowels[j].audio],
          ),
      );
    const more = Object.keys(vowels)
      .map(Number)
      .filter(
        (n) =>
          n < 246 &&
          s.itemState[vowels[n].audio] &&
          Math.sign(n - 11.5) === Math.sign(t.i - 11.5),
      );
    if (index >= 4 || missed) {
      const pool = [
        ...new Set([t.i, ...(missed ?? []), ...t.options, ...more]),
      ].slice(0, index >= 4 ? 4 : 3);
      t.options = pool.sort(() => Math.random() - 0.5);
    }
  }
  const target = tasks.find((t) => t.mode === "Listen");
  if (target && index) {
    const mode =
      { 1: "Memory", 2: "Pond", 3: "Feed", 4: "Odd", 5: "Pond", 6: "Scene" }[
        index
      ] ?? ["Feed", "Memory", "Odd", "Scene"][index % 4];
    tasks.splice(-1, 0, { ...target, mode });
    if (mode === "Pond")
      tasks.splice(-1, 0, { ...target, mode, i: target.i + 1 });
  }
  for (const t of tasks.filter((t) => t.mode === "Feed"))
    t.options = [
      ...new Set([t.i, ...t.options, ...gardens[index].group, 12, 20, 21]),
    ]
      .slice(0, 3)
      .sort(() => Math.random() - 0.5);
  return tasks;
}
