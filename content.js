/** @typedef {{text:string,tiles:string[],picture:string,pictureName:string,audio:string}} Word */
/** @typedef {{glyph:string,latin:string,kind:'kuril'|'nedil',pair:string|null,audio:string,example:Word}} Letter */
/** @type {Letter[]} */
export const vowels = [];
/** @param {string} glyph @param {string} latin @param {Letter['kind']} kind @param {string|null} pair @param {string} name @param {string} text @param {string[]} tiles @param {string} picture @param {string} pictureName */
function add(
  glyph,
  latin,
  kind,
  pair,
  name,
  text,
  tiles,
  picture,
  pictureName,
) {
  vowels.push({
    glyph,
    latin: latin === "ee" ? "ē" : latin === "oo" ? "ō" : latin,
    kind,
    pair,
    audio: "uyir/" + latin,
    example: { text, tiles, picture, pictureName, audio: "words/" + name },
  });
}
add("அ", "a", "kuril", "ஆ", "amma", "அம்மா", ["அ", "ம்", "மா"], "👩", "mother");
add("ஆ", "aa", "nedil", "அ", "aadu", "ஆடு", ["ஆ", "டு"], "🐐", "goat");
add("இ", "i", "kuril", "ஈ", "ilai", "இலை", ["இ", "லை"], "🍃", "leaf");
add("ஈ", "ii", "nedil", "இ", "ee", "ஈ", ["ஈ"], "🪰", "fly");
add("உ", "u", "kuril", "ஊ", "uppu", "உப்பு", ["உ", "ப்", "பு"], "🧂", "salt");
add("ஊ", "uu", "nedil", "உ", "oosi", "ஊசி", ["ஊ", "சி"], "🪡", "needle");
add("எ", "e", "kuril", "ஏ", "eli", "எலி", ["எ", "லி"], "🐭", "mouse");
add("ஏ", "ee", "nedil", "எ", "aeni", "ஏணி", ["ஏ", "ணி"], "🪜", "ladder");
add(
  "ஐ",
  "ai",
  "nedil",
  null,
  "ainthu",
  "ஐந்து",
  ["ஐ", "ந்", "து"],
  "✋",
  "five fingers",
);
add(
  "ஒ",
  "o",
  "kuril",
  "ஓ",
  "ottagam",
  "ஒட்டகம்",
  ["ஒ", "ட்", "ட", "க", "ம்"],
  "🐪",
  "camel",
);
add("ஓ", "oo", "nedil", "ஒ", "odam", "ஓடம்", ["ஓ", "ட", "ம்"], "🛶", "boat");
add(
  "ஔ",
  "au",
  "nedil",
  null,
  "auvai",
  "ஔவை",
  ["ஔ", "வை"],
  "👵",
  "Avvai, the poet",
);
export const lessons = [[0, 1], [2, 3], [4, 5], [6, 7], [8], [9, 10], [11]];
export const contrasts = [
  [0, 1],
  [2, 3],
  [4, 5],
  [6, 7, 8],
  [9, 10, 11],
];
// Regular forms share a row-major index with the combining activities.
const bases = "க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன".split(" ");
export const mei = bases.map((b) => b + "்");
const signs = ["", "ா", "ி", "ீ", "ு", "ூ", "ெ", "ே", "ை", "ொ", "ோ", "ௌ"];
const uForms =
  "கு கூ ஙு ஙூ சு சூ ஞு ஞூ டு டூ ணு ணூ து தூ நு நூ பு பூ மு மூ யு யூ ரு ரூ லு லூ வு வூ ழு ழூ ளு ளூ று றூ னு னூ".split(
    " ",
  );
export const combinations = bases.flatMap((b, n) =>
  signs.map((s, j) => (j === 4 || j === 5 ? uForms[n * 2 + j - 4] : b + s)),
);
export const cheers = [
  "அருமையா புடிச்சிட்டியே!",
  "அடடே! நல்லா புடிச்சியே!",
  "அடடா! சரியா கண்டுபுடிச்சிட்டியே!",
  "அடேயப்பா! எம்புட்டு அழகா புடிச்சிருக்கே!",
  "சரியான எழுத்தைப் புடிச்சிருக்கியே!",
  "நல்லாப் பார்த்துப் புடிச்சிருக்கே!",
  "அழகா தேடிப் புடிச்சிட்டியே!",
  "துள்ளுற எழுத்தையும் புடிச்சிட்டியே!",
].map((text, n) => ({ text, audio: "praise/" + (n + 1) }));
