// A single output element owns all playback. Each interrupt invalidates its queue.
// The garden can open even if the audio index is slow or unavailable.
let manifest = {};
fetch("./audio/manifest.json?v=6")
  .then((r) => r.json())
  .then((data) => { if (data) manifest = data; })
  .catch(() => console.warn("Using default audio paths"));
const output = new Audio();
const source = (id) => {
  const clip = manifest[id];
  return clip ? clip.file + "?v=" + clip.version : "audio/" + id + ".mp3?v=6";
};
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
// Invalidate callbacks before touching the media element. Removing src and
// calling load also aborts play() requests still waiting for network data.
export function stop() {
  generation++;
  clearTimeout(timer);
  document.querySelectorAll(".sing").forEach((b) => b.classList.remove("sing"));
  output.ontimeupdate = null;
  output.onended = output.onerror = null;
  if (output.hasAttribute("src")) {
    output.pause();
    output.removeAttribute("src");
    output.load();
  }
}
window.addEventListener("pagehide", stop);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stop();
});
export function mute(value) {
  if (muted === value) return;
  stop();
  muted = value;
  output.muted = value;
}
export function play(...ids) {
  sequence(ids);
}
export function playRecording(url) {
  if (url?.startsWith("blob:")) sequence([url]);
}
export function sequence(
  ids,
  step = (index) => {},
  end = () => {},
  gap = 0,
  progress = (fraction) => {},
) {
  stop();
  if (muted || document.hidden) return;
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
    if (token !== generation) return;
    output.ontimeupdate = () => {
      if (token === generation && output.duration)
        progress(output.currentTime / output.duration);
    };
    output.src = id.startsWith("blob:") ? id : source(id);
    let finished = false;
    function finish() {
      if (token !== generation || finished) return;
      finished = true;
      output.onended = output.onerror = null;
      timer = setTimeout(next, gap);
    }
    output.onended = () => {
      if (output.ended) finish();
    };
    output.onerror = () => {
      if (output.error) finish();
    };
    output.play().catch((error) => {
      if (token !== generation || error.name === "AbortError") return;
      finish();
    });
  }
  next();
}
