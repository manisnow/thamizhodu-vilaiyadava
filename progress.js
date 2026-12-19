import { fresh, key, migrate } from "./lesson.js";
import { gardens, items, firstLine, firstWord } from "./path.js";
import { words } from "./course.js";

// A single compare-before-write preserves an older open tab's progress.
// The previous known-good snapshot is optional, never needed for a save.
const repositories = new WeakMap();
export const repositoryFor = state => repositories.get(state);
export const maxBackupBytes = 4 * 1024 * 1024;
const gameIds = ["frog","sounds","mango","fish","train","football","treasure","market","puzzle"];
const modes = new Set("Meet Say Word Build Pulli Read Patterns Chant Compare Line Page Trace Sort Combine Puzzle Inside Picture Spell Memory Odd Scene Pond ReadScene Arrange Swap Retell Water Fish Silent Review Mix See Listen Decode Feed HearScene".split(" "));
const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
const natural = value => Number.isSafeInteger(value) && value >= 0;
const item = i => natural(i) && !!items[i];
const letter = i => item(i) && i < firstWord;
const word = i => item(i) && i >= firstWord && i < firstLine;
const line = i => item(i) && i >= firstLine && !!items[i].parts;
const garden = i => natural(i) && !!gardens[i];
const array = (v, test, max=10000) => Array.isArray(v) && v.length <= max && v.every(test);
const unique = a => new Set(a).size === a.length;
function check(ok) { if (!ok) throw Error("Invalid progress"); }
function safeKeys(obj) {
  for (const [key,value] of Object.entries(obj)) {
    check(!["__proto__","prototype","constructor"].includes(key));
    if (value && typeof value === "object") safeKeys(value);
  }
}
function validateTask(t) {
  check(object(t) && modes.has(t.mode) && item(t.i));
  const {i, mode, options, placed=[]} = t;
  check(array(options,item,64) && array(t.samples??[],letter,246) && array(t.tiles??[],letter,64));
  check(array(placed,natural,64) && unique(placed));
  for(const k of ["guided","review","firstSeed"]) if(k in t)check(typeof t[k]==="boolean");
  if(t.expected!=null)check(letter(t.expected));
  if(t.word!=null)check(words.some(w=>w.audio===t.word));
  if(["Read","Inside"].includes(mode)) check(!!t.word);
  if(mode==="Word")check(!!items[i].example);
  if(["Listen","Mix","See","Decode","Feed","Memory","Odd","Pond","Scene","Combine","Puzzle","Inside","Picture","Silent","Review","ReadScene","HearScene","Water","Fish","Retell","Swap"].includes(mode))
    check(options.includes(i) && unique(options));
  if(["Line","Page","ReadScene","HearScene","Water","Fish","Retell","Arrange","Swap"].includes(mode)){
    check(line(i) && options.every(line));
    const parts = items[i].parts;
    if(mode==="Arrange"){
      check(line(t.other) && items[t.other].parts.some(w=>!parts.includes(w)));
      check(array(t.tray,k=>Number.isInteger(k)&&k>=-1&&k<parts.length,16) && unique(t.tray) && t.tray.length===parts.length+1);
      check(placed.every((n,j)=>n===j&&n<parts.length));
    }
    if(mode==="Swap"){
      check(line(t.from) && parts.filter((w,j)=>w!==items[t.from].parts[j]).length===1);
      check(options.every(n=>items[n].parts.length===parts.length));
    }
    if(mode==="Retell")check(natural(t.order)&&t.order<3);
    if(mode==="Water"||mode==="Fish")check(options.length===3);
  } else if(["Say","Picture","Silent","Review","Spell"].includes(mode)){
    check(word(i) && options.every(word));
    if(mode==="Spell"){
      const answer=items[i].example.tiles;
      check(Array.isArray(t.tiles)&&placed.every((n,k)=>items[t.tiles[n]]?.glyph===answer[k]&&k<answer.length));
      const remaining=t.tiles.map(n=>items[n].glyph);
      for(const letter of answer){const index=remaining.indexOf(letter);check(index>=0);remaining.splice(index,1)}
    }
  } else if(["Memory","Odd","Scene","Feed"].includes(mode))check(!line(i));
  else check(letter(i));
}
function validateAttempt(a) {
  check(object(a) && garden(a.index) && natural(a.id) && natural(a.pos));
  check(array(a.tasks,t=>{validateTask(t);return true},500) && a.tasks.length && a.pos<a.tasks.length);
  check([null,true,false].includes(a.feedback));
  check(array(a.wins,item) && array(a.focus??[],item) && array(a.missed,item));
  check(natural(a.score??0) && (a.score??0)<=20 && (a.pick==null || item(a.pick)));
  const t=a.tasks[a.pos];
  if(t.mode==="Arrange")check(t.placed.length < items[t.i].parts.length);
  if(t.mode==="Spell")check(t.placed.length < items[t.i].example.tiles.length);
}
function validateState(s) {
  check(object(s.settings) && object(s.itemState) && object(s.games) && object(s.pond) && object(s.visits));
  const p=s.settings;
  check(["ta","bi","en"].includes(p.language) && ["frog","cat","goat","fish"].includes(p.avatar));
  check([0,1,2].includes(p.ability) && [p.speechVolume,p.musicVolume].every(n=>Number.isFinite(n)&&n>=0&&n<=1));
  check(natural(p.minutes)&&p.minutes>0&&p.minutes<=60&&(p.placement==null||natural(p.placement)));
  for(const flag of ["paused","muted","music","latin","onboarded","reducedMotion"])check(typeof p[flag]==="boolean");
  check(natural(s.hat) && s.hat<=4 && natural(s.attempt) && natural(s.bestCheck) && s.bestCheck<=20);
  check(array(s.flowers,garden) && unique(s.flowers) && array(s.overrides,l=>[2,3,4,5,6].includes(l)));
  check(array(s.days,d=>typeof d==="string"&&Number.isFinite(Date.parse(d)),50000));
  check(object(s.confusions) && Object.entries(s.confusions).every(([k,n])=>/^\d+,\d+$/.test(k)&&k.split(",").every(v=>item(+v))&&natural(n)));
  for(const [k,v] of Object.entries(s.visits))check(garden(+k)&&natural(v));
  for(const [k,v] of Object.entries(s.pond))check(garden(+k)&&object(v)&&natural(v.position)&&v.position<=gardens.length+1&&(v.color==null||natural(v.color)&&v.color<6));
  for (const [k,r] of Object.entries(s.itemState)){
    check(/^[a-z]+\/[a-z0-9]+$/.test(k)&&object(r));
    check(array(r.sessions,natural,100000)&&array(r.types,x=>typeof x==="string"&&/^[a-zA-Z]+$/.test(x),100));
    check([r.correct,r.misses,r.lastSeen,r.due,r.box].every(natural) && r.box<=3);
  }
  for(const [id,game] of Object.entries(s.games))
    check(gameIds.includes(id)&&object(game)&&[game.completed,game.best,game.rounds].every(natural));
  if(s.active!==null)validateAttempt(s.active);
  check(array(s.parked,a=>{validateAttempt(a);return true},gardens.length));
}
export function decodeBackup(raw) {
  check(typeof raw==="string"&&raw.length<=maxBackupBytes);
  const data=JSON.parse(raw);
  check(object(data));
  safeKeys(data);
  // Reject malformed task indices before migration can skip a saved step.
  check(Array.isArray(data.parked??[]));
  for (const a of [data.active,...(data.parked??[])].filter(Boolean)) {
    check(garden(a.index)&&Array.isArray(a.tasks)&&a.tasks.length>0&&a.tasks.length<=500);
    check(natural(a.pos)&&a.pos<=a.tasks.length&&[null,true,false].includes(a.feedback));
    check(a.tasks.every(t=>object(t)&&item(t.i)&&modes.has(t.mode)));
  }
  const state=migrate(data);
  validateState(state);
  return state;
}
function assignState(state,next){
  for(const key of Object.keys(state))delete state[key];
  Object.assign(state,next);
}
export function openProgress(storage=undefined) {
  let state=fresh(), expected=null, warning=null, blocked=false, initialBackup=false;
  const fallback=key+".previous";
  try {
    storage??=window.localStorage;
    expected=storage.getItem(key);
    if(expected!==null){
      try {
        state=decodeBackup(expected);
      } catch {
        blocked=true;warning="corrupt";
        try { state=decodeBackup(storage.getItem(fallback)); } catch {}
      }
    }
  } catch {blocked=true;warning="unavailable";}
  function persist(next,replace=false){
    if(blocked&&!replace)return false;
    try{
      if(storage.getItem(key)!==expected){
        warning="changed";
        blocked=true;
        return false;
      }
      const raw=JSON.stringify(next);
      storage.setItem(key,raw);
      const previous=expected;
      expected=raw;
      if(replace){
        // Explicit resets and replacements should not leave deleted profiles behind.
        try{storage.removeItem(fallback)}catch{}
        initialBackup=true;
      }else if(previous&&!initialBackup){
        initialBackup=true;
        try{storage.setItem(fallback,previous)}catch{}
      }
      blocked=false;
      warning=null;
      return true;
    }catch(error){
      warning=error.name==="QuotaExceededError"?"quota":"unavailable";
      return false;
    }
  }
  const repository={
    state,
    save:()=>persist(state),
    issue:()=>warning,
    original:()=>expected,
    replace(next){
      if(!persist(next,true))return false;
      assignState(state,next);
      return true;
    },
  };
  repositories.set(state,repository);
  return repository;
}
