// Game environments and characters with animations
// Redesigned for viewport-fitted, immersive gameplay
import {illustrate} from './art.js'

export function sceneSvg(content,view='0 0 360 260',style='arcade-scene'){
 return `<svg aria-hidden="true" focusable="false" class="${style}" viewBox="${view}" preserveAspectRatio="xMidYMid slice" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`
}

// Animated water ripples
const waterRipples=`<defs><style>
 @keyframes ripple1 { 0%,100% { r: 2; opacity: 0.6; } 50% { r: 15; opacity: 0.1; } }
 @keyframes ripple2 { 0%,100% { r: 2; opacity: 0.6; } 50% { r: 20; opacity: 0.05; } }
 .ripple1 { animation: ripple1 1.5s ease-out infinite; }
 .ripple2 { animation: ripple2 2s ease-out infinite 0.3s; }
</style></defs>
<circle class="ripple1" cx="45" cy="150" r="2" fill="none" stroke="#ffffff" stroke-width="2"/>
<circle class="ripple2" cx="45" cy="150" r="2" fill="none" stroke="#ffffff" stroke-width="1.5"/>`

// Animated butterfly with wing flutter
function butterfly() {
 return `<svg aria-hidden="true" class="arcade-butterfly" viewBox="0 0 100 60" style="width:clamp(30px,8vw,60px);height:auto;position:absolute;animation:butterfly 6s ease-in-out infinite;pointer-events:none;">
  <defs><style>
   @keyframes butterfly { 0%,100% { transform: translateX(-10vw) translateY(-5vh) rotate(-5deg); opacity: 0.3; } 20% { opacity: 0.8; } 50% { transform: translateX(50vw) translateY(20vh) rotate(10deg); opacity: 0.9; } 80% { opacity: 0.5; } }
   @keyframes wingFlutter { 0%,100% { transform: scaleX(1); } 50% { transform: scaleX(0.6); } }
   .wing { animation: wingFlutter 0.4s ease-in-out infinite; transform-origin: 20px 15px; }
  </style></defs>
  <ellipse cx="50" cy="30" rx="8" ry="12" fill="#f4a460"/>
  <ellipse class="wing" cx="20" cy="20" rx="18" ry="20" fill="#ff69b4" opacity="0.8"/>
  <ellipse class="wing" cx="80" cy="20" rx="18" ry="20" fill="#ff1493" opacity="0.8"/>
  <ellipse class="wing" cx="18" cy="38" rx="14" ry="16" fill="#ff69b4" opacity="0.6"/>
  <ellipse class="wing" cx="82" cy="38" rx="14" ry="16" fill="#ff1493" opacity="0.6"/>
  <circle cx="50" cy="28" r="4" fill="#000"/>
  <circle cx="52" cy="27" r="1.5" fill="#fff"/>
 </svg>`
}

// Animated dragonfly
function dragonfly() {
 return `<svg aria-hidden="true" class="arcade-dragonfly" viewBox="0 0 80 40" style="width:clamp(25px,7vw,45px);height:auto;position:absolute;animation:dragonfly 8s ease-in-out infinite;animation-delay:1s;pointer-events:none;">
  <defs><style>
   @keyframes dragonfly { 0%,100% { transform: translateX(20vw) translateY(2vh) rotate(0deg); opacity: 0.4; } 50% { transform: translateX(70vw) translateY(-8vh) rotate(15deg); opacity: 0.9; } }
   @keyframes wingShimmer { 0%,100% { opacity: 0.5; } 50% { opacity: 0.9; } }
   .dw { animation: wingShimmer 0.3s ease-in-out infinite; }
  </style></defs>
  <ellipse cx="40" cy="20" rx="12" ry="8" fill="#228b22"/>
  <circle cx="40" cy="15" r="4" fill="#000"/>
  <circle cx="41" cy="14" r="1.5" fill="#fff"/>
  <ellipse class="dw" cx="20" cy="12" rx="8" ry="14" fill="none" stroke="#87ceeb" stroke-width="2" opacity="0.6"/>
  <ellipse class="dw" cx="20" cy="28" rx="8" ry="14" fill="none" stroke="#87ceeb" stroke-width="2" opacity="0.6"/>
  <ellipse class="dw" cx="60" cy="12" rx="8" ry="14" fill="none" stroke="#87ceeb" stroke-width="2" opacity="0.6"/>
  <ellipse class="dw" cx="60" cy="28" rx="8" ry="14" fill="none" stroke="#87ceeb" stroke-width="2" opacity="0.6"/>
 </svg>`
}

