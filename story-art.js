// Muthu's stories share a 200 × 160 stage. All positions are authored for
// the still frame too, so a locked-down or reduced-motion screen reads well.
const leaf = "#8ddd50";
const shade = "#51b64f";
const ink = "#39382a";

function arm(d, width = 10, fill = leaf) {
  return `<g fill="none">
    <path d="${d}" stroke-width="${width + 5}"/>
    <path d="${d}" stroke="${fill}" stroke-width="${width}"/>
  </g>`;
}

function head(lookX = 0, lookY = 0, mood = "happy") {
  return `<g>
    <path fill="${shade}" d="M-43 -10C-54 -46 -20 -54 -9 -28Q0 -30 9 -28C20 -54 54 -46 43 -10C66 42 -66 42 -43 -10Z"/>
    <g stroke="none">
      <path fill="${leaf}" d="M-41 -10C-51 -43 -20 -52 -10 -26Q0 -28 10 -26C20 -52 51 -43 41 -10C56 26 -56 26 -41 -10Z"/>
      <ellipse cy="13" rx="34" ry="14" fill="#fff3b6"/>
      <ellipse cx="-31" cy="5" rx="8" ry="5" fill="#ff9b74"/>
      <ellipse cx="31" cy="5" rx="8" ry="5" fill="#ff9b74"/>
      <path fill="#daf587" d="M-42 -24Q-40 -39 -26 -40Q-36 -36 -42 -24M11 -22Q15 -39 29 -40Q19 -36 11 -22"/>
      <path fill="#458d45" d="M-6 -6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M2 -6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
    </g>
    ${[-26, 26]
      .map(
        (x) => `<g transform="translate(${x} -20)">
      <g class="mw-blink">
        <ellipse rx="15.5" ry="17" fill="#fffcf4" stroke-width="2.4"/>
        <g transform="translate(${lookX - Math.sign(x)} ${lookY})" stroke="none">
          <ellipse rx="9.9" ry="11.5" fill="#272636"/>
          <circle cx="-3.6" cy="-4.7" r="3.8" fill="white"/>
          <circle cx="4" cy="4" r="1.6" fill="#fff6c8"/>
        </g>
      </g>
    </g>`,
      )
      .join("")}
    ${mood==="thinking"||mood==="curious"?'<ellipse cy="13" rx="6" ry="5" fill="#733341"/>':mood==="encouraging"||mood==="listening"?'<path d="M-14 8Q0 20 14 8" stroke-width="3.6"/>':`<path d="M-17 5Q0 11 17 5Q0 32 -17 5Z" fill="#733341" stroke-width="2.7"/>
    <path d="M-8 13Q0 9 8 13Q0 20 -8 13" fill="#ff887f" stroke="none"/>`}
  </g>`;
}

const torso = `<path fill="${shade}" d="M-20 14C-38 48 -29 73 0 73S38 48 20 14Z"/>
  <ellipse cy="49" rx="21" ry="21" fill="#ffefb3" stroke="none"/>`;

