const vowels = "அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ".split(" ");
const consonants = "க் ங் ச் ஞ் ட் ண் த் ந் ப் ம் ய் ர் ல் வ் ழ் ள் ற் ன்".split(" ");
const letters = [...vowels, ...consonants];
const practiceMode = new URLSearchParams(window.location.search).get("practice");
const defaultLetters = new Map([["vowels", vowels], ["consonants", consonants]]).get(practiceMode) ?? letters;
let practiceLetters = defaultLetters;
const storageKey = "tamil-world.letter-garden.completed";
const listeningKey = "tamil-world.letter-garden.listening-completed";
const legacyKey = "tamil-world.letter-garden.short-a.completed";
const progress = document.querySelector("#progress");
const start = document.querySelector("#start");
const startMei = document.querySelector("#start-mei");
const startOptions = document.querySelector("#start-options");
const frogStage = document.querySelector("#frog-stage");
const flower = document.querySelector("#flower");
const practice = document.querySelector("#practice");
const levelTitle = document.querySelector("#level-title");
const switchLevel = document.querySelector("#switch-level");
const letterDisplay = document.querySelector("#letter");
const feedback = document.querySelector("#feedback");
const pauseFlight = document.querySelector("#pause-flight");
const listen = document.querySelector("#listen");
const audioStatus = document.querySelector("#audio-status");
const choices = [...document.querySelectorAll(".choices button")];
const recordings = new Map([
  ["அ", "01_a"], ["ஆ", "02_aa"], ["இ", "03_i"], ["ஈ", "04_ii"],
  ["உ", "05_u"], ["ஊ", "06_uu"], ["எ", "07_e"], ["ஏ", "08_ee"],
  ["ஐ", "09_ai"], ["ஒ", "10_o"], ["ஓ", "11_oo"], ["ஔ", "12_au"],
].map(([letter, label]) => [letter, `uyir-ezhuthukkal-cleaned/${label}.mp3${letter === "அ" ? "?v=2" : ""}`]));
for (const [letter, label] of [
  ["க்", "ka"], ["ங்", "nga"], ["ச்", "sa"], ["ஞ்", "nya"],
  ["ட்", "ta"], ["ண்", "na"], ["த்", "tha"], ["ந்", "na2"],
  ["ப்", "pa"], ["ம்", "ma"], ["ய்", "ya"], ["ர்", "ra"],
  ["ல்", "la"], ["வ்", "va"], ["ழ்", "zha"], ["ள்", "la2"],
  ["ற்", "rra"], ["ன்", "na3"],
]) {
  recordings.set(letter, `mei-recordings/mei-${label}.mp3`);
}
const pronunciation = new Audio();
pronunciation.preload = "none";
let audioRequest = 0;
let utterance;
let currentLetter;
let answered = false;
let listening = false;
let heardPrompt = false;
let successAudio;
const cheers = [
  "அருமையா புடிச்சிட்டியே!",
  "அடடே! நல்லா புடிச்சியே!",
  "அடடா! சரியா கண்டுபுடிச்சிட்டியே!",
  "அடேயப்பா! எம்புட்டு அழகா புடிச்சிருக்கே!",
  "சரியான எழுத்தைப் புடிச்சிருக்கியே!",
  "நல்லாப் பார்த்துப் புடிச்சிருக்கே!",
  "அழகா தேடிப் புடிச்சிட்டியே!",
  "துள்ளுற எழுத்தையும் புடிச்சிட்டியே!",
];
let unusedCheers = [];
let previousCheer;
const speech = window.speechSynthesis;
speech?.getVoices();

function chooseCheer() {
  if (unusedCheers.length === 0) unusedCheers = [...cheers];
  const eligible = unusedCheers.filter((phrase) => phrase !== previousCheer);
  const phrase = eligible[Math.floor(Math.random() * eligible.length)];
  unusedCheers.splice(unusedCheers.indexOf(phrase), 1);
  previousCheer = phrase;
  return phrase;
}

function getTamilVoice() {
  return speech?.getVoices().find((voice) => /^ta(?:[-_]|$)/i.test(voice.lang));
}

function loadProgress(key) {
  const completed = new Set();
  try {
    if (key === storageKey && localStorage.getItem(legacyKey) === "true") completed.add(vowels[0]);
    const saved = JSON.parse(localStorage.getItem(key));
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

const visualProgress = loadProgress(storageKey);
const listeningProgress = loadProgress(listeningKey);
let completed = visualProgress;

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

function setChoicesEnabled(enabled) {
  for (const choice of choices) {
    if (enabled) choice.removeAttribute("aria-disabled");
    else choice.setAttribute("aria-disabled", "true");
  }
}

function openLetter(letter) {
  currentLetter = letter;
  answered = false;
  heardPrompt = !listening;
  letterDisplay.textContent = listening ? "" : letter;
  switchLevel.hidden = !practiceLetters.every((item) => visualProgress.has(item));
  switchLevel.disabled = false;
  const group = vowels.includes(letter) ? vowels : consonants;
  feedback.textContent = "";
  feedback.lang = "en";
  flower.hidden = true;
  audioRequest++;
  pronunciation.pause();
  speech?.cancel();
  audioStatus.textContent = "";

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
    choice.classList.remove("correct", "incorrect");
  }
  setChoicesEnabled(heardPrompt);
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

async function playSuccessChime() {
  const AudioContext = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContext) return;
  try {
    successAudio ??= new AudioContext();
    if (successAudio.state === "suspended") await successAudio.resume();
    for (const [index, frequency] of [523.25, 659.25, 783.99].entries()) {
      const note = successAudio.createOscillator();
      const gain = successAudio.createGain();
      const time = successAudio.currentTime + index * 0.085;
      note.frequency.value = frequency;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.08, time + 0.02);
      gain.gain.linearRampToValueAtTime(0, time + 0.18);
      note.connect(gain).connect(successAudio.destination);
      note.start(time);
      note.stop(time + 0.18);
    }
  } catch {
    // The visual celebration still works when the browser blocks sound.
  }
}

