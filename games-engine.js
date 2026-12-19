// Shared untimed question generator. Only authored letters and word tiles
// enter play. Numeric item references keep the original curriculum IDs stable.
import {items, firstWord} from './path.js'
import {base, syllable} from './course.js'

export const gameTitles = {
  frog: 'Frog Jump Adventure',
  sounds: 'Sound garden'
}

export const groups = [
 [0,1],[2,3],[4,5],[6,7],[9,10],
 [12,15,14].map(r=>syllable(r,0)),
 [11,16].map(r=>syllable(r,0)),
 [7,5,17].map(r=>syllable(r,0)),
]
export const gamesLevels = ['First steps','Keep growing','Challenge']
export function sample(list,random=Math.random) {
 const result=list.slice()
 for(let n=result.length-1;n>0;n--){
   const j=Math.floor(random()*(n+1))
   ;[result[n],result[j]]=[result[j],result[n]]
 }
 return result
}
function rank(s,i){
 const r=s.itemState[items[i].audio]
 return !r?1:r.needsReview?0:r.status==='mastered'?3:2
}
function options(s,i,pool,count,rng){
 const missed=n=>s.confusions[[i,n].sort((a,b)=>a-b).join(',')]||0
 const near=sample(pool.filter(n=>n!==i),rng).sort((a,b)=>missed(b)-missed(a))
 return sample([i,...near.slice(0,count-1)],rng)
}
const span = (n,start=0)=>Array.from({length:n},(_,k)=>start+k)
function challenge(s,pool,count,rng) {
 const order=sample(pool,rng).sort((a,b)=>rank(s,a)-rank(s,b))
 return span(count).map((_,j)=>order[j%order.length])
}
function letterPool(s,level,rng){
 if(!level)return span(12)
 if(level===1)return span(18,12)
 // Use one clearly comparable row, revisiting less familiar spellings.
 const rows=sample(span(18),rng).sort((r,k)=>rank(s,syllable(r,0))-rank(s,syllable(k,0)))
 return span(12,syllable(rows[0],0))
}
export function soundExample(i){
 const origin=i<12?i:12+base(i)
 const example=items[origin].example
 const slot=example.tiles.findIndex(letter=>letter===items[origin].glyph||letter===items[i].glyph)
 return {example,slot,part:items.findIndex(x=>x.glyph===example.tiles[slot])}
}
function soundQuestions(level,rng){
 const pool=groups[level]
 const order=sample(pool,rng)
 const modes=['listen','compare','picture','recognize','repeat','missing','inside']
 return span(14).map((_,pos)=>{
   const kind=modes[pos%modes.length]
   const i=order[(pos+Math.floor(pos/7)*pool.length)%pool.length]
   const {example,part,slot}=soundExample(i)
   const opt=sample(pool,rng)
   if(kind==='missing') return {kind,i:part,example,slot,options:opt.map(n=>soundExample(n).part),skill:'reading'}
   if(kind==='inside'){
      const ids=example.tiles.map(text=>items.findIndex(v=>v.glyph===text))
      // ஈ is both a single letter and a single-letter animal name.
      const choices=ids.length>1 ? [...new Set(ids)] : opt
      return {kind,i:part,example,slot,options:choices,skill:'recognition'}
   }
   return {kind,i,example,options:opt,skill:kind==='repeat'?'speaking':kind==='recognize'?'recognition':kind==='picture'?'comprehension':'listening'}
 })
}
export function buildRounds(s,id,level=0,rng=Math.random) {
 if(id==='sounds')return soundQuestions(level,rng)
 const pool=letterPool(s,level,rng)
 return challenge(s,pool,16,rng).map((i,k)=>({
   kind:k%4===0?'recognize':'listen',i,
   options:options(s,i,pool,level===0&&k<6?2:3,rng),
   skill:k%4===0?'recognition':'listening'
 }))
}

export function beginGame(s,id,level,rng=Math.random){
 return {id,level,session:++s.attempt,questions:buildRounds(s,id,level,rng),pos:0,placed:[],feedback:null,first:0,paused:false}
}

// Preserve each round's skill, pad count and shuffled answer position.
function retarget(card,i){
 const options=card.options.map(n=>n===card.i?i:n===i?card.i:n)
 return {...card,i,options}
}
function scheduleReview({id,pos,questions},q){
 if(id!=='frog'){
   questions.splice(Math.min(pos+4,questions.length),0,{...q,review:true})
   return
 }
 // Frog Jump promises a fixed number of rounds. Give an immediate guided
 // retry, then revisit within that budget if another card can separate them.
 const due=Math.min(pos+4,questions.length-1)
 if(due<=pos+1||questions[due].review)return
 // Reuse a planned repeat where possible to preserve the other targets.
 const repeat=questions.findIndex((other,j)=>j>pos&&other.i===q.i)
 if(repeat>=0)questions[repeat]=retarget(questions[repeat],questions[due].i)
 questions[due]={...retarget(questions[due],q.i),review:true}
}

export function attempt(game,choice){
 if(game.paused||game.feedback!==null)return null
 const q=game.questions[game.pos]
 if(!q||!q.options.includes(choice))return null
 const correct=choice===q.i
 const guided=!!q.guided
 if(!correct){
   if(!q.review&&!q.guided)scheduleReview(game,q)
   q.guided=true
 } else if(!guided&&(game.id==='frog'||!q.review)){
   // A frog review occupies one of the original rounds and can earn its
   // own independent first try. Extra Sound garden reviews cannot.
   game.first++
 }
 game.feedback={correct,choice}
 return {correct,guided}
}
export function nextQuestion(game){
 if(game.feedback?.correct) {
   game.pos++
   game.placed=[]
 }
 game.feedback=null
}
export function gameProgress(s,id,completed,first){
 const all=s.games??={}
 const stats=all[id]??={rounds:0,completed:0,best:0}
 stats.rounds++
 if(completed){
   stats.completed++
   stats.best=Math.max(stats.best,first)
 }
}