// Animated lotus flowers that bloom
function bloomingLotus() {
 return `<svg aria-hidden="true" class="arcade-lotus-animated" viewBox="0 0 64 50" style="width:clamp(40px,10vw,70px);height:auto;position:absolute;animation:lotus-sway 3s ease-in-out infinite;pointer-events:none;">
  <defs><style>
   @keyframes lotus-sway { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-3px) rotate(1deg); } }
   @keyframes petal-bloom { 0% { transform: scale(0.6) rotate(0deg); opacity: 0; } 50% { opacity: 1; } 100% { transform: scale(1) rotate(0deg); opacity: 1; } }
   .petal { animation: petal-bloom 0.8s ease-out forwards; }
   .p1 { animation-delay: 0s; }
   .p2 { animation-delay: 0.1s; }
   .p3 { animation-delay: 0.2s; }
   .p4 { animation-delay: 0.3s; }
   .p5 { animation-delay: 0.4s; }
  </style></defs>
  <ellipse cx="32" cy="40" rx="20" ry="8" fill="#2d8f2d"/>
  <path class="petal p1" d="M32 35 Q20 25 15 10 Q18 20 32 30 Z" fill="#ff69b4" stroke="#c41e3a" stroke-width="1"/>
  <path class="petal p2" d="M32 35 Q42 24 47 10 Q46 20 32 30 Z" fill="#ff1493" stroke="#c41e3a" stroke-width="1"/>
  <path class="petal p3" d="M32 35 Q28 22 32 5 Q35 18 32 30 Z" fill="#ffa5ba" stroke="#c41e3a" stroke-width="1"/>
  <path class="petal p4" d="M32 35 Q22 28 12 32 Q23 29 32 30 Z" fill="#ffb6c1" stroke="#c41e3a" stroke-width="1"/>
  <path class="petal p5" d="M32 35 Q42 28 52 32 Q41 29 32 30 Z" fill="#ff69b4" stroke="#c41e3a" stroke-width="1"/>
  <circle cx="32" cy="30" r="6" fill="#ffc759" stroke="#b8930f" stroke-width="0.5"/>
 </svg>`
}

// Enhanced pond background with dynamic elements
const pondBackground=`<defs><style>
 @keyframes wave { 0%,100% { d: path('M0 110 Q90 100 180 110 T360 110 V260 H0 Z'); } 50% { d: path('M0 115 Q90 105 180 115 T360 115 V260 H0 Z'); } }
 @keyframes wave2 { 0%,100% { d: path('M0 130 Q90 120 180 130 T360 130 V260 H0 Z'); } 50% { d: path('M0 125 Q90 115 180 125 T360 125 V260 H0 Z'); } }
 @keyframes wave3 { 0%,100% { d: path('M0 165 Q90 155 180 165 T360 155 V260 H0 Z'); } 50% { d: path('M0 170 Q90 160 180 170 T360 160 V260 H0 Z'); } }
 .wl1 { animation: wave 4s ease-in-out infinite; }
 .wl2 { animation: wave2 5.5s ease-in-out infinite; }
 .wl3 { animation: wave3 6.5s ease-in-out infinite; }
</style></defs>
<path d="M0 0H360V90H0Z" fill="#c8eff7"/>
<circle cx="281" cy="35" r="23" fill="#fff8bc"/>
<path d="M0 70Q45 50 84 90Q143 40 214 85Q304 60 360 95V260H0Z" fill="#85c99a"/>
<path d="M0 90Q55 70 97 100Q120 75 160 115Q200 65 240 110Q279 65 360 95V260H0Z" fill="#61af74"/>
<path class="wl1" d="M0 110 Q90 100 180 110 T360 110 V260 H0 Z" fill="#53c9ca"/>
<path class="wl2" d="M0 130 Q90 120 180 130 T360 130 V260 H0 Z" fill="#2caeb2"/>
<path class="wl3" d="M0 165 Q90 155 180 165 T360 155 V260 H0 Z" fill="#259aa8"/>
<g stroke="#a8f5e3" stroke-width="3" fill="none" opacity="0.4">
 <path d="M66 94h48m7 0h7M197 100h38M19 152h25m203 30h43M50 214h44m-28 9h21m166 -3h32M107 59h-7m56 99h19"/>
</g>
${waterRipples}
<path fill="#166f64" d="M0 260V200Q23 209 27 234Q45 215 65 234L51 243Q80 239 88 260Z M360 260V201Q338 210 332 240Q310 216 280 242L292 247Q271 247 266 260Z"/>
<path fill="#70be5a" d="M0 260V224Q12 223 20 248Q29 220 38 239L29 256Q58 248 64 260Z M360 260V223Q354 215 342 250Q327 221 309 233L332 253Q299 243 287 260Z"/>`