function seated(x, y, scale, reach, gaze, tilt = 0) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    ${[-1, 1]
      .map(
        (s) => `<g transform="scale(${s} 1)">
      <path fill="${shade}" d="M13 62C24 18 62 42 34 65C51 69 46 78 26 74L13 72Z"/>
      <path fill="${leaf}" stroke="none" d="M26 49Q38 35 39 50Q33 45 26 49"/>
    </g>`,
      )
      .join("")}
    ${torso}
    ${arm("M-19 31Q-30 45 -19 63")}
    <path fill="${leaf}" stroke-width="2" d="M-24 62Q-36 70 -22 69Q-19 78 -14 70Q-3 69 -15 62"/>
    ${reach}
    <g transform="rotate(${tilt})">${head(...gaze)}</g>
  </g>`;
}

function landscape(pond = false, bloom = false) {
  return `<g stroke="none">
    <path fill="${pond ? "#fff1c6" : bloom ? "#fff3c6" : "#ccefe9"}" d="M0 0H200V160H0Z"/>
    <path fill="#fffdf5" d="M-15 44Q-8 22 6 28C10 8 36 12 37 29Q55 24 60 44Z M137 33Q139 17 152 21C157 0 184 5 183 20Q198 16 210 33Z"/>
    <path fill="#a0d988" d="M0 67Q18 41 55 65Q90 55 112 81Q150 45 200 57V126H0Z"/>
    <path fill="#6abd78" d="M0 80Q31 52 65 77Q85 70 104 93Q119 74 147 78Q179 60 200 82V125H0Z"/>
    ${
      pond
        ? `<path fill="#66d5d3" d="M0 94Q100 85 200 97V160H0Z"/>
      <path fill="#21aeae" d="M0 119Q50 127 99 120T200 122V160H0Z"/>
      <path fill="none" stroke="#a4f6e8" stroke-width="3" d="M5 111h15m13 21h33m100 -25h26m-79 40h27m15 -9h12"/>
      <path fill="#399766" d="M176 96Q179 69 162 55Q182 60 181 83Q198 75 205 52L200 96Z"/>
      <path stroke="#468443" stroke-width="3.8" d="M186 87L191 43"/>
      <path stroke="#b65e2f" stroke-width="8" d="M189 61L191 44"/>`
        : `<path fill="#b6e47c" d="M0 95Q102 76 200 96V160H0Z"/>
      <path fill="#a1d66b" d="M0 140Q70 117 200 133V160H0Z"/>
      <path fill="#479d53" d="M0 160V130Q13 132 14 153Q16 141 29 140Q26 152 21 160ZM186 160Q177 152 174 140Q189 141 188 153Q190 133 201 126V160Z"/>`
    }
  </g>`;
}

const earth = `<path fill="#c7753c" stroke="#874529" d="M91 145Q96 135 106 134Q112 122 129 123Q149 113 162 125Q178 125 181 135Q191 136 194 145Z"/>
  <path fill="none" stroke="#f4b76d" stroke-width="4" d="M103 138l7 -2m56 -5l5 3m-42 5h5"/>`;

const plant =
  landscape() +
  earth +
  `
  <ellipse cx="57" cy="133" rx="48" ry="8" fill="#7ab653" stroke="none"/>
  <ellipse cx="142" cy="127" rx="18" ry="6" fill="#63301e" stroke="none"/>
  ${seated(
    54,
    60,
    0.97,
    `
    <g class="mw-sow">
      ${arm("M22 34Q41 47 66 20", 11)}
      <path fill="${leaf}" d="M59 20Q59 9 64 6Q69 3 69 14Q81 5 86 10Q88 15 77 19Q86 23 79 27Q71 29 64 25"/>
    </g>`,
    [4, 4],
    6,
  )}
  <g class="mw-seed">
    <path fill="#e6963a" stroke="#7f4320" d="M147 88C155 100 153 112 143 113C131 115 125 100 147 88Z"/>
    <path fill="none" stroke="#ffe3a5" stroke-width="3" d="M138 104Q138 99 143 97"/>
  </g>
  <path fill="none" stroke="#f9fff1" d="M129 83l-7 -5m34 7l5 -7m0 19l8 1"/>`;

const water =
  landscape() +
  earth +
  `
  <ellipse cx="51" cy="133" rx="46" ry="8" fill="#7ab653" stroke="none"/>
  ${seated(49, 58, 1, arm("M24 30Q34 38 54 21"), [5, 3], 4)}
  <g class="mw-can">
    <path fill="none" stroke-width="11" d="M88 85Q75 58 95 59Q111 60 113 81"/>
    <path fill="none" stroke="#61beef" stroke-width="5" d="M88 85Q75 58 95 59Q111 60 113 81"/>
    <path fill="#3295d5" d="M108 90L140 73L147 79L118 108Z"/>
    <path fill="#80daf5" d="M135 73L143 63L157 81L145 85Z"/>
    <path fill="#3199dc" d="M80 77H121V111Q121 119 112 119H89Q80 119 80 111Z"/>
    <rect x="77" y="75" width="46" height="8" rx="4" fill="#84e0fc"/>
    <path d="M87 90v18" stroke="#b2f2fe" stroke-width="4"/>
    <path d="M105 91Q119 103 105 109Q91 103 105 91" fill="#d8ffff" stroke="none"/>
    <path fill="${leaf}" d="M86 63Q84 50 95 53Q105 56 98 66Q93 69 86 63"/>
  </g>
  ${[
    [157, 94],
    [171, 106],
    [150, 115],
  ]
    .map(
      ([x, y]) => `<g transform="translate(${x} ${y})">
    <path class="mw-drop" d="M0 -10Q-13 8 0 8Q13 8 0 -10Z" fill="#58dafa" stroke="#136ab0" stroke-width="2"/>
  </g>`,
    )
    .join("")}`;

const star = `<path fill="#fffdf4" stroke="#edac33" stroke-width="1.5" d="M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10Z"/>`;
const bloom =
  landscape(false, true) +
  `
  <g transform="translate(-42 4)">${earth}</g>
  <path fill="#68be4b" stroke="#306b42" d="M100 130Q66 133 51 97Q89 96 100 125Q118 95 150 96Q133 132 100 130Z"/>
  <path fill="none" stroke="#306b42" stroke-width="5" d="M100 130V66M100 128L72 110M101 127L126 109"/>
  <g transform="translate(100 62)">
    <g class="mw-flower">
      ${Array.from(
        { length: 8 },
        (_, i) => `<g transform="rotate(${45 * i})">
        <path fill="${i % 2 ? "#ff667c" : "#ff97a5"}" stroke="#a83851" d="M-7 -8C-42 -65 42 -65 7 -8Z"/>
        <path d="M-9 -34Q-8 -42 1 -42" fill="none" stroke="#ffdbcd" stroke-width="3"/>
      </g>`,
      ).join("")}
      <circle r="22" fill="#ffcb40" stroke="#984728"/>
      <path fill="none" stroke="#fff6a4" stroke-width="4" d="M-13 -9Q-9 -15 -1 -15"/>
      <path d="M-7 -2v3M7 -2v3M-5 7Q0 12 5 7" fill="none"/>
    </g>
  </g>
  <g class="mw-spark">
    <g transform="translate(36 57)">${star}</g>
    <g transform="translate(163 34)">${star}</g>
    <g transform="translate(172 78)">${star}</g>
  </g>`;

const lily = `<path d="M25 -4L53 2C49 24 -51 25 -52 3C-54 -15 12 -27 48 -8Z" fill="#8fd64e" stroke="#39835c"/>
  <path d="M-43 4Q-18 18 34 7" stroke="#63b548" fill="none"/>`;

function fish(x, y, angle, scale, playing = false) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" stroke="#853b2a">
    <g class="mw-swim">
      <g class="mw-tail">
        <path fill="#ff6947" d="M29 -4Q38 -23 58 -23Q61 -7 49 0Q60 5 56 20Q39 24 29 4Z"/>
        <path fill="none" d="M37 0L49 -11M38 2L48 11" stroke="#dc4932" stroke-width="2"/>
      </g>
      <path fill="#ff7251" d="M-18 -15Q-5 -42 17 -31L13 -15Z"/>
      <path fill="#ffa52c" d="M-36 0C-30 -35 20 -33 35 0C18 34 -32 34 -36 0Z"/>
      <path fill="#ffdb75" stroke="none" d="M-32 5Q-9 19 32 1C14 30 -23 31 -32 5"/>
      <path fill="#ff7046" d="M4 3Q23 -11 19 12Q8 16 4 3Z"/>
      <circle cx="-16" cy="-7" r="10" fill="white" stroke-width="2"/>
      <circle cx="-18" cy="-8" r="7" stroke="none" fill="#2c2737"/>
      <circle cx="-21" cy="-11" r="2.5" stroke="none" fill="white"/>
      <ellipse cx="-8" cy="7" rx="5" ry="3" fill="#ff8668" stroke="none"/>
      <path d="M-34 3Q-26 11 -20 5" fill="none" stroke-width="2.8"/>
      ${
        playing
          ? ""
          : `<g fill="#c6f9f6" stroke="#4395ae" stroke-width="2">
        <circle cx="-33" cy="-30" r="5"/><circle cx="-21" cy="-43" r="3"/>
      </g>`
      }
    </g>
  </g>`;
}

