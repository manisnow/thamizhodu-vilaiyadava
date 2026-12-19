// Examples shown alongside letters and in the early reading gardens.
const outline = "#593547";
const dot = (x, y, r, c, s = 0) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke-width="${s}"/>`;
const oval = (x, y, rx, ry, c, s = 0) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke-width="${s}"/>`;
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;
const stroke = (d, c, w = 4) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const eye = (x, y) => dot(x, y, 6, "#332432") + dot(x - 1, y - 2, 2.2, "white");
const shadow = oval(100, 143, 60, 7, "#dbead8");
const leaf = `<g stroke="#145d49"><path fill="#79ce45" d="M46 117C18 18 130 52 160 13C177 80 137 155 46 117Z"/>
<path d="M46 117Q119 137 146 45Z" fill="#55b842" stroke="none"/>
${stroke("M26 139L139 53M71 104L71 72M99 84L99 56M71 104L109 105M99 84H132", "#205e43", 5)}</g>`;

function count(n) {
  // Dots, rather than a hand, keep ஐந்து distinct from கை.
  const d =
    n === 1
      ? "M94 37L111 23V81M93 81H127"
      : n === 5
        ? "M122 21H85L81 48Q114 35 121 57C130 90 81 90 79 74"
        : "M51 35L69 21V81M126 20C95 20 95 83 126 83C157 83 157 20 126 20";
  return (
    stroke(d, outline, 19) +
    stroke(d, "#ffb833", 11) +
    Array.from(
      { length: n },
      (_, i) =>
        `<g class="seed-pop" style="--n:${i}">${dot(n === 1 ? 100 : 32 + (i % 5) * 34, 110 + Math.floor(i / 5) * 31, 12, i < 5 ? "#ed6266" : "#36b7b0", 3)}</g>`,
    ).join("")
  );
}
function flower() {
  return `${stroke("M101 60L101 149", "#308155", 7)}
  ${fill("M100 141Q57 145 46 110Q87 106 100 141M102 138Q144 140 155 101Q117 99 102 138", "#71bf57")}
  <g class="seed-bloom">
  ${Array.from({ length: 7 }, (_, i) => `<g transform="rotate(${(i * 360) / 7} 100 60)">${oval(100, 30, 19, 26, i % 2 ? "#fc8188" : "#f5638a", 3.5)}</g>`).join("")}
  ${dot(100, 60, 24, "#ffcb31", 4)}${oval(94, 50, 9, 5, "#ffee89")}
  </g>`;
}
const water =
  stroke(
    "M10 133Q25 120 40 133T70 133T100 133T130 133T160 133T190 133",
    "#329dcc",
    7,
  ) + stroke("M50 148Q63 141 75 148T100 148T125 148T150 148", "#7cd8ed", 5);
