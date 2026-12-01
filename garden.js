const vowels = "அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ".split(" ");
const consonants = "க் ங் ச் ஞ் ட் ண் த் ந் ப் ம் ய் ர் ல் வ் ழ் ள் ற் ன்".split(" ");
const letters = [...vowels, ...consonants];
const storageKey = "tamil-world.letter-garden.completed";
const legacyKey = "tamil-world.letter-garden.short-a.completed";
const progress = document.querySelector("#progress");
const letterDisplay = document.querySelector("#letter");
const sound = document.querySelector("#sound");
const picker = document.querySelector("#letter-picker");
const feedback = document.querySelector("#feedback");
const next = document.querySelector("#next");
const replay = document.querySelector("#replay");
const listen = document.querySelector("#listen");
const audioStatus = document.querySelector("#audio-status");
const choices = [...document.querySelectorAll(".choices button")];
// Add reviewed recordings here as they become available.
const recordings = new Map();
const pronunciation = new Audio();
pronunciation.preload = "none";
let audioRequest = 0;
let currentLetter;
let answered = false;

function loadProgress() {
  const completed = new Set();
  try {
    if (localStorage.getItem(legacyKey) === "true") completed.add(vowels[0]);
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) {
      for (const letter of letters) {
        if (saved.includes(letter)) completed.add(letter);
      }
    }
  } catch {
    // The activity also works with blocked or damaged browser storage.
  }
  return completed;
}

const completed = loadProgress();

function updateProgress() {
  progress.textContent = `${completed.size} of ${letters.length} letters complete`;
  progress.classList.toggle("complete", completed.size === letters.length);
}

function openLetter(letter) {
  currentLetter = letter;
  answered = false;
  picker.value = letter;
  letterDisplay.textContent = letter;
  const group = vowels.includes(letter) ? vowels : consonants;
  sound.textContent = group === vowels ? "உயிர் எழுத்து" : "மெய் எழுத்து";
  feedback.textContent = completed.has(letter) ? "You’ve completed this letter. Try it again!" : "";
  audioRequest++;
  pronunciation.pause();
  audioStatus.textContent = "";
  const clip = recordings.get(letter);
  listen.hidden = audioStatus.hidden = !clip;
  if (clip) pronunciation.src = clip;
  next.hidden = replay.hidden = true;

  const index = group.indexOf(letter);
  for (const [position, choice] of choices.entries()) {
    const offset = (position + 3 - index % 3) % 3;
    const value = group[(index + offset) % group.length];
    choice.value = choice.textContent = value;
    choice.removeAttribute("aria-disabled");
    choice.classList.remove("correct", "incorrect");
  }
}

for (const [label, group] of [["உயிர் எழுத்துகள்", vowels], ["மெய் எழுத்துகள்", consonants]]) {
  const options = document.createElement("optgroup");
  options.label = label;
  for (const letter of group) {
    const option = document.createElement("option");
    option.value = option.textContent = letter;
    options.append(option);
  }
  picker.append(options);
}

for (const choice of choices) {
  choice.addEventListener("click", () => {
    if (answered) return;
    for (const option of choices) option.classList.remove("incorrect");
    if (choice.value !== currentLetter) {
      choice.classList.add("incorrect");
      feedback.textContent = "Try again! Look closely at the big letter.";
      return;
    }

    answered = true;
    completed.add(currentLetter);
    updateProgress();
    try {
      localStorage.setItem(storageKey, JSON.stringify([...completed]));
      feedback.textContent = completed.size === letters.length
        ? "You matched all 30 letters!"
        : "You found it!";
    } catch {
      feedback.textContent = "You found it! This browser couldn’t save your progress.";
    }
    for (const option of choices) option.setAttribute("aria-disabled", "true");
    choice.classList.add("correct");
    next.hidden = completed.size === letters.length;
    replay.hidden = false;
  });
}

picker.addEventListener("change", () => openLetter(picker.value));
next.addEventListener("click", () => {
  const start = letters.indexOf(currentLetter) + 1;
  const nextLetter = [...letters.slice(start), ...letters.slice(0, start)]
    .find((letter) => !completed.has(letter));
  if (nextLetter) openLetter(nextLetter);
  choices[0].focus();
});
replay.addEventListener("click", () => {
  openLetter(currentLetter);
  choices[0].focus();
});

pronunciation.addEventListener("ended", () => {
  audioStatus.textContent = "";
});
listen.addEventListener("click", async () => {
  const request = ++audioRequest;
  try {
    pronunciation.currentTime = 0;
    await pronunciation.play();
    if (request === audioRequest) audioStatus.textContent = "Playing Tamil pronunciation…";
  } catch {
    if (request === audioRequest) audioStatus.textContent = "The pronunciation recording is unavailable.";
  }
});

updateProgress();
openLetter(letters.find((letter) => !completed.has(letter)) ?? letters[0]);