function playCheer(phrase) {
  audioRequest++;
  pronunciation.pause();
  speech?.cancel();
  const voice = getTamilVoice();
  if (!voice || !window.SpeechSynthesisUtterance) {
    playSuccessChime();
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const fallbackTimer = setTimeout(resolve, 4500);
    const finish = () => {
      clearTimeout(fallbackTimer);
      resolve();
    };
    utterance = new window.SpeechSynthesisUtterance(phrase);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.onend = finish;
    utterance.onerror = finish;
    speech.speak(utterance);
  });
}

for (const choice of choices) {
  choice.addEventListener("click", async () => {
    if (answered || !heardPrompt) return;
    for (const option of choices) option.classList.remove("incorrect");
    if (choice.value !== currentLetter) {
      choice.classList.add("incorrect");
      feedback.textContent = "Try again!";
      return;
    }

    answered = true;
    switchLevel.disabled = true;
    const newMatch = !completed.has(currentLetter);
    completed.add(currentLetter);
    const finishedRound = newMatch && practiceLetters.every((letter) => completed.has(letter));
    const cheer = chooseCheer();
    updateProgress();
    try {
      localStorage.setItem(listening ? listeningKey : storageKey, JSON.stringify([...completed]));
      feedback.lang = "ta";
      feedback.textContent = finishedRound
        ? `${cheer} மொத்தம் ${practiceLetters.length} எழுத்துகள்!`
        : cheer;
    } catch {
      feedback.textContent = "You found it! This browser couldn’t save your progress.";
    }
    setChoicesEnabled(false);
    choice.classList.add("correct");
    flower.hidden = false;
    hopWithLetter();
    await Promise.all([
      playCheer(cheer),
      new Promise((resolve) => setTimeout(resolve, finishedRound ? 2500 : 1400)),
    ]);
    if (choice.matches(":focus-visible")) (listening ? listen : letterDisplay).focus({ preventScroll: true });
    openLetter(chooseLetter());
  });
}

pauseFlight.addEventListener("click", () => {
  const paused = pauseFlight.getAttribute("aria-pressed") !== "true";
  pauseFlight.setAttribute("aria-pressed", String(paused));
  pauseFlight.querySelector("span").textContent = paused ? "▶" : "⏸";
});

pronunciation.addEventListener("ended", () => {
  audioStatus.textContent = "";
});

function promptStarted(request) {
  if (request !== audioRequest || answered) return;
  heardPrompt = true;
  setChoicesEnabled(true);
}

async function playLetter() {
  if (answered) return;
  const request = ++audioRequest;
  const clip = recordings.get(currentLetter);
  audioStatus.textContent = "";
  if (clip) {
    try {
      if (pronunciation.getAttribute("src") !== clip) pronunciation.src = clip;
      pronunciation.currentTime = 0;
      await pronunciation.play();
      promptStarted(request);
      return;
    } catch {
      if (request !== audioRequest) return;
    }
  }

  const voice = getTamilVoice();
  if (!voice || !window.SpeechSynthesisUtterance) {
    audioStatus.textContent = clip
      ? "Audio didn’t play. Tap Listen to try again."
      : "Tamil audio needs a Tamil voice on this device.";
    return;
  }

  speech.cancel();
  utterance = new window.SpeechSynthesisUtterance(currentLetter);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.onstart = () => promptStarted(request);
  utterance.onend = () => promptStarted(request);
  utterance.onerror = () => {
    if (request === audioRequest) audioStatus.textContent = "Audio didn’t play. Tap Listen to try again.";
  };
  speech.speak(utterance);
}

function startPractice(selectedLetters) {
  practiceLetters = selectedLetters;
  updateProgress();
  startOptions.hidden = true;
  letterDisplay.hidden = listen.hidden = audioStatus.hidden = practice.hidden = false;
  openLetter(chooseLetter());
  letterDisplay.focus({ preventScroll: true });
}

start.addEventListener("click", () => startPractice(defaultLetters));
startMei.addEventListener("click", () => startPractice(consonants));
startMei.hidden = defaultLetters === consonants;
switchLevel.addEventListener("click", () => {
  listening = !listening;
  completed = listening ? listeningProgress : visualProgress;
  levelTitle.textContent = listening ? "Level 2 · Listen and catch" : "Level 1 · See and catch";
  switchLevel.textContent = listening ? "Back to Level 1" : "Level 2 · Listen and catch";
  letterDisplay.hidden = listening;
  updateProgress();
  openLetter(chooseLetter());
  (listening ? listen : letterDisplay).focus({ preventScroll: true });
});
listen.addEventListener("click", playLetter);
letterDisplay.addEventListener("click", playLetter);

updateProgress();
