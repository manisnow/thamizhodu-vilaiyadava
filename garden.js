import { vowels, cheers, lessons } from "./content.js";
import { fresh, begin, record, advance, key } from "./lesson.js";

const root = document.querySelector("#game");
const manifest = await fetch("./audio/manifest.json").then((r) => r.json());
const s = load();
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data?.version === 1) return data;
  } catch {}
  return fresh();
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    console.warn("Progress storage unavailable");
  }
}
let playing,
  sequence = 0,
  cache = new Map();
function stop() {
  sequence++;
  playing?.pause();
}
function clip(id) {
  const m = manifest[id];
  return cache.get(id) ?? new Audio(m.file + "?v=" + m.version);
}
function preload() {
  const ids = new Set();
  for (const t of s.active.tasks) {
    for (const i of t.options) ids.add(vowels[i].audio);
    if (t.mode === "Meet" || t.mode === "Word")
      ids.add(vowels[t.i].example.audio);
  }
  s.active.tasks.forEach((t, j) => {
    if (["See", "Listen", "Mix"].includes(t.mode))
      ids.add(cheers[(j + s.active.index) % cheers.length].audio);
  });
  for (const id of ids) cache.set(id, clip(id));
}
function play(...ids) {
  stop();
  const request = sequence;
  function next() {
    if (request !== sequence || !ids.length) return;
    const a = (playing = clip(ids.shift()));
    a.currentTime = 0;
    a.onended = next;
    a.play().catch(next);
  }
  next();
}
function screen(text) {
  stop();
  root.innerHTML =
    '<header><button class="brand" id="home">🌱 Tamil World</button><button id="side"></button></header>' +
    text;
  document.getElementById("home").onclick = map;
  const side = document.getElementById("side");
  side.textContent = "⌂ Map";
  side.onclick = map;
  root
    .querySelectorAll("button[data-sound]")
    .forEach(
      (/** @type {HTMLButtonElement} */ b) =>
        (b.onclick = () => play(b.dataset.sound)),
    );
  window.scrollTo(0, 0);
  root.querySelector("h1")?.setAttribute("tabindex", "-1");
  root.querySelector("h1")?.focus({ preventScroll: true });
}
function glyph(i, style = "tile") {
  const v = vowels[i];
  return (
    '<button class="' +
    style +
    '" lang="ta" aria-label="Hear ' +
    v.glyph +
    '" data-sound="' +
    v.audio +
    '">' +
    v.glyph +
    "</button>"
  );
}
function map() {
  cache.clear();
  const now = new Date(),
    start = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - ((now.getDay() + 6) % 7),
    );
  const days = s.days.filter((d) => new Date(d) >= start).length;
  const complete = s.flowers.length === lessons.length && !s.active;
  const levels = [
    "Uyir · Vowels",
    "Mei · Consonants",
    "Uyirmei · Combinations",
    "Single words",
    "Two words",
    "Sentences",
  ];
  screen(`<section class="hero"><div><small>LEVEL 1 · VOWELS</small><h1>Letter Garden</h1><p>${days} ${days === 1 ? "day" : "days"} this week · 🌼 ${s.flowers.length}</p></div>
 <span class="frog" aria-hidden="true">🐸</span>
 <button class="primary" id="continue">${complete ? "Practice again" : "Continue"} · Uyir →</button></section>
 <h2>Your path</h2><div class="path">${levels.map((name, j) => `<div class="level ${j ? "soon" : "active"}"><span aria-hidden="true">${["🌱", "🌿", "🌷", "🍎", "🦋", "📖"][j]}</span><b>${j + 1}. ${name}<small>${j ? "Coming soon" : s.flowers.length + " of 7 gardens complete"}</small></b></div>`).join("")}</div>`);
  const side = document.getElementById("side");
  side.textContent = "🦋 Explore";
  side.onclick = () =>
    screen(
      "<section><h1>Vowel playground</h1><p>Tap a letter to hear it</p>" +
        vowels.map((_, i) => glyph(i)).join("") +
        "</section>",
    );
  document.getElementById("continue").onclick = () => {
    begin(s);
    save();
    preload();
    draw();
  };
}
function onward() {
  advance(s);
  save();
  draw();
}
function draw() {
  const a = s.active,
    t = a.tasks[a.pos];
  if (!t) {
    const group = lessons[a.index];
    screen(`<section><span class="art">🌼</span><h1>Garden ${a.index + 1} complete!</h1>
 <p>${"🌼".repeat(s.flowers.length)}</p><h2>You practiced</h2>${group.map((i) => glyph(i)).join("")}
 <p>${s.flowers.length === 7 ? "You’ve practiced all 12 vowels!" : "Time for a break."}</p><button class="primary" id="done">All done</button></section>`);
    s.active = null;
    save();
    document.getElementById("done").onclick = map;
    return;
  }
  const { mode, i } = t,
    v = vowels[i],
    word = v.example,
    meet = mode === "Meet" || mode === "Word";
  const stage = meet
    ? "Meet"
    : mode === "Mix"
      ? "Mix"
      : mode === "Build"
        ? "Build"
        : "Choose";
  const cheer = cheers[(a.pos + a.index) % cheers.length];
  const panel = (title, html) =>
    screen(
      `<section><small>${stage} · ${a.pos + 1} / ${a.tasks.length}</small><progress value="${a.pos + 1}" max="${a.tasks.length}"></progress><h1>${title}</h1>${html}</section>`,
    );
  const next = (title) =>
    '<button class="primary" id="next">' + title + " →</button>";
  function practice() {
    record(s, true);
    save();
    draw();
  }
  if (a.feedback !== null) {
    panel(
      a.feedback ? "You caught it!" : "Let’s try it together",
      `<div role="status" class="${a.feedback ? "" : "wobble"}">${glyph(i, "big")}
 ${a.feedback ? `<button lang="ta" data-sound="${cheer.audio}">${cheer.text}</button>` : "<p>Listen for this one</p><div>Compare with " + glyph(a.pick) + "</div>"}</div>${next(a.pos + 1 === a.tasks.length ? "Finish" : "Next")}`,
    );
    document.getElementById("next").onclick = onward;
    play(
      ...(a.feedback
        ? [v.audio, cheer.audio]
        : [
            vowels[a.pick].audio,
            v.audio,
            ...(mode === "See" ? [] : [v.audio]),
          ]),
    );
    return;
  }
  if (meet) {
    panel(
      mode === "Meet" ? "Meet the letter" : "Say the word",
      `${glyph(i, "big")}<button class="example" data-sound="${word.audio}"><span role="img" aria-label="${word.pictureName}">${word.picture}</span> <span lang="ta">${word.text}</span></button><p>Listen, then say it aloud.</p>${next("I said it")}`,
    );
    play(...(mode === "Meet" ? [v.audio, word.audio] : [word.audio]));
    document.getElementById("next").onclick = practice;
    return;
  }
  if (mode === "Build") {
    panel(
      "Grow the letter",
      glyph(i, "big grow") +
        '<p>Tap the two seeds to fill the letter.</p><button id="left">🌱 Left</button><button id="right">🌱 Right</button>' +
        next("Done"),
    );
    const done = document.getElementById("next");
    done.hidden = true;
    const el = root.querySelector(".grow");
    for (const id of ["left", "right"]) {
      const b = document.getElementById(id);
      b.onclick = () => {
        el.classList.add(id);
        b.textContent = "✓ " + id;
        b.setAttribute("disabled", "");
        play(v.audio);
        done.hidden = !el.matches(".left.right");
      };
    }
    done.onclick = practice;
    play(v.audio);
    return;
  }
  const visible = mode === "See" || t.guided;
  panel(
    visible ? "See & catch" : "Listen & catch",
    `${visible ? glyph(i, "big") : ""}<button data-sound="${v.audio}">♫ Listen</button><button id="pause"></button>
 <div class="choices">${t.options.map((j) => `<button lang="ta" aria-label="Catch ${vowels[j].glyph}" data-choice="${j}"><span aria-hidden="true">🦋</span>${vowels[j].glyph}</button>`).join("")}</div>`,
  );
  const pause = document.getElementById("pause");
  function flight() {
    root.classList.toggle("paused", s.settings.paused);
    pause.textContent = s.settings.paused ? "▶ Resume" : "Ⅱ Pause";
    pause.setAttribute("aria-pressed", String(s.settings.paused));
  }
  flight();
  pause.onclick = () => {
    s.settings.paused = !s.settings.paused;
    save();
    flight();
  };
  root
    .querySelectorAll(".choices button")
    .forEach((/** @type {HTMLButtonElement} */ b) => {
      b.onclick = () => {
        if (!b.isConnected || a.feedback !== null) return;
        a.pick = Number(b.dataset.choice);
        record(s, a.pick === i);
        save();
        draw();
      };
    });
  play(v.audio);
}
map();
