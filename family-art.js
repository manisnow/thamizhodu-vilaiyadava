// The child meets these same three people in letter, word and phrase lessons.
const ink = "#452737",
  hair = "#342239",
  skin = "#df874c",
  light = "#ffb678";
const shadow = "#bd5d37",
  gold = "#ffcd46";
const disk = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line = (d, c, w = 3) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const shape = (d, c) => `<path d="${d}" fill="${c}"/>`;

function house() {
  return `<rect width="200" height="160" fill="#b9eaf6"/>
  <path d="M0 37Q14 32 20 47Q34 43 35 55H0M200 18Q184 12 181 29Q165 26 162 40H200" fill="#f9fefa"/>
  <rect x="12" y="37" width="176" height="123" rx="4" fill="#ffe2a1" stroke="#94523c"/>
  <path fill="#f7b776" d="M14 43H186V63L100 31L14 64Z"/>
  <path fill="#ed7441" stroke="#923835" d="M-4 42L100 2L204 42L198 56L100 20L2 56Z"/>
  ${line("M9 42L100 8L191 42", "#ffa45c", 4)}
  <path fill="#b76a3a" stroke="#804034" d="M31 157V56L100 28L169 56V157Z"/>
  <path fill="#fff1c8" d="M38 150V60L100 36L162 60V150Z"/>
  ${[0, 1]
    .map(
      (
        i,
      ) => `<g transform="${i ? "translate(200) scale(-1 1)" : "translate(0)"}">
  <path d="M6 64L33 55V140H6Z" fill="#328882" stroke="#275e5c"/>
  ${line("M13 77L26 74M13 89L26 86M13 101L26 98", "#83d3b2", 5)}
  <path fill="#43944a" d="M17 148Q-6 131 -3 117Q12 120 17 134Q21 109 34 110Q37 135 17 148"/>
  </g>`,
    )
    .join("")}
  <rect y="146" width="200" height="14" rx="4" fill="#b96240"/>
  <rect y="143" width="200" height="8" rx="3" fill="#ffa562"/>`;
}

const eye = (x, y, child) => `<g transform="translate(${x} ${y})">
  ${line("M-9 -11Q-2 -16 8 -12", ink, 3.6)}
  <g class="kin-eyes">
  <ellipse rx="${child ? 6 : 5}" ry="${child ? 8 : 7}" fill="#311c2c"/>
  ${disk(-1.5, -2.6, 2.2, "white")}
  </g></g>`;

function face(who) {
  const dad = who === "appa",
    child = who === "akka";
  const hairFront = dad
    ? "M-48 1C-61 -37 -37 -60 -12 -57Q5 -70 20 -58Q35 -59 41 -47Q53 -38 47 0L41 2Q41 -15 30 -29C14 -13 -12 -17 -22 -25Q-38 -23 -41 1Z"
    : child
      ? "M-48 1C-54 -28 -33 -49 -8 -49Q28 -56 45 -26Q52 -11 48 5Q28 -6 25 -22Q10 -7 -4 -12L1 -20Q-23 -1 -42 -7L-43 2Z"
      : "M-46 2C-60 -27 -29 -58 -2 -50Q24 -60 41 -30Q53 -14 46 1Q17 -7 0 -32Q-9 -12 -46 2";
  return `<g stroke="${ink}">
    <path d="M-43 -1C-63 -12 -61 24 -41 18M43 -1C63 -12 61 24 41 18" fill="${skin}"/>
    <path d="M-45 -4C-45 -58 45 -58 45 -4L43 14C42 31 23 44 0 44S-41 31 -43 14Z" fill="${skin}"/>
    <path stroke="none" fill="${light}" d="M-43 -4C-40 -55 41 -55 43 -4L41 10C40 26 23 38 1 38S-40 26 -41 10Z"/>
    <path d="${hairFront}" fill="${hair}"/>
  </g>
  ${line(dad ? "M-33 -38Q-21 -52 -5 -48M4 -49Q16 -53 25 -48" : child ? "M-27 -31Q-14 -41 4 -39" : "M-35 -21Q-27 -34 -15 -36M10 -39Q25 -36 30 -27", "#674057", 4)}
  <g fill="#ec714f" opacity=".65"><ellipse cx="-30" cy="17" rx="9" ry="5"/><ellipse cx="30" cy="17" rx="9" ry="5"/></g>
  ${eye(-20, 5, child)}${eye(20, 5, child)}
  ${line("M-1 10Q-5 15 2 15", shadow, 2)}
  ${
    dad
      ? `<g fill="none" stroke="#19384c" stroke-width="4"><rect x="-38" y="-5" width="32" height="22" rx="9"/><rect x="6" y="-5" width="32" height="22" rx="9"/><path d="M-6 3Q0 -2 6 3M38 1L46 -2M-38 1L-46 -2"/></g>
    ${shape("M-22 24C-16 25 -9 12 0 18C11 12 14 25 22 24Q16 32 0 24Q-16 32 -22 24", hair)}
    ${line("M-8 30Q0 36 8 30", ink, 2.7)}`
      : `${disk(0, -9, child ? 2.6 : 4.1, child ? ink : "#c52f43")}
    <path d="M-11 22Q0 26 11 22C8 37 -8 37 -11 22" fill="#932d3e" stroke="${ink}" stroke-width="2"/>
    ${shape("M-6 30Q0 26 6 30Q0 35 -6 30", "#ff8890")}
    ${[-48, 48]
      .map(
        (
          x,
        ) => `<g transform="translate(${x},19)" stroke="#844229" stroke-width="1.6">
    ${disk(0, 0, 4.5, gold)}${child ? "" : shape("M0 3L-6 11Q0 14 6 11Z", gold)}</g>`,
      )
      .join("")}`
  }`;
}