const splash =
  landscape(true) +
  `
  <g transform="translate(28 145) scale(.62)">${lily}</g>
  <ellipse cx="104" cy="135" rx="43" ry="9" fill="#118590"/>
  <g class="mw-waves" stroke="#e4fffc" fill="none" stroke-width="4">
    <ellipse cx="104" cy="135" rx="55" ry="12"/>
    <path d="M72 153Q101 161 138 152M162 125Q180 134 164 144"/>
  </g>
  <g transform="translate(98 52)">
    <g class="mw-hop">
      <g transform="scale(.8)">
        ${[-1, 1]
          .map(
            (s) => `<g transform="scale(${s} 1)">
          <g class="mw-kick">
            ${arm("M16 55L46 78L63 64", 14, shade)}
            <path fill="${leaf}" d="M55 63Q57 48 64 57Q76 47 73 61Q83 67 64 72Z"/>
          </g>
          ${arm("M19 38Q59 32 75 -8", 11)}
          <path fill="${leaf}" d="M67 -9Q56 -30 72 -24Q87 -48 84 -17Q104 -21 94 -10L79 -3Z"/>
        </g>`,
          )
          .join("")}
        ${torso}${head(0, 3)}
      </g>
    </g>
  </g>
  <g fill="#99edff" stroke="#2a88ac" stroke-width="2.2" class="mw-spray">
    <path d="M53 125Q13 110 32 100Q46 94 53 125M151 124Q162 85 175 103Q181 115 151 124"/>
    <circle cx="32" cy="89" r="4"/><circle cx="168" cy="89" r="5"/>
  </g>`;

