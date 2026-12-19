import { illustrate } from "./art.js";
import { tone } from "./fun.js";
import { sentence, highlight } from "./reader.js";
import { items, gardens, firstWord } from "./path.js";
import {
  words,
  column,
  base,
  family,
  familyTamil,
  families,
  pairs,
  row,
  familyRows,
  reading,
} from "./course.js";
import { play, sequence, stop } from "./sound.js";
import { promptId } from "./prompts.js";
export function picture(w, target = "") {
  return w
    ? `<button class="example${w.text.includes(" ") ? " lineTile" : !target ? " wordAnswer" : ""}" data-sound="${w.audio}">${illustrate(w.picture)} <span class="shape" lang="ta">${w.text.includes(" ") ? w.text : w.tiles.map((x) => (x === target ? `<mark>${x}</mark>` : x)).join("")}</span></button>`
    : "";
}
export function badge(i) {
  const f = family(i);
  return f < 0
    ? ""
    : `<button data-sound="family/${f}"><span lang="ta">${familyTamil[f]}</span><small>${["Hard", "Nasal", "Middle"][f]}</small></button>`;
}
function hint(i) {
  const hints = {
    17: ["Curl the tip back", 66, 30],
    19: ["Touch the upper teeth", 21, 45],
    29: ["Touch just behind the teeth", 36, 31],
    24: ["Tip behind the teeth", 36, 31],
    27: ["Curl the tip back", 66, 30],
    26: ["Curve up without touching", 63, 42],
    23: ["One light tap", 37, 32],
    28: ["A stronger trill", 45, 30],
  };
  if (!hints[i]) return "";
  const [label, x, y] = hints[i];
  return `<figure><svg viewBox="0 0 120 80" width="120" aria-label="Tongue position from the side" role="img"><path d="M12 38 Q55 10 103 40 M12 55 Q45 87 104 61" fill="none" stroke="#713834" stroke-width="5"/><path d="M15 36L20 47L27 32" fill="white" stroke="#754329"/><path d="M100 57 Q75 75 42 57 Q${x} 53 ${x} ${y}" fill="none" stroke="#d45a62" stroke-width="10" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="5" fill="#155856"/></svg><figcaption>${label}</figcaption></figure>`;
}
export function contrast(i, j, glyph) {
  if (!pairs.some((p) => p.includes(i) && p.includes(j))) return "";
  return `<div class="contrast"><button data-sound="${items[i].audio}" aria-label="Hear ${items[i].glyph} and compare strokes"><canvas width="280" height="164" aria-label="Different strokes"></canvas></button>${hint(i)}</div>`;
}
export async function outline(i, j) {
  const canvas = /** @type {HTMLCanvasElement} */ (
    document.querySelector(".contrast canvas")
  );
  if (!canvas) return;
  await document.fonts.load('600 96px "Noto Sans Tamil"', items[i].glyph);
  const c = canvas.getContext("2d", { willReadFrequently: true });
  function mask(id) {
    c.clearRect(0, 0, 280, 164);
    c.font = '600 96px "Noto Sans Tamil"';
    c.fillStyle = "#164942";
    c.fillText(items[id].glyph, 10, 125);
    return c.getImageData(0, 0, 280, 164);
  }
  const target = mask(i),
    other = mask(j);
  for (let p = 3; p < target.data.length; p += 4)
    if (target.data[p] && other.data[p] < 40) {
      target.data[p - 3] = 193;
      target.data[p - 2] = 62;
      target.data[p - 1] = 10;
    }
  c.putImageData(target, 0, 0);
}
export function animation(i) {
  if (i < 30) return "";
  const c = column(i);
  return c >= 9
    ? "wrap"
    : c >= 6
      ? "before"
      : c === 0
        ? ""
        : c === 1
          ? "attach after"
          : c >= 4
            ? "attach below"
            : "attach above";
}
function position(i, glyph) {
  if (i < 30) return "";
  const c = column(i);
  return `<div>${glyph(12 + base(i))} + ${glyph(c)}<p>${["Drop the dot", "After", "Above", "Above", "Look at the curve", "Look at the curve", "Before", "Before", "Before", "Around both sides", "Around both sides", "Around both sides"][c]}</p></div>`;
}
export function special(t, panel, glyph, next, practice, answer, muted) {
  const { i, mode, options } = t;
  const audio = items[i].audio,
    word = words.find((w) => w.audio === t.word);
  const intro = promptId(mode);
  function show(title, body, ...sounds) {
    panel(title, body + next("Next"));
    document.getElementById("next").onclick = practice;
    if (sounds.length) play(intro, ...sounds);
  }
  if (mode === "Pulli") {
    show(
      "The dot takes the sound’s tail away",
      `<div class="dot">${glyph(30 + (i - 12) * 12, "big")} → ${glyph(i, "big land")}</div>`,
      items[30 + (i - 12) * 12].audio,
      audio,
    );
  } else if (mode === "Compare") {
    show(
      "Listen for the difference",
      "<div>" +
        options
          .map(
            (n) => '<div class="compareItem">' + glyph(n) + hint(n) + "</div>",
          )
          .join("") +
        "</div>",
      ...options.map((n) => items[n].audio),
    );
  } else if (mode === "Sort") {
    panel(
      "Pick the family",
      glyph(i, "big") +
        (t.guided ? badge(i) : "") +
        familyTamil
          .map(
            (x, k) =>
              `<button data-family="${k}"><span lang="ta">${x}</span><small>${["Hard", "Nasal", "Middle"][k]}</small></button>`,
          )
          .join(""),
    );
    document
      .querySelectorAll("[data-family]")
      .forEach(
        (/** @type {HTMLButtonElement} */ b) =>
          (b.onclick = () => answer(i, +b.dataset.family)),
      );
    play(intro, audio);
  } else if (mode === "Read") {
    show(
      "Read together",
      picture(word, items[i].glyph) +
        "<div>" +
        word.tiles
          .map((x) => glyph(items.findIndex((v) => v.glyph === x)))
          .join("") +
        "</div>",
      ...word.tiles.map((x) => items.find((v) => v.glyph === x).audio),
      word.audio,
    );
  } else if (mode === "Inside") {
    panel(
      "Find the missing letter",
      `<button data-sound="${word.audio}" lang="ta">${word.tiles.map((x) => (x === items[i].glyph ? "＿" : x)).join("")}</button>` +
        (t.guided || muted ? glyph(i) : "") +
        "<div>" +
        options
          .map(
            (n) =>
              `<button class="tile" data-fill="${n}" lang="ta" aria-label="Add ${items[n].glyph}">${items[n].glyph}</button>`,
          )
          .join("") +
        "</div>",
    );
    document
      .querySelectorAll("[data-fill]")
      .forEach(
        (/** @type {HTMLButtonElement} */ b) =>
          (b.onclick = () => answer(+b.dataset.fill)),
      );
    play(intro, word.audio, audio);
  } else if (mode === "Patterns" || mode === "Chant") {
    const list = t.samples ?? row(0);
    show(
      mode === "Chant" ? "Chant with me" : "See what changes",
      '<div class="samples">' +
        list.map((n) => glyph(n, "tile " + animation(n))).join("") +
        '</div><button id="chant">♫ Repeat</button>',
    );
    const repeat = () =>
      sequence(
        [intro, ...list.map((n) => items[n].audio)],
        (k) => {
          if (k) tone(450);
          document
            .querySelectorAll(".samples button")
            .forEach((b, j) => b.classList.toggle("sing", k === j + 1));
        },
        () => {},
        mode === "Chant" ? 360 : 550,
      );
    document.getElementById("chant").onclick = repeat;
    repeat();
  } else if (mode === "Combine" || mode === "Puzzle") {
    const b = 12 + base(i);
    panel(
      mode === "Puzzle"
        ? "Which sign is missing?"
        : "Pick a sign, then tap the letter",
      `<button data-sound="${audio}">♫ Listen</button>
 ${t.guided || muted || mode === "Combine" ? glyph(i, "big " + animation(i)) : ""}
 <div><button id="base" class="tile" lang="ta" aria-label="Place sign on ${items[b].glyph}">${items[b].glyph} + □</button></div>
 ${options.map((n) => `<button draggable="true" class="tile" data-sign="${n}" lang="ta" aria-label="${items[column(n)].glyph} · ${items[n].glyph}"><span class="shape">${items[n].glyph}</span><small>${items[column(n)].glyph}</small></button>`).join("")}`,
    );
    let selected;
    const target = document.getElementById("base");
    document
      .querySelectorAll("[data-sign]")
      .forEach((/** @type {HTMLButtonElement} */ button) => {
        const select = () => {
          selected = +button.dataset.sign;
          document
            .querySelectorAll("[data-sign]")
            .forEach((el) =>
              el.setAttribute("aria-pressed", String(el === button)),
            );
          play(items[column(selected)].audio);
        };
        button.onclick = select;
        button.ondragstart = (e) => {
          select();
          e.dataTransfer.setData("text/plain", String(selected));
        };
      });
    target.ondragover = (e) => e.preventDefault();
    target.ondrop = (e) => {
      e.preventDefault();
      if (selected != null) answer(selected);
    };
    target.onclick = () =>
      selected == null ? play(intro, items[b].audio) : answer(selected);
    play(intro, items[b].audio, audio);
  } else return false;
  return true;
}
export function meetDetails(i, glyph) {
  return badge(i) + position(i, glyph);
}
export function playlists(screen, glyph, muted) {
  const lists = [
    ...gardens
      .filter((g) => g.level >= 5)
      .map((g) => ({ name: g.title, ids: g.group })),
    ...gardens
      .filter((g) => g.level === 4)
      .map((g) => ({ name: g.title, ids: g.group })),
    { name: "Uyir", ids: items.slice(0, 12).map((_, i) => i) },
    ...familyRows.map((r, n) => ({
      name: families[n],
      ids: r.map((x) => 12 + x),
    })),
    ...familyRows.flat().map((r) => ({
      name: items[30 + 12 * r].glyph + " · Chant",
      ids: row(r),
    })),
  ];
  let j = 12,
    pos = 0,
    running = false;
  function render() {
    const list = lists[j];
    screen(`<section class="dim"><h1>Listen only</h1><h2>${list.name}</h2>
 <div id="now"></div><button id="run">▶ Play</button><div id="strip" lang="ta"></div><p>Listen, then say it back.</p>${lists.map((x, k) => `<button data-list="${k}"><span class="scenePic" lang="ta">${x.ids[0] >= firstWord ? illustrate(items[x.ids[0]].example.picture) : items[x.ids[0]].glyph}</span>${x.name}</button>`).join("")}</section>`);
    const run = document.getElementById("run");
    function display() {
      const now = document.getElementById("now");
      now.innerHTML =
        pos === list.ids.length ? "All done!" : glyph(list.ids[pos], "big");
      const v = items[list.ids[pos]];
      if (v?.example && list.ids[pos] >= firstWord)
        now
          .querySelector("button")
          .insertAdjacentHTML("afterbegin", illustrate(v.example.picture));
      document.getElementById("strip").innerHTML = v?.parts
        ? sentence(v)
        : list.ids
            .map(
              (n, k) =>
                '<span class="shape ' +
                (pos === k ? "sing" : "") +
                '">' +
                items[n].glyph +
                "</span>",
            )
            .join(" ");
      document.querySelectorAll("#strip button").forEach(
        (/** @type {HTMLButtonElement} */ b) =>
          (b.onclick = () => {
            pause();
            play(b.dataset.sound);
          }),
      );
      if (now.firstChild instanceof HTMLButtonElement)
        now.firstChild.onclick = () => {
          pause();
          play(items[list.ids[pos]].audio);
        };
    }
    function pause() {
      running = false;
      stop();
      run.textContent = "▶ Play";
    }
    function start() {
      if (muted()) {
        run.textContent = "Turn sound on";
        return;
      }
      if (pos >= list.ids.length) pos = 0;
      running = true;
      run.textContent = "Ⅱ Pause";
      const from = pos;
      sequence(
        list.ids.slice(pos).map((n) => items[n].audio),
        (k) => {
          tone(520);
          pos = from + k;
          display();
        },
        () => {
          pause();
          pos = list.ids.length;
          display();
        },
        900,
        (f) => {
          const v = items[list.ids[pos]];
          if (v?.parts) highlight(v, f);
        },
      );
    }
    run.onclick = () => (running ? pause() : start());
    document.querySelectorAll("[data-list]").forEach(
      (/** @type {HTMLButtonElement} */ b) =>
        (b.onclick = () => {
          pause();
          pos = 0;
          j = +b.dataset.list;
          render();
          document.getElementById("run").click();
        }),
    );
    document.getElementById("sound").addEventListener("click", pause);
    display();
  }
  render();
}
