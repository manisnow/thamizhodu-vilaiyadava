// Shared colour shapes make the word cards and painted houses match even in greyscale.
const paint = {
  red: {
    color: "#ef4143",
    shade: "#b52337",
    shine: "#ff8a71",
    shape: '<circle r="60"/>',
  },
  green: {
    color: "#2cb963",
    shade: "#107443",
    shine: "#83e079",
    shape: '<rect x="-56" y="-56" width="112" height="112" rx="10"/>',
  },
  blue: {
    color: "#3681ee",
    shade: "#2152b1",
    shine: "#83ccff",
    shape: '<path d="M0-67 67 0 0 67-67 0Z"/>',
  },
};

function swatch(key) {
  const { color, shine, shade, shape } = paint[key];
  const gloss = {
    red: "M-44-16Q-37-36-16-43",
    green: "M-42-15V-36Q-42-42-36-42H-8",
    blue: "M-36-10L-5-41",
  }[key];
  return `<g transform="translate(100 77)">
    <g fill="${shade}" transform="translate(0 6)">${shape}</g>
    <g fill="${color}">${shape}</g>
    <path d="${gloss}" fill="none" stroke="${shine}" stroke-width="9"/>
    <path class="wa-gleam" d="M22-25Q23-12 35-11Q23-10 22 3Q20-10 9-11Q20-12 22-25" fill="#fff" stroke="none"/>
  </g>`;
}

const yard = `<g stroke="none">
  <path fill="#c2effa" d="M0 0H200V160H0Z"/>
  <circle cx="174" cy="23" r="16" fill="#fff0ac"/>
  <path class="wa-cloud" fill="#fffefe" d="M7 38Q1 27 16 25C20 7 45 10 47 24Q60 22 63 38Z"/>
  <path fill="#95d998" d="M0 90Q40 69 83 98Q165 82 200 89V160H0Z"/>
  <path fill="#64bb83" d="M0 76Q8 68 15 80Q34 68 46 106H0ZM200 65Q185 56 178 78Q158 75 151 101H200Z"/>
  <path fill="#c9e581" d="M0 117Q70 94 200 111V160H0Z"/>
  <path fill="#ffe8ae" d="M66 139H117L130 160H43Z"/>
  <path fill="#fff9dc" d="M8 126h6v-6h5v6h6v5h-6v6h-5v-6H8ZM176 138h5v-5h5v5h5v5h-5v5h-5v-5h-5Z"/>
  <circle cx="16" cy="128" r="3" fill="#ef8b40"/>
  <circle cx="183" cy="141" r="3" fill="#ef8b40"/>
</g>`;

function house(key) {
  const { color, shade } = paint[key] ?? { color: "#ffd576", shade: "#d48a3e" };
  const roof = key ? shade : "#db5a3b";
  const badge = key
    ? `<g transform="translate(100 61) scale(.285)" fill="${color}" stroke="#fff8df" stroke-width="16" stroke-linejoin="miter">${paint[key].shape}</g>`
    : '<circle cx="100" cy="60" r="11" fill="#93e2ef"/><path d="M100 50V70M90 60H110"/>';
  return `${key ? yard : ""}
    <ellipse cx="100" cy="140" rx="78" ry="7" fill="#316954" opacity=".17" stroke="none"/>
    <path d="M136 45V19H157V58" fill="${shade}"/>
    <rect x="132" y="15" width="29" height="10" rx="3" fill="#fff3cc"/>
    <path d="M30 65 100 15 170 65V137H30Z" fill="${color}"/>
    <path d="M32 81 100 34 168 81V62L100 17 32 64Z" fill="${shade}" stroke="none"/>
    <path d="M17 62 95 9Q100 5 105 9L183 62Q187 66 184 71L180 75Q177 78 172 75L100 26 28 75Q23 78 20 75L16 71Q13 66 17 62Z" fill="${roof}"/>
    <path d="M23 65 98 14" stroke="#fff3be" opacity=".54" stroke-width="4"/>
    ${badge}
    <path fill="#fff6d5" d="M66 137V105A23 23 0 0 1 112 105V137Z"/>
    <path fill="${key ? shade : "#35849e"}" d="M73 137V105A16 16 0 0 1 105 105V137Z"/>
    <circle cx="97" cy="117" r="4" fill="#ffe484" stroke-width="2.5"/>
    <rect x="121" y="84" width="35" height="32" rx="3" fill="#baecfa"/>
    <path d="M138 85V115M122 99H155" stroke="#fff" stroke-width="4"/>
    <rect x="118" y="113" width="41" height="7" rx="2" fill="#fff3d2" stroke-width="3"/>
    <g fill="none" stroke="${shade}" stroke-width="5">
      <path d="M43 86V114M54 86V114"/>
    </g>
    <rect x="26" y="133" width="148" height="9" rx="3" fill="${shade}"/>
    <path fill="#fff0c9" d="M63 135H115L120 144H58Z"/>`;
}

