import { wordPlay, leaveCard } from "./word-play.js";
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
  firstWord,
  checkIndex,
  gardens,
  levels,
  byLevel,
  unlock,
  blocker,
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
function start(index = nextGarden(s), confirmed = false) {
  stop();
  if (blocker(s, index)) {
    map();
    return;
  }
  if (s.active && s.active.index !== index) {
    if (
      !confirmed &&
      !blocker(s, s.active.index) &&
      (s.active.pos > 0 ||
        s.active.feedback !== null ||
        s.active.tasks[0]?.placed?.length)
    ) {
      screen(
        `<section><h1>Start here?</h1><h2>${gardens[index].title}</h2><p>We’ll save your place in ${gardens[s.active.index].title}.</p><button class="primary" id="switch">Start here →</button><button id="stay">Keep playing</button></section>`,
      );
      document.getElementById("switch").onclick = () => start(index, true);
      document.getElementById("stay").onclick = () => start(s.active.index);
      return;
    }
    s.parked.push(s.active);
    s.active = null;
  }
  begin(s, index);
  save();
  preload(
    s.active.tasks.flatMap((t) => [
      ...t.options.map((i) => vowels[i].audio),
      vowels[t.i].example?.audio,
      t.word,
      ...(t.tiles ?? []).map((i) => vowels[i].audio),
      promptId(t.mode),
      ...(t.samples ?? []).map((i) => vowels[i].audio),
    ]),
  );
  draw();
}
function screen(text) {
  stop();
  leaveCard();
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
    if (s.active && root.querySelector(".lesson")) draw();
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
  if (i >= firstWord)
    style = style
      .replace("big", "vocab")
      .replace("attach", "")
      .replace("before", "")
      .replace("wrap", "");
  return (
    '<button class="' +
    style +
    (i < 12 ? " vowel-" + i : "") +
    '" lang="ta" aria-label="Hear ' +
    v.glyph +
    '" data-sound="' +
    v.audio +
    '">' +
    (i >= firstWord && style.includes("mark")
      ? '<span class="wordPic">' + v.example.picture + "</span>"
      : "") +
    '<span class="shape">' +
    v.glyph +
    "</span>" +
    (s.settings.latin ? "<small>" + v.latin + "</small>" : "") +
    (style.includes("mark") ? mark(v) : "") +
    "</button>"
  );
}
function mark(v) {
  const status = s.itemState[v.audio]?.status ?? "new";
  return (
    '<span lang="en" class="state ' +
    (status === "mastered" ? "earned" : "") +
    '">' +
    ({
      mastered: "✓ Mastered",
      learning: "◒ Learning",
      seen: "◇ Seen",
      new: "○ New",
    }[status] ?? "○ New") +
    "</span>"
  );
}
function locked(button, message, voice) {
  const note = button.querySelector(".lock-note");
  note.textContent = "🌱 " + message;
  button.classList.remove("wobble");
  void button.offsetWidth;
  button.classList.add("wobble");
  play(promptId(voice));
}
function map() {
  stop();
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
     return `<button class="level ${open ? "active" : "soon"}" data-level="${j + 1}"><span>${["🌱", "🌿", "🌷", "🍎", "🦋", "📖"][j]}</span><b>${j + 1}. ${name}<small>${list.filter((x) => s.flowers.includes(x.index)).length} of ${list.length} gardens complete</small><small class="lock-note" role="status">${open ? "" : j === 3 ? "Finish 4 combining gardens" : j < 3 ? "Finish Level " + j : "Coming soon"}</small></b></button>`;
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
          locked(
            b,
            l === 4
              ? "Finish 4 Level 3 gardens to open"
              : l < 4
                ? "Finish Level " + (l - 1) + " to open"
                : "Coming soon!",
            l <= 4 ? "level" + l : "soon",
          );
          return;
        }
        listGardens(l);
      }),
  );
}
function listGardens(l) {
  screen(
    "<section><h1>" +
      levels[l - 1] +
      "</h1>" +
      byLevel(l)
        .map(
          (g) =>
            `<button type="button" data-start="${g.index}">${s.flowers.includes(g.index) ? "🌼 " : ""}${g.title}<small class="lock-note" role="status"></small></button>`,
        )
        .join("") +
      "</section>",
  );
  root.querySelectorAll("[data-start]").forEach(
    (/** @type {HTMLButtonElement} */ b) =>
      (b.onclick = () => {
        const j = +b.dataset.start;
        const earlier = blocker(s, j);
        if (earlier && earlier !== "level") {
          const number = byLevel(l).indexOf(earlier) + 1;
          locked(b, "First finish " + earlier.title, "garden" + number);
          return;
        }
        start(j);
      }),
  );
}
function explore() {
  const grid = (from, n) =>
    '<div class="grid">' +
    Array.from({ length: n }, (_, j) => glyph(j + from, "tile mark")).join("") +
    "</div>";
  screen(
    '<section><h1>Explore</h1><div class="jump"><button data-jump="uyir">Uyir</button><button data-jump="mei">Mei</button><button data-jump="joined">Uyirmei</button><button data-jump="vocabulary">Words</button></div><h2 id="uyir">Uyir</h2>' +
      grid(0, 12) +
      '<h2 id="mei">Mei</h2>' +
      grid(12, 18) +
      '<h2 id="joined">Uyirmei</h2>' +
      Array.from(
        { length: 18 },
        (_, r) =>
          '<details class="row"><summary lang="ta">' +
          vowels[30 + r * 12].glyph +
          " · " +
          vowels[31 + r * 12].glyph +
          "</summary>" +
          grid(30 + r * 12, 12) +
          "</details>",
      ).join("") +
      '<h2 id="vocabulary">Words</h2>' +
      byLevel(4)
        .map(
          (g) =>
            "<h3>" +
            g.title +
            '</h3><div class="wordgrid">' +
            g.group.map((i) => glyph(i, "tile mark")).join("") +
            "</div>",
        )
        .join("") +
      "</section>",
  );
  root
    .querySelectorAll("[data-jump]")
    .forEach(
      (/** @type {HTMLButtonElement} */ b) =>
        (b.onclick = () =>
          document.getElementById(b.dataset.jump).scrollIntoView()),
    );
}
function listen() {
  playlists(screen, glyph, () => s.settings.muted);
}
function onward() {
  stop();
  advance(s);
  save();
  draw();
}
function draw() {
  const a = s.active,
    t = a.tasks[a.pos];
  if (!t) {
    const check = a.index === checkIndex,
      passed = !check || a.score >= 18;
    const group = check
      ? [...new Set(a.tasks.map((t) => t.i))]
      : gardens[a.index].group;
    unlock(s);
    const following = gardens[a.index + 1];
    const more = following && s.unlocked.includes(following.level);
    screen(`<section><progress value="1" max="1" aria-label="Garden complete"></progress><span class="art">${passed ? "🌼" : "🐸"}</span><h1>${passed ? gardens[a.index].title + " complete!" : "Nice practice!"}${check ? "<small>" + Number(a.score ?? 0) + " / 20 · Goal 18</small>" : ""}</h1>
 <p>${"🌼".repeat(s.flowers.length)}</p><h2>You practiced</h2>${group.map((i) => glyph(i)).join("")}
 <p>Time for a break.</p>${check && !passed ? '<button id="retry">Try a new set</button>' : ""}${more ? '<button class="primary" id="another">Next garden →</button>' : ""}<button id="done">Home</button></section>`);
    s.active = null;
    save();
    document.getElementById("done").onclick = map;
    if (!passed)
      document.getElementById("retry").onclick = () => start(checkIndex);
    if (more)
      document.getElementById("another").onclick = () => start(following.index);
    play(promptId("Finish"));
    return;
  }
  const { mode, i } = t,
    v = vowels[i],
    word = v.example,
    meet = mode === "Meet" || mode === "Word";
  const stage = ["Silent", "Review", "Decode"].includes(mode)
    ? "Mix"
    : mode === "Spell"
      ? "Build"
      : mode === "Say"
        ? "Meet"
        : ["Pulli", "Read", "Chant", "Patterns", "Compare"].includes(mode)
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
      `<section class="lesson"><small>${stage}</small><div class="progress-track"><progress aria-label="Garden progress" value="${a.pos}" max="${a.tasks.length}"></progress></div><h1>${title}</h1>${a.feedback === null ? '<button id="prompt" aria-label="Replay instructions" data-sound="' + promptId(mode) + '">🗣️</button>' : ""}${html}</section>`,
    );
  };
  const next = (title) =>
    '<button class="primary" id="next">' + title + " →</button>";
  function practice() {
    stop();
    record(s, true);
    save();
    draw();
  }
  if (a.feedback !== null) {
    panel(
      a.feedback ? "You caught it!" : "Let’s try it together",
      `<div role="status" class="${a.feedback ? "" : "wobble"}">${glyph(i, "big " + animation(i))}${i >= firstWord ? picture(v.example) : ""}${mode === "Sort" ? badge(i) : ""}
 ${a.feedback ? `<button lang="ta" data-sound="${cheer.audio}">${cheer.text}</button>` : mode === "Sort" ? "<p>Listen to this family</p>" : "<p>Listen for this one</p><div>Compare with " + glyph(a.pick) + "</div>" + contrast(i, a.pick, glyph)}</div>${next(a.pos + 1 === a.tasks.length ? "Finish" : "Next")}`,
    );
    document.getElementById("next").onclick = onward;
    if (!a.feedback) outline(i, a.pick);
    if (mode === "Silent" && a.feedback) return;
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
    stop();
    a.pick = pick;
    a.pickedFamily = pickedFamily;
    record(s, mode === "Sort" ? pickedFamily === family(i) : pick === i);
    save();
    draw();
  }
  if (wordPlay(t, panel, glyph, next, practice, answer, save, s.settings.muted))
    return;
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
  const visible =
    mode === "See" || t.guided || (s.settings.muted && mode !== "Decode");
  panel(
    visible ? "See & catch" : "Listen & catch",
    `${mode === "Decode" && s.settings.muted && !t.guided ? glyph(12 + Math.floor((i - 30) / 12)) + " + " + glyph((i - 30) % 12) : visible ? glyph(i, "big") : ""}<button data-sound="${v.audio}">♫ Listen</button><div class="pause-control"><button id="pause"></button></div>
 <div class="choices">${t.options.map((j) => `<button lang="ta" aria-label="Catch ${vowels[j].glyph}" data-choice="${j}"><span aria-hidden="true">🦋</span><span class="shape ${j < 12 ? "vowel-" + j : ""}">${vowels[j].glyph}</span></button>`).join("")}</div>`,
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
