import { butterfly, illustrate, installIllustrations } from "./art.js";
import { extras, frog, celebrate, bloom, games, tone, effects } from "./fun.js";
import { reader, correction, mic, questionChoice } from "./reader.js";
import { instructions } from "./prompts.js";
import { firstLine } from "./path.js";
import { focusFor } from "./plans.js";
import { recorder, wordPlay, leaveCard } from "./word-play.js";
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
import { openGames } from "./games.js";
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
import {openProgress} from "./progress.js"
import {installLocalization,setLanguage,t,ui} from "./i18n.js"
import {setup,specialLetter} from "./welcome.js"
import {home,action} from "./home.js"
import { cheers } from "./content.js";
import { begin, record, advance } from "./lesson.js";

const root = document.querySelector("#game");
installIllustrations(root);
const store=openProgress()
const s=store.state
const issue=store.issue()
installLocalization(root,s.settings.language??"bi");
const music = effects(s);
unlock(s);
// Don't save on initial load if there's a recovery issue
// Let the user see the recovery UI first and decide what to do
if(!issue)save();
function save(){
 mute(s.settings.muted)
 document.documentElement.classList.toggle("reduce",!!s.settings.reducedMotion)
 music()
 return store.save()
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
        `<section><span class="art">${frog(s)}🌱</span><h1>Start here?</h1><h2>${gardens[index].title}</h2><p>We’ll save your place in ${gardens[s.active.index].title}.</p><button class="primary" id="switch">Start here →</button><button id="stay">Keep playing</button></section>`,
      );
      play(promptId("Start"));
      document.getElementById("switch").onclick = () => start(index, true);
      document.getElementById("stay").onclick = () => start(s.active.index);
      return;
    }
    s.parked.push(s.active);
    s.active = null;
  }
  begin(s, index);
  if (s.active.feedback !== null) advance(s);
  save();
  preload(
    s.active.tasks.slice(s.active.pos,s.active.pos+3).flatMap((t) => [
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
    '<header><button class="brand" lang="ta" id="home" data-no-i18n>தமிழோடு விளையாடவா</button><button id="sound"></button><button id="side"></button></header>' +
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
    document.dispatchEvent(new CustomEvent("gardenmute"))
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
    (i >= firstLine ? " lineTile" : "") +
    (i < 12 ? " vowel-" + i : "") +
    '" lang="ta" aria-label="Hear ' +
    v.glyph +
    '" data-sound="' +
    v.audio +
    '">' +
    (i >= firstWord && style.includes("mark")
      ? '<span class="wordPic">' + illustrate(v.example.picture) + "</span>"
      : "") +
    '<span class="shape">' +
    v.glyph +
    "</span>" +
    (s.settings.latin && i < firstLine
      ? "<small>" + v.latin + "</small>"
      : "") +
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
  setLanguage(s.settings.language??"bi")
  screen(home(s,gardens[nextGarden(s)],store.issue()))
  extras(s, screen, save, map, glyph);
  document.getElementById("setup").onclick=()=>setup({s,screen,map,save,beginner:()=>start(),practice:practiceLevel})
  document.getElementById("side").textContent = "Explore";
  document.getElementById("side").onclick = explore;
  document.getElementById("continue").onclick = () => start();
  document.getElementById("parents").onclick = () =>
    parents(s, screen, save, map, glyph);
  document.getElementById("games").onclick = () =>
    openGames({ s, screen, save, map }, undefined);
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
              : "Finish Level " + (l - 1) + " to open",
            "level" + l,
          );
          return;
        }
        listGardens(l);
      }),
  );
}
function practiceLevel(level){
 const i=level===1?246:267
 const v=vowels[i]
 screen(`<section class="placement"><h1>${ui("Try this next")}</h1><button data-sound="${v.audio}">${illustrate(v.example.picture)}</button><div lang="ta" class="ask">${v.glyph}</div><button id="practice-next" class="primary">${ui("Next")} →</button></section>`)
 document.getElementById("practice-next").onclick=()=>s.unlocked.includes(level+3)?listGardens(level+3):explore()
 play(v.audio)
}
function listGardens(l) {
  screen(
    "<section><h1>" +
      levels[l - 1] +
      "</h1>" +
      byLevel(l)
        .map(
          (g) =>
            `<button type="button" data-start="${g.index}" class="gardenCard ${blocker(s, g.index) ? "soon" : ""}">${blocker(s, g.index) ? "🔒 " : ""}${s.flowers.includes(g.index) ? "🌼 " : ""}${g.title}<small lang="ta">${focusFor(
              g,
              s,
            )
              .map((i) => '<span class="shape">' + vowels[i].glyph + "</span>")
              .join(
                " · ",
              )}</small><small class="lock-note" role="status"></small></button>`,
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
      grid(12, 18) + `<button id="aytham" class="aytham-entry"><strong lang="ta">ஃ</strong> ${ui("Aytham")}</button>` +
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
  document.getElementById("aytham").onclick=()=>specialLetter(screen)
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
      : (a.focus ?? gardens[a.index].group);
    unlock(s);
    const following = gardens[a.index + 1];
    const more = following && s.unlocked.includes(following.level);
    screen(`<section><progress value="1" max="1" aria-label="Garden complete"></progress><div class="dance">${frog(s,"celebrating")} ${passed ? bloom(s, a.index) : ""}${Array.from({ length: 12 }, (_, n) => `<i style="left:${8 * n}%">🌸</i>`).join("")}</div><h1>${passed ? gardens[a.index].title + " complete!" : "நன்றாகப் பழகினாய்!"}${check ? "<small>" + Number(a.score ?? 0) + " / 20 · Goal 18</small>" : ""}</h1>
 <h2>You practiced</h2>${group.map((i) => (i >= firstWord ? picture(vowels[i].example) : glyph(i) + picture(vowels[i].example, vowels[i].glyph))).join("")}
 <p>⭐ Sticker stop ${passed ? ["🦋", "🐌", "🐝", "🐞", "🐣", "🐢"][gardens[a.index].level - 1] : ""}</p><button id="done">Done</button>${check && !passed ? '<button id="retry">Try a new set</button>' : ""}${more ? '<button class="primary" id="another">Next garden →</button>' : ""}</section>`);
    s.active = null;
    save();
    document.getElementById("done").onclick = map;
    if (!passed)
      document.getElementById("retry").onclick = () => start(checkIndex);
    if (more)
      document.getElementById("another").onclick = () => start(following.index);
    celebrate();
    play(promptId(passed ? "Finish" : "Happy"));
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
  const specialPraise =
    mode === "Feed"
      ? "Yum"
      : i === 7
        ? "Ladder"
        : ["Swap", "Arrange"].includes(mode)
          ? "Found"
          : mode === "Spell"
            ? "Wordwin"
            : i >= firstWord || a.pos % 3 === 0
              ? a.pos % 2
                ? "Bravo"
                : "Happy"
              : null;
  const cheer = specialPraise
    ? { audio: promptId(specialPraise), text: instructions[specialPraise] }
    : cheers[(a.pos + a.index) % cheers.length];
  const prompt =
    mode === "Trace"
      ? i === 9
        ? "Round"
        : "Dot"
      : mode === "Feed" && i >= firstWord
        ? "Hungry"
        : mode === "Retell" && !t.order
          ? "First"
          : (mode === "Mix" || mode === "Listen") && t.guided
            ? "See"
            : mode;
  const expected =
    mode === "Spell" && a.feedback === false
      ? (t.expected ??
        vowels.findIndex((x) => x.glyph === word.tiles[t.placed.length]))
      : i;
  const question = mode === "Fish" || mode === "Water";
  const fix =
    question && a.feedback === false
      ? {
          html: questionChoice(t, i).html,
          audio: [questionChoice(t, i).audio],
        }
      : a.feedback === false && ["Arrange", "Swap"].includes(mode)
        ? correction(t)
        : null;
  const panel = (title, html) => {
    screen(
      `<section class="lesson"><small>${mode === "Page" ? "Story" : mode === "Line" ? "Meet" : mode === "Arrange" || mode === "Swap" ? "Build" : stage}</small><div class="progress-track"><progress aria-label="Garden progress" value="${a.pos}" max="${a.tasks.length}"></progress></div><div class="coach${a.feedback && mode === "Feed" ? " meal" : ""}"><button id="prompt" aria-label="Muthu · Replay instructions" data-sound="${promptId(a.feedback === null ? prompt : a.feedback ? "Happy" : "Together")}">${frog(s,a.feedback===true?"celebrating":a.feedback===false?"encouraging":t.guided?"helping":meet?"listening":mode==="Puzzle"?"thinking":"curious")}</button><h1${a.feedback !== null ? ' lang="ta"' : ""}>${title}</h1>${a.pos === Math.floor(a.tasks.length / 2) ? '<span class="visitor">' + illustrate(["cat", "goat", "fish"][a.index % 3]) + "</span>" : ""}</div>${html}</section>`,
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
      a.feedback
        ? mode === "Feed"
          ? "என்ன சுவை!"
          : i >= firstWord
            ? "நன்று!"
            : "கண்டுபிடித்துவிட்டாயே!"
        : "சேர்ந்து முயல்வோம்",
      `<div role="status" class="${a.feedback ? "" : "wobble"}">${expected >= firstWord ? picture(v.example) : glyph(expected, "big " + animation(expected)) + (i >= firstWord || a.feedback ? picture(v.example, vowels[expected].glyph) : "")}${mode === "Sort" ? badge(i) : mode === "Pond" ? (vowels[i]["kind"] === "kuril" ? "💧 குறில் •" : "🌊 நெடில் ••") : ""}
 ${a.feedback ? `<button lang="ta" data-sound="${cheer.audio}">${cheer.text}</button>` : fix ? fix.html : mode === "Sort" ? "<p lang='ta'>இந்த இனத்தின் பெயரைக் கேள்</p>" : "<p lang='ta'>இதைக் கேள்</p><div lang='ta'>ஒப்பிட்டுப் பார் " + glyph(a.pick) + "</div>" + contrast(i, a.pick, glyph)}</div>${next(!a.feedback ? "மீண்டும் முயல்வோம்" : a.pos + 1 === a.tasks.length ? "Finish" : "Next")}`,
    );
    document.getElementById("next").onclick = onward;
    if (!a.feedback) outline(expected, a.pick);
    else if (!s.settings.muted) tone(880, 0.28);
    if (fix) {
      play(promptId("Together"), ...fix.audio, v.audio);
      return;
    }
    if (expected !== i) {
      play(
        promptId("Missing"),
        vowels[a.pick].audio,
        vowels[expected].audio,
        v.audio,
      );
      return;
    }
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
        ? [
            v.audio,
            ...(i < firstWord && i !== 7 && word ? [word.audio] : []),
            cheer.audio,
          ]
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
      `${glyph(i, "big " + animation(i))}${picture(word, v.glyph)}${meetDetails(i, glyph)}<p>Listen, then say it aloud.</p>${mic}${next("I said it")}`,
    );
    recorder();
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
  if (
    games(t, panel, next, practice, answer, s.settings.muted) ||
    reader(t, panel, next, practice, answer, save, s.settings.muted)
  )
    return;
  if (wordPlay(t, panel, glyph, next, practice, answer, save, s.settings.muted))
    return;
  if (special(t, panel, glyph, next, practice, answer, s.settings.muted))
    return;
  if (mode === "Build") {
    panel(
      "Grow the letter",
      glyph(i, "big grow") +
        '<p>Tap ① then ②</p><button id="left" class="seed" aria-label="First seed">①</button><button id="right" class="seed" aria-label="Second seed">②</button>',
    );
    const el = root.querySelector(".grow");
    function showFirst() {
      const first = document.getElementById("left");
      el.classList.add("left");
      first.textContent = "🌱";
      first.setAttribute("disabled", "");
    }
    if (t.firstSeed) showFirst();
    for (const id of ["left", "right"]) {
      const b = document.getElementById(id);
      b.onclick = () => {
        if (!b.isConnected) return;
        if (id === "right" && !t.firstSeed) {
          play(promptId("Seed"));
          b.classList.add("wobble");
          return;
        }
        if (id === "right") {
          delete t.firstSeed;
          return practice();
        }
        t.firstSeed = true;
        showFirst();
        save();
        play(v.audio);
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
 <div class="choices">${(t.guided ? t.options.filter((j) => j === i || j === t.options.find((x) => x !== i)) : t.options).map((j) => `<button lang="ta" aria-label="Catch ${vowels[j].glyph}" data-choice="${j}">${butterfly}<span class="shape ${j < 12 ? "vowel-" + j : ""}">${vowels[j].glyph}</span></button>`).join("")}</div>`,
  );
  const pause = document.getElementById("pause");
  function flight() {
    stop();
    root.querySelector(".choices").toggleAttribute("hidden", s.settings.paused);
    root
      .querySelectorAll("section [data-sound]")
      .forEach((b) => b.toggleAttribute("disabled", s.settings.paused));
    if (!s.settings.paused) play(promptId(visible ? "See" : mode), v.audio);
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
// Show recovery UI if needed before showing the main map
if(issue){
  const confirmRecover=()=>{
    save()
    map()
  }
  const confirmStartFresh=()=>{
    store.replace(s)
    save()
    map()
  }
  screen(`<section><h1>${issue==="corrupt"?"Corrupted save":"Save unavailable"}</h1>
<p>${issue==="corrupt"?"We recovered your last safe checkpoint. You can continue from there or start fresh.":issue==="changed"?"Another device modified your progress. You can recover the last version or start fresh.":"This browser cannot save your progress. Keep this page open and export a copy in Parents."}</p>
${issue!=="unavailable"?`<button class="primary" id="recover">Recover last checkpoint</button><button id="fresh">Start fresh</button>`:``}
</section>`)
if(issue!=="unavailable"){
  document.getElementById("recover").onclick=confirmRecover
  document.getElementById("fresh").onclick=confirmStartFresh
}else{
  map()
}
}else{
  map()
}
