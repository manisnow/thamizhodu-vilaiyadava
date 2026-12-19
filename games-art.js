// Original game scenery. Characters and objects in the lesson library
// are reused so their shapes stay familiar between lessons and free play.
import {illustrate} from './art.js'

export function sceneSvg(content,view='0 0 360 260',style='arcade-scene'){
 return `<svg aria-hidden="true" focusable="false" class="${style}" viewBox="${view}" preserveAspectRatio="none" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`
}
const reeds=`<g stroke="#367352" fill="none" stroke-width="4"><path d="M0 89Q3 8 -19 -6 M14 89Q1 23 17 8 M5 88Q15 57 32 53 M5 88Q-6 49 -22 55"/><path fill="#78b951" stroke="none" d="M3 84Q-13 18 -37 23Q-15 35 3 84M6 80Q24 32 48 43Q28 45 6 80"/><path stroke="#b05d2e" stroke-width="10" d="M-19 -6l6 16M17 8l-5 18"/></g>`
const cloud=`<path fill="white" d="M0 35Q1 19 15 18C22 -7 53 -7 57 15Q76 11 80 35Z"/>`
const outdoor=`<path d="M0 0H360V260H0Z" fill="#c8eff7"/>
 <circle cx="281" cy="35" r="23" fill="#fff8bc"/>
 <g transform="translate(35 16) scale(.8)">${cloud}</g>
 <g transform="translate(257 31) scale(.87)">${cloud}</g>
 <path d="M0 66Q45 37 84 74Q143 27 214 67Q304 50 360 76V260H0Z" fill="#85c99a"/>
 <path d="M0 85Q55 59 97 81Q120 64 160 94Q200 51 240 91Q279 51 360 77V260H0Z" fill="#61af74"/>`
const pond=sceneSvg(outdoor+`<path d="M0 86Q111 76 200 87T360 84V260H0Z" fill="#53c9ca"/>
 <path d="M0 104Q109 112 170 101T360 107V260H0Z" fill="#2caeb2"/>
 <path d="M0 177Q50 197 152 173T360 191V260H0Z" fill="#259aa8"/>
 <g stroke="#a8f5e3" stroke-width="4" fill="none"><path d="M66 94h48m7 0h7M197 100h38M19 152h25m203 30h43M50 214h44m-28 9h21m166 -3h32M107 59h-7m56 99h19"/></g>
 <g transform="translate(12 28) scale(.82)">${reeds}</g><g transform="translate(352 55) scale(-.63 .63)">${reeds}</g>
 <path fill="#166f64" d="M0 260V200Q23 209 27 234Q45 215 65 234L51 243Q80 239 88 260Z M360 260V201Q338 210 332 240Q310 216 280 242L292 247Q271 247 266 260Z"/>
 <path fill="#70be5a" d="M0 260V224Q12 223 20 248Q29 220 38 239L29 256Q58 248 64 260Z M360 260V223Q354 215 342 250Q327 221 309 233L332 253Q299 243 287 260Z"/>`)
export const lily=sceneSvg(`<ellipse cx="50" cy="50" rx="48" ry="32" fill="#146469"/>
 <path d="M66 55L93 57C76 89 1 83 2 43S82 1 96 35Z" fill="#72bc4a" stroke="#265c3f" stroke-width="3"/>
 <path d="M58 47L96 53C77 82 3 79 3 40S80 1 96 32Z" fill="#dafa8b" stroke="#265c3f" stroke-width="3"/>
 <path d="M15 31Q20 19 40 17" fill="none" stroke="#fffbb4" stroke-width="5"/>`,'0 0 100 84','arcade-leaf')
export const lotus = sceneSvg(`<path d="M7 37 Q21 32 31 42 Q45 30 57 37 Q50 51 32 46 Q16 52 7 37Z" fill="#62b757" stroke="#286e46" stroke-width="2"/>
 <g stroke="#972e64" stroke-width="2"><path fill="#ffa5ba" d="M32 40 Q10 40 12 12 Q32 15 32 40 M32 40 Q54 40 52 12 Q32 15 32 40"/>
 <path fill="#f6689d" d="M32 40Q11 29 32 3 Q53 29 32 40"/>
 <path fill="#ffced6" d="M31 40Q11 44 3 22Q27 21 31 40 M33 40 Q53 44 61 22 Q37 21 33 40"/></g>
 <ellipse cx="32" cy="38" rx="9" ry="5" fill="#ffc759"/>`,'0 0 64 50','arcade-flower')

export function gameIcon(id){
 return illustrate(id==='frog'?'frog':'kili')
}

export function frogPond(choices,landed,muthu){
 const count=choices.length
 const x=[50,75,250/3][count-1]
 const target=landed<0?50:x-100/count*(count-landed-1)
 return `<div class="arcade-pond" style="--pads:${count}">${pond}
 <div class="arcade-pads">${choices.join('')}</div>
 <span class="arcade-dock">${lily}</span>
 <span class="arcade-jumper ${landed>=0?'landed':''}" style="--landing:${target}%"><span>${muthu}</span></span>
 <span class="arcade-bank">${lotus}</span>
 </div>`
}