function mother() {
  return `<ellipse cx="70" cy="88" rx="35" ry="58" fill="${hair}"/>
  <path d="M22 162Q24 112 76 106H109Q147 108 164 162Z" fill="#ac2852" stroke="${ink}"/>
  <path d="M74 95H105L106 110L124 115Q80 155 60 118L74 109Z" fill="${skin}" stroke="${ink}"/>
  ${line("M59 115Q84 150 113 116", gold, 4)}
  ${disk(84, 132, 5, gold)}
  <path fill="#ec4560" stroke="${ink}" d="M119 105Q89 139 42 149L42 164H144L130 112Z"/>
  ${line("M127 111Q102 139 63 151", gold, 7)}
  ${line("M134 118L101 152", "#b52859", 4)}
  <g class="kin-nod">
    ${disk(46, 47, 29, hair)}${disk(43, 44, 20, "#4f3045")}
    <g transform="translate(89 69)">${face("amma")}</g>
    <g stroke="#bd8062" stroke-width="1.2">
    ${Array.from({ length: 8 }, (_, i) => disk(51 + Math.cos(i * 0.35 + 2.55) * 17, 57 + Math.sin(i * 0.35 + 2.55) * 21, 5.6, "#fffcec")).join("")}</g>
  </g>
  <g class="kin-wave">
    <path d="M139 165L151 116L169 121L166 165" fill="${skin}" stroke="${ink}"/>
    <path fill="${light}" stroke="${ink}" d="M151 121Q142 113 143 103L140 93Q140 86 146 89L151 96L154 76Q157 70 161 76L160 91L166 70Q172 65 173 73L169 93L178 78Q183 74 184 82L177 98L184 91Q190 89 189 96Q182 113 168 123Z"/>
    ${line("M152 102Q161 102 162 112", shadow, 2.5)}
    ${line("M149 123L169 129M147 132L168 138", gold, 6)}
  </g>`;
}

function father() {
  return `<path stroke="${ink}" fill="#167fa9" d="M38 161Q45 113 89 110L125 108Q178 113 183 162Z"/>
 ${shape("M50 155Q54 119 89 113L113 136L131 112Q165 117 174 155", "#25a7c4")}
 <path fill="${skin}" stroke="${ink}" d="M91 98H130L128 114L111 134L92 114Z"/>
 <path fill="#f4ffea" stroke="#1b5369" d="M90 107L110 133L82 126L78 113ZM129 107L111 133L140 126L141 112Z"/>
 ${line("M110 134V158", "#166289", 4)}${disk(117, 142, 3, "#fffcdf")}
 ${line("M139 137H159", "#e3f7e0", 4)}
 <g class="kin-yes" transform="translate(111 67) scale(1.05 1.02)">${face("appa")}</g>
 <g class="kin-thumb">
 <path d="M28 165L25 125L46 120L64 165" fill="${skin}" stroke="${ink}"/>
 <path d="M25 129Q13 124 15 106Q16 98 25 89L31 68C34 60 43 65 43 74L41 90L56 90Q66 91 62 101Q66 107 60 111Q63 117 56 120Q58 128 47 130Z" fill="${light}" stroke="${ink}"/>
 ${line("M62 101L50 101M60 111H50M56 120L49 120", shadow, 2.6)}
 ${line("M25 135L50 135", "#1d4356", 7)}
 ${disk(38, 135, 8, "#2d6278")}${disk(38, 135, 5, "#fff3d6")}
 </g>`;
}

