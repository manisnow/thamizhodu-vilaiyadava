"""Measure the shipped audio. Requires Node, Python, numpy and soundfile."""
import csv
import json
from pathlib import Path
import subprocess

import numpy as np
import soundfile as sf

manifest = json.loads(Path("audio/manifest.json").read_text(encoding="utf8"))
letters = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import {items} from './path.js'; console.log(JSON.stringify(items.slice(0,246).filter(x=>x.audio.startsWith('uyir'))))"
]))


def measure(key):
    samples, rate = sf.read(manifest[key]["file"], always_2d=True)
    width = rate // 100
    frames = samples[:len(samples)//width*width].reshape(-1, width, samples.shape[1])
    rms = np.sqrt(np.mean(frames**2, axis=(1, 2)))
    active = np.flatnonzero(rms > max(.001, rms.max()*.025))
    if len(active) < 2:
        raise ValueError(key)
    return round((active[-1]-active[0]+1)*width*1000/rate), round(len(samples)*1000/rate)


clips = [[x["glyph"], x["audio"], *measure(x["audio"])] for x in letters]
pairs = []
assert len(clips) == 228
for start in range(0, len(clips), 12):
    for column in (0, 2, 4, 6, 9):
        a, b = clips[start+column:start+column+2]
        pairs.append([a[0], b[0], a[2], b[2], round(b[2]/a[2], 2)])

for name, header, rows in [
    ("clip-durations.csv", ["Letter","Manifest ID","Speech ms","Decoded ms"], clips),
    ("vowel-durations.csv", ["Kuril","Nedil","Short speech (ms)","Long speech (ms)","Ratio"], pairs)
]:
    with open(name, "w", encoding="utf-8-sig", newline="") as output:
        writer = csv.writer(output, lineterminator="\n")
        writer.writerow(header)
        writer.writerows(rows)
    print(Path(name).read_text(encoding="utf-8-sig"))
