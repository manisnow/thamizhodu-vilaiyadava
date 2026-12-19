import './games-content.js'
import {ui,t} from './i18n.js'
import {items} from './path.js'
import {illustrate} from './art.js'
import {frog, tone, hats} from './fun.js'
import {observe} from './adapt.js'
import {play, stop} from './sound.js'
import {promptId} from './prompts.js'
import {recorder} from './word-play.js'
import {gameTitles,gamesLevels,groups,soundExample,beginGame,attempt,nextQuestion,gameProgress} from './games-engine.js'
import {gameIcon,frogPond,lily,lotus} from './games-art.js'

const glyph = i=>`<span class="arcade-glyph${/[ெேைொோௌ]|ஔ/.test(items[i].glyph)?' wide':''}" lang="ta">${items[i].glyph}</span>`
const el = id=>document.getElementById(id)
const prompt = mode=>promptId(mode)
const itemSound = i=>items[i].audio
const textButton = (id,label,style='')=>`<button class="${style}" id="${id}">${ui(label)}</button>`
function listenButton(i,tag=''){
 return `<button data-sound="${itemSound(i)}">${tag}${glyph(i)}</button>`
}
const actionI18n={
 listen:'Tap the sound you hear',recognize:'Find this letter',compare:'Listen and compare',
 picture:'Which picture?',repeat:'Say it and listen back',missing:'Which letter is missing?',inside:'Find the sound in the word'
}
function sounds(q){
 const sound=itemSound(q.i)
 switch(q.kind){
  case 'compare': return [prompt('Compare'),itemSound(q.options.find(n=>n!==q.i)),sound,sound]
  case 'picture':return [prompt('Review'),q.example.audio]
  case 'repeat':return [prompt('Say'),sound]
  case 'missing':return [prompt('Inside'),q.example.audio]
  case 'inside':return [prompt('Listen'),q.example.audio,sound]
  case 'recognize':return [prompt('See'),sound]
  default:return [prompt('Listen'),sound]
 }
}
function soundHint(i){
 if(i>=12||i===8||i===11)return ''
 return `<span class="arcade-duration"><b aria-hidden="true">${i%2?'━━':'━'}</b>${ui(i%2?'Long':'Short')}</span>`
}
function choice(i,html,enabled,classes='',help=false){
 return `<button data-g-pick="${i}" class="arcade-choice ${classes}" ${enabled?'':'disabled'}
 aria-label="${items[i].glyph}" lang="ta">${html}${help?'<span class="arcade-tip" aria-hidden="true">✓</span>':''}</button>`
}
function labSlot(q){
 const word=q.example.tiles.map((part,j)=>j===q.slot&&q.kind==='missing'?'＿':part).join('')
 return `<button class="arcade-example" data-sound="${q.example.audio}" lang="ta">${illustrate(q.example.picture)}${word}</button>`
}
function labStage(q,feedback){
 if(q.kind==='repeat'){
   return `<div class="arcade-repeat">${listenButton(q.i,soundHint(q.i))}
     <div>${textButton('record','Record')}<button id="mine" hidden>${ui('Hear me')}</button></div>
     ${textButton('g-spoken','I said it','primary')}</div>`
 }
 const slots=['missing','inside'].includes(q.kind)?labSlot(q):''
 let compare=''
 if(q.kind==='compare'){
   compare=`<div class="arcade-compare">${q.options.map(n=>listenButton(n,soundHint(n))).join('')}
     ${textButton('g-pair',q.options.length===2?'Play both':'Hear all')}</div>`
 }
 return slots+compare+`<div class="arcade-answers">${q.options.map(n=>{
    const art=q.kind==='picture'?illustrate(soundExample(n).example.picture):glyph(n)
    return choice(n,art,!feedback,'',(q.guided||!!feedback)&&n===q.i)
   }).join('')}</div>`
}
function visual(q){
 if(q.kind==='picture')return `<span lang="ta">${q.example.text}</span>`
 return glyph(q.i)
}

let refreshGame = null
document.addEventListener('gardenmute',()=>{
 if(el('g-live')) refreshGame?.()
})
document.addEventListener('gardenaudioerror',()=>{
 const prompt=el('g-visual')
 if(prompt){
   prompt.hidden=false
   el('g-no-audio').hidden=false
 }
})

