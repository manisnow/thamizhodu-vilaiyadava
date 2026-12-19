import { familyArt, familyCSS } from "./family-art.js";
import { animalArt, animalCSS } from "./animal-art.js";
import { wordArt, wordCSS } from "./word-art.js";
import { storyArt, storyCSS } from "./story-art.js";
import { firstArt, firstCSS } from "./first-art.js";

// Only authored scene keys enter the picture library. A word always has the
// same character in the example, listening, practice and review screens.
const scenes = new Map();
function add(render, keys) {
  for (const key of keys.split(" ")) scenes.set(key, render(key));
}
add(
  firstArt,
  "ilai ee uppu oosi eli aeni ainthu ondru odam auvai pattu paththu maram naai malar avvai thaal kaatru kili koodu kozhi poo kodu waterDrop",
);
add(
  wordArt,
  "paal pazham muttai kan kai kaal veedu vilakku kathavu sivappu pachai neelam redHouse greenHouse blueHouse",
);
add(
  animalArt,
  "cat goat fish catRun catJump catSleep catHome goatRun fishSwim",
);
add(storyArt, "plant water bloom splash seeFish playBall frog");
for (const id of ["amma", "appa", "akka"]) {
  scenes.set(id, familyArt(id));
  scenes.set(id + "Home", familyArt(id, true));
}
for (const [word, id] of Object.entries({
  thanthai: "appa",
  aadu: "goat",
  meen: "fish",
  poonai: "cat",
}))
  scenes.set(word, scenes.get(id));

export function illustrate(key) {
  const drawing = scenes.get(key);
  if (!drawing) throw Error("Missing picture " + key);
  return `<svg viewBox="0 0 200 160" class="illustration" data-art="${key}" aria-hidden="true" focusable="false">${drawing}</svg>`;
}

const wing = `<path fill="#50cef2" d="M29 24C15 5 2 7 4 18Q5 28 15 30C7 36 14 48 23 42Q28 39 29 30Z"/><path fill="#fff5ba" stroke="none" d="M22 25Q8 22 11 16Q16 12 22 25"/><circle fill="#ffb948" cx="19" cy="35" r="3"/>`;
export const butterfly = `<svg viewBox="0 0 60 48" class="butterfly" aria-hidden="true" focusable="false" stroke="#263f65" stroke-width="2.5" stroke-linecap="round">
 <g class="wings">${wing}<g transform="translate(60 0) scale(-1 1)">${wing}</g></g>
 <path fill="none" d="M30 22Q30 9 23 7M30 22Q30 9 37 7"/>
 <ellipse cx="30" cy="29" rx="3" ry="10" fill="#ffb948"/>
 <circle cx="30" cy="20" r="5" fill="#263f65"/><path d="M28 19v1m4-1v1" stroke="white" stroke-width="1.7"/>
</svg>`;

export function installIllustrations(root) {
  const sheet = document.createElement("style");
  sheet.media = "(prefers-reduced-motion: no-preference)";
  sheet.textContent = [familyCSS, firstCSS, wordCSS, animalCSS, storyCSS].join(
    "\n",
  );
  document.head.append(sheet);
  // Replaying the prompt repeats the motions. Tapping an answer still
  // takes one tap and never waits for a transition.
  root.addEventListener(
    "click",
    (event) => {
      const button = event.target.closest("button");
      if (!button?.matches("[data-sound], #whole, .storyPage")) return;
      const scope =
        button.querySelector(".illustration") && button.id !== "prompt"
          ? button
          : button.closest(".lesson") ||
            button.closest("section")?.querySelector("#now") ||
            (button.id === "whole" ? button.closest("section") : null);
      if (!scope) return;
      // Finished CSS animations are dropped by the browser. Reset the
      // illustration, including animations that have already ended.
      const pictures = scope.querySelectorAll(".illustration,.butterfly");
      if (!pictures.length) return;
      for (const svg of pictures) svg.classList.add("art-reset");
      void scope.offsetWidth;
      for (const svg of pictures) {
        svg.classList.remove("art-reset");
        svg.classList.add("art-playing");
      }
    },
    true,
  );
}