const seeFish =
  landscape(true) +
  `
  <g transform="translate(51 133) scale(.92)">${lily}</g>
  ${seated(54, 62, 0.91, arm("M20 33L37 56L45 55"), [5, 4], 11)}
  <path fill="none" stroke="#f59d32" stroke-width="4" d="M109 47L120 39M114 58L128 55M99 36L105 24"/>
  ${fish(139, 108, 10, 0.94)}
  <path d="M99 131Q120 140 158 132" stroke="#ecfffa" fill="none"/>`;

const playBall =
  landscape(true) +
  `
  <g transform="translate(47 137) scale(.84)">${lily}</g>
  ${seated(
    45,
    79,
    0.78,
    `<g class="mw-toss">${arm("M22 32Q56 25 57 -5")}
    <path fill="${leaf}" d="M51 -6Q40 -21 52 -18Q56 -35 62 -15Q78 -19 64 -3Z"/>
    </g>`,
    [4, -3],
    -6,
  )}
  ${fish(142, 98, 38, 0.83, true)}
  <g transform="translate(105 36)">
    <g class="mw-ball">
      <g class="mw-spin">
        <circle r="24" fill="#ffefbe"/>
        <g stroke="none">
          <path d="M-22 5A22.5 22.5 0 0 1 5 -22Q-9 -14 -6 -4Z" fill="#ff5c62"/>
          <path d="M-6 -4Q9 -17 21 -8Q23 -3 22 5Q9 -5 -6 -4" fill="#347edb"/>
          <path d="M-6 -4Q-4 13 16 16Q6 25 -7 21Q-15 12 -6 -4" fill="#ff8840"/>
          <circle cx="-6" cy="-4" r="4" fill="#ffbd2d"/>
          <ellipse cx="-11" cy="-14" rx="5" ry="2.5" fill="#fffdf2" transform="rotate(-32 -11 -14)"/>
        </g>
      </g>
    </g>
  </g>
  <path fill="none" stroke="#effffb" d="M113 122Q145 142 184 129M117 137L132 141"/>`;

export function meadowFriend(){
 return `<svg viewBox="0 0 200 190" class="friend-body" aria-hidden="true">
 <g stroke="${ink}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">
 <ellipse fill="#34895a" stroke="none" cx="99" cy="161" rx="93" ry="22"/>
 <path fill="#8bd951" stroke="#428950" d="M93 154L30 169C-17 150 46 130 117 133C199 136 224 176 96 177Q53 176 40 173Z"/>
 ${seated(97,74,1.13,`<g class="hello-wave">${arm("M20 32Q47 44 55 12")}<path fill="${leaf}" d="M50 18Q29 2 50 8Q41 -9 55 4Q71 -13 62 9Q82 7 61 20"/></g>`,[-2,0],-5)}
 </g></svg>`
}
export function expression(mood){
 const [x,y,angle,symbol]=({listening:[-4,0,-8,"♫"],curious:[3,-3,7,"?"],thinking:[-3,-3,-6,"…"],encouraging:[0,1,5,"♥"],helping:[5,2,7,"➜"],celebrating:[0,-2,0,"★"]})[mood]||[0,0,0,""]
 return `<svg class="illustration" data-art="frog" aria-hidden="true" viewBox="0 0 200 160"><g stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round" transform="translate(94 92) rotate(${angle}) scale(1.63)">${head(x,y,mood)}</g><text x="171" y="58" fill="#8b4300" font-size="36" text-anchor="middle">${symbol}</text></svg>`
}
const scenes = {
  plant,
  water,
  bloom,
  splash,
  seeFish,
  playBall,
  frog: `<g transform="translate(100 91) scale(1.72)">${head()}</g>`,
};

