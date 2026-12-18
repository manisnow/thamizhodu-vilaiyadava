import { gardens, items, byLevel, levels, unlock } from "./path.js";
import { instructions } from "./prompts.js";
import { words, reading, extraReading } from "./course.js";
import { fresh, migrate } from "./lesson.js";
export function parents(s, screen, save, map, glyph) {
  const q = 13 + Math.floor(Math.random() * 20);
  screen(
    `<section><h1>Parents</h1><form><label>What is ${q} + 18? <input inputmode="numeric" required></label><button>Enter</button><p role="alert"></p></form></section>`,
  );
  document.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if (+document.querySelector("input").value === q + 18) show();
    else
      document.querySelector("[role=alert]").textContent = "Please try again";
  };
  function show() {
    const vocabulary = byLevel(4).flatMap((g) => g.group);
    const countWords = (status) =>
      vocabulary.filter((i) => s.itemState[items[i].audio]?.status === status)
        .length;
    const pairs = Object.entries(s.confusions)
      .sort((a, b) => Number(b[1]) - Number(a[1]))
      .slice(0, 6);
    screen(`<section class="parents"><h1>Parents</h1>
 <p>All activities use a synthetic female Tamil voice. Until native recordings arrive, long vowels are stretched to about 2 to 2.5 times the short duration for practice. The audio is stored with the game and balanced for consistent volume.</p>
 <label><input type="checkbox" id="audioOn" ${s.settings.muted ? "" : "checked"}> Sound</label>
 <label><input type="checkbox" id="latin" ${s.settings.latin ? "checked" : ""}> Transliteration</label>
 <label><input type="checkbox" id="music" ${s.settings.music ? "checked" : ""}> Soft music</label><p>Seen means introduced. Learning means at least one correct answer. Mastered means correct answers in two types of activity across two visits. A flower means every garden target was answered correctly at least once, including guided retries.</p>
 <p>Mixed check counts first answers only. 18 of 20 completes the check. Practice after a miss does not change that score.</p>
 <p>ē and ō are long e and o. ṉ marks ன். The letter ச் is introduced as “ch”. In words it can sound like “s”, as in சிவப்பு (sivappu).</p>
 <h2>Progress</h2><p>✓ Mastered · ◒ Learning · ◇ Seen · ○ New</p>
 ${[1, 2, 3, 4, 5, 6]
   .map((l) => {
     const list = byLevel(l);
     return `<details><summary>${levels[l - 1]} · ${list.filter((g) => s.flowers.includes(g.index)).length}/${list.length}</summary>
 ${l > 1 ? `<label><input type="checkbox" data-open="${l}" ${s.overrides.includes(l) ? "checked" : ""}> Open early</label>` : ""}
 ${list
   .map(
     (g, j) =>
       `<h3>${s.flowers.includes(g.index) ? "🌼 " : ""}${g.title}</h3>${
         l === 3
           ? [reading[j], extraReading[j]]
               .filter(Boolean)
               .map(
                 (w) =>
                   `<button lang="ta" data-sound="${w.audio}">${w.text}</button>`,
               )
               .join("")
           : ""
       }${g.group.map((i) => `<div class="stat">${glyph(i, "tile mark")}<small>${s.itemState[items[i].audio]?.correct ?? 0} correct</small></div>`).join("")}`,
   )
   .join("")}</details>`;
   })
   .join("")}
 <p>Mixed check · best ${s.bestCheck}/20</p><h2>Words learned</h2>
 <p id="word-counts">Learning · ${countWords("learning")} &nbsp; Mastered · ${countWords("mastered")}</p>
 ${byLevel(4)
   .flatMap((g) => g.group)
   .filter((i) => s.itemState[items[i].audio]?.status === "mastered")
   .map((i) => glyph(i, "vocab"))
   .join("")}
 <h2>Most missed pairs</h2>
 ${
   pairs
     .map(
       ([pair, n]) =>
         "<div>" +
         pair
           .split(",")
           .map((i) => glyph(+i))
           .join("") +
         " × " +
         n +
         "</div>",
     )
     .join("") || "None yet"
 }
 <p>Older saves use one known success per successful session as a minimum count.</p>
 <button id="export">Export JSON</button><label>Import JSON<input id="import" type="file" accept=".json"></label><button id="reset">Reset progress</button><p role="alert"></p></section>`);
    document.querySelectorAll(".parents input[type=checkbox]").forEach(
      (/** @type {HTMLInputElement} */ b) =>
        (b.onchange = () => {
          if (b.id === "music") s.settings.music = b.checked;
          else if (b.id === "latin") s.settings.latin = b.checked;
          else if (b.id === "audioOn") s.settings.muted = !b.checked;
          else {
            const l = +b.dataset.open;
            s.overrides = s.overrides.filter((x) => x !== l);
            if (b.checked) s.overrides.push(l);
          }
          unlock(s);
          save();
          document.getElementById("sound").textContent = s.settings.muted
            ? "🔇"
            : "🔊";
        }),
    );
    document.getElementById("export").onclick = () => {
      const a = document.createElement("a");
      a.download = "letter-garden.json";
      a.href =
        "data:application/json;charset=utf-8," +
        encodeURIComponent(JSON.stringify(s));
      a.click();
    };
    function replace(data) {
      if (confirm("Replace all saved progress on this device?")) {
        for (const k of Object.keys(fresh())) s[k] = data[k];
        unlock(s);
        save();
        map();
      }
    }
    document.getElementById("reset").onclick = () => replace(fresh());
    const file = /** @type {HTMLInputElement} */ (
      document.getElementById("import")
    );
    file.onchange = async () => {
      try {
        const data = migrate(JSON.parse(await file.files[0].text()));
        if (
          !Number.isInteger(data.hat) ||
          data.hat < 0 ||
          data.hat > 4 ||
          !Object.values(data.pond).every(
            (/** @type {any} */ p) =>
              Number.isInteger(p.position) &&
              p.position >= 0 &&
              p.position <= gardens.length + 1,
          ) ||
          !data.flowers.every((i) => Number.isInteger(i) && gardens[i]) ||
          !data.overrides.every((l) => [2, 3, 4, 5, 6].includes(l)) ||
          !Object.values(data.itemState).every((r) =>
            Number.isInteger(r.correct),
          ) ||
          !Object.entries(data.confusions).every(
            ([k, v]) =>
              /^\d+,\d+$/.test(k) &&
              k.split(",").every((i) => items[+i]) &&
              Number.isInteger(v),
          )
        )
          throw Error();
        if (!Array.isArray(data.parked) || !Number.isInteger(data.bestCheck))
          throw Error();
        const valid = (i) => Number.isInteger(i) && !!items[i];
        if (
          !data.days.every((d) => typeof d === "string") ||
          !Array.isArray(data.profiles) ||
          !Array.isArray(data.overrides) ||
          !data.flowers.every((i) => gardens[i])
        )
          throw Error();
        for (const a of [data.active, ...data.parked].filter(Boolean)) {
          if (
            !Number.isInteger(a.index) ||
            !gardens[a.index] ||
            !Number.isInteger(a.pos) ||
            a.pos < 0 ||
            a.pos > a.tasks.length ||
            !Array.isArray(a.missed) ||
            !Number.isInteger(a.id) ||
            ![true, false, null].includes(a.feedback) ||
            (a.feedback === false && !valid(a.pick))
          )
            throw Error();
          for (const t of a.tasks) {
            if (
              !valid(t.i) ||
              !Object.hasOwn(instructions, t.mode) ||
              !t.options.every(valid) ||
              !(t.samples ?? []).every(valid)
            )
              throw Error();
            if (
              ["Read", "Inside"].includes(t.mode) &&
              !words.some((w) => w.audio === t.word)
            )
              throw Error();
            if (t.mode === "Word" && !items[t.i].example) throw Error();
            if (
              t.mode === "Spell" &&
              (!t.tiles.every(valid) ||
                !t.placed.every(
                  (k) => Number.isInteger(k) && valid(t.tiles[k]),
                ))
            )
              throw Error();
          }
        }
        replace(data);
      } catch {
        document.querySelector("[role=alert]").textContent =
          "This backup could not be read.";
      }
    };
  }
}
