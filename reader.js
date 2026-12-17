import { items, firstLine } from "./path.js";
import { promptId } from "./prompts.js";
import { sequence, play } from "./sound.js";
import { recorder } from "./word-play.js";
const el = (id) => document.getElementById(id);
export const mic =
  '<button id="record">🎙 Record</button><button id="mine" hidden>🐸 Hear me</button>';
export const scene = (i) =>
  `<span class="scenePic" role="img" aria-label="${items[i].glyph}">${items[i].example.picture}</span>`;
const tile = (w) =>
  `<button lang="ta" data-sound="${w.audio}">${w.text}</button>`;
export function highlight(v, f) {
  const lengths = v.parts.map((w) => w.tiles.length);
  let n = f * lengths.reduce((a, b) => a + b, 0);
  document.querySelectorAll(".sentence button").forEach((b, j) => {
    b.classList.toggle("sing", n >= 0 && n < lengths[j]);
    n -= lengths[j];
  });
}
export const sentence = (v) =>
  '<div class="sentence">' + v.parts.map(tile).join(" ") + "</div>";
export function readPage(i, panel, next, practice, mode) {
  const v = items[i];
  panel(
    mode === "Page" ? "Read with Muthu" : "Say it with Muthu",
    scene(i) +
      sentence(v) +
      '<button id="whole">♫ Listen</button>' +
      mic +
      next("I said it"),
  );
  recorder();
  el("next").onclick = practice;
  const read = () =>
    sequence(
      [v.audio],
      undefined,
      () => highlight(v, 1),
      0,
      (f) => highlight(v, f),
    );
  el("whole").onclick = read;
  read();
}
export function piece(t) {
  const v = items[t.i];
  if (t.mode === "Arrange") {
    const other = items[t.other].parts.find((w) => !v.parts.includes(w));
    return {
      want: v.parts[t.placed.length],
      get: (k) => (k === -1 ? other : v.parts[k]),
    };
  }
  const j = v.parts.findIndex((w, k) => w !== items[t.from].parts[k]);
  return { want: v.parts[j], get: (k) => items[k].parts[j], j };
}
export function correction(t) {
  const { want, get } = piece(t);
  return {
    html: tile(get(t.bad)) + " → " + tile(want),
    audio: [get(t.bad).audio, want.audio],
  };
}
export function reader(t, panel, next, practice, answer, save, muted) {
  const { i, mode, options } = t;
  if (i < firstLine) return false;
  const v = items[i],
    sound = promptId(mode);
  if (["Page", "Line"].includes(mode)) {
    readPage(i, panel, next, practice, mode);
    return true;
  }
  if (["Swap", "Arrange"].includes(mode)) {
    const swap = mode === "Swap";
    const render = () => {
      const { j, get, want } = piece(t);
      const tray = swap ? options : t.tray.filter((k) => !t.placed.includes(k));
      const slots = v.parts
        .map((w, k) =>
          (swap ? k !== j : k < t.placed.length)
            ? tile(w)
            : '<span class="blank">＿</span>',
        )
        .join(" ");
      panel(
        swap ? "Change one word" : "Build it",
        (swap
          ? `<button data-sound="${items[t.from].audio}" lang="ta">${scene(t.from)}${items[t.from].glyph}</button> → `
          : "") +
          `<button data-sound="${v.audio}">${scene(i)}♫</button><div>${slots}</div>` +
          (muted || t.guided ? sentence(v) : "") +
          tray
            .map(
              (k) =>
                `<button lang="ta" data-piece="${k}">${get(k).text}</button>`,
            )
            .join(""),
      );
      document.querySelectorAll("[data-piece]").forEach(
        (/** @type {HTMLButtonElement} */ b) =>
          (b.onclick = () => {
            const k = +b.dataset.piece;
            if (get(k) !== want) {
              t.bad = k;
              return answer(swap ? k : t.other);
            }
            if (swap) return answer(i);
            t.placed.push(k);
            if (t.placed.length === v.parts.length) return answer(i);
            save();
            render();
            play(want.audio);
          }),
      );
    };
    render();
    play(sound, ...(swap ? [items[t.from].audio] : []), v.audio);
    return true;
  }
  const silent = mode === "ReadScene",
    retell = mode === "Retell",
    hear = mode === "HearScene";
  const question =
    mode === "Water" ? "What did Muthu pour?" : "Who did Muthu see?";
  panel(
    retell
      ? "Picture " + (t.order + 1) + " of 3"
      : silent
        ? "Read and find"
        : hear
          ? "Listen and find"
          : question,
    (silent || t.guided || (muted && hear)
      ? sentence(v)
      : hear
        ? '<button data-sound="' + v.audio + '">♫ Listen</button>'
        : "") +
      (t.guided ? scene(i) : "") +
      "<div>" +
      options
        .map(
          (n, k) =>
            `<button data-match="${n}">${mode === "Fish" || mode === "Water" ? '<span class="scenePic">' + (n === i ? (mode === "Fish" ? "🐟" : "💦") : ["🐐", "🐈", "🐦"][k]) + "</span>" : scene(n)}</button>`,
        )
        .join("") +
      "</div>",
  );
  document
    .querySelectorAll("[data-match]")
    .forEach(
      (/** @type {HTMLButtonElement} */ b) =>
        (b.onclick = () => answer(+b.dataset.match)),
    );
  if (!silent)
    play(
      retell && !t.order ? promptId("First") : sound,
      ...(hear ? [v.audio] : []),
    );
  return true;
}