export function openGames({s,screen,save,map},optionalId){
 let game
 // Keep a single live wrapper. Reuse the existing mute control and handler.
 const page=(body,active=false)=>{
   screen(`<div class="game-page-wrapper${active?' game-page':''}"${active?' data-no-i18n':''}>${body}</div>`)
   if(active){
     el('g-pause').before(el('sound'))
     el('home').closest('header').hidden=true
     window.scrollTo(0,0)
   }
 }
 function hub(){
   page(`<h1>${ui('Playground')}</h1><div class="arcade-hub">${Object.entries(gameTitles).map(([id,title])=>`<button data-open-game="${id}">${gameIcon(id)}<span>${ui(title)}</span></button>`).join('')}</div>`)
   document.querySelectorAll('[data-open-game]').forEach((/** @type {HTMLButtonElement} */ b)=>b.onclick=()=>setup(b.dataset.openGame))
 }
 function setup(id){
   const lab=id==='sounds'
   let choiceList=lab?groups.map(row=>row.map(n=>items[n].glyph).join(' · ')):gamesLevels
   page(`<h1>${ui(gameTitles[id])}</h1><div class="arcade-cover">${gameIcon(id)}</div>
    <p>${ui(lab?'Listen, compare and repeat':'Help Muthu bloom the pond')}</p>
    <h2>${ui(lab?'Choose sounds':'Choose a level')}</h2>
    <div class="arcade-levels ${lab?'arcade-sets':''}">${choiceList.map((name,j)=>`<button data-g-level="${j}">${lab?`<span lang="ta">${name}</span>`:ui(name)}</button>`).join('')}</div>
    ${textButton('g-hub','Back to games')}`)
   el('g-hub').onclick=hub
   document.querySelectorAll('[data-g-level]').forEach((/** @type {HTMLButtonElement} */ b)=>b.onclick=()=>{
     game=beginGame(s,id,Number(b.dataset.gLevel));save();round()
   })
 }
 function done(){
   page(`<div class="arcade-cover">${frog(s)}</div><h1>${ui('Practice complete')}</h1>
     <div class="arcade-reward" aria-label="${t('Your flowers')}">${lotus.repeat(Math.min(game.questions.length,16))}</div>
     ${textButton('g-again','Play again','primary')}${textButton('g-hub','Back to games')}${textButton('g-exit','Exit')}`)
   el('g-again').onclick=()=>setup(game.id)
   el('g-hub').onclick=hub
   el('g-exit').onclick=map
   play(prompt('Finish'))
 }
 function round(){
   const q=game.questions[game.pos]
   if(!q){done();return}
   const lab=game.id==='sounds'
   const fb=game.feedback
   const won=fb?.correct
   const total=game.questions.length
   const promptText=game.id==='frog'?'Jump to the matching lily pad':actionI18n[q.kind]
   const visible=q.kind==='recognize'||q.guided||s.settings.muted
   const opening=`<div class="arcade-top"><h1>${ui(gameTitles[game.id])}</h1>
     ${textButton('g-pause',game.paused?'Resume':'Pause')}${textButton('g-exit','Exit')}</div>
     <div class="arcade-meter"><progress aria-label="${t('Practice progress')}" value="${game.pos+Number(!!won)}" max="${total}"></progress><span>${game.pos+1}/${total}</span></div>`
   const toggle=()=>{game.paused=!game.paused;round()}
   if(game.paused){
     page(opening+`<div class="arcade-cover">${frog(s)}</div><div class="arcade-resume">${textButton('g-resume','Resume','primary')}${textButton('g-hub','Back to games')}</div>`,!lab)
     el('g-hub').onclick=hub
     el('g-resume').onclick=toggle
   }else{
     const instruction=`<div class="arcade-task">
       <button id="g-replay" aria-label="${t('Listen again')}"><svg aria-hidden="true" viewBox="0 0 52 52"><path fill="#146455" d="M5 20H14L25 9V43L14 32H5Z"/><path stroke="#146455" fill="none" stroke-width="4" stroke-linecap="round" d="M32 18Q40 26 32 34M39 11Q54 26 39 41"/></svg></button>
       <div class="arcade-label">${ui(promptText)}</div><div id="g-visual" ${visible?'':'hidden'}>${visual(q)}</div></div>
       <div role="status" id="g-no-audio" hidden>${ui('Sound unavailable. Use the picture or text.')}</div>`
     const feedback=!fb?'':`<div role="status" class="arcade-feedback">
       <b>${ui(won?'You did it!':'Let’s try together')}</b>
       ${won?'':`<div class="arcade-fix">${listenButton(fb.choice,ui('You chose'))}${listenButton(q.i,ui('Listen for'))}</div>`}
       ${textButton('g-next',won?'Next':'Try again','primary')}
     </div>`
     const stage=lab?labStage(q,fb):frogPond(q.options.map(n=>choice(n,lily+glyph(n),!fb,'arcade-pad',(q.guided||!!fb)&&n===q.i)),won?q.options.indexOf(q.i):-1,hats[s.hat])
     page(`<div id="g-live">${opening}${instruction}${stage}${feedback}</div>`,!lab)
     refreshGame=round
     const start=Date.now()
     function present(){
       el('g-no-audio').hidden=true;el('g-visual').hidden=!visible
       play(...sounds(q))
     }
     el('g-replay').onclick=present
     if(fb){
       el('g-next').onclick=()=>{nextQuestion(game);round()}
       el('g-next').focus({preventScroll:true})
       if(won){
         play(itemSound(q.i),prompt('Bravo'))
         if(!s.settings.muted)tone(800,.24)
       }else{
         play(prompt('Together'),itemSound(fb.choice),itemSound(q.i))
       }
     }else{
       const choose=n=>{
         if(!el('g-live'))return
         const result=attempt(game,n)
         if(!result)return
         const skill=q.skill==='listening'&&(s.settings.muted||!el('g-no-audio').hidden)?'recognition':q.skill
         observe(s,{i:q.i,skill,correct:result.correct,chosen:n,session:game.session,guided:result.guided,ms:Date.now()-start})
         if(result.correct)gameProgress(s,game.id,game.pos+1===total,game.first)
         save()
         round()
       }
       if(q.kind==='repeat'){
        recorder()
        el('g-spoken').onclick=()=>{
          observe(s,{i:q.i,skill:'speaking',correct:false,session:game.session,guided:true,ms:Date.now()-start})
          nextQuestion(game);game.pos++;save();round()
        }
       }
       if(el('g-pair'))el('g-pair').onclick=()=>play(...q.options.map(itemSound))
       document.querySelectorAll('[data-g-pick]').forEach((/** @type {HTMLButtonElement} */ b)=>b.onclick=()=>{if(b.isConnected)choose(Number(b.dataset.gPick))})
       present()
     }
   }
   el('g-pause').onclick=toggle
   el('g-exit').onclick=map
 }
 if(Object.hasOwn(gameTitles,optionalId)) setup(optionalId)
 else hub()
}