const pictures = {
  paal: `<path fill="#d6f1f6" d="M137 49C196 28 192 114 137 110L139 94C173 94 173 52 137 66Z"/>
    <path fill="#ccecf6" d="M32 39Q29 33 39 32L116 23Q143 22 143 42L146 120Q145 143 102 144Q56 144 54 125L51 62Z"/>
    <path d="M48 48Q54 44 63 47Q80 53 95 49Q113 42 136 48L139 119Q139 136 102 137Q61 137 61 122L58 62Z" fill="#fffdf3" stroke="none"/>
    <path d="M38 36Q89 33 124 30" stroke="#fff" stroke-width="5"/>
    <path d="M127 59V111" stroke="#b1dae9" stroke-width="7"/>
    <path d="M76 99Q75 87 97 67Q118 88 118 99A21 21 0 1 1 76 99Z" fill="#6bbfec" stroke="#3686bc" stroke-width="3"/>
    <path d="M86 98L94 88" stroke="#fff" stroke-width="6"/>
    <g class="wa-drops" fill="#fff" stroke="#3585b9" stroke-width="3">
      <path d="M34 69Q15 88 33 93Q52 91 34 69Z"/>
      <circle cx="26" cy="110" r="5"/>
    </g>`,
  pazham: `<path fill="#ffd541" d="M44 98Q92 87 105 18L115 19Q113 52 139 25L146 31Q139 95 84 109Z"/>
    <path d="M79 91Q114 71 117 36" stroke="#e79520" stroke-width="6" fill="none"/>
    <path d="M104 19L116 20M140 25L146 30" stroke-width="7"/>
    <path fill="#f65347" d="M59 52C17 30 4 94 43 111Q50 116 60 110Q71 116 80 109C111 70 89 34 59 52Z"/>
    <path d="M59 54Q59 39 51 30" stroke-width="6"/>
    <path fill="#7bcf5c" d="M59 46Q57 25 85 27Q84 47 59 46Z"/>
    <path d="M36 74Q36 65 44 62" stroke="#ffa996" stroke-width="7" fill="none"/>
    <path d="M144 70Q131 46 155 42Q159 51 167 47Q169 68 144 70Z" fill="#77ca59"/>
    <g fill="#9764cf" stroke-width="3">
      ${[
        [125, 72],
        [147, 75],
        [165, 86],
        [118, 94],
        [142, 94],
        [155, 108],
        [131, 112],
      ]
        .map(
          ([x, y]) =>
            `<circle cx="${x}" cy="${y}" r="14"/><circle cx="${x - 4}" cy="${y - 5}" r="4" fill="#d6b4ed" stroke="none"/>`,
        )
        .join("")}
    </g>
    <path d="M14 99Q26 148 100 146Q174 148 186 99Z" fill="#52b8b1"/>
    <rect x="11" y="96" width="178" height="10" rx="5" fill="#c0f6df"/>
    <path d="M41 118Q82 146 150 121" stroke="#87e2cd" stroke-width="6" fill="none"/>`,
  muttai: `<path fill="#ffdbad" d="M123 95C123 160 24 161 24 95C24 55 52 14 74 14C98 14 123 55 123 95Z"/>
    <path d="M44 75Q48 54 63 40" fill="none" stroke="#fff2d3" stroke-width="11"/>
    <g transform="rotate(26 130 94)">
      <path fill="#fffef8" d="M172 102C172 155 88 155 88 102C88 70 111 38 130 38C149 38 172 70 172 102Z"/>
      <circle cx="130" cy="100" r="26" fill="#ffb31b" stroke="#ed8216" stroke-width="3"/>
      <path d="M116 96Q118 89 125 87" fill="none" stroke="#ffe796" stroke-width="7"/>
    </g>`,
  kan: `<path d="M39 43Q99-5 161 43Q103 13 39 43Z" fill="#784438"/>
    <g class="wa-blink">
      <path d="M13 87Q100-6 187 87Q103 171 13 87Z" fill="#fffdf9"/>
      <circle cx="100" cy="84" r="39" fill="#ad6035"/>
      <path d="M74 97Q100 130 126 97" stroke="#da924b" stroke-width="8" fill="none"/>
      <circle cx="100" cy="84" r="25" fill="#302322"/>
      <circle cx="88" cy="72" r="10" fill="#fff" stroke="none"/>
      <circle cx="111" cy="92" r="5" fill="#fff" stroke="none"/>
      <path d="M12 88Q99-6 188 88M38 63 27 49M61 50 55 35M162 63 173 49M139 50 145 35" stroke-width="6" fill="none"/>
    </g>`,
  kai: `<g class="wa-wave">
      <path fill="#efa96d" d="M76 146L75 130Q60 121 49 99L30 74Q24 61 37 60Q45 59 65 81L57 36Q55 20 68 20Q77 20 79 32L85 63L85 21Q85 7 96 7Q107 7 107 21V61L112 29Q114 16 125 18Q135 20 133 32L129 69L138 47Q142 36 152 40Q162 44 157 56L148 95Q145 117 129 130L129 146Q104 157 76 146Z"/>
      <path d="M65 81Q90 88 93 113M99 80Q113 74 131 80M92 139H117" fill="none" stroke="#b95933" stroke-width="4"/>
      <path d="M64 35L67 51M93 23V41" fill="none" stroke="#ffcd91" stroke-width="5"/>
    </g>`,
  kaal: `<path fill="#e9a067" d="M92 29H153L132 109Q153 146 126 146L52 145C36 145 33 131 41 125L77 108Q91 101 90 90L85 72Q76 60 89 49Z"/>
    <path fill="#367ab5" d="M79 10H159L155 43H78Z"/>
    <rect x="74" y="33" width="85" height="15" rx="4" fill="#69b7e4"/>
    <path d="M90 73Q98 76 106 70M116 111Q102 113 111 122M55 143L53 136M68 143L66 137" stroke="#ad5939" stroke-width="3" fill="none"/>
    <path d="M98 83L100 94Q101 108 85 115L54 129" stroke="#ffc48a" stroke-width="6" fill="none"/>`,
  veedu: house(null),
  vilakku: `<g class="wa-flicker">
      <path d="M99 9C107 31 133 49 126 74C122 94 80 96 74 74C68 52 94 40 99 9Z" fill="#ff9234"/>
      <path d="M99 42Q132 85 99 85Q73 84 99 42" fill="#ffed5a" stroke="none"/>
    </g>
    <path d="M99 80L105 100" stroke-width="7"/>
    <path class="wa-rays" d="M50 69 29 66M56 44 39 32M145 44 162 32M150 69 171 66" stroke="#e58c24" stroke-width="7"/>
    <path fill="#e4a433" d="M84 118H116L134 145H66Z"/>
    <path fill="#e97238" d="M18 86H182Q172 133 100 133Q28 133 18 86Z"/>
    <path d="M35 101Q49 125 65 104Q82 134 100 106Q119 134 135 104Q153 125 165 101" stroke="#ffd05b" stroke-width="6" fill="none"/>
    <path d="M18 82Q100 93 182 82L188 91Q100 105 12 91Z" fill="#ffd254"/>`,
  kathavu: `<path d="M46 148V10H155V148Z" fill="#fec573"/>
    <path d="M56 148V21H145V148Z" fill="#fff6d8"/>
    <path d="M57 22L124 30V153L57 147Z" fill="#3395a3"/>
    <path d="M69 36L112 41V84L69 81ZM69 102L112 105V137L69 134Z" fill="#69c2be" stroke-width="3"/>
    <circle cx="110" cy="94" r="7" fill="#ffd348" stroke-width="3"/>
    <path d="M35 149H165" stroke-width="6"/>
    <path class="wa-rays" d="M165 64L179 52M168 84H187M165 104L179 116" stroke="#ef9927" stroke-width="5"/>`,
  sivappu: swatch("red"),
  pachai: swatch("green"),
  neelam: swatch("blue"),
  redHouse: house("red"),
  greenHouse: house("green"),
  blueHouse: house("blue"),
};

