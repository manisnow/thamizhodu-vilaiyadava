/**
 * English source phrases are stable message keys. Register new feature copy
 * before rendering it, then use ui() in HTML or t() for native plain text.
 * Course content and the authored Tamil audio transcripts are never split.
 */
const catalog = new Map();
const templates = new Map();
const slots = (message) => Array.from(message.matchAll(/\{(\w+)\}/g), m=>m[1]);

export function registerTranslations(entries) {
  for (const [english, tamil] of Object.entries(entries)) {
    if (!english.trim() || typeof tamil !== "string" || !tamil.trim()) throw Error("Missing translation for " + english);
    const names = slots(english);
    if ([...names].sort().join() !== slots(tamil).sort().join()) throw Error("Translation placeholder mismatch for " + english);
    catalog.set(english, tamil);
    if (names.length) {
      const pattern = english.split(/\{\w+\}/).map(text=>text.replace(/[.*+?^$()|[\]\\]/g,"\\$&")).join("(.+?)");
      templates.set(english,{regex:new RegExp("^"+pattern+"$"),names});
    }
  }
}

registerTranslations({
  "Tamil World":"தமிழுலகம்",
  "Letter Garden":"எழுத்துத் தோட்டம்",
  "Continue":"தொடரலாம்",
  "Set up my adventure":"என் சாகசம் தொடங்கலாம்",
  "Start playing":"விளையாடத் தொடங்கலாம்",
  "Change friend or language":"நண்பனை அல்லது மொழியை மாற்று",
  "Daily review":"மீள்பயிற்சி",
  "My garden":"என் தோட்டம்",
  "Free play":"சுதந்திர விளையாட்டு",
  "Butterfly rush":"வண்ணத்துப்பூச்சி வேட்டை",
  "Story shelf":"கதைக்கூடம்",
  "Listen only":"கேட்டு மகிழலாம்",
  "Parents":"பெற்றோர்",
  "Your path":"உன் பயணம்",
  "Explore":"தேடிப் பார்ப்போம்",
  "Map":"பயண வரைபடம்",
  "Home":"முகப்பு",
  "Settings":"அமைப்புகள்",
  "Instruction language":"வழிகாட்டுவதற்கான மொழி",
  "Save a copy often. Clearing this browser's data removes local progress.":"பலமுறை நகலை சேமிக்கவும். இந்தத் தேடுபொறির தகவல் நீக்கினால் உள்ளூர் முன்னேற்றம் நீக்கப்படும்.",
  "Download unreadable save":"படிக்க முடியாத சேமிப்பைப் பதிவிறக்கவும்",
  "Save recovered progress":"மீட்டுக்கொள்ளப்பட்ட முன்னேற்றத்தைச் சேமிக்கவும்",
  "Rewards":"பரிசுகள்",
  "Play":"விளையாடலாம்",
  "Pause":"சற்று நிறுத்து",
  "Resume":"தொடரலாம்",
  "Listen":"கேள்",
  "Repeat":"மீண்டும் கேள்",
  "Try again":"மீண்டும் முயல்வோம்",
  "Next":"அடுத்து",
  "Finish":"முடிக்கலாம்",
  "Done":"முடித்தேன்",
  "Start here?":"இங்கே தொடங்கலாமா?",
  "Start here":"இங்கே தொடங்கலாம்",
  "Let's start here":"இங்கே நன்றாக தொடங்கலாம்",
  "Choose your language":"உன் மொழியைத் தேர்வு செய்",
  "Choose a friend":"உன் நண்பனைத் தேர்வு செய்",
  "What can you read?":"நீ என்ன படிக்கக் கூடியவை?",
  "Try a few questions":"சில கேள்விகளை முயல்வோம்",
  "Skip":"தவிர்",
  "Meet the vowels":"உயிர் எழுத்துகளை சந்திப்போம்",
  "Try word pictures":"சொல் வரிசைப் படங்களை முயல்வோம்",
  "Build a sentence":"வாக்கியம் உருவாக்கு",
  "Keep playing":"தொடர்ந்து விளையாடு",
  "Meet Muthu":"முத்துவைச் சந்திப்போம்",
  "Muthu · Replay instructions":"முத்து · மீண்டும் கேட்டுப் பார்",
  "Turn sound on":"ஒலியை இயக்கு",
  "Mute":"ஒலியை நிறுத்து",
  "Loading your garden…":"உன் தோட்டம் திறக்கிறது…",
  "The garden couldn’t load. Check your connection and try again.":"தோட்டம் திறக்கவில்லை. இணைய இணைப்பைப் பார்த்துவிட்டு மீண்டும் முயல்வோம்.",
  "Garden progress":"தோட்டப் பயணத்தில் உன் முன்னேற்றம்",
  "Garden complete":"தோட்டத்தை முடித்துவிட்டாய்",
  "You practiced":"நீ பழகியவை",
  "Sticker stop":"உனக்கான ஒட்டுப்படம்",
  "Try this next":"இதை அடுத்து முயல்வோம்",
  "Try a new set":"வேறு எழுத்துகளுடன் முயல்வோம்",
  "Next garden":"அடுத்த தோட்டம்",
  "Finish 4 combining gardens":"உயிர்மெய்த் தோட்டங்களில் நான்கை முடி",
  "Finish 4 Level 3 gardens to open":"மூன்றாம் நிலையில் நான்கு தோட்டங்களை முடி",
  "Finish Level {n} to open":"திறக்க, நிலை {n} முடி",
  "Finish Level {n}":"நிலை {n} முடி",
  "{count} of {total} gardens complete":"{total} தோட்டங்களில் {count} முடிந்தன",
  "{n} correct":"சரியான விடைகள் {n}",
  "Mixed check · best {n}/20":"கலப்புப் பயிற்சியில் மிக உயர்ந்த மதிப்பெண் {n}/20",
  "Learning · {n} Mastered · {m}":"பழகி வருபவை · {n} கற்றவை · {m}",
  "Garden {n}":"தோட்டம் {n}",
  "{n} / 20 · Goal 18":"{n} / 20 · இலக்கு 18",
  "Picture {n} of {total}":"{total} ஓவியங்களில் {n} ஆம் ஓவியம்",
  "First seed":"முதல் விதை",
  "Second seed":"இரண்டாம் விதை",
  "Tap ① then ②":"முதலில் ① பிறகு ② தொடு",
  "Grow the letter":"எழுத்தை வளர்ப்போம்",
  "Meet":"அறிவோம்",
  "Choose":"தேர்ந்தெடு",
  "Mix":"கலப்புப் பயிற்சி",
  "Build":"சேர்ப்போம்",
  "Story":"கதை",
  "Meet the letter":"எழுத்தை அறிவோம்",
  "Say the word":"சொல்லிப் பார்ப்போம்",
  "Listen, then say it aloud.":"கேட்டு, நீயும் சொல்லிப் பார்.",
  "I said it":"சொல்லிவிட்டேன்",
  "See & catch":"பார்த்துப் பிடி",
  "Listen & catch":"கேட்டுப் பிடி",
  "Hear {glyph} and compare strokes":"{glyph} என்ற ஒலியைக் கேட்டு வரிகளை ஒப்பிடு",
  "Hear {glyph}":"{glyph} ஒலியைக் கேள்",
  "Catch {glyph}":"{glyph} பிடி",
  "Trace {glyph}":"{glyph} மேல் விரலால் எழுது",
  "Add {glyph}":"{glyph} சேர்த்திடு",
  "Place sign on {glyph}":"{glyph} மீது குறியைச் சேர்",
  "Trace க, then add the dot":"க எழுதி மேலே புள்ளி வை",
  "Clear tracing":"எழுதியதை அழி",
  "Feed Muthu":"முத்துவுக்கு ஊட்டுவோம்",
  "Short or long?":"குறிலா, நெடிலா?",
  "Remember the pair":"இணையை நினைவில் வை",
  "Which is different?":"வேறுபட்டது எது?",
  "Search the flowers":"பூக்களுக்குள் தேடு",
  "Hide & find":"மறைத்துத் தேடுவோம்",
  "Read with Muthu":"முத்துவுடன் படிப்போம்",
  "Say it with Muthu":"முத்துவுடன் சொல்வோம்",
  "Change one word":"ஒரு சொல்லை மாற்று",
  "Build it":"சொற்களைச் சேர்ப்போம்",
  "What did Muthu pour?":"முத்து என்ன ஊற்றியது?",
  "Who did Muthu see?":"முத்து யாரைப் பார்த்தது?",
  "Read and find":"படித்துக் கண்டுபிடி",
  "Listen and find":"கேட்டுக் கண்டுபிடி",
  "Listen, then say it":"கேட்டு, நீயும் சொல்",
  "Build the word":"சொல்லை உருவாக்கு",
  "Find the word":"சொல்லைக் கண்டுபிடி",
  "Read and find the picture":"படித்து ஓவியத்தைக் கண்டுபிடி",
  "Which picture?":"எந்த ஓவியம்?",
  "Record":"குரலைப் பதிவு செய்",
  "Record again":"மீண்டும் பதிவு செய்",
  "Clear recording":"பதிவை அழி",
  "Opening mic…":"ஒலிவாங்கி திறக்கிறது…",
  "Mic unavailable · Try again":"ஒலிவாங்கி கிடைக்கவில்லை · மீண்டும் முயல்வோம்",
  "Hear me":"என் குரலைக் கேட்போம்",
  "■ Stop":"■ நிறுத்து",
  "Stop":"நிறுத்து",
  "Hard":"வலிய ஓசை",
  "Nasal":"மூக்கொலி",
  "Middle":"இடையோசை",
  "Drop the dot":"புள்ளியை நீக்கு",
  "After":"எழுத்துக்குப் பின்",
  "Above":"எழுத்துக்கு மேல்",
  "Before":"எழுத்துக்கு முன்",
  "Around both sides":"இருபுறமும்",
  "Look at the curve":"வளைவைப் பார்",
  "The dot takes the sound’s tail away":"புள்ளி வைத்தால் உயிரொலி நீங்கும்",
  "Listen for the difference":"ஓசை வேறுபாட்டைக் கேள்",
  "Pick the family":"எந்த இனம்?",
  "Read together":"சேர்ந்து படிப்போம்",
  "Find the missing letter":"விடுபட்ட எழுத்தைக் கண்டுபிடி",
  "Chant with me":"என்னுடன் ஓதலாம்",
  "See what changes":"என்ன மாறுகிறது என்று பார்",
  "Which sign is missing?":"விடுபட்ட குறி எது?",
  "Pick a sign, then tap the letter":"குறியைத் தேர்ந்தெடுத்து எழுத்தைத் தொடு",
  "Listen, then say it back.":"கேட்டு, நீயும் சொல்லிப் பார்.",
  "All done!":"முடித்துவிட்டாய்!",
  "Curl the tip back":"நுனி நாக்கைப் பின்னால் மடக்கு",
  "Touch the upper teeth":"மேல் பற்களை நாக்கால் தொடு",
  "Touch just behind the teeth":"பற்களுக்குச் சற்றுப் பின்னால் தொடு",
  "Tip behind the teeth":"நுனி நாக்கைப் பற்களுக்குப் பின்னால் வை",
  "Curve up without touching":"மேலே படாமல் நாக்கை வளை",
  "One light tap":"நுனி நாக்கால் மெதுவாக ஒருமுறை தொடு",
  "A stronger trill":"நாக்கைச் சற்று வலுவாக அதிரவிடு",
  "Tongue position from the side":"நாக்கின் அமைப்பு, பக்கவாட்டுப் பார்வை",
  "Different strokes":"வேறுபடும் வரிகள்",
  "Uyir":"உயிர்",
  "Mei":"மெய்",
  "Uyirmei":"உயிர்மெய்",
  "Aytham":"ஆய்தம்",
  "Three dots form ஃ, as in எஃகு (steel).":"மூன்று புள்ளிகள் ஃ உருவாக்குகின்றன, எஃகு (steel) என்ற சொல்லில் வரும் ஆய்தம் போல.",
  "Find ஃ":"ஃ ஐ கண்டுபிடி",
  "Words":"சொற்கள்",
  "Uyir · Vowels":"உயிரெழுத்துகள்",
  "Mei · Consonants":"மெய்யெழுத்துகள்",
  "Uyirmei · Combinations":"உயிர்மெய்யெழுத்துகள்",
  "Single words":"தனிச் சொற்கள்",
  "Two words":"இரண்டு சொற்கள்",
  "Sentences":"சொற்றொடர்கள்",
  "The pulli dot":"மெய்ப்புள்ளி",
  "Vallinam":"வல்லினம்",
  "Mellinam":"மெல்லினம்",
  "Idaiyinam":"இடையினம்",
  "Vallinam · {n}":"வல்லினம் · {n}",
  "Mellinam · {n}":"மெல்லினம் · {n}",
  "Idaiyinam · {n}":"இடையினம் · {n}",
  "Three N sounds":"ந, ண, ன ஒலிகள்",
  "Three L sounds":"ல, ள, ழ ஒலிகள்",
  "Two R sounds":"ர, ற ஒலிகள்",
  "3a · Chant":"3அ · சேர்ந்து ஓதலாம்",
  "3b · Long A":"3ஆ · ஆ ஒலி",
  "3c · I sounds":"3இ · இ, ஈ ஒலிகள்",
  "3d · U sounds":"3ஈ · உ, ஊ ஒலிகள்",
  "3e · Before":"3உ · முன்னால் வரும் குறிகள்",
  "3f · Wrap around":"3ஊ · இருபுறமும் வரும் குறிகள்",
  "3g · Dots in words":"3எ · சொற்களில் புள்ளி",
  "Mixed check":"கலப்புப் பயிற்சி",
  "Family":"குடும்பம்",
  "Food":"உணவு",
  "Animals":"விலங்குகள்",
  "Body":"உடல்",
  "Colours":"வண்ணங்கள்",
  "At home":"வீட்டில்",
  "In the garden":"தோட்டத்தில்",
  "Muthu’s flower":"முத்துவின் பூ",
  "A pond friend":"குளத்து நண்பன்",
  "Muthu’s pond":"முத்துவின் குளம்",
  "Plant here":"இங்கே நடு",
  "Pick a flower to move or recolour. Finish a garden to grow one.":"பூவை இடம் மாற்றவோ வண்ணம் மாற்றவோ அதைத் தொடு. ஒரு தோட்டத்தை முடித்தால் ஒரு பூ மலரும்.",
  "Choose a spot or a flower.":"ஓர் இடத்தையோ பூவையோ தேர்ந்தெடு.",
  "Dress Muthu":"முத்துவை அழகுபடுத்து",
  "Stickers":"ஒட்டுப்படங்கள்",
  "No hat":"தொப்பி வேண்டாம்",
  "Finish a story to keep it here.":"ஒரு கதையை முடித்தால் இங்கே மீண்டும் படிக்கலாம்.",
  "Master a letter to catch butterflies":"ஒரு எழுத்தை நன்கு பழகிவிட்டு வண்ணத்துப்பூச்சி பிடிக்கலாம்",
  "Meet a letter to start review":"முதலில் ஓர் எழுத்தை அறிந்துகொள்வோம்",
  "Mastered":"கற்றது",
  "Learning":"பழகுகிறேன்",
  "Seen":"பார்த்தேன்",
  "New":"புதியது",
  "✓ Mastered · ◒ Learning · ◇ Seen · ○ New":"✓ கற்றது · ◒ பழகுகிறேன் · ◇ பார்த்தேன் · ○ புதியது",
  "Enter":"உள்ளே செல்",
  "Please try again":"மீண்டும் முயலுங்கள்",
  "What is {n} + 18?":"{n} + 18 எவ்வளவு?",
  "Sound":"ஒலி",
  "Transliteration":"ஆங்கில எழுத்துகளில் ஒலிப்பு",
  "Soft music":"மெல்லிசை",
  "Open early":"முன்கூட்டியே திற",
  "Progress":"முன்னேற்றம்",
  "Words learned":"கற்ற சொற்கள்",
  "Most missed pairs":"அடிக்கடி குழப்பும் இணைகள்",
  "None yet":"இதுவரை இல்லை",
  "Export JSON":"தரவைக் கோப்பாகச் சேமி",
  "Import JSON":"கோப்பிலிருந்து ஏற்று",
  "Reset progress":"முன்னேற்றத்தை அழி",
  "This backup could not be read.":"இந்தச் சேமிப்புக் கோப்பைப் படிக்க முடியவில்லை.",
  "Replace all saved progress on this device?":"இந்தக் கருவியில் சேமித்த முன்னேற்றம் அனைத்தையும் மாற்ற வேண்டுமா?",
  "All activities use a synthetic female Tamil voice. Until native recordings arrive, long vowels are stretched to about 2 to 2.5 times the short duration for practice. The audio is stored with the game and balanced for consistent volume.":"இப்போது செயற்கையாக உருவாக்கிய தமிழ்ப் பெண் குரல் ஒலிக்கிறது. பயிற்சிக்காக நெடில் ஒலி குறிலைப் போல 2 முதல் 2.5 மடங்கு நீட்டப்பட்டுள்ளது. சீரான ஒலியளவுடன் பதிவுகள் விளையாட்டிலேயே உள்ளன.",
  "Seen means introduced. Learning means at least one correct answer. Mastered means correct answers in two types of activity across two visits. A flower means every garden target was answered correctly at least once, including guided retries.":"பார்த்தேன் என்பது அறிமுகம். ஒருமுறை சரியாக விடையளித்தால் பழகுகிறேன் எனக் காட்டும். இரு வேளைகளில் இரு வகைப் பயிற்சிகளில் சரியான விடை அளித்தால் கற்றது எனக் காட்டும். உதவியுடன் செய்தவை உட்பட ஒவ்வொன்றுக்கும் ஒருமுறையாவது சரியாக விடையளித்தால் ஒரு பூ மலரும்.",
  "Mixed check counts first answers only. 18 of 20 completes the check. Practice after a miss does not change that score.":"கலப்புப் பயிற்சியில் முதல் விடை மட்டுமே கணக்கில் வரும். 20 இல் 18 சரியாக இருந்தால் பயிற்சி நிறைவடையும். திருத்திப் பழகுவது மதிப்பெண்ணை மாற்றாது.",
  "ē and ō are long e and o. ṉ marks ன். The letter ச் is introduced as “ch”. In words it can sound like “s”, as in சிவப்பு (sivappu).":"ஏ, ஓ ஆகியவை எ, ஒ ஆகியவற்றின் நெடில்கள். ன் எழுத்துக்கு வேறு குறி உண்டு. ச் ஒலிக்கும் சிவப்பு என்ற சொல்லில் வரும் சி ஒலிக்கும் உள்ள வேறுபாட்டைக் கவனியுங்கள்.",
  "Older saves use one known success per successful session as a minimum count.":"பழைய சேமிப்புகளில் ஒவ்வொரு வெற்றிப் பயிற்சிக்கும் குறைந்தது ஒரு சரியான விடை கணக்கில் கொள்ளப்படுகிறது.",
});

