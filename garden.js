const storageKey = "tamil-world.letter-garden.short-a.completed";
const targetLetter = "அ";
const progress = document.querySelector("#progress");
const feedback = document.querySelector("#feedback");
const replay = document.querySelector("#replay");
const listen = document.querySelector("#listen");
const audioStatus = document.querySelector("#audio-status");
const choices = [...document.querySelectorAll(".choices button")];
let answered = false;
let currentSpeech;

function hasSavedProgress() {
  try {
    return localStorage.getItem(storageKey) === "true";
  } catch {
    return false;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, "true");
    return true;
  } catch {
    return false;
  }
}

function showCompleted(message) {
  answered = true;
  progress.textContent = "1 of 1 lessons complete";
  progress.classList.add("complete");
  feedback.textContent = message;
  replay.hidden = false;

  for (const choice of choices) {
    choice.setAttribute("aria-disabled", "true");
    choice.classList.remove("incorrect");
    choice.classList.toggle("correct", choice.value === targetLetter);
  }
}

for (const choice of choices) {
  choice.addEventListener("click", () => {
    if (answered) return;

    for (const option of choices) option.classList.remove("incorrect");

    if (choice.value !== targetLetter) {
      choice.classList.add("incorrect");
      feedback.textContent = "Try again! Look closely at the big letter.";
      return;
    }

    const saved = saveProgress();
    showCompleted(saved
      ? "You found it! Your lesson is complete."
      : "You found it! This browser couldn’t save your progress.");
  });
}

replay.addEventListener("click", () => {
  answered = false;
  feedback.textContent = "";

  for (const choice of choices) {
    choice.removeAttribute("aria-disabled");
    choice.classList.remove("correct", "incorrect");
  }

  choices[0].focus();
  replay.hidden = true;
});

listen.addEventListener("click", () => {
  const speech = window.speechSynthesis;
  const tamilVoice = speech?.getVoices().find((voice) => /^ta(?:[-_]|$)/i.test(voice.lang));

  if (!tamilVoice || !window.SpeechSynthesisUtterance) {
    audioStatus.textContent = "A Tamil voice is unavailable. Say a short “ah.”";
    return;
  }

  const utterance = new SpeechSynthesisUtterance(targetLetter);
  utterance.voice = tamilVoice;
  utterance.lang = tamilVoice.lang;
  utterance.rate = 0.85;
  currentSpeech = utterance;
  utterance.onend = () => {
    if (currentSpeech === utterance) audioStatus.textContent = "";
  };
  utterance.onerror = () => {
    if (currentSpeech === utterance) audioStatus.textContent = "Audio didn’t play. Say a short “ah.”";
  };

  speech.cancel();
  audioStatus.textContent = "Playing Tamil pronunciation…";
  speech.speak(utterance);
});

if (hasSavedProgress()) showCompleted("You’ve already completed this lesson.");
