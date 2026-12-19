// A single output element owns all playback. Each interrupt invalidates its queue.
// The garden can open even if the audio index is slow or unavailable.
let manifest = {};
fetch("./audio/manifest.json?v=8")
  .then((r) => r.json())
  .then((data) => {
    if (data) manifest = data;
  })
  .catch(() => console.warn("Using default audio paths"));
let output = new Audio();
const source = (id) => {
  const clip = manifest[id];
  return clip ? clip.file + "?v=" + clip.version : "audio/" + id + ".mp3?v=8";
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
    output.muted = true;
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
  // Give each request its own event source. Late media events from an
  // interrupted request cannot finish or advance the replacement.
  const player = (output = new Audio());
  const owner = document.querySelector("#game section");
  const current = () =>
    generation === token &&
    !muted &&
    !document.hidden &&
    (!owner || owner.isConnected);
  const token = generation;
  let pos = 0;
  function next() {
    if (!current()) return;
    if (pos === ids.length) {
      end();
      return;
    }
    const id = ids[pos];
    step(pos++);
    if (!current()) return;
    player.ontimeupdate = () => {
      if (current() && player.duration)
        progress(player.currentTime / player.duration);
    };
    player.src = id.startsWith("blob:") ? id : source(id);
    let finished = false;
    function finish() {
      if (!current() || finished) return;
      finished = true;
      player.onended = player.onerror = null;
      timer = setTimeout(next, gap);
    }
    player.onended = () => {
      if (player.ended) finish();
    };
    player.onerror = () => {
      if (player.error) {
        // Dispatch audio error event so UI can show warning
        document.dispatchEvent(new CustomEvent("gardenaudioerror", {
          detail: { id, error: player.error.message }
        }));
        finish();
      }
    };
    player.play().catch((error) => {
      if (token !== generation || error.name === "AbortError") return;
      finish();
    });
  }
  next();
}