// Tamil-first legacy prompts also get English instruction text. The Tamil
// lesson itself (glyphs, vocabulary and the audio transcript) stays in Tamil.
const prompts = new Map(Object.entries({
  "நான் முத்து! என் குளத்தில் மீண்டும் பூக்கள் மலர உதவுவாயா?":"I’m Muthu! Help me bring flowers back to my pond.",
  "என்ன சுவை!":"Delicious!",
  "நன்று!":"Well done!",
  "கண்டுபிடித்துவிட்டாயே!":"You found it!",
  "சேர்ந்து முயல்வோம்":"Let’s try together",
  "இந்த இனத்தின் பெயரைக் கேள்":"Listen to the family name",
  "இதைக் கேள்":"Listen to this",
  "ஒப்பிட்டுப் பார்":"Compare with",
  "மீண்டும் முயல்வோம்":"Try again",
  "நன்றாகப் பழகினாய்!":"Good practice!",
  "அருமை!":"Wonderful!",
  "குறில் •":"Short •",
  "நெடில் ••":"Long ••",
}));

function fill(text, params) {
  return text.replace(/\{(\w+)\}/g, (whole, name) =>
    Object.hasOwn(params, name) ? String(params[name]) : whole);
}

function pair(key, params = {}) {
  const source = String(key);
  if (catalog.has(source)) return { ta:fill(catalog.get(source),params), en:fill(source,params) };
  if (prompts.has(source)) return {ta:source,en:prompts.get(source)};
  for (const [template, {regex,names}] of templates) {
    const found = regex.exec(source);
    if (!found) continue;
    const args = Object.fromEntries(names.map((name,index)=>[name, found[index+1]]));
    return {ta:fill(catalog.get(template),args),en:source};
  }
  return null;
}

