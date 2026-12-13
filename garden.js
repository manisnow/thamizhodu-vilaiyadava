const vowels = "அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ".split(" ");
const consonants = "க் ங் ச் ஞ் ட் ண் த் ந் ப் ம் ய் ர் ல் வ் ழ் ள் ற் ன்".split(" ");
const letters = [...vowels, ...consonants];
const practiceLetters = new URLSearchParams(window.location.search).get("practice") === "vowels"
  ? vowels
  : letters;
const storageKey = "tamil-world.letter-garden.completed";
const legacyKey = "tamil-world.letter-garden.short-a.completed";
const progress = document.querySelector("#progress");
const start = document.querySelector("#start");
const welcome = document.querySelector("#welcome");
const frogStage = document.querySelector("#frog-stage");
const flower = document.querySelector("#flower");
const practice = document.querySelector("#practice");
const letterDisplay = document.querySelector("#letter");
const sound = document.querySelector("#sound");
const feedback = document.querySelector("#feedback");
const next = document.querySelector("#next");
const replay = document.querySelector("#replay");
const listen = document.querySelector("#listen");
const audioStatus = document.querySelector("#audio-status");
const choices = [...document.querySelectorAll(".choices button")];
const recordings = new Map([
  ["அ", "01_a"], ["ஆ", "02_aa"], ["இ", "03_i"], ["ஈ", "04_ii"],
  ["உ", "05_u"], ["ஊ", "06_uu"], ["எ", "07_e"], ["ஏ", "08_ee"],
  ["ஐ", "09_ai"], ["ஒ", "10_o"], ["ஓ", "11_oo"], ["ஔ", "12_au"],
].map(([letter, label]) => [letter, `uyir-ezhuthukkal-cleaned/${label}.mp3${letter === "அ" ? "?v=2" : ""}`]));
const pronunciation = new Audio();
pronunciation.preload = "none";
let audioRequest = 0;
let utterance;
let currentLetter;
let answered = false;
const speech = window.speechSynthesis;
speech?.getVoices();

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
  const count = practiceLetters.filter((letter) => completed.has(letter)).length;
  progress.textContent = `${count} of ${practiceLetters.length} letters complete`;
  progress.classList.toggle("complete", count === practiceLetters.length);
}

function chooseLetter() {
  const unfinished = practiceLetters.filter((letter) => !completed.has(letter));
  const pool = unfinished.length ? unfinished : practiceLetters.filter((letter) => letter !== currentLetter);
  return pool[Math.floor(Math.random() * pool.length)];
}

function openLetter(letter) {
  currentLetter = letter;
  answered = false;
  letterDisplay.textContent = letter;
  const group = vowels.includes(letter) ? vowels : consonants;
  sound.textContent = group === vowels ? "உயிர் எழுத்து" : "மெய் எழுத்து";
  feedback.textContent = "";
  flower.hidden = true;
  audioRequest++;
  pronunciation.pause();
  speech?.cancel();
  audioStatus.textContent = "";
  next.hidden = replay.hidden = true;

  const alternatives = group.filter((candidate) => candidate !== letter);
  const distractors = Array.from({ length: 2 }, () => {
    const index = Math.floor(Math.random() * alternatives.length);
    return alternatives.splice(index, 1)[0];
  });
  distractors.splice(Math.floor(Math.random() * choices.length), 0, letter);
  for (const [position, choice] of choices.entries()) {
    const value = distractors[position];
    choice.value = value;
    choice.querySelector(".carried-letter").textContent = value;
    choice.removeAttribute("aria-disabled");
    choice.classList.remove("correct", "incorrect");
  }
  hopWithLetter();
  playLetter();
}

function hopWithLetter() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const animation of frogStage.getAnimations()) animation.cancel();
  frogStage.animate([
    { transform: "translateY(0)" },
    { transform: "translateY(-.65rem)", offset: 0.45 },
    { transform: "translateY(0)" },
  ], { duration: 350, easing: "ease-in-out" });
}

for (const choice of choices) {
  choice.addEventListener("click", () => {
    if (answered) return;
    for (const option of choices) option.classList.remove("incorrect");
    if (choice.value !== currentLetter) {
      choice.classList.add("incorrect");
      feedback.textContent = "Try another one. Look at the frog’s letter!";
      return;
    }

    answered = true;
    completed.add(currentLetter);
    updateProgress();
    try {
      localStorage.setItem(storageKey, JSON.stringify([...completed]));
      feedback.textContent = practiceLetters.every((letter) => completed.has(letter))
        ? `You matched all ${practiceLetters.length} letters!`
        : "You found it! A flower bloomed.";
    } catch {
      feedback.textContent = "You found it! This browser couldn’t save your progress.";
    }
    for (const option of choices) option.setAttribute("aria-disabled", "true");
    choice.classList.add("correct");
    flower.hidden = false;
    hopWithLetter();
    next.hidden = false;
    replay.hidden = false;
    next.focus();
  });
}

next.addEventListener("click", () => {
  openLetter(chooseLetter());
  choices[0].focus();
});
replay.addEventListener("click", () => {
  openLetter(currentLetter);
  choices[0].focus();
});

pronunciation.addEventListener("ended", () => {
  audioStatus.textContent = "";
});
async function playLetter() {
  const request = ++audioRequest;
  const clip = recordings.get(currentLetter);
  audioStatus.textContent = "";
  if (clip) {
    try {
      if (pronunciation.getAttribute("src") !== clip) pronunciation.src = clip;
      pronunciation.currentTime = 0;
      await pronunciation.play();
      return;
    } catch {
      if (request !== audioRequest) return;
    }
  }

  const voice = speech?.getVoices().find((candidate) => /^ta(?:[-_]|$)/i.test(candidate.lang));
  if (!voice || !window.SpeechSynthesisUtterance) {
    audioStatus.textContent = "Tamil audio needs a Tamil voice on this device.";
    return;
  }

  speech.cancel();
  utterance = new window.SpeechSynthesisUtterance(currentLetter);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.onerror = () => {
    if (request === audioRequest) audioStatus.textContent = "Audio didn’t play. Tap Listen to try again.";
  };
  speech.speak(utterance);
}

start.addEventListener("click", () => {
  start.hidden = welcome.hidden = true;
  letterDisplay.hidden = sound.hidden = listen.hidden = audioStatus.hidden = practice.hidden = false;
  openLetter(chooseLetter());
  letterDisplay.focus({ preventScroll: true });
});
listen.addEventListener("click", playLetter);
letterDisplay.addEventListener("click", playLetter);

updateProgress();