function sister() {
  const pony = [0, 1]
    .map(
      (
        i,
      ) => `<g transform="${i ? "translate(200) scale(-1 1)" : "translate(0)"}">
 <g class="kin-pony">
 ${shape("M64 64C53 25 17 40 17 72Q18 87 8 92Q16 109 41 101Q56 95 52 77L69 76Z", hair)}
 ${line("M24 79Q23 54 39 54", "#684356", 5)}
 </g>
 <path fill="#ffc52d" stroke="#904335" d="M53 56Q28 59 30 39Q33 30 54 43Q57 22 69 26Q76 39 60 55L63 67Z"/>
 ${disk(54, 50, 7, "#ff8842")}</g>`,
    )
    .join("");
  return `${pony}
 <path fill="#a166d4" stroke="${ink}" d="M29 162Q43 115 90 113H110Q155 115 171 162Z"/>
 <path fill="#fff9d8" d="M70 118Q73 142 100 126Q127 142 130 118"/>
 <g class="kin-read"><g transform="translate(100 82) scale(1.03 .98)">${face("akka")}</g></g>
 <g class="kin-book">
 <path d="M48 120Q71 115 100 135Q128 115 152 120L145 163H52Z" fill="#fffdea" stroke="#573568"/>
 <path d="M41 124L99 137L159 124L154 164H46Z" fill="#8447ba" stroke="#4c305d"/>
 ${line("M99 139V160", "#e0a4ff", 4)}
 ${shape("M73 135L76 142L83 143L78 148L79 154L73 151L67 154L68 147L63 143L71 141Z", gold)}
 <g stroke="${ink}">${disk(46, 142, 10, light)}${disk(154, 142, 10, light)}</g>
 </g>`;
}

export function familyArt(key, atHome = false) {
  const portrait =
    key === "amma" ? mother() : key === "akka" ? sister() : father();
  return `<g stroke-linecap="round" stroke-linejoin="round" stroke-width="3">
 ${atHome ? house() : disk(100, 85, 75, key === "amma" ? "#ffebdd" : key === "akka" ? "#f1e6ff" : "#daf5fe")}
 <g transform="${atHome ? "translate(9 13) scale(.91)" : "translate(2 2) scale(.98)"}">${portrait}</g>
 ${atHome ? '<rect y="151" width="200" height="10" fill="#ed8954"/>' : ""}</g>`;
}

export const familyCSS = `
.kin-wave{transform-origin:155px 136px;animation:kinWave .78s ease-in-out 4}
.kin-thumb{animation:kinThumb 1.3s ease-in-out 3}
.kin-read,.kin-nod{transform-origin:100px 112px;animation:kinTilt 1.85s ease-in-out 2}
.kin-yes{animation:kinNod 1.2s ease-in-out 3}
.kin-pony{transform-origin:56px 56px;animation:kinPony 1.65s ease-in-out 2}
.kin-book{animation:kinBook 1.65s ease-in-out 2}
.kin-eyes{animation:kinBlink 1.95s ease-in-out 2}
@keyframes kinWave{25%{transform:rotate(-12deg)}75%{transform:rotate(8deg)}}
@keyframes kinThumb{45%{transform:translateY(-10px)}}
@keyframes kinTilt{50%{transform:rotate(-4deg)}}
@keyframes kinNod{50%{translate:0 4px}}
@keyframes kinPony{50%{transform:rotate(13deg)}}
@keyframes kinBook{50%{transform:translateY(-5px)}}
@keyframes kinBlink{0%,78%,89%,100%{transform:scaleY(1)}84%{transform:scaleY(.08)}}
`;