// Dynamic labels on the older cards contain nested garden names, symbols
// and counters. Match complete strings, never fragments of a Tamil word.
function resolve(text, context=null) {
  const source = text.trim().replace(/\s+/g, " ");
  const direct = pair(source);
  if (source === "Home" && context?.closest(".parents, [data-start], [data-list], h3, .dim, .pond")) return {ta:"வீடு",en:source};
  if (direct) return direct;
  const prefix = source.match(/^(?:(?:\p{Extended_Pictographic}|\uFE0F|⌂|⇢|♫|★|◒|◇|○|✓|▷|Ⅱ|■|▶)\s*)+/u)?.[0] || "";
  const withoutPrefix = source.slice(prefix.length);
  const suffix = withoutPrefix.match(/(?:\s*[\p{Extended_Pictographic}\uFE0F→])+$/u)?.[0] || "";
  const key = withoutPrefix.slice(0,withoutPrefix.length - suffix.length);
  const result = (ta) => ({ta:prefix+ta+suffix, en:key});
  const simple = pair(key);
  if (simple) return {ta:prefix+simple.ta+suffix,en:simple.en};
  const nested = name => pair(name)?.ta ?? name;
  let m;
  if ((m = /^LEVEL (\d+) · (.+)$/.exec(key))) return result("நிலை "+m[1]+" · "+nested(m[2]));
  if ((m = /^(\d+) days? this week · 🌼 (\d+)$/.exec(key))) return result("இந்த வாரம் "+m[1]+(m[1]==="1"?" நாள்":" நாட்கள்")+" · 🌼 "+m[2]);
  if ((m = /^(\d+)\. (.+)$/.exec(key))) return result(m[1]+". "+nested(m[2]));
  if ((m = /^(.+) · (\d+\/\d+)$/.exec(key))) return result(nested(m[1])+" · "+m[2]);
  if ((m = /^(.+) · Chant$/.exec(key))) return result(m[1]+" · சேர்ந்து ஓதலாம்");
  if ((m = /^First finish (.+)$/.exec(key))) return result("முதலில் முடிக்க வேண்டியது "+nested(m[1]));
  if ((m = /^We’ll save your place in (.+)\.$/.exec(key))) return result(nested(m[1])+" பகுதியில் நீ விட்ட இடத்தைச் சேமிப்போம்.");
  if ((m = /^(.+) complete!$/.exec(key))) return result(nested(m[1])+" முடிந்தது!");
  return null;
}