const wings = `<g class="seed-wing">${oval(77, 51, 26, 39, "#baecfa", 4)}${oval(111, 48, 20, 34, "#e2fbff", 4)}</g>`;
const birdEye = dot(116, 55, 12, "white", 3) + eye(118, 56);
function avvai() {
  return `${dot(61, 36, 27, "#c4b8c0", 4)}${dot(91, 66, 55, "#f8eef1", 4)}
 ${fill("M34 160Q37 118 74 106H110Q149 116 152 160", "#ff923b")}
 ${stroke("M120 114L66 157", "#ffcf61", 13)}
 ${oval(91, 77, 45, 42, "#c8794f", 4)}
 ${fill("M40 76Q40 24 90 25Q141 27 141 74Q103 71 91 42Q77 66 40 76", "#fff9f0")}
 ${eye(73, 80)}${eye(109, 80)}${dot(91, 69, 4, "#b52942")}
 ${stroke("M57 68L74 63M106 63L122 68", "#e7d9cc", 6)}
 ${stroke("M81 98Q92 108 102 98", outline, 3)}
 ${stroke("M158 155V66C158 39 189 49 179 68", outline, 13)}${stroke("M158 155V66C158 39 189 49 179 68", "#d29856", 6)}
 ${dot(46, 92, 6, "#ffcc38", 3)}${dot(136, 92, 6, "#ffcc38", 3)}${dot(158, 117, 10, "#d28a56", 3)}`;
}
const drawings = {
  ilai: `<g class="seed-sway">${leaf}</g>`,
  ee: `${shadow}<g class="seed-fly">${stroke("M71 99L44 117M91 99L86 121M111 99L124 117", outline, 5)}
  ${oval(82, 88, 45, 26, "#48435d", 4)}${stroke("M64 72Q76 83 70 106M81 67Q96 81 88 107", "#8482a8", 5)}${wings}
  ${dot(128, 76, 30, "#506485", 4)}${dot(142, 70, 21, "#ed6370", 4)}${dot(148, 62, 7, "white")}${stroke("M152 92L169 99", outline, 5)}</g>`,
  uppu: `${shadow}${fill("M71 59L55 124Q51 141 68 141H132Q148 141 144 124L129 59Z", "#a5e0eb")}
  ${fill("M65 127L75 90Q100 76 125 87L134 127Q134 133 128 133H72Q65 133 65 127", "white")}
  ${dot(82, 116, 3, "#86bac9")}${dot(94, 101, 3, "#86bac9")}${dot(113, 119, 3, "#86bac9")}
  ${fill("M67 60V46C67 14 133 14 133 46V60Z", "#75abbc")}
  ${stroke("M69 49H131", "#d1f6ff", 5)}
  ${[85, 100, 115].map((x) => dot(x, 37, 4, outline)).join("")}
  <g class="seed-rise">${dot(85, 14, 4, "white", 2)}${dot(116, 13, 3, "white", 2)}</g>`,
  oosi: `${stroke("M141 45C184 63 157 138 108 133C57 127 41 40 15 65", "#ec5361", 7)}
  ${fill("M32 144L130 21C147 2 177 26 154 48Z", "#9dc7d9")}
  ${stroke("M135 38L144 29", outline, 9)}${stroke("M140 33Q113 42 99 24Q84 3 56 19", "#ec5361", 6)}`,
  eli: `${shadow}${stroke("M67 116C14 142 -5 69 35 74", "#ce7b87", 7)}
  ${oval(87, 98, 51, 42, "#9992ac", 4)}
  ${dot(134, 61, 24, "#bbb7c7", 4)}${dot(134, 61, 15, "#ffa4af")}
  ${fill("M74 91Q93 51 123 65Q138 67 174 103Q150 136 102 130Q74 121 74 91", "#c4b8cb")}
  ${dot(88, 58, 30, "#bbb7c7", 4)}${dot(88, 58, 20, "#ffa4af")}
  ${eye(134, 91)}${dot(173, 103, 7, "#593547")}
  ${stroke("M158 108L187 118M159 114L181 128", outline, 2.5)}${oval(80, 135, 16, 7, "#ffa4af", 3)}`,
  aeni: `<g transform="skewX(-10) translate(14)">${[34, 65, 96, 127].map((y) => stroke("M64 " + y + "h72", outline, 17) + stroke("M64 " + y + "h72", "#f5ad46", 10)).join("")}
  ${stroke("M63 12V145M137 12V145", outline, 19)}${stroke("M63 12V145M137 12V145", "#da8549", 12)}</g>`,
  ainthu: count(5),
  ondru: count(1),
  paththu: count(10),
  odam: `<g class="seed-rock">${stroke("M94 12V108", outline, 6)}
  ${fill("M86 23L29 94H86Z", "#ffc74e")}${fill("M102 27Q151 53 166 94H102Z", "#ef6657")}
  ${fill("M14 104H185L153 133H40Z", "#2582aa")}${stroke("M33 113H164", "#fff3bd", 5)}</g>${water}`,
  auvai: avvai(),
  avvai: avvai(),
  pattu: `${fill("M66 24L153 13Q169 17 160 49L130 132L34 142Q64 80 52 44Z", "#ca376b")}
  ${fill("M58 26Q140 33 147 14L125 69Q100 86 48 78Z", "#ee6083")}
  ${stroke("M50 65Q106 76 127 58M46 123L134 112", "#ffcf51", 8)}
  ${stroke("M51 86L42 141M86 83L72 136M115 76L94 136", "#fa8193", 4)}
  ${stroke("M48 141L45 150M67 140L65 149M88 138L85 147M110 135L107 144", "#dd922c", 5)}`,
  maram: `${shadow}${fill("M81 141Q95 123 88 70H110Q104 127 120 141Z", "#c67940")}
  <g class="seed-sway">${fill("M66 97C6 105 9 38 50 43Q50 15 79 20C100 -8 146 13 145 42C191 39 190 110 140 96Q102 119 66 97", "#63b557")}
  ${stroke("M44 59Q54 51 65 56Q68 35 83 37", "#99db5c", 9)}
  ${dot(119, 40, 9, "#fa6750", 3)}${dot(72, 73, 9, "#fa6750", 3)}${dot(148, 75, 9, "#fa6750", 3)}</g>`,
  naai: `${oval(100, 83, 60, 60, "#f8bb62", 4)}
  ${fill("M61 33Q56 10 33 28Q7 65 26 91Q51 100 61 33M139 33Q144 10 167 28Q193 65 174 91Q149 100 139 33", "#915238")}
  ${oval(100, 110, 39, 31, "#fff3da")}${eye(75, 77)}${eye(125, 77)}
  ${fill("M88 95Q100 91 112 95Q110 104 100 107Q89 104 88 95", outline)}
  ${fill("M85 118V132C85 155 115 155 115 132V118Z", "#ff8791")}
  ${stroke("M79 114Q89 123 100 113Q110 123 121 114M100 107V113", outline, 4)}`,
  malar: flower(),
  poo: flower(),
  thaal: `${fill("M48 12H120L157 49V147H48Z", "#f8fbff")}${fill("M120 12V49H157Z", "#9ed6eb")}
  ${stroke("M67 68H136M67 89H136M67 110H118", "#7ab3c9", 5)}`,
  kaatru: `${stroke("M19 56H124C169 56 155 5 124 21Q116 25 116 33M44 79H157C194 79 194 42 174 37M14 101H113C167 101 132 162 108 132", "#338cc2", 9)}
  <g class="seed-fly"><g transform="translate(54 2) scale(.34)">${leaf}</g></g>`,
  kili: `${stroke("M28 132H167", "#975e3d", 10)}
  ${fill("M56 86L19 148L65 116Z", "#16817e")}
  ${fill("M65 62C67 -7 157 4 147 64L137 101Q126 139 63 116L47 99Z", "#81d13f")}
  ${fill("M149 50Q183 54 156 89Q155 68 135 67Z", "#f35b42")}
  ${birdEye}${stroke("M77 79Q109 94 137 81", outline, 5)}
  ${fill("M95 76Q61 57 40 112Q111 120 95 76", "#249b5f")}
  ${stroke("M92 119V134M113 118V134", "#ef9b29", 7)}`,
  koodu: `${oval(100, 87, 76, 39, "#a15b34", 4)}
  ${[59, 102, 143].map((x, i) => oval(x, i === 1 ? 54 : 68, 21, 31, "#b5eef3", 3.4)).join("")}
  ${fill("M21 77Q96 110 179 77Q169 139 100 141Q27 135 21 77", "#d99446")}
  ${stroke("M11 74Q63 109 112 110M52 125Q133 121 184 74M55 79L143 138M92 142L168 92", "#9d5a2b", 6)}`,
  kozhi: `${stroke("M98 113L94 144H111M124 113L126 144H142", "#e48827", 7)}
  ${fill("M70 76C48 9 -1 41 20 73Q32 66 51 88C6 51 10 119 34 93L63 117Z", "#247884")}
  ${fill("M89 69C82 25 147 18 151 60L158 95Q139 143 66 122Q36 111 53 66Z", "#ffbb4e")}
  ${fill("M87 44C60 9 96 2 103 22C109 -9 141 7 130 29C164 4 170 47 147 46Q126 25 87 44", "#ed4244")}
  ${fill("M150 54L179 67L149 74Z", "#f39227")}${dot(147, 82, 10, "#ea4c3c", 3)}
  ${eye(131, 56)}${fill("M101 90Q92 71 47 84Q91 134 101 90", "#f47e39")}`,
  kodu: `${fill("M6 90H41Q60 71 82 85L102 94Q111 109 89 107L131 96Q149 98 137 111L81 131Q63 136 36 120H6", "#ffba7b")}
  ${fill("M194 132Q167 126 153 136L94 147Q78 145 87 134L148 110Q145 94 166 100L194 108", "#d37c4a")}
  <g class="seed-gift">${fill("M63 36H125V89H63Z", "#f06553")}${stroke("M94 38V87M62 49H126", "#ffc64b", 9)}
  ${stroke("M94 35C57 32 73 1 94 35C110 3 135 27 94 35", "#e3a032", 6)}</g>`,
  waterDrop: `${shadow}<g class="seed-fly">${fill("M100 11C91 41 54 62 54 93C54 150 146 150 146 93C146 61 109 41 100 11Z", "#46bcea")}${stroke("M74 96Q69 86 84 68", "white", 9)}</g>`,
};
export function firstArt(key) {
  return `<g stroke="${outline}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${drawings[key]}</g>`;
}
export const firstCSS = `
.seed-sway {transform-origin:100px 134px;animation:seedSway 1.9s ease-in-out 2}
.seed-pop {animation:seedPop .52s ease-in-out calc(var(--n)*.22s)}
.seed-bloom {transform-origin:100px 62px;animation: seedBloom 1.8s ease-in-out 2}
.seed-rise {animation:seedRise 1.1s ease-out 3}
.seed-wing {transform-origin:85px 70px;animation:seedFlap .3s ease-in-out 8}
.seed-fly {animation:seedFloat 1.2s ease-in-out 3}
.seed-rock {transform-origin:100px 100px;animation:seedRock 1.8s ease-in-out 2}
.seed-gift {animation:seedGive 2s ease-in-out}
@keyframes seedSway{40%{transform:rotate(5deg)}75%{transform:rotate(-4deg)}}
@keyframes seedPop{50%{transform:translateY(-7px)}}
@keyframes seedBloom{45%{transform:rotate(22deg) scale(.92)}}
@keyframes seedRise{70%,100%{transform:translateY(-12px);opacity:0}}
@keyframes seedFlap{50%{transform:rotate(-14deg)}}
@keyframes seedFloat{50%{transform:translateY(-8px)}}
@keyframes seedRock{50%{transform:rotate(5deg) translateY(-4px)}}
@keyframes seedGive{50%{transform:translate(28px,6px)}}
`;
