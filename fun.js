import {expression} from "./story-art.js";
import { butterfly, illustrate } from "./art.js";
import { items, gardens, firstWord, byLevel } from "./path.js";
import { play, stop } from "./sound.js";
import { promptId } from "./prompts.js";
import { readPage, scene } from "./reader.js";
import { priority, record } from "./lesson.js";
const el = (id) => document.getElementById(id);
export const hats = ["", "👑", "🎩", "🌺", "🧢"];
export const frog = (s,mood="happy") =>
  `<span class="muthu"><i>${hats[Number(s.hat)] ?? ""}</i>${expression(mood)}</span>`;
const flowers = ["🌼", "🌸", "🌷", "🌻", "🌺", "🪷"];
export const bloom = (s, j) =>
  flowers[Number(s.pond[j]?.color)] ?? flowers[gardens[j].level - 1];
let ctx,
  music,
  notes = new Set();
export function tone(freq = 660, duration = 0.09) {
  if (!ctx || document.hidden || el("sound")?.textContent.includes("🔇"))
    return;
  const a = ctx.createOscillator(),
    g = ctx.createGain();
  a.frequency.value = freq;
  g.gain.value = 0.035;
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
  a.connect(g).connect(ctx.destination);
  a.start();
  a.stop(ctx.currentTime + duration);
  notes.add(a);
  a.onended = () => notes.delete(a);
}
export function effects(s) {
  let j = 0;
  document.addEventListener(
    "click",
    (e) => {
      if (s.settings.muted || !window.AudioContext) return;
      ctx ??= new AudioContext();
      if (
        !s.settings.paused &&
        !document.querySelector("#record") &&
        !["sound", "pause", "home", "side"].includes(e.target["id"])
      )
        tone(430);
    },
    true,
  );
  function quiet() {
    for (const n of notes) n.stop();
    clearInterval(music);
    music = null;
  }
  document.addEventListener("visibilitychange", quiet);
  window.addEventListener("pagehide", quiet);
  return () => {
    if (s.settings.muted || s.settings.paused || !s.settings.music) {
      quiet();
      return;
    }
    music ??= setInterval(() => {
      if (!el("record"))
        tone([262, 330, 392, 330, 294, 349, 330, 294][j++ % 8], 1.2);
    }, 1050);
  };
}
export function celebrate() {
  const host = document.querySelector(".dance");
  [523, 659, 784, 1047].forEach((n, k) =>
    setTimeout(() => {
      if (host?.isConnected && !el("sound").textContent.includes("🔇"))
        tone(n, 0.34);
    }, k * 125),
  );
}
export function games(t, panel, next, practice, answer, muted) {
  const { i, mode, options } = t,
    v = items[i],
    cue = promptId(mode);
  if (mode === "Trace") {
    panel(
      i === 9 ? "Trace ஒ" : "Trace க, then add the dot",
      `<p lang="ta">${i === 9 ? "ஒ" : "க → க்"}</p><canvas id="ink" width="264" height="224" aria-label="Trace ${v.glyph}"></canvas><div><button id="clear" aria-label="Clear tracing">↺</button></div>` +
        next("Next"),
    );
    const c = /** @type {HTMLCanvasElement} */ (el("ink")),
      p = c.getContext("2d");
    const reset = () => {
      p.clearRect(0, 0, 264, 224);
      p.fillStyle = "#bdcfc7";
      p.font = '600 164px "Noto Sans Tamil"';
      p.textAlign = "center";
      if (i === 9) {
        p.font = '600 132px "Noto Sans Tamil"';
        p.fillText("ஒ", 132, 158);
        p.strokeStyle = "#157352";
        p.lineWidth = 2;
        p.setLineDash([3, 5]);
        p.stroke(
          new Path2D(
            "M75 120 C89 104 112 111 111 128 C111 150 74 150 74 123 C74 75 190 75 189 124 C189 151 146 154 156 115 C124 126 126 168 166 168 H185 M155 167 C136 210 83 200 104 159",
          ),
        );
        p.setLineDash([]);
        p.lineWidth = 10;
        p.lineCap = "round";
        p.fillStyle = "#10483c";
        p.font = "bold 17px sans-serif";
        p.fillText("① →", 51, 118);
        p.fillText("② ↓", 170, 193);
        return;
      }
      p.fillText("க்", 132, 196);
      p.strokeStyle = "#157352";
      p.lineWidth = 10;
      p.lineCap = "round";
      // Number the starting points on the book form. The dot always comes last.
      p.fillStyle = "#10483c";
      p.font = "bold 18px sans-serif";
      p.fillText("① →", 110, 105);
      p.fillText("② ↓", 68, 133);
      p.fillText("③", 162, 80);
      p.lineWidth = 2;
      p.setLineDash([3, 5]);
      p.stroke(
        new Path2D(
          "M84 112 H180 M94 113 V148 M139 113 V165 Q139 190 109 190 C66 190 67 147 109 147 H160 C200 147 199 198 153 189",
        ),
      );
      p.setLineDash([]);
      p.lineWidth = 10;
    };
    document.fonts.load('600 164px "Noto Sans Tamil"', "க்").then(reset);
    let praised = false;
    c.onpointerup = () => {
      if (praised || !c.isConnected) return;
      praised = true;
      el("next").textContent = "⭐ Next →";
      play(promptId("Happy"));
    };
    c.onpointerdown = (e) => {
      c.setPointerCapture(e.pointerId);
      p.beginPath();
      p.moveTo(e.offsetX, e.offsetY);
      p.lineTo(e.offsetX + 0.1, e.offsetY);
      p.stroke();
    };
    c.onpointermove = (e) => {
      if (c.hasPointerCapture(e.pointerId)) {
        p.lineTo(e.offsetX, e.offsetY);
        p.stroke();
      }
    };
    el("clear").onclick = reset;
    el("next").onclick = practice;
    play(promptId(i === 9 ? "Round" : "Dot"), v.audio);
    return true;
  }
  const titles = {
    Feed: "Feed Muthu",
    Pond: "Short or long?",
    Memory: "Remember the pair",
    Odd: "Which is different?",
    Scene: "Search the flowers",
  };
  if (!titles[mode]) return false;
  const other = options.find((n) => n !== i);
  const choice = (n, label) =>
    `<button class="tile ${i >= firstWord ? "vocab" : ""}" data-game="${n}" lang="ta">${label}</button>`;
  const long = [1, 3, 5, 7, 8, 10, 11].includes(i);
  const show = () => {
    let cards = options.map((n) =>
      choice(n, (mode === "Scene" ? "🌺<br>" : "") + items[n].glyph),
    );
    if (mode === "Memory" && !t.guided)
      cards = options.map((n, j) => choice(n, "🪷 " + (j + 1)));
    if (mode === "Pond")
      cards = ["💧 குறில் •", "🌊 நெடில் ••"].map((x, k) =>
        choice(k === Number(long) ? i : other, x),
      );
    if (mode === "Odd") {
      cards = Array(4).fill(choice(other, items[other].glyph));
      cards[options.indexOf(i)] = choice(i, v.glyph);
    }
    panel(
      titles[mode],
      (mode === "Memory"
        ? '<h2 lang="ta">🪷 ' + v.glyph + "</h2>"
        : mode === "Odd" && !t.guided
          ? ""
          : `<button data-sound="${v.audio}" lang="ta">${mode === "Feed" && !muted && !t.guided ? "♫" : v.glyph}</button>`) +
        (mode === "Pond" && t.guided ? (long ? "•• நெடில்" : "• குறில்") : "") +
        `<div class="${mode === "Scene" ? "meadow" : ""}">${cards.join("")}</div>`,
    );
    document
      .querySelectorAll("[data-game]")
      .forEach(
        (/** @type {HTMLButtonElement} */ b) =>
          (b.onclick = () => answer(+b.dataset.game)),
      );
  };
  if (mode === "Memory") {
    panel(
      titles[mode],
      `<h2 lang="ta">🪷 ${v.glyph}</h2><div lang="ta">${options.map((n) => '<span class="memory">' + items[n].glyph + "</span>").join("")}</div><button id="hide">Hide & find</button>`,
    );
    el("hide").onclick = () => {
      stop();
      show();
    };
  } else show();
  play(
    ...(mode === "Feed"
      ? [promptId(i >= firstWord ? "Hungry" : "Feed"), v.audio]
      : i >= firstWord
        ? [v.audio]
        : [cue, ...(mode === "Odd" ? [] : [v.audio])]),
  );
  return true;
}
export function extras(s, screen, save, map, glyph) {
  function pond(selected = -1) {
    const used = new Set(s.flowers.map((n) => s.pond[n]?.position));
    const positions = s.flowers.map((n) => {
      if (s.pond[n]?.position != null) return s.pond[n].position;
      let j = 0;
      while (used.has(j)) j++;
      used.add(j);
      s.pond[n] = { ...s.pond[n], position: j };
      return j;
    });
    save();
    const visitors = byLevel(4)[2];
    screen(
      `<section><h1>Muthu’s pond</h1><div class="meadow">${frog(s)}${s.flowers.includes(visitors.index) ? visitors.group.map((n) => `<button class="pondAnimal" aria-label="${items[n].glyph}" data-sound="${items[n].audio}">${illustrate(items[n].example.picture)}</button>`).join("") : ""}<div class="pond">${Array.from(
        {
          length: Math.max(
            8,
            ...positions.map((x) => x + 1),
            s.flowers.length + 2,
          ),
        },
        (_, k) => {
          const j = s.flowers[positions.indexOf(k)];
          return `<button data-bed="${k}" aria-pressed="${selected === j}" aria-label="${j === undefined ? "Plant here" : gardens[j].title}">${j === undefined ? "·" : bloom(s, j)}</button>`;
        },
      ).join(
        "",
      )}</div></div><p>${selected < 0 ? "Pick a flower to move or recolour. Finish a garden to grow one." : "Choose a spot or a flower."}</p>${selected < 0 ? "" : flowers.map((x, k) => `<button data-color="${k}">${x}</button>`).join("")}<h2>Stickers</h2><div>${s.flowers.map((n) => '<button data-sound="' + (items[gardens[n].group[0]]?.audio ?? "instructions/bravo") + '" aria-label="' + gardens[n].title + '">' + ["🦋", "🐌", "🐝", "🐞", "🐣", "🐢"][gardens[n].level - 1] + "</button>").join("")}</div><h2>Dress Muthu</h2>${hats.map((h, k) => `<button data-hat="${k}"${h ? "" : ' aria-label="No hat"'}>${h || illustrate("frog")}</button>`).join("")}</section>`,
    );
    function set(n, x) {
      s.pond[n] = { ...s.pond[n], ...x };
      save();
    }
    document.querySelectorAll("[data-bed],[data-color],[data-hat]").forEach(
      (/** @type {HTMLButtonElement} */ b) =>
        (b.onclick = () => {
          const { bed, color, hat } = b.dataset;
          if (hat) {
            s.hat = +hat;
            save();
          } else if (color) set(selected, { color: +color });
          else {
            const n = s.flowers[positions.indexOf(+bed)];
            if (selected < 0) return pond(n);
            if (n != null)
              set(n, { position: positions[s.flowers.indexOf(selected)] });
            set(selected, { position: +bed });
          }
          pond();
        }),
    );
  }
  el("pond").onclick = () => pond();
  el("shelf").onclick = () => {
    const list = byLevel(6).filter(
      (g) =>
        g.kind === "Story" &&
        (s.unlocked.includes(6) || s.flowers.includes(g.index)),
    );
    screen(
      "<section><h1>Story shelf</h1>" +
        (list
          .map(
            (g) =>
              `<button id="book${g.index}">${scene(g.group[0])}${g.title}</button>`,
          )
          .join("") || "Finish a story to keep it here.") +
        "</section>",
    );
    list.forEach(
      (g) =>
        (el("book" + g.index).onclick = () => {
          let j = 0;
          const page = () =>
            readPage(
              g.group[j],
              (_, html) =>
                screen(
                  "<section><h1>" + g.title + "</h1>" + html + "</section>",
                ),
              () =>
                '<button id="next">' +
                (j === 2 ? "Done" : "Next") +
                "</button>",
              () => (++j === 3 ? map() : page()),
              "Page",
            );
          page();
        }),
    );
  };
  for (const rush of [false, true])
    el(rush ? "rush" : "daily").onclick = () => {
      const list = items
        .map((_, n) => n)
        .filter(
          (n) =>
            n < firstWord &&
            s.itemState[items[n].audio] &&
            (!rush || s.itemState[items[n].audio].status === "mastered"),
        )
        .sort((a, b) => priority(s, a) - priority(s, b));
      if (!list.length) {
        screen(
          '<section><div class="art">' +
            frog(s) +
            (rush ? butterfly : "🌱") +
            "</div><h1>" +
            (rush
              ? "Master a letter to catch butterflies"
              : "Meet a letter to start review") +
            '</h1><button id="learn">🌱 Map</button></section>',
        );
        el("learn").onclick = map;
        play(promptId(rush ? "Needpractice" : "Needletters"));
        return;
      }
      let j = 0;
      const total = rush ? 10 : 8;
      const session = ++s.attempt;
      const history = {
        id: session,
        missed: [],
        wins: [],
        tasks: [],
        feedback: null,
        pos: 0,
        pick: 0,
      };
      function round(hint = false) {
        if (j === total) {
          screen(
            `<section><h1 lang="ta">${frog(s)} 🌼 அருமை!</h1><button id="back">Done</button></section>`,
          );
          el("back").onclick = map;
          return;
        }
        const i = list[j % list.length],
          v = items[i];
        const options = [...new Set([i, ...list, ...[0, 1]])]
          .slice(0, 3)
          .sort(() => Math.random() - 0.5);
        screen(
          `<section><h1>${frog(s)} ${rush ? "Butterfly rush" : "Daily review"} · ${j + 1}/${total}</h1>${hint || s.settings.muted ? glyph(i, "big") : ""}<button data-sound="${v.audio}">♫</button><div>${options.map((n) => `<button data-mini="${n}" class="tile" lang="ta">${butterfly}${items[n].glyph}</button>`).join("")}</div></section>`,
        );
        play(
          ...(j === 0 && !hint ? [promptId(rush ? "Rush" : "Daily")] : []),
          v.audio,
        );
        document.querySelectorAll("[data-mini]").forEach(
          (/** @type {HTMLButtonElement} */ b) =>
            (b.onclick = () => {
              const pick = +b.dataset.mini;
              if (!rush) {
                history.feedback = null;
                history.pick = pick;
                history.tasks = [{ i, mode: "Listen", options, guided: hint }];
                record({ ...s, active: history }, pick === i);
                save();
              }
              if (pick === i) {
                j++;
                if (!s.settings.muted) tone(890);
              }
              round(pick !== i);
            }),
        );
      }
      round();
    };
}