export const languages = ["ta","bi","en"];
let mode = "bi";
let root;
let observer;
export const getLanguage = () => mode;
export const hasTranslation = key => !!resolve(key);
export function graphemes(value) {
  const normalized = String(value).normalize("NFC");
  if (typeof Intl.Segmenter === "function") {
    return Array.from(new Intl.Segmenter("ta", {granularity:"grapheme"}).segment(normalized), x=>x.segment);
  }
  // Tamil akshara fallback for older browsers without Intl.Segmenter.
  return normalized.match(/\P{M}\p{M}*|\p{M}+/gu) ?? [];
}

const html = value => value.replaceAll("&","&amp;").replaceAll("<","&lt;")
  .replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");

function translated(key,params) {
  const found=pair(key,params) ?? resolve(fill(key,params));
  if (found) return found;
  const raw=fill(key,params);
  return {ta:raw,en:raw};
}
function plain({ta,en}) {
  return mode === "en" ? en : (mode === "ta" || en===ta) ? ta : ta+" · "+en;
}
export function t(key, params={}) {
  return plain(translated(key,params));
}

function body({ta,en}) {
  if (mode === "en") return html(en);
  if (mode === "ta" || en===ta) return html(ta);
  return html(ta)+' <span lang="en" class="l10n-en">'+html(en)+'</span>';
}
function markup(text) {
  return '<bdi class="l10n" data-l10n-ta="'+html(text.ta)+'" data-l10n-en="'+html(text.en)+'" lang="'+(mode==="en"?"en":"ta")+'">'+body(text)+'</bdi>';
}
export function ui(key,params={}) {
  return markup(translated(key,params));
}