export function storyArt(key) {
  return `<g fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${scenes[key]}</g>`;
}

// The caller installs these rules under prefers-reduced-motion: no-preference.
export const storyCSS = `
.mw-blink {animation:mw-blink 3s 1}
@keyframes mw-blink {42%,50%{transform:scaleY(1)} 46%{transform:scaleY(.09)}}
.mw-sow {transform-origin:22px 34px; animation:mw-sow 1.4s ease-in-out 2}
@keyframes mw-sow {0%,100%{transform:rotate(-10deg)} 48%{transform:rotate(2deg)}}
.mw-seed {animation:mw-seed 1.4s 2}
@keyframes mw-seed {0%,29%{transform:translate(-7px,-23px)} 75%{transform:translateY(24px);opacity:1} 82%,100%{transform:translateY(24px);opacity:0}}
.mw-can {transform-origin:93px 60px; animation:mw-can 1.8s ease-in-out 2}
@keyframes mw-can {15%,70%{transform:rotate(8deg)}}
.mw-drop {animation:mw-drop .65s linear 5}
@keyframes mw-drop {0%{opacity:0;transform:translate(-4px,-9px)} 38%,80%{opacity:1} 100%{opacity:0;transform:translate(1px,14px)}}
.mw-flower {animation:mw-open 2s ease-out}
@keyframes mw-open {from{transform:scale(.16) rotate(-45deg)} 68%{transform:scale(1.07) rotate(4deg)}}
.mw-spark {animation:mw-glow .9s ease-in-out 4}
@keyframes mw-glow {50%{opacity:.17}}
.mw-hop {animation:mw-hop 1.85s 2}
@keyframes mw-hop {
  0%,100%{transform:translate(-23px,30px) rotate(-10deg)}
  33%{transform:translate(0,-12px) rotate(5deg)}
  65%,78%{transform:translate(10px,31px) rotate(6deg)}
}
.mw-kick {transform-origin:16px 55px;animation:mw-fold 1.85s 2}
@keyframes mw-fold {0%,65%,100%{transform:rotate(-34deg)} 33%{transform:rotate(17deg)}}
.mw-waves {transform-origin:104px 135px;animation:mw-ripple 1.85s 2}
@keyframes mw-ripple {0%,58%{transform:scale(.42);opacity:.3} 84%{transform:scale(1.15);opacity:1}}
.mw-spray {animation:mw-spray 1.85s 2}
@keyframes mw-spray {0%,56%,100%{transform:translateY(21px);opacity:0} 74%{transform:translateY(-5px);opacity:1}}
.mw-swim {animation:mw-swim 1.6s ease-in-out 2}
@keyframes mw-swim {50%{transform:translate(-6px,-6px)}}
.mw-tail {transform-origin:30px 0; animation:mw-wag .62s ease-in-out 6}
@keyframes mw-wag {50%{transform:rotate(15deg)}}
.mw-toss {transform-origin:22px 32px;animation:mw-toss 1.8s 2}
@keyframes mw-toss {7%{transform:rotate(-14deg)} 73%{transform:rotate(9deg)}}
.mw-ball {animation:mw-ball 1.8s linear 2}
@keyframes mw-ball {
  0%,100%{transform:translate(-25px,4px);animation-timing-function:ease-out}
  23%,77%{transform:translateY(-10px);animation-timing-function:ease-in}
  50%{transform:translate(33px,10px);animation-timing-function:ease-out}
}
.mw-spin {animation:mw-spin 1.8s ease-in-out 2}
@keyframes mw-spin {50%{transform:rotate(115deg)}}
`;
