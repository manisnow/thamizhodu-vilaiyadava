import { illustrate } from "./art.js";
import { items, firstWord } from "./path.js";
import { promptId } from "./prompts.js";
import { play, stop, playRecording } from "./sound.js";
import { ui } from "./i18n.js";

// The recorder and playback URL live only for this Meet card.
let release = () => {};
export function leaveCard() {
  release();
  release = () => {};
}
export function recorder() {
  const button = /** @type {HTMLButtonElement} */ (
    document.getElementById("record")
  );
  const replay = document.getElementById("mine");
  let active = true,
    stream,
    recorder,
    url;
  function clear() {
    if (url) {
      URL.revokeObjectURL(url);
      url = null;
    }
    replay.hidden = true;
  }
  release = () => {
    active = false;
    if (recorder?.state === "recording") recorder.stop();
    stream?.getTracks().forEach((t) => t.stop());
    clear();
  };
  button.onclick = async () => {
    if (recorder?.state === "recording") {
      button.disabled = true;
      recorder.stop();
      return;
    }
    stop();
    clear();
    button.disabled = true;
    button.textContent = "Opening mic…";
    try {
      if (!window.MediaRecorder) throw Error();
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!active) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (!active) return;
        url = URL.createObjectURL(
          new Blob(chunks, { type: recorder.mimeType }),
        );

        button.disabled = false;
        button.textContent = "🎙 Record again";
        replay.hidden = false;
      };
      recorder.start();
      button.textContent = "■ Stop";
      button.disabled = false;
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      button.disabled = false;
      button.textContent = "Mic unavailable · Try again";
    }
  };
  replay.onclick = () => playRecording(url);
  
  // Add discard button for recorded audio
  const discard = document.getElementById("discard");
  if (discard) {
    discard.onclick = () => {
      clear();
      button.disabled = false;
      button.textContent = "🎙 Record";
      discard.hidden = true;
    };
  }
  
  // Stop recording if page becomes hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && recorder?.state === "recording") {
      recorder.stop();
    }
  });
  
  const card = button.closest("section");
  card.addEventListener(
    "click",
    (e) => {
      if (recorder?.state === "recording" && e.target !== button)
        recorder.stop();
    },
    true,
  );
}
const indexOf = (tile) => items.findIndex((x) => x.glyph === tile);
export function wordPlay(t, panel, glyph, next, practice, answer, save, muted) {
  const { i, mode, options } = t;
  if (i < firstWord) return false;
  const v = items[i],
    w = v.example;
  const sound = promptId(mode);
  const pic = (n) =>
    `<span role="img" lang="ta" aria-label="${items[n].glyph}" class="wordPic">${illustrate(items[n].example.picture)}</span>`;
  if (mode === "Say") {
    panel(
      "Listen, then say it",
      `<div><button class="picture" data-sound="${v.audio}">${pic(i)}</button></div>${glyph(i, "vocab")}<div>${w.tiles.map((x) => glyph(indexOf(x))).join("")}</div><button id="record">🎙 Record</button><button id="discard" hidden>${ui("Clear recording")}</button><button id="mine" hidden>▷ Hear me</button>${next("I said it")}`,
    );
    recorder();
    // Show discard button when recording is played back
    const replay = document.getElementById("mine");
    const discard = document.getElementById("discard");
    const originalReplayOnclick = replay.onclick;
    replay.onclick = function() {
      discard.hidden = false;
      originalReplayOnclick.call(this);
    };
    document.getElementById("next").onclick = practice;
    play(sound, v.audio);
  } else if (mode === "Spell") {
    panel(
      "Build the word",
      `<button data-sound="${v.audio}">♫ Listen</button><div>${pic(i)}</div>${muted || t.guided ? glyph(i, "vocab") : ""}<div id="slots"></div><div id="tray"></div>`,
    );
    const slots = document.getElementById("slots"),
      tray = document.getElementById("tray");
    function render() {
      slots.innerHTML = w.tiles
        .map((x, j) =>
          j < t.placed.length
            ? glyph(indexOf(x))
            : '<span class="blank">＿</span>',
        )
        .join("");
      slots
        .querySelectorAll("button")
        .forEach(
          (/** @type {HTMLButtonElement} */ b) =>
            (b.onclick = () => play(b.dataset.sound)),
        );
      tray.innerHTML = t.tiles
        .map((n, k) =>
          t.placed.includes(k)
            ? ""
            : `<button class="tile" data-part="${k}" lang="ta" aria-label="Add ${items[n].glyph}">${items[n].glyph}</button>`,
        )
        .join("");
      tray.querySelectorAll("button").forEach(
        (/** @type {HTMLButtonElement} */ b) =>
          (b.onclick = () => {
            if (!b.isConnected) return;
            const k = +b.dataset.part,
              n = t.tiles[k];
            if (items[n].glyph !== w.tiles[t.placed.length]) {
              t.expected = indexOf(w.tiles[t.placed.length]);
              return answer(n);
            }
            t.placed.push(k);
            if (t.placed.length === w.tiles.length) return answer(i);
            save();
            render();
            play(items[n].audio);
          }),
      );
    }
    render();
    play(sound, v.audio);
  } else {
    const pickWord = mode === "Picture",
      silent = mode === "Silent";
    const cue = pickWord
      ? `<button data-sound="${v.audio}">${pic(i)}</button>`
      : silent
        ? `<div class="vocab" lang="ta">${v.glyph}</div>`
        : '<button data-sound="' + v.audio + '">♫ Listen</button>';
    panel(
      pickWord
        ? "Find the word"
        : silent
          ? "Read and find the picture"
          : "Which picture?",
      cue +
        (t.guided || (muted && !silent && !pickWord) ? glyph(i, "vocab") : "") +
        (pickWord ? "<div>" : '<div class="pictureChoices">') +
        options
          .map(
            (n) =>
              `<button data-match="${n}" class="${pickWord ? "vocab" : "picture"}" aria-label="${items[n].glyph}" lang="ta">${pickWord ? items[n].glyph : pic(n)}${!pickWord && t.guided && n === i ? '<span class="lookHere" aria-hidden="true">☝</span>' : ""}</button>`,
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
    if (!silent) play(sound, ...(pickWord ? [] : [v.audio]));
  }
  return true;
}