const skip = '[data-no-i18n], [translate="no"], .shape, script, style, code, textarea, .l10n';
const attrNames = ["aria-label","title","placeholder","alt"];
const original = new WeakMap();

function localizeAttributes(element) {
  for (const key of attrNames) {
    const current = element.getAttribute(key);
    if (!current) continue;
    const source = original.get(element) ?? {};
    const entry = source[key];
    const translation = entry?.last === current ? entry.pair : resolve(current,element);
    if (!translation) continue;
    const last=plain(translation);
    source[key]={pair:translation,last};
    original.set(element,source);
    if (current !== last) element.setAttribute(key,last);
  }
}

function translateText(node) {
  const text=node.data;
  if(!/[a-zA-Z\u0B80-\u0BFF]/.test(text)) return;
  const message=resolve(text,node.parentElement);
  if(!message || message.ta===message.en) return;
  const parent=node.parentElement;
  if(parent.matches("option, title")) return;
  const tag=document.createElement("bdi");
  tag.className="l10n";
  tag.dataset.l10nTa=message.ta;
  tag.dataset.l10nEn=message.en;
  tag.lang=mode==="en"?"en":"ta";
  tag.innerHTML=body(message);
  node.replaceWith(text.match(/^\s*/)[0],tag,text.match(/\s*$/)[0]);
}

