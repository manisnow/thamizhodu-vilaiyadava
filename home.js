import {ui,t,registerTranslations} from "./i18n.js"
import {illustrate,butterfly} from "./art.js"
import {avatar,warning} from "./welcome.js"
import {meadowFriend} from "./story-art.js"
import {hats} from "./fun.js"
import {byLevel,levels} from "./path.js"
registerTranslations({
 "Tamil World":"தமிழுலகம்","Letter Garden":"எழுத்துத் தோட்டம்",
 "Today's adventure":"இன்றைய பயணம்","Your path":"உன் பயணம்","Continue":"தொடரலாம்","My garden":"என் தோட்டம்",
 "Daily review":"மீள்பயிற்சி","Parents":"பெற்றோர்","Story shelf":"கதைக்கூடம்","Listen only":"கேட்டு மகிழலாம்",
 "Butterfly rush":"வண்ணத்துப்பூச்சி வேட்டை","Worlds":"உலகங்கள்","Play games":"விளையாடலாம்","Compare sounds":"ஓசைகளை ஒப்பிடுவோம்",
 "Practice with Muthu":"முத்துவுடன் பழகலாம்","Frog Jump":"தவளையின் பயணம்","Letters":"எழுத்துகள்",
 "My friend":"என் தோழர்","Start here":"இங்கே தொடங்கு","Learn with Muthu":"முத்துவுடன் கற்போம்",
 "My flowers":"என் பூக்கள்","Open":"திற","Garden {n}":"தோட்டம் {n}"
})
const art=["ilai","ee","odam","pazham","redHouse","playBall"]
function landscape(s){
 const petals=[[25,219,1],[111,194,.7],[462,198,.8],[655,196,1.2],[742,122,1.1]]
 return `<svg class="valley" preserveAspectRatio="none" viewBox="0 0 760 240" aria-hidden="true">
 <path fill="#fffef0" d="M400 58Q401 43 420 45Q437 12 467 37Q488 30 498 58Z M615 53Q621 37 637 41Q654 5 686 34Q710 21 725 53Z"/>
 <circle fill="#fff3ae" cx="590" cy="57" r="40"/>
 <path fill="#92d9ac" d="M0 174Q75 135 227 172T448 132Q528 80 596 124Q721 37 760 108V240H0Z"/>
 <path fill="#58bc8b" d="M0 208Q156 169 295 209Q386 133 510 164Q645 87 760 121V240H0Z"/>
 <path fill="#abd966" d="M0 204Q222 170 371 202Q510 170 595 179Q694 150 760 159V240H0Z"/>
 <path fill="#6cd0cc" d="M297 240Q298 209 399 203Q629 170 760 201V240Z"/>
 <path fill="none" stroke-width="4" stroke-linecap="round" stroke="#abf3e1" d="M386 218h36m244 5h38m-213 7h31"/>
 <path fill="#329d69" d="M760 206Q714 180 703 135Q740 152 740 172Q724 100 760 76M0 231Q13 195 62 189Q26 208 30 240H0Z"/>
 ${petals.map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0v48" stroke="#39895e" stroke-width="4"/>${Array.from({length:5},(_,i)=>`<circle r="7" transform="rotate(${72*i}) translate(0 -9)" fill="#fffaf0"/>`).join("")}<circle r="7" fill="#ffa93b"/></g>`).join("")}
 </svg><button class="frog sceneFriend" data-sound="instructions/hello" aria-label="${t("Listen to Muthu")}">${meadowFriend()}<span class="headwear">${hats[s.hat]||""}</span>${butterfly}</button>`
}
export const action=(id,key,picture)=>`<button id="${id}" class="shortcut">${illustrate(picture)}<span>${ui(key)}</span></button>`
export function home(s,current,issue){
 const first=!s.active&&!s.attempt&&!s.flowers.length
 return `<section class="hero welcome">${landscape(s)}<div class="hello">
 <div class="eyeline"><span>${ui("Tamil World")}</span> <b aria-label="${t("My flowers")}">✿ ${s.flowers.length}</b></div>
 <h1>${ui("Letter Garden")}</h1>
 <div class="where">${current.level} · ${current.title}</div>
 <button class="primary" id="continue">${ui(first?"Start playing":"Continue")} <span aria-hidden="true">→</span></button>
 </div></section>
 ${warning(issue)}
 <div class="home-tools"><button id="setup">${illustrate(avatar(s))}${ui(first?"Set up my adventure":"Change friend or language")}</button><button id="parents"><span aria-hidden="true">⚙</span>${ui("Parents")}</button></div>
 <div id="highlights" class="shortcuts">
 ${action("daily","Daily review","plant")}${action("games","Play games","bloom")}</div>
 <div class="path-heading"><h2>${ui("Your path")}</h2></div>
 <div class="path">${levels.map((name,j)=>{
 const open=s.unlocked.includes(j+1),list=byLevel(j+1)
 return `<button class="level ${open?"active":"soon"}" data-level="${j+1}"><div class="level-icon">${illustrate(art[j])}</div><b>${j+1}. ${name}<small>${list.filter(x=>s.flowers.includes(x.index)).length} of ${list.length} gardens complete</small><small class="lock-note" role="status">${open?"":j===3?"Finish 4 combining gardens":"Finish Level "+j}</small></b><span aria-hidden="true">${open?"›":"🔒"}</span></button>`}).join("")}</div>
 <h2>${ui("Free play")}</h2><div class="shortcuts" id="free">
 ${action("pond","My garden","bloom") }${action("rush","Butterfly rush","poo")}${action("shelf","Story shelf","seeFish")}${action("listen","Listen only","kili")}</div>`
}
