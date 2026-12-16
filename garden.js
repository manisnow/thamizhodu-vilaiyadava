import {
  special,
  meetDetails,
  badge,
  outline,
  contrast,
  picture,
  animation,
  playlists,
} from "./activities.js";
import { reading, family } from "./course.js";
import { play, stop, preload, mute, sequence } from "./sound.js";
import { promptId } from "./prompts.js";
import { parents } from "./parents.js";
import {
  items as vowels,
  gardens,
  levels,
  byLevel,
  unlock,
  nextGarden,
} from "./path.js";
import { migrate } from "./lesson.js";
import { cheers } from "./content.js";
import { fresh, begin, record, advance, key } from "./lesson.js";

const root = document.querySelector("#game");
const s = load();
unlock(s);
save();
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return migrate(data);
  } catch {}
  return fresh();
}
function save() {
  mute(s.settings.muted);
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    console.warn("Progress storage unavailable");
  }
}
function start(index = nextGarden(s)) {
  if (s.active && s.active.index !== index) {
    if (!confirm("Leave the current garden and start another?")) return;
    s.active = null;
  }
  begin(s, index);
  save();
  preload(
    s.active.tasks.flatMap((t) => [
      ...t.options.map((i) => vowels[i].audio),
      vowels[t.i].example?.audio,
      t.word,
      promptId(t.mode),
      ...(t.samples ?? []).map((i) => vowels[i].audio),
    ]),
  );
  draw();
}
function screen(text) {
  stop();
  root.innerHTML =
    '<header><button class="brand" id="home">🌱 Tamil World</button><button id="sound"></button><button id="side"></button></header>' +
    text;
  document.getElementById("home").onclick = map;
  const sound = document.getElementById("sound");
  function label() {
    sound.textContent = s.settings.muted ? "🔇" : "🔊";
    sound.setAttribute(
      "aria-label",
      s.settings.muted ? "Turn sound on" : "Mute",
    );
  }
  label();
  sound.onclick = () => {
    s.settings.muted = !s.settings.muted;
    save();
    label();
    if (root.querySelector("progress")) draw();
  };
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
    '<span class="shape" data-text="' +
    v.glyph +
    '">' +
    v.glyph +
    "</span>" +
    (s.settings.latin ? "<small>" + v.latin + "</small>" : "") +
    (style.includes("mark")
      ? "<small>" +
        ({ mastered: "✓", learning: "◒" }[s.itemState[v.audio]?.status] ??
          "○") +
        "</small>"
      : "") +
    "</button>"
  );
}
function map() {
  preload();
  s.settings.paused = false;
  const now = new Date(),
    week = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - ((now.getDay() + 6) % 7),
    );
  const days = s.days.filter((d) => new Date(d) >= week).length;
  const current = gardens[nextGarden(s)];
  screen(`<section class="hero"><div><small>LEVEL ${current.level} · ${current.title}</small><h1>Letter Garden</h1><p>${days} ${days === 1 ? "day" : "days"} this week · 🌼 ${s.flowers.length}</p></div><span class="frog">🐸</span>
 <button class="primary" id="continue">Continue →</button></section>
 <button id="listen">♫ Listen only</button><button id="parents">⚙ Parents</button><h2>Your path</h2>
 <div class="path">${levels
   .map((name, j) => {
     const open = s.unlocked.includes(j + 1),
       list = byLevel(j + 1);
     return `<button class="level ${open ? "active" : "soon"}" data-level="${j + 1}"><span>${["🌱", "🌿", "🌷", "🍎", "🦋", "📖"][j]}</span><b>${j + 1}. ${name}<small>${open ? (j === 3 ? "Preview" : list.filter((x) => s.flowers.includes(x.index)).length + " of " + list.length + " gardens complete") : j < 3 ? "Finish Level " + j : "Coming soon"}</small></b></button>`;
   })
   .join("")}</div>`);
  document.getElementById("side").textContent = "Explore";
  document.getElementById("side").onclick = explore;
  document.getElementById("continue").onclick = () => start();
  document.getElementById("parents").onclick = () =>
    parents(s, screen, save, map, glyph);
  document.getElementById("listen").onclick = listen;
  root.querySelectorAll("[data-level]").forEach(
    (/** @type {HTMLButtonElement} */ b) =>
      (b.onclick = () => {
        const l = +b.dataset.level;
        if (!s.unlocked.includes(l)) {
          b.classList.remove("wobble");
          void b.offsetWidth;
          b.classList.add("wobble");
          b.querySelector("small").textContent =
            l < 4
              ? "🌱 Finish Level " + (l - 1) + " to open"
              : "🌱 Coming soon!";
          return;
        }
        listGardens(l);
      }),
  );
}
function listGardens(l) {
  if (l === 4) {
    screen(
      "<section><h1>Word preview</h1>" +
        reading
          .slice(1)
          .filter((_, j) => s.flowers.includes(byLevel(3)[j + 1].index))
          .map(picture)
          .join("") +
        "<p>More words coming soon!</p></section>",
    );
    return;
  }
  screen(
    "<section><h1>" +
      levels[l - 1] +
      "</h1>" +
      byLevel(l)
        .map(
          (g) =>
            `<button data-start="${g.index}">${s.flowers.includes(g.index) ? "🌼 " : ""}${g.title}</button>`,
        )
        .join("") +
      "</section>",
  );
  root.querySelectorAll("[data-start]").forEach(
    (/** @type {HTMLButtonElement} */ b) =>
      (b.onclick = () => {
        const j = +b.dataset.start;
        const earlier = byLevel(l).find(
          (g) => g.index < j && !s.flowers.includes(g.index),
        );
        if (earlier && !s.overrides.includes(l)) {
          b.textContent = "First finish " + earlier.title;
          return;
        }
        start(j);
      }),
  );
}
function explore() {
  screen(
    "<section><h1>Explore</h1><p>✓ Mastered · ◒ Learning · ○ New</p>" +
      vowels
        .slice(0, 12)
        .map((_, i) => glyph(i, "tile mark"))
        .join("") +
      "<h2>Mei</h2>" +
      vowels
        .slice(12, 30)
        .map((_, i) => glyph(i + 12, "tile mark"))
        .join("") +
      "</section>",
  );
}
function listen() {
  playlists(screen, glyph, () => s.settings.muted);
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
    const group = gardens[a.index].group;
    unlock(s);
    const following = gardens[a.index + 1];
    const more = following && s.unlocked.includes(following.level);
    screen(`<section><span class="art">🌼</span><h1>${gardens[a.index].title} complete!</h1>
 <p>${"🌼".repeat(s.flowers.length)}</p><h2>You practiced</h2>${group.map((i) => glyph(i)).join("")}
 <p>Time for a break.</p>${more ? '<button class="primary" id="another">Next garden →</button>' : ""}<button id="done">Home</button></section>`);
    s.active = null;
    save();
    document.getElementById("done").onclick = map;
    if (more)
      document.getElementById("another").onclick = () => start(following.index);
    play(promptId("Finish"));
    return;
  }
  const { mode, i } = t,
    v = vowels[i],
    word = v.example,
    meet = mode === "Meet" || mode === "Word";
  const stage = ["Pulli", "Read", "Chant", "Patterns", "Compare"].includes(mode)
    ? "Meet"
    : ["Combine", "Puzzle", "Inside"].includes(mode)
      ? "Build"
      : mode === "Sort"
        ? "Mix"
        : meet
          ? "Meet"
          : mode === "Mix"
            ? "Mix"
            : mode === "Build"
              ? "Build"
              : "Choose";
  const cheer = cheers[(a.pos + a.index) % cheers.length];
  const panel = (title, html) => {
    screen(
      `<section class="lesson"><small>${stage}</small><progress value="${a.pos + 1}" max="${a.tasks.length}"></progress><h1>${title}</h1><button id="prompt" aria-label="Replay instructions" data-sound="${promptId(mode)}">🗣️</button>${html}</section>`,
    );
  };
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
      `<div role="status" class="${a.feedback ? "" : "wobble"}">${glyph(i, "big " + animation(i))}${mode === "Sort" ? badge(i) : ""}
 ${a.feedback ? `<button lang="ta" data-sound="${cheer.audio}">${cheer.text}</button>` : mode === "Sort" ? "<p>Listen to this family</p>" : "<p>Listen for this one</p><div>Compare with " + glyph(a.pick) + "</div>" + contrast(i, a.pick, glyph)}</div>${next(a.pos + 1 === a.tasks.length ? "Finish" : "Next")}`,
    );
    document.getElementById("next").onclick = onward;
    if (!a.feedback) outline(i, a.pick);
    if (mode === "Sort") {
      play(
        ...(a.feedback
          ? [v.audio, "family/" + family(i), cheer.audio]
          : ["family/" + a.pickedFamily, "family/" + family(i), v.audio]),
      );
      return;
    }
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
      `${glyph(i, "big " + animation(i))}${picture(word)}${meetDetails(i, glyph)}<p>Listen, then say it aloud.</p>${next("I said it")}`,
    );
    play(
      promptId(mode),
      ...(mode === "Meet"
        ? [v.audio, word?.audio].filter(Boolean)
        : [word.audio]),
    );
    document.getElementById("next").onclick = practice;
    return;
  }
  function answer(pick, pickedFamily = undefined) {
    if (a.feedback !== null || s.settings.paused) return;
    a.pick = pick;
    a.pickedFamily = pickedFamily;
    record(s, mode === "Sort" ? pickedFamily === family(i) : pick === i);
    save();
    draw();
  }
  if (special(t, panel, glyph, next, practice, answer, s.settings.muted))
    return;
  if (mode === "Build") {
    panel(
      "Grow the letter",
      glyph(i, "big grow") +
        '<p>Tap both seeds</p><button id="left" class="seed" aria-label="First seed"></button><button id="right" class="seed" aria-label="Second seed"></button>',
    );
    const el = root.querySelector(".grow");
    for (const id of ["left", "right"]) {
      const b = document.getElementById(id);
      b.onclick = () => {
        el.classList.add(id);
        b.textContent = "🌱";
        b.setAttribute("disabled", "");
        play(v.audio);
        if (el.matches(".left.right")) practice();
      };
    }
    play(promptId(mode), v.audio);
    return;
  }
  const visible = mode === "See" || t.guided || s.settings.muted;
  panel(
    visible ? "See & catch" : "Listen & catch",
    `${visible ? glyph(i, "big") : ""}<button data-sound="${v.audio}">♫ Listen</button><button id="pause"></button>
 <div class="choices">${t.options.map((j) => `<button lang="ta" aria-label="Catch ${vowels[j].glyph}" data-choice="${j}"><span aria-hidden="true">🦋</span>${vowels[j].glyph}</button>`).join("")}</div>`,
  );
  const pause = document.getElementById("pause");
  function flight() {
    stop();
    root.querySelector(".choices").toggleAttribute("hidden", s.settings.paused);
    root
      .querySelectorAll("section [data-sound]")
      .forEach((b) => b.toggleAttribute("disabled", s.settings.paused));
    if (!s.settings.paused) play(promptId(mode), v.audio);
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
        answer(Number(b.dataset.choice));
      };
    });
}
map();
