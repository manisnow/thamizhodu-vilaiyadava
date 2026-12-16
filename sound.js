// A single output element owns all playback. Each interrupt invalidates its queue.
const manifest = await fetch("./audio/manifest.json?v=4").then((r) => r.json());
const output = new Audio();
const source = (id) => manifest[id].file + "?v=" + manifest[id].version;
let generation = 0,
  muted = false,
  timer;
const cache = new Map();
export function preload(ids = []) {
  for (const clip of cache.values()) {
    clip.removeAttribute("src");
    clip.load();
  }
  cache.clear();
  for (const id of new Set(ids.filter(Boolean)))
    cache.set(id, new Audio(source(id)));
}
export function stop() {
  generation++;
  clearTimeout(timer);
  output.onended = output.onerror = null;
  output.pause();
}
export function mute(value) {
  stop();
  muted = value;
  output.muted = value;
}
export function play(...ids) {
  sequence(ids);
}
export function sequence(ids, step = (index) => {}, end = () => {}, gap = 0) {
  stop();
  if (muted) return;
  const token = generation;
  let pos = 0;
  function next() {
    if (token !== generation) return;
    if (pos === ids.length) {
      end();
      return;
    }
    const id = ids[pos];
    step(pos++);
    output.src = source(id);
    let finished = false;
    function finish() {
      if (finished || token !== generation) return;
      finished = true;
      timer = setTimeout(next, gap);
    }
    output.onended = finish;
    output.onerror = finish;
    output.play().catch(finish);
  }
  next();
}