// Lily pad SVG with bloom animation
export const lily=sceneSvg(`<defs><style>
 @keyframes lily-bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
 .arcade-lily { animation: lily-bounce 2s ease-in-out infinite; }
</style></defs>
<g class="arcade-lily">
 <ellipse cx="50" cy="50" rx="48" ry="32" fill="#146469"/>
 <path d="M66 55L93 57C76 89 1 83 2 43S82 1 96 35Z" fill="#72bc4a" stroke="#265c3f" stroke-width="3"/>
 <path d="M58 47L96 53C77 82 3 79 3 40S80 1 96 32Z" fill="#dafa8b" stroke="#265c3f" stroke-width="3"/>
 <path d="M15 31Q20 19 40 17" fill="none" stroke="#fffbb4" stroke-width="5" stroke-linecap="round"/>
</g>`,'0 0 100 84','arcade-leaf')

// Enhanced lotus with bloom animation
export const lotus = sceneSvg(`<defs><style>
 @keyframes lotus-open { 0% { opacity: 0; transform: scale(0.1) rotate(-45deg); } 70% { transform: scale(1.2); } 100% { opacity: 1; transform: scale(1); } }
 @keyframes lotus-wave { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-2px) rotate(1deg); } }
 .lotus-flower { animation: lotus-open 0.8s ease-out forwards, lotus-wave 3s ease-in-out infinite; animation-delay: 0s, 0.8s; }
</style></defs>
<g class="lotus-flower">
 <path d="M7 37 Q21 32 31 42 Q45 30 57 37 Q50 51 32 46 Q16 52 7 37Z" fill="#62b757" stroke="#286e46" stroke-width="2"/>
 <g stroke="#972e64" stroke-width="2">
  <path fill="#ffa5ba" d="M32 40 Q10 40 12 12 Q32 15 32 40 M32 40 Q54 40 52 12 Q32 15 32 40"/>
  <path fill="#f6689d" d="M32 40Q11 29 32 3 Q53 29 32 40"/>
  <path fill="#ffced6" d="M31 40Q11 44 3 22Q27 21 31 40 M33 40 Q53 44 61 22 Q37 21 33 40"/>
 </g>
 <ellipse cx="32" cy="38" rx="9" ry="5" fill="#ffc759"/>
</g>`,'0 0 64 50','arcade-flower')

