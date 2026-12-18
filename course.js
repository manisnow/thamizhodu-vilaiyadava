import { vowels, mei, combinations } from "./content.js";
export const roots = "k ng ch nj tt nn th n p m y r l v zh ll rr nh".split(" ");
export const families = ["Vallinam", "Mellinam", "Idaiyinam"];
export const familyTamil = ["வல்லினம்", "மெல்லினம்", "இடையினம்"];
export const familyRows = [
  [0, 8, 6, 2, 4, 16],
  [9, 7, 1, 3, 5, 17],
  [12, 11, 13, 10, 14, 15],
];
export const family = (i) =>
  familyRows.findIndex((row) => row.includes(i - 12));
export const syllable = (r, c) => 30 + 12 * r + c;
export const row = (r) => vowels.map((_, c) => syllable(r, c));
export const column = (i) => (i - 30) % 12;
export const base = (i) => Math.floor((i - 30) / 12);
export const signs = [
  "அ",
  "ா",
  "ி",
  "ீ",
  "ு",
  "ூ",
  "ெ",
  "ே",
  "ை",
  "ொ",
  "ோ",
  "ௌ",
];
function word(id, text, tiles, picture, pictureName) {
  return {
    audio: "words/" + id,
    text,
    tiles: tiles.split(" "),
    picture,
    pictureName,
  };
}
const fruit = word("pazham", "பழம்", "ப ழ ம்", "🍇🍊🍌", "fruit");
const examples = [
  word("akka", "அக்கா", "அ க் கா", "👧", "older sister"),
  null,
  word("pachai", "பச்சை", "ப ச் சை", "🟩", "green"),
  null,
  word("pattu", "பட்டு", "ப ட் டு", "🧣", "silk"),
  word("kan", "கண்", "க ண்", "👁️", "eye"),
  word("paththu", "பத்து", "ப த் து", "🔟", "ten"),
  word("thanthai", "தந்தை", "த ந் தை", "👨", "father"),
  word("appa", "அப்பா", "அ ப் பா", "👨", "father"),
  word("maram", "மரம்", "ம ர ம்", "🌳", "tree"),
  word("naai", "நாய்", "நா ய்", "🐕", "dog"),
  word("malar", "மலர்", "ம ல ர்", "🌸", "flower"),
  word("paal", "பால்", "பா ல்", "🥛", "milk"),
  word("avvai", "அவ்வை", "அ வ் வை", "👵", "Avvai"),
  fruit,
  word("thaal", "தாள்", "தா ள்", "📄", "paper"),
  word("kaatru", "காற்று", "கா ற் று", "💨", "wind"),
  word("meen", "மீன்", "மீ ன்", "🐟", "fish"),
];
export const consonants = mei.map((glyph, n) => ({
  glyph,
  audio: "mei/" + roots[n],
  latin: n === 17 ? "ṉ" : roots[n],
  example: examples[n],
}));
export const joined = combinations.map((glyph, n) => {
  const latin = roots[Math.floor(n / 12)] + vowels[n % 12].audio.slice(5);
  return {
    glyph,
    latin:
      (Math.floor(n / 12) === 17 ? "ṉ" : roots[Math.floor(n / 12)]) +
      (n % 12 === 7 ? "ē" : n % 12 === 10 ? "ō" : vowels[n % 12].latin),
    audio: "uyirmei/" + latin,
    example: null,
  };
});
export const pairs = [
  [5, 7, 17],
  [12, 15, 14],
  [11, 16],
].map((p) => p.map((n) => 12 + n));
const group = (title, indices, kind = "Family") => ({
  title,
  group: indices.map((i) => 12 + i),
  kind,
});
export const meiGardens = [
  { title: "The pulli dot", group: [12, 30], kind: "Pulli" },
  group("Vallinam · 1", [0, 8, 6]),
  group("Mellinam · 1", [9, 7, 1]),
  group("Idaiyinam · 1", [12, 11, 13]),
  group("Vallinam · 2", [2, 4, 16]),
  group("Mellinam · 2", [5, 3]),
  group("Idaiyinam · 2", [10, 14]),
  group("Mellinam · 3", [17, 9]),
  group("Idaiyinam · 3", [15, 13]),
  ...pairs.map((group, n) => ({
    title: ["Three N sounds", "Three L sounds", "Two R sounds"][n],
    kind: "Compare",
    group,
  })),
];
export const reading = [
  null,
  examples[12],
  word("kili", "கிளி", "கி ளி", "🦜", "parrot"),
  word("koodu", "கூடு", "கூ டு", "🪺", "nest"),
  word("kai", "கை", "கை", "✋", "hand"),
  word("kozhi", "கோழி", "கோ ழி", "🐓", "chicken"),
  examples[8],
];
export const stages = [
  { title: "3a · Chant", group: row(0), cols: [0, 1, 2], kind: "Chant" },
  ...[[1], [2, 3], [4, 5], [6, 7, 8], [9, 10, 11]].map((cols, n) => ({
    title: [
      "3b · Long A",
      "3c · I sounds",
      "3d · U sounds",
      "3e · Before",
      "3f · Wrap around",
    ][n],
    kind: "Combine",
    cols,
    group: [0, 8, 9, 6, 12, 13].map((r, j) =>
      syllable(r, cols[j % cols.length]),
    ),
  })),
  {
    title: "3g · Dots in words",
    kind: "Inside",
    group: [20, 12, 24],
    cols: [],
  },
];
export const themes = ["Family", "Food", "Animals", "Body", "Home", "Colours"];
export const vocabulary = [
  vowels[0].example,
  examples[8],
  examples[0],
  examples[12],
  fruit,
  word("muttai", "முட்டை", "மு ட் டை", "🥚", "egg"),
  vowels[1].example,
  examples[17],
  word("poonai", "பூனை", "பூ னை", "🐈", "cat"),
  examples[5],
  reading[4],
  word("kaal", "கால்", "கா ல்", "🦵", "leg"),
  word("veedu", "வீடு", "வீ டு", "🏠", "house"),
  word("vilakku", "விளக்கு", "வி ள க் கு", "🪔", "lamp"),
  word("kathavu", "கதவு", "க த வு", "🚪", "door"),
  word("sivappu", "சிவப்பு", "சி வ ப் பு", "🔴", "red"),
  examples[2],
  word("neelam", "நீலம்", "நீ ல ம்", "🔷", "blue"),
];
export const distractors = [
  "ஆ",
  "ஆ",
  "ஆ",
  "ள்",
  "ள",
  "மூ",
  "அ",
  "மி",
  "பு",
  "ன்",
  "கெ",
  "க",
  "வி",
  "ழ",
  "கா",
  "சீ",
  "பா",
  "ள",
];
export const extraReading = [
  null,
  vocabulary[11],
  examples[17],
  word("poo", "பூ", "பூ", "🌸", "flower"),
  vocabulary[5],
  word("kodu", "கொடு", "கொ டு", "🤲", "give"),
  null,
];
export const words = [
  ...new Set(
    [...examples, ...reading, ...extraReading, ...vocabulary].filter(Boolean),
  ),
];
export const scripts = {
  ...Object.fromEntries(familyTamil.map((text, i) => ["family/" + i, text])),
  ...Object.fromEntries(
    [...consonants, ...joined].map((x) => [x.audio, x.glyph]),
  ),
  ...Object.fromEntries(words.map((w) => [w.audio, w.text])),
};