export function wordArt(key) {
  return Object.hasOwn(pictures, key)
    ? `<g fill="#56382b" stroke="#56382b" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">${pictures[key]}</g>`
    : "";
}

export const wordCSS = `
.wa-wave { transform-origin: 100px 144px; animation: wa-wave 1.25s ease-in-out 2 }
@keyframes wa-wave { 25% { transform:rotate(-8deg) } 75% { transform:rotate(9deg) } }
.wa-blink { transform-origin: 100px 84px; animation: wa-blink 1.9s ease-in-out 2 }
@keyframes wa-blink { 40%,54% { transform:scaleY(1) } 47% { transform:scaleY(.08) } }
.wa-flicker { transform-origin: 100px 84px; animation: wa-flicker .95s ease-in-out 4 }
@keyframes wa-flicker { 28% { transform:skewX(7deg) scaleY(.92) } 65% { transform:skewX(-5deg) scaleY(1.04) } }
.wa-gleam,.wa-rays { animation: wa-glint 1.65s ease-in-out 2 }
@keyframes wa-glint { 50% { opacity:.26 } }
.wa-cloud { animation: wa-drift 3.8s ease-in-out }
@keyframes wa-drift { 50% { transform:translateX(10px) } }
.wa-drops { animation: wa-drip 1.4s ease-in-out 2 }
@keyframes wa-drip { 60% { transform:translateY(14px); opacity:.5 } }
`;
