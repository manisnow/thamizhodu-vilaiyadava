import {illustrate,butterfly} from "./art.js";
import {ui,t,registerTranslations,setLanguage,getLanguage} from "./i18n.js";
import {items} from "./path.js";
import {play,stop} from "./sound.js";
import {frog} from "./fun.js";

registerTranslations({
"Start playing":"விளையாடத் தொடங்கலாம்","Set up my adventure":"என் பயணத்தை அமைப்போம்",
"Choose a friend":"ஒரு தோழரைத் தேர்ந்தெடு","I am starting":"இப்போது தொடங்குகிறேன்",
"I know letters":"எழுத்துகள் தெரியும்","I read words":"சொற்களைப் படிப்பேன்",
"What can you read?":"எதைப் படிக்க முடியும்?","Try a few questions":"சில கேள்விகளை முயல்வோம்",
"Skip":"இப்போது வேண்டாம்","Let's start here":"இங்கே தொடங்கலாம்",
"Pick the matching picture":"பொருந்தும் படத்தைத் தொடு",
"Pick the same letter":"அதே எழுத்தைத் தொடு",
"Pick the word":"சொல்லைத் தேர்ந்தெடு",
"Try this next":"அடுத்து இதை முயற்சி செய்",
"Your progress is safe in the original save. New play is temporary. Open Parents to recover.":"பழைய சேமிப்பு அப்படியே உள்ளது. இப்போது விளையாடுவது சேமிக்கப்படாது. பெற்றோர் பகுதியில் மீட்டெடுக்கலாம்.",
"This browser could not save your progress. Keep this page open and export a copy in Parents.":"இங்கே சேமிக்க முடியவில்லை. இந்தப் பக்கத்தை மூடாமல் பெற்றோர் பகுதியில் ஒரு நகலைப் பதிவிறக்கு.",
"Choose your language":"மொழியைத் தேர்ந்தெடு","Frog":"தவளை","Cat":"பூனை","Fish":"மீன்","Goat":"ஆடு",
"Sound unavailable. Tap to try again or play using the pictures.":"ஒலி கேட்கவில்லை. மீண்டும் தொடு அல்லது படங்களைப் பார்த்து விளையாடு.",
"Listen to Muthu":"முத்து சொல்வதைக் கேள்",
"Free play":"விரும்பி விளையாடு","My achievements":"என் சாதனைகள்","My worlds":"என் உலகங்கள்",
"Study the three dots":"மூன்று புள்ளிகளையும் பார்","Aytham":"ஆய்த எழுத்து","Find ஃ":"ஃ எழுத்தைத் தொடு",
"Three dots form ஃ, as in எஃகு (steel).":"மூன்று புள்ளிகள் சேர்ந்தது ஃ. எஃகு என்ற சொல்லில் இதைப் பார்.",
"Sound off":"ஒலி இல்லை","Take a break":"சற்று ஓய்வெடு","Back to play":"மீண்டும் விளையாடலாம்",
"Adventure settings":"பயண அமைப்புகள்","Try word pictures":"சொல்லும் படமும்","Meet the vowels":"உயிரெழுத்துகளை அறிவோம்",
"Build a sentence":"சொற்றொடர் அமைப்போம்","Start with letters":"எழுத்தில் தொடங்கலாம்",
"Change friend or language":"தோழர் அல்லது மொழியை மாற்று"
})
const avatars=["frog","cat","fish","goat"]
const abilities=["I am starting","I know letters","I read words"]
const id=k=>document.getElementById(k)
export function avatar(s){
 const x=s.settings.avatar
 return avatars.includes(x)?x:"frog"
}
export function warning(issue){
 return issue?`<p role="alert" class="save-alert">${ui(issue==="corrupt"||issue==="changed"?"Your progress is safe in the original save. New play is temporary. Open Parents to recover.":"This browser could not save your progress. Keep this page open and export a copy in Parents.")}</p>`:""
}
export function setup({s,screen,map,save,beginner,practice}){
 let friend=avatar(s),ability=s.settings.ability||0
 const render=()=>{
 screen(`<section class="setup"><h1>${ui("Set up my adventure")}</h1>
 <fieldset><legend>${ui("Choose your language")}</legend>${Object.entries({ta:"தமிழ்",bi:"தமிழ் + English",en:"English"}).map(([k,label])=>`<button data-no-i18n lang="${k==="en"?"en":"ta"}" data-lang="${k}" aria-pressed="${getLanguage()===k}">${label}</button>`).join("")}</fieldset>
 <fieldset><legend>${ui("Choose a friend")}</legend><div class="friends">${avatars.map((a,j)=>`<button data-friend="${a}" aria-label="${t(["Frog","Cat","Fish","Goat"][j])}" aria-pressed="${friend===a}">${illustrate(a)}</button>`).join("")}</div></fieldset>
 <fieldset><legend>${ui("What can you read?")}</legend>${abilities.map((label,j)=>`<button data-ability="${j}" aria-pressed="${ability===j}">${ui(label)}</button>`).join("")}</fieldset>
 <button id="go" class="primary">${ui("Start playing")} →</button><button id="check">${ui("Try a few questions")}</button><button id="skip">${ui("Skip")}</button></section>`)
 for(const b of document.querySelectorAll("button[data-lang]"))b.addEventListener("click",()=>{const lang=b.getAttribute("data-lang");setLanguage(lang);s.settings.language=lang;save();render();const el=document.querySelector('[data-lang="'+lang+'"]');el instanceof HTMLElement&&el.focus()})
 for(const k of ["friend","ability"]){
 const group=document.querySelectorAll("button[data-"+k+"]")
 for(const b of group)b.addEventListener("click",()=>{
 for(const e of group)e.setAttribute("aria-pressed",String(e===b))
 if(k==="friend")friend=b.getAttribute("data-friend")
 else ability=Number(b.getAttribute("data-ability"))
 })
 }
 id("go").onclick=()=>finish(ability)
 id("skip").onclick=()=>{s.settings.onboarded=true;save();map()}
 id("check").onclick=()=>placement(screen,finish,render)
 }
 function finish(level){
 Object.assign(s.settings,{avatar:friend,ability:level,onboarded:true})
 save()
 if(level===0)beginner();else practice(level)
 }
 render()
}
// A recommendation changes only practice difficulty. It never opens levels
// or writes mastery. Every question can be answered with the sound off.
function placement(screen,finish,back){
 const rounds=[[0,1,0,2],[5,5,4,3],[248,246,247,248],[253,252,253,254],[268,268,267,269],[272,271,272,270]]
 let j=0,score=0
 function show(){
 if(j===rounds.length){
 const level=score>=5?2:score>=2?1:0
 screen(`<section class="setup">${illustrate("frog")}<h1>${ui("Let's start here")}</h1><button class="primary" id="go">${ui(["Meet the vowels","Try word pictures","Build a sentence"][level])} →</button><button id="again">${ui("Try again")}</button></section>`)
 id("go").onclick=()=>finish(level)
 id("again").onclick=back;return
 }
 const [i,...opts]=rounds[j],v=items[i]
 screen(`<section class="placement"><small>${j+1} / ${rounds.length}</small><h1>${ui(j<2?"Pick the same letter":"Pick the matching picture")}</h1>
 <button lang="ta" class="ask" data-sound="${v.audio}">${v.glyph}</button>
 <div class="${j<2?"":"pictureChoices"}">${opts.map(n=>`<button class="pick" lang="ta" aria-label="${items[n].glyph}" data-test="${n}">${j<2?items[n].glyph:illustrate(items[n].example.picture)}</button>`).join("")}</div>
 <div role="status" id="advice"></div><button id="back">${ui("Skip")}</button></section>`)
 id("back").onclick=back
 play("instructions/"+(j<2?"see":"readscene"))
 for(const b of document.querySelectorAll("button[data-test]"))b.addEventListener("click",()=>{
 if(!b.isConnected||id("advice").childElementCount)return
 const hit=Number(b.getAttribute("data-test"))===i
 if(hit)score++
 document.querySelector('[data-test="'+i+'"]').classList.add("right-pick")
 id("advice").innerHTML=`<button id="next" class="primary">${hit?"✓ ":""}${ui("Next")} →</button>`
 play(hit?"instructions/happy":"instructions/together",v.audio)
 id("next").onclick=()=>{j++;show()}
 })
 }
 show()
}

export function specialLetter(screen){
 screen(`<section class="placement"><h1>${ui("Aytham")}</h1><strong lang="ta" class="aytham">ஃ</strong>
 <p>${ui("Three dots form ஃ, as in எஃகு (steel).")}</p><h2>${ui("Find ஃ")}</h2>
 <div>${["ஔ","ஃ","க்"].map(x=>`<button class="pick" lang="ta" data-spot="${x}">${x}</button>`).join("")}</div><p role="status" lang="ta" id="hint"></p></section>`)
 play("instructions/see")
 for(const b of document.querySelectorAll("[data-spot]"))b.addEventListener("click",()=>{
 const hit=b.getAttribute("data-spot")==="ஃ"
 id("hint").textContent=hit?"அருமை! ஃ":"மூன்று புள்ளிகளையும் பார். ஃ"
 if(hit)b.classList.add("right-pick")
 play(hit?"instructions/happy":"instructions/together")
 })
}
