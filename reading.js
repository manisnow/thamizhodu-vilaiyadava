import { words } from "./course.js";
import { vowels } from "./content.js";
/** @type {Array<{text:string,tiles:string[],audio:string,spoken?:string}>} */
const lexicon = [...words, ...vowels.map((v) => v.example)];
const extra = `
blue|நீல|நீ ல
runs|ஓடுகிறது|ஓ டு கி ற து|ஓடுது
jumps|குதிக்கிறது|கு தி க் கி ற து|குதிக்குது
sleeps|தூங்குகிறது|தூ ங் கு கி ற து|தூங்குது
home|வீட்டில்|வீ ட் டி ல்|வீட்ல
muthu|முத்து|மு த் து
pond|குளத்தில்|கு ள த் தி ல்|குளத்துல
swims|நீந்துகிறது|நீ ந் து கி ற து|நீந்துது
garden|தோட்டத்தில்|தோ ட் ட த் தி ல்|தோட்டத்துல
sees|பார்க்கிறது|பா ர் க் கி ற து|பாக்குது
seed|விதையை|வி தை யை
plants|நடுகிறது|ந டு கி ற து|நடுது
waters|ஊற்றுகிறது|ஊ ற் று கி ற து|ஊத்துது
water|தண்ணீர்|த ண் ணீ ர்|தண்ணி
blooms|மலர்கிறது|ம ல ர் கி ற து|மலருது
today|இன்று|இ ன் று|இன்னைக்கு
fish|மீனைப்|மீ னை ப்|மீனை
both|இருவரும்|இ ரு வ ரு ம்|ரெண்டு பேரும்
together|சேர்ந்து|சே ர் ந் து|சேர்ந்து
play|விளையாடுகிறார்கள்|வி ளை யா டு கி றா ர் க ள்|விளையாடுறாங்க
`
  .trim()
  .split("\n")
  .map((line) => {
    const [id, text, parts, spoken] = line.split("|");
    return { text, tiles: parts.split(" "), spoken, audio: "lex/" + id };
  });
lexicon.push(...extra);
/** @type {Array<[string,...Array<[string,string[]]>]>} */
export const books = [
  [
    "Colours",
    ["redHouse", ["சிவப்பு", "வீடு"]],
    ["greenHouse", ["பச்சை", "வீடு"]],
    ["blueHouse", ["நீல", "வீடு"]],
  ],
  [
    "Animals",
    ["catRun", ["பூனை", "ஓடுகிறது"]],
    ["catJump", ["பூனை", "குதிக்கிறது"]],
    ["catSleep", ["பூனை", "தூங்குகிறது"]],
  ],
  [
    "At home",
    ["ammaHome", ["வீட்டில்", "அம்மா"]],
    ["appaHome", ["வீட்டில்", "அப்பா"]],
    ["akkaHome", ["வீட்டில்", "அக்கா"]],
  ],
  [
    "In the garden",
    ["goatRun", ["ஆடு", "தோட்டத்தில்", "ஓடுகிறது"]],
    ["catHome", ["பூனை", "வீட்டில்", "தூங்குகிறது"]],
    ["fishSwim", ["மீன்", "குளத்தில்", "நீந்துகிறது"]],
  ],
  [
    "Muthu’s flower",
    ["plant", ["முத்து", "விதையை", "நடுகிறது"]],
    ["water", ["முத்து", "தண்ணீர்", "ஊற்றுகிறது"]],
    ["bloom", ["இன்று", "பூ", "மலர்கிறது"]],
  ],
  [
    "A pond friend",
    ["splash", ["முத்து", "குளத்தில்", "குதிக்கிறது"]],
    ["seeFish", ["முத்து", "மீனைப்", "பார்க்கிறது"]],
    ["playBall", ["இருவரும்", "சேர்ந்து", "விளையாடுகிறார்கள்"]],
  ],
];
export const lines = books.flatMap(([title, ...entries], g) =>
  entries.map((entry, n) => {
    const [picture, tiles] = entry;
    const glyph = tiles.join(" ");
    const parts = tiles.map((t) => lexicon.find((w) => w.text === t));
    if (parts.some((w) => !w)) throw Error(glyph);
    const audio = (g < 3 ? "phrases/" : "stories/") + "g" + g + "n" + n;
    return {
      glyph,
      parts,
      audio,
      latin: "",
      example: {
        text: glyph,
        picture,
        pictureName: glyph,
        audio,
        tiles: parts.flatMap((w) => w.tiles),
      },
      spoken: parts.map((w) => w.spoken || w.text).join(" "),
    };
  }),
);
export const narration = Object.fromEntries([
  ...extra
    .filter((w) => lines.some((l) => l.parts.includes(w)))
    .map((w) => [w.audio, w.spoken || w.text]),
  ...lines.map((l) => [l.audio, l.spoken]),
]);