// New animated frog (Muthu) - full-body character
export function frog(s) {
 const hat = s.hat || 'none'
 return `<svg aria-hidden="true" class="arcade-frog" viewBox="0 0 120 140" style="display:inline-block;width:clamp(60px,15vw,100px);height:auto;line-height:1;">
  <defs><style>
   @keyframes frog-sit { 0%,100% { transform: translateY(0) scaleY(1); } 20% { transform: translateY(1px) scaleY(0.98); } }
   @keyframes frog-blink { 0%,100% { r: 5; } 50% { r: 2; } }
   @keyframes frog-breath { 0%,100% { ry: 8; } 50% { ry: 7; } }
   .frog-body { animation: frog-sit 1.5s ease-in-out infinite; }
   .frog-eye { animation: frog-blink 3s ease-in-out infinite; }
   .frog-belly { animation: frog-breath 2s ease-in-out infinite; }
  </style></defs>
  <g class="frog-body">
   <!-- Body -->
   <ellipse cx="60" cy="70" rx="38" ry="40" fill="#2d8f2d" stroke="#1a5c1a" stroke-width="2"/>
   <!-- Head -->
   <circle cx="60" cy="40" r="30" fill="#3ba03b" stroke="#1a5c1a" stroke-width="2"/>
   <!-- Belly -->
   <ellipse class="frog-belly" cx="60" cy="75" rx="20" ry="8" fill="#7bc97b" opacity="0.6"/>
   <!-- Eyes -->
   <circle cx="45" cy="30" r="8" fill="#f0f0f0" stroke="#1a5c1a" stroke-width="1.5"/>
   <circle class="frog-eye" cx="45" cy="30" r="5" fill="#000"/>
   <circle cx="45" cy="27" r="2" fill="#fff"/>
   <circle cx="75" cy="30" r="8" fill="#f0f0f0" stroke="#1a5c1a" stroke-width="1.5"/>
   <circle class="frog-eye" cx="75" cy="30" r="5" fill="#000"/>
   <circle cx="75" cy="27" r="2" fill="#fff"/>
   <!-- Mouth -->
   <path d="M60 45 Q60 55 50 60" fill="none" stroke="#1a5c1a" stroke-width="2" stroke-linecap="round"/>
   <path d="M60 45 Q60 55 70 60" fill="none" stroke="#1a5c1a" stroke-width="2" stroke-linecap="round"/>
   <!-- Front legs -->
   <ellipse cx="35" cy="95" rx="12" ry="20" fill="#2d8f2d" stroke="#1a5c1a" stroke-width="1.5"/>
   <ellipse cx="85" cy="95" rx="12" ry="20" fill="#2d8f2d" stroke="#1a5c1a" stroke-width="1.5"/>
   <!-- Back legs -->
   <ellipse cx="20" cy="90" rx="15" ry="18" fill="#2d8f2d" stroke="#1a5c1a" stroke-width="1.5" transform="rotate(-20 20 90)"/>
   <ellipse cx="100" cy="90" rx="15" ry="18" fill="#2d8f2d" stroke="#1a5c1a" stroke-width="1.5" transform="rotate(20 100 90)"/>
   <!-- Feet -->
   <ellipse cx="20" cy="105" rx="10" ry="8" fill="#1a5c1a"/>
   <ellipse cx="100" cy="105" rx="10" ry="8" fill="#1a5c1a"/>
   <ellipse cx="30" cy="115" rx="8" ry="6" fill="#1a5c1a"/>
   <ellipse cx="90" cy="115" rx="8" ry="6" fill="#1a5c1a"/>
  </g>
  ${hat !== 'none' ? `<circle cx="60" cy="8" r="18" fill="#f4a460" stroke="#d4791a" stroke-width="2"/><path d="M42 20 L48 10 L52 15" fill="none" stroke="#d4791a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
 </svg>`
}

// Create the full pond scene with integrated interactive lily pads
export function frogPond(choices,landed,muthu){
 const count=choices.length
 // Position calculation for lily pads based on count
 const positions = count === 1 ? [50] : count === 2 ? [33, 67] : count === 3 ? [25, 50, 75] : [20, 40, 60, 80]
 const target=landed<0 ? 50 : positions[landed] || 50
 
 // Create animated environment elements
 const env = `${butterfly()}${dragonfly()}${bloomingLotus()}`
 
 return `<div class="arcade-pond" style="--landing:${target}%">
 ${sceneSvg(pondBackground)}
 ${env}
 <div class="arcade-pads">${choices.map((c, i) => {
   // Position each lily pad
   const leftPos = positions[i] || (20 + i * 15)
   return `<div style="position:absolute;left:${leftPos}%;bottom:clamp(8px,5vh,24px);width:clamp(50px,12vw,100px);">${c}</div>`
 }).join('')}</div>
 <span class="arcade-dock">${muthu}</span>
 ${landed >= 0 ? `<span class="arcade-jumper landed" style="--landing:${target}%"><span>${muthu}</span></span>` : `<span class="arcade-jumper" style="--landing:${target}%"><span>${muthu}</span></span>`}
 <span class="arcade-bank">${bloomingLotus()}</span>
 </div>`
}

export function gameIcon(id){
 return illustrate(id==='frog'?'frog':'kili')
}
