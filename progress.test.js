import assert from "node:assert/strict";
import test from "node:test";
import { fresh, key, begin, record, advance } from "./lesson.js";
import { gardens } from "./path.js";
import { openProgress, decodeBackup } from "./progress.js";

function memory(raw) {
  const data=new Map(raw===undefined?[]:[[key,raw]]);
  return {getItem:k=>data.get(k)??null, setItem:(k,v)=>data.set(k,v), removeItem:k=>data.delete(k)};
}
const reload=s=>decodeBackup(JSON.stringify(s));
test("Migrations keep existing settings, rewards, grouped progress and v1 sessions",()=>{
 const s=fresh(); s.version=1; s.flowers=[0]; s.settings={muted:true}; s.hat=2; s.pond={0:{position:3,color:1}};
 s.itemState["uyir/a"]={types:["listening","visual"],sessions:[1,2]};
 const p=reload(s);
 assert.equal(p.settings.muted,true);
 assert.equal(p.settings.onboarded,true);
 assert.equal(p.hat,2);
 assert.deepEqual(p.pond,s.pond);
 assert.equal(p.itemState["uyir/a"].status,"mastered");
});
test("Every valid save and final feedback resumes without losing completion",()=>{
 let s=fresh();
 for(const {index} of gardens){
  begin(s,index);
  while(s.active && s.active.pos<s.active.tasks.length){
   const a=s.active,t=a.tasks[a.pos];
   reload(s);
   a.pick=t.i;
   record(s,true);
   s=reload(s);
  }
  assert(s.flowers.includes(index),"Missing flower "+index);
  assert.equal(s.visits[index],1);
 }
 assert.equal(s.bestCheck,20);
 assert.deepEqual(reload(s).flowers,s.flowers);
});
test("Incorrect answer survives reload as an assisted retry",()=>{
 const s=fresh();begin(s,0);
 const a=s.active;
 a.pos=a.tasks.findIndex(t=>t.mode==="Listen"); a.pick=1;
 record(s,false);
 const r=reload(s);
 assert.equal(r.active.pos,a.pos);assert(r.active.tasks[a.pos].guided);
 assert.equal(r.flowers.length,0);
});
test("Malformed backups never replace learner data",()=>{
 const s=fresh();begin(s,33);
 const t=s.active.tasks.find(t=>t.mode==="Arrange");
 t.tray=[5];
 assert.throws(()=> reload(s));
 const p=fresh(); p.pond={0:{position:999999}};assert.throws(()=>reload(p));
 const v=fresh();v.settings.avatar="<div>";assert.throws(()=>reload(v));
});
test("Corrupt storage, closed storage, quota and stale tabs preserve previous data",()=>{
 const raw="{incomplete",bad=memory(raw),r=openProgress(bad);
 assert.equal(r.issue(),"corrupt");assert.equal(r.save(),false);assert.equal(bad.getItem(key),raw);
 assert(r.replace(fresh()));assert.equal(r.issue(),null);
 const denied=openProgress({getItem(){throw Error()}}); assert.equal(denied.issue(),"unavailable");assert(!denied.save());
 const store=memory(JSON.stringify(fresh())), first=openProgress(store), second=openProgress(store);
 first.state.hat=2; assert(first.save());
 assert(!second.save()); assert.equal(second.issue(),"changed");assert.equal(openProgress(store).state.hat,2);
 const recent=store.getItem(key);store.setItem=()=>{throw {name:"QuotaExceededError"}};
 assert(!first.replace(fresh()));assert.equal(first.issue(),"quota");assert.equal(store.getItem(key),recent);
});
test("A saved good checkpoint can be recovered without overwriting the original",()=>{
 const s=fresh();s.hat=3;const store=memory(JSON.stringify(s));const p=openProgress(store);
 p.save();store.setItem(key,"bad");const restored=openProgress(store);
 assert.equal(restored.state.hat,3);assert.equal(restored.original(),"bad");assert(!restored.save());
})
