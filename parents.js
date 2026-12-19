import { items, byLevel, levels, unlock } from "./path.js";
import { reading, extraReading } from "./course.js";
import { fresh } from "./lesson.js";
import { repositoryFor, maxBackupBytes, decodeBackup } from "./progress.js";
import { setLanguage, ui, t, registerTranslations } from "./i18n.js";

registerTranslations({
  "Instruction language":"வழிகாட்டும் மொழி",
  "Save a copy often. Clearing this browser’s data removes local progress.":"அடிக்கடி நகல் எடுத்து வையுங்கள். இந்த உலாவியின் தரவை அழித்தால் இங்கே சேமித்த முன்னேற்றமும் அழியும்.",
  "Download unreadable save":"படிக்க முடியாத சேமிப்பைப் பதிவிறக்குக",
  "Save recovered progress":"மீட்ட முன்னேற்றத்தைச் சேமிக்கவும்",
  "These changes could not be saved. Export a copy before leaving.":"மாற்றங்களைச் சேமிக்க முடியவில்லை. வெளியேறும் முன் நகலைப் பதிவிறக்குங்கள்.",
  "Please try again":"மீண்டும் முயலுங்கள்",
  "This backup could not be read.":"இந்த நகலைப் படிக்க முடியவில்லை.",
});

function download(name, raw, type="application/json") {
  const a=document.createElement("a");
  a.download=name;
  a.href=URL.createObjectURL(new Blob([raw],{type}));
  a.click();
  setTimeout(()=> URL.revokeObjectURL(a.href),30000);
}
export function parents(s, screen, save, map, glyph) {
  const repo=repositoryFor(s);
  const q = 13 + Math.floor(Math.random() * 20);
  screen(
    `<section><h1>Parents</h1><form><label>What is ${q} + 18? <input inputmode="numeric" required></label><button>Enter</button><p role="alert"></p></form></section>`,
  );
  document.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if (+document.querySelector("input").value === q + 18) show();
    else
      document.querySelector("[role=alert]").textContent = t("Please try again");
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
 <label>${ui("Instruction language")} <select id="language">
 <option value="bi" lang="ta">தமிழ் + English</option>
 <option value="ta" lang="ta">தமிழ்</option>
 <option value="en" lang="en">English</option>
 </select></label>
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
 <p>${ui("Save a copy often. Clearing this browser’s data removes local progress.")}</p>
 ${repo.issue()==="corrupt"?`<button id="raw">${ui("Download unreadable save")}</button>
 <button id="recover">${ui("Save recovered progress")}</button>`:""}
 <button id="export">Export JSON</button><label>Import JSON<input id="import" type="file" accept=".json"></label><button id="reset">Reset progress</button><p role="alert"></p></section>`);
    const language=/** @type {HTMLSelectElement} */ (document.getElementById("language"));
    language.value=s.settings.language;
    language.onchange=()=>{
      s.settings.language=language.value;
      setLanguage(s.settings.language);save(); show();
    }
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
    const error = document.querySelector(".parents [role=alert]");
    const warn=()=>error.textContent=t("These changes could not be saved. Export a copy before leaving.");
    if(repo.issue())warn();
    document.getElementById("export").onclick = ()=>download("letter-garden.json",JSON.stringify(s));
    function replace(data) {
      if(!confirm(t("Replace all saved progress on this device?")))return;
      if(!repo.replace(data)){warn();return}
      setLanguage(s.settings.language);
      save();
      map();
    }
    if(repo.issue()==="corrupt"){
      document.getElementById("raw").onclick=()=>download("original-save.json",repo.original());
      document.getElementById("recover").onclick=()=>replace(decodeBackup(JSON.stringify(s)));
    }
    document.getElementById("reset").onclick = () => replace(fresh());
    const file = /** @type {HTMLInputElement} */ (document.getElementById("import"));
    file.onchange = async () => {
      const input=file.files[0];
      if(!input)return;
      file.value="";
      try {
        if(input.size>maxBackupBytes)throw Error();
        const data=decodeBackup(await input.text());
        if(file.isConnected)replace(data);
      } catch {
        error.textContent=t("This backup could not be read.");
      }
    };
  }
}