function visit(node) {
  if(node.nodeType===Node.TEXT_NODE) return translateText(node);
  if(node.nodeType!==Node.ELEMENT_NODE||node.matches(skip)) return;
  localizeAttributes(node);
  if(node.localName==="svg"||node.hasAttribute("aria-hidden")) return;
  for(const child of Array.from(node.childNodes)) visit(child);
}

export function localize(target=root) {
  if(target)visit(target);
}

export function setLanguage(value) {
  mode=languages.includes(value)?value:"bi";
  if(typeof document==="undefined")return;
  document.documentElement.lang=mode==="en"?"en":"ta";
  document.documentElement.dataset.language=mode;
  if(root) {
    root.querySelectorAll(".l10n[data-l10n-ta]").forEach(node=>{
      node.lang=mode==="en"?"en":"ta";
      node.innerHTML=body({ta:node.dataset.l10nTa,en:node.dataset.l10nEn});
    });
    localize();
  }
}

export function installLocalization(target, initial="bi") {
  observer?.disconnect();
  root=target;
  setLanguage(initial);
  // New screens replace #game contents. Do not rebuild controls, replace
  // edited input values or lose listeners when changing the language.
  observer=new MutationObserver(records=>{
    for(const change of records){
      const container=change.target instanceof Element?change.target:change.target.parentElement;
      if(!container || !root.contains(container)||container.closest(skip)) continue;
      if(change.type==="attributes") localizeAttributes(container);
      else if(change.type==="characterData") visit(change.target);
      else for(const node of change.addedNodes) if(node.parentNode===container) visit(node);
    }
  });
  observer.observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrNames});
  return ()=>observer.disconnect();
}
