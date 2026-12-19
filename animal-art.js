// All poses are drawn at rest first. The same faces appear in the word
// cards and the sentence scenes, with motion confined to the illustration.
const cocoa = "#633527",
  fur = "#ffac42",
  stripe = "#dd6221",
  vanilla = "#fff4d7";

function oval(x, y, rx, ry, color) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" stroke="none"/>`;
}
function path(d, fill, stroke = "none", width = 3.5) {
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
}
function line(d, color = cocoa, width = 3.5) {
  return path(d, "none", color, width);
}
function place(x, y, s, a, art) {
  return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${art}</g>`;
}
function motion(part, art) {
  return `<g class="pet-${part}">${art}</g>`;
}
function eye(x, y, size = 1) {
  return place(
    x,
    y,
    size,
    0,
    oval(0, 0, 5.5, 7.2, "#3d2524") + oval(1, -2, 2.2, 2.2, "white"),
  );
}
function grass() {
  return (
    path("M0 0H200V160H0Z", "#b9eaf9") +
    path(
      "M-9 47 Q-5 36 9 38 C12 15 37 16 42 33 Q57 27 64 47Z M134 32 Q137 21 148 21 C154 2 177 9 178 20 Q195 17 201 32Z",
      "#fffef6",
    ) +
    path(
      "M0 90 Q29 54 65 92 Q122 62 142 94 Q166 59 200 80 V160H0Z",
      "#91d5a0",
    ) +
    path("M0 107 Q117 91 200 108 V160 H0Z", "#c7e889") +
    path("M0 125 Q142 105 200 124 V145 Q72 135 0 151Z", "#ffe7a1") +
    line("M4 113l-1 -4 M10 114l4 -6 M177 149l-3 -5 M183 149l5 -6", "#85bb5b", 3)
  );
}
function flower(x, y) {
  return place(
    x,
    y,
    1,
    0,
    line("M0 0V17 M-6 9L0 13 6 9", "#438966", 3) +
      path(
        "M-3 -3 C-4 -11 5 -11 3 -3 C13 -5 10 5 4 3 C5 11 -5 11 -3 3 C-11 6 -13 -5 -3 -3",
        "white",
      ) +
      oval(0, 0, 3.4, 3.4, "#ff9948"),
  );
}
function catHead(sleeping = false) {
  const eyes = sleeping
    ? line("M-21 -2 Q-15 6 -8 0 M8 0 Q15 6 21 -2", cocoa, 3.8)
    : eye(-14, -2) + eye(14, -2);
  return (
    path(
      "M-30 -12 L-30 -33 Q-29 -39 -24 -36 L-10 -26 Q0 -28 10 -26 L24 -36 Q30 -39 30 -33 L30 -12 C45 12 23 26 0 26 C-23 26 -45 12 -30 -12Z",
      fur,
      cocoa,
      4,
    ) +
    path("M-25 -16 L-25 -29 L-16 -23Z M25 -16 L25 -29 L16 -23Z", "#f37466") +
    path(
      "M-11 -24 Q-8 -10 -6 -24 M-3 -25 Q0 -6 3 -25 M6 -24 Q8 -10 11 -24 M-32 -4 L-25 -2 L-32 0Z M32 -4 L25 -2 L32 0Z",
      stripe,
    ) +
    oval(0, 13, 19, 11, vanilla) +
    oval(-24, 7, 5, 3, "#fa7963") +
    oval(24, 7, 5, 3, "#fa7963") +
    eyes +
    path("M-4 5 Q0 2 4 5 L0 9Z", "#783833", cocoa, 1.5) +
    (sleeping
      ? ""
      : path("M-6 13 Q0 12 6 13 Q0 24 -6 13", "#f57867", cocoa, 1.7)) +
    line(
      "M-8 12 Q-4 15 0 10 Q4 15 8 12 M-22 9L-38 6 M-21 13L-35 17 M22 9L38 6 M21 13L35 17",
      cocoa,
      2.3,
    )
  );
}
function limb(d, fill, width = 12) {
  return line(d, cocoa, width + 6) + line(d, fill, width);
}
function catTail(d) {
  return (
    limb(d, fur, 12) +
    `<path d="${d}" fill="none" stroke="${stripe}" stroke-width="11.5" stroke-linecap="butt" stroke-dasharray="5 14" stroke-dashoffset="-10"/>`
  );
}
function seatedCat() {
  return (
    oval(99, 141, 62, 6, "#eedab8") +
    motion("tail", catTail("M119 126C167 154 187 95 161 87")) +
    path(
      "M72 75 C57 100 43 133 67 137 H129 C153 135 138 96 124 73Z",
      fur,
      cocoa,
      4,
    ) +
    oval(98, 111, 19, 25, vanilla) +
    line("M76 102L79 133 M119 102L117 133", cocoa, 3) +
    path(
      "M65 138 C63 120 92 121 91 138 Q83 143 65 138 M105 138 C104 121 134 120 131 138 Q120 143 105 138",
      vanilla,
      cocoa,
      3,
    ) +
    place(98, 64, 1.48, 0, catHead())
  );
}
function runningCat() {
  return (
    motion("tailRun", catTail("M69 84 C44 79 49 58 20 53")) +
    motion("nearRear", limb("M68 91L81 108L63 119", "#ed7726", 11)) +
    motion("nearFront", limb("M118 90L104 108L120 119", "#ed7726", 11)) +
    path(
      "M53 89 C49 67 68 61 89 66 Q110 71 138 61 L143 90 Q130 104 107 98 Q92 92 77 100 Q57 108 53 89Z",
      fur,
      cocoa,
      4,
    ) +
    path(
      "M67 68 Q71 86 77 67 M84 68 Q88 87 95 70 M101 71Q107 85 110 71",
      stripe,
    ) +
    motion(
      "backLeg",
      limb("M66 87 Q55 103 38 102 L22 110", fur, 14) +
        oval(22, 110, 6.5, 6.5, vanilla),
    ) +
    motion(
      "foreLeg",
      limb("M121 89 Q141 106 169 98", fur, 14) +
        oval(169, 98, 6.8, 6.8, vanilla),
    ) +
    oval(67, 85, 12, 13, fur) +
    oval(123, 83, 14, 11, fur) +
    place(144, 64, 1.02, 9, catHead())
  );
}
function jumpingCat() {
  const body =
    motion("swingCat", catTail("M84 75 C48 62 54 111 27 88")) +
    motion(
      "leftPaw",
      limb("M85 57Q57 53 45 29", fur, 14) + oval(45, 29, 7, 7, vanilla),
    ) +
    motion(
      "rightPaw",
      limb("M115 57Q143 53 155 29", fur, 14) + oval(155, 29, 7, 7, vanilla),
    ) +
    path(
      "M83 46 Q72 61 76 75 L60 87 Q50 101 68 102 L89 90 Q99 94 111 90 L132 102 Q150 101 140 87 L124 75 Q128 61 117 46Z",
      fur,
      cocoa,
    ) +
    oval(100, 72, 16, 16, vanilla) +
    place(100, 43, 0.94, 0, catHead());
  return (
    grass() +
    oval(100, 142, 38, 5, "#d8be77") +
    `<circle cx="100" cy="123" r="19" fill="#fc6157" stroke="${cocoa}" stroke-width="3.5"/>` +
    path(
      "M83 127 Q106 124 101 106 Q109 107 112 111 Q112 131 88 136Z",
      vanilla,
    ) +
    oval(92, 115, 4, 3, "#ffaf83") +
    line(
      "M38 118l-9 -14 M45 111l-4 -9 M161 117l9 -15 M154 111l4 -9",
      "#37796d",
      3.5,
    ) +
    motion("jump", body)
  );
}
function sleepingCat(home) {
  const backdrop = home
    ? path("M0 0H200V160H0Z", "#ffe5b5") +
      path("M0 120H200V160H0Z", "#eda765") +
      path("M19 4H86V75H19Z", "#64bcd8", "#ba7048", 5) +
      oval(64, 26, 12, 12, "#fff6ac") +
      line("M52 4V75M19 40H86", "#fff4d8", 5) +
      path(
        "M8 0H39Q38 33 21 48L33 75H8Z M95 0H68Q68 35 82 48L73 75H95Z",
        "#e77970",
      ) +
      path("M139 9H182V47H139Z", "#fff4dc", "#b77251", 4) +
      path("M142 42V31L155 22L171 35L180 27V43Z", "#77b49e")
    : path("M0 0H200V160H0Z", "#424c8c") +
      path("M43 12 C-4 20 21 81 57 51 C35 54 27 29 43 12", "#fff1a1") +
      path("M0 121Q104 110 200 121V160H0Z", "#9e94c9") +
      motion(
        "stars",
        path(
          "M72 12L75 20L83 23L75 26L72 34L69 26L61 23L69 20Z M168 25L171 32L178 35L171 38L168 45L165 38L158 35L165 32Z M119 7L121 12L126 14L121 16L119 21L117 16L112 14L117 12Z",
          "#fff4c3",
        ),
      );
  return (
    backdrop +
    oval(100, 143, 87, 7, home ? "#d88b58" : "#726cac") +
    path(
      "M18 106 Q26 93 89 102 Q160 94 180 103 C202 114 182 144 173 141 H27 Q6 135 18 106Z",
      "#66d1c6",
      cocoa,
      4,
    ) +
    line("M17 119 Q103 141 183 119", "#baf6d7", 4) +
    motion(
      "breath",
      path(
        "M73 107 Q80 32 139 52 C181 64 187 120 145 119 H86Z",
        fur,
        cocoa,
        4,
      ) +
        path(
          "M108 52 Q106 75 119 51 M127 51Q121 72 139 54 M150 60Q134 72 158 68",
          stripe,
        ),
    ) +
    catTail("M158 86 Q169 120 97 114") +
    oval(95, 114, 8, 6, vanilla) +
    place(66, 94, 1.05, 9, catHead(true))
  );
}

const milk = "#fffdf1";
function goatHead() {
  return (
    path(
      "M-19 -14 Q-35 -27 -24 -44 Q-19 -29 -6 -26 M19 -14 Q35 -27 24 -44 Q19 -29 6 -26",
      "#eeb474",
      cocoa,
    ) +
    path(
      "M-19 -16 Q-37 -27 -49 -10 Q-35 11 -20 1 M19 -16 Q37 -27 49 -10 Q35 11 20 1",
      milk,
      cocoa,
    ) +
    path(
      "M-23 -9 Q-36 -19 -42 -10 Q-34 -1 -23 -5 M23 -9 Q36 -19 42 -10 Q34 -1 23 -5",
      "#f59a82",
    ) +
    path("M-10 18 Q-12 33 -4 39 L0 35 L4 40 Q12 31 9 17", milk, cocoa, 3) +
    path(
      "M-25 -3 C-30 -18 -14 -34 -3 -27 Q10 -35 15 -25 Q33 -19 23 6 L15 21 Q-2 33 -17 20Z",
      milk,
      cocoa,
    ) +
    oval(-14, -5, 10, 13, "#d38d55") +
    eye(-13, -4, 0.84) +
    eye(13, -4, 0.84) +
    oval(0, 13, 16, 11, "#f9cca8") +
    path("M-6 7 Q0 4 6 7 Q2 17 -6 7", "#572b23") +
    line("M-6 15Q0 21 6 15", cocoa, 2.4)
  );
}
function goatLeg(x, y, dx, dy, color = milk) {
  const d = `M${x} ${y}l${dx} ${dy}`;
  return limb(d, color, 10) + oval(x + dx, y + dy, 8, 7, cocoa);
}
function goat(running) {
  const back = running
    ? motion("nearRear", goatLeg(72, 94, 11, 25, "#d7b896")) +
      motion("nearFront", goatLeg(112, 96, -9, 21, "#d7b896"))
    : goatLeg(76, 94, 0, 36, "#d7b896") + goatLeg(129, 90, 0, 40, "#d7b896");
  const legs = running
    ? motion("backLeg", goatLeg(58, 91, -36, 21)) +
      motion("foreLeg", goatLeg(116, 95, 37, 17))
    : goatLeg(53, 93, -5, 43) + goatLeg(113, 93, -4, 43);
  return (
    back +
    path("M51 79 Q24 78 24 57 Q49 57 51 79", milk, cocoa) +
    path(
      "M44 89 Q46 61 72 64 Q119 70 120 48 L145 60 Q142 113 112 110 L62 109 Q44 108 44 89Z",
      milk,
      cocoa,
      4,
    ) +
    path("M51 78 Q58 62 82 67 Q87 85 73 85 Q50 97 51 78", "#d18c53") +
    legs +
    oval(56, 92, 9, 9, milk) +
    oval(115, 95, 11, 10, milk) +
    line("M113 70L142 81", "#ed6857", 6) +
    place(
      125,
      82,
      1,
      14,
      path("M-6 4Q-6 -4 0 -4Q6 -4 6 4 L9 9H-9Z", "#ffda52", cocoa, 2.5) +
        oval(0, 11, 3, 2, cocoa),
    ) +
    place(139, 49, 1.02, running ? 10 : 0, goatHead())
  );
}
function sprint(art, withFlowers = false) {
  const dust = path(
    "M3 126Q5 116 13 122Q20 110 28 121Q37 117 42 130H3Z",
    "#fff7e2",
  );
  return (
    grass() +
    (withFlowers ? flower(14, 84) + flower(184, 91) + flower(162, 136) : "") +
    oval(99, 131, 65, 5, "#dfc171") +
    motion("dust", dust + line("M6 74H34M23 89H36M46 45H74", "#fff", 4)) +
    motion("gallop", art)
  );
}
function goldfish() {
  return (
    motion(
      "fin",
      path(
        "M70 78Q40 41 18 48 Q17 62 30 78 Q14 101 20 114 Q46 112 70 89Z",
        "#f87b44",
        cocoa,
      ) + line("M29 59L49 74M30 102L47 90", "#ffbb5c", 5),
    ) +
    path(
      "M74 54 Q76 27 121 26L115 46 M77 109Q77 132 118 132L109 114",
      "#f68043",
      cocoa,
    ) +
    path(
      "M57 80 C70 24 172 18 178 80 C177 137 74 132 57 88Z",
      "#ff9243",
      cocoa,
      4,
    ) +
    path("M79 102 Q124 126 175 82Q172 117 123 120Q96 121 79 102", "#ffdb87") +
    path("M115 44 Q96 78 114 120 Q105 120 97 116 Q79 80 98 49Z", vanilla) +
    motion(
      "flipper",
      path("M121 90Q74 70 91 105Q126 111 121 90Z", "#f57644", cocoa, 3) +
        line("M99 96L110 95", "#ffbb5c", 4),
    ) +
    oval(146, 70, 14, 16, milk) +
    eye(149, 71, 1.52) +
    oval(138, 93, 8, 5, "#fc7166") +
    line("M154 89Q163 100 172 88", cocoa, 3)
  );
}
function swimming() {
  return (
    path("M0 0H200V160H0Z", "#8adfef") +
    path("M0 12 Q34 25 73 11 T142 11T210 12 V160H0Z", "#47c0d0") +
    path("M0 75Q44 96 90 79T200 75V160H0Z", "#2cb0be") +
    line("M7 27Q35 36 66 25M131 17Q163 27 194 17", "#c8f6f3", 5) +
    path("M0 138Q45 124 98 137T200 131V160H0Z", "#ffe1a4") +
    motion(
      "weeds",
      path(
        "M19 154Q-5 127 10 95Q21 111 19 154Q14 106 34 99Q41 135 19 154 M172 146Q144 122 157 111Q170 117 172 146Q168 104 189 96Q195 130 172 146",
        "#59db91",
        "#168980",
        3,
      ),
    ) +
    oval(74, 145, 10, 5, "#d09c80") +
    oval(90, 141, 6, 4, "#f4bf80") +
    motion(
      "bubbles",
      `<g stroke="#efffff" fill="none" stroke-width="3"><circle cx="164" cy="58" r="5"/><circle cx="181" cy="39" r="8"/></g>`,
    ) +
    motion("swim", place(2, 10, 0.89, 0, goldfish()))
  );
}

export function animalArt(key) {
  const poses = {
    cat: seatedCat,
    catRun: () => sprint(runningCat()),
    catJump: jumpingCat,
    catSleep: () => sleepingCat(false),
    catHome: () => sleepingCat(true),
    goat: () => goat(false),
    goatRun: () => sprint(goat(true), true),
    fish: goldfish,
    fishSwim: swimming,
  };
  return `<g stroke-linecap="round" stroke-linejoin="round">${poses[key]()}</g>`;
}

export const animalCSS = `
.pet-tail {transform-origin:119px 126px;animation:petWag 1.15s ease-in-out 3}
.pet-tailRun {transform-origin:69px 84px;animation:petWag .6s ease-in-out 6}
@keyframes petWag{50%{transform:rotate(13deg)}}
.pet-swingCat{transform-origin:84px 75px;animation:petWag 1.55s ease-in-out 2}
.pet-stars{animation:petTwinkle 1.8s ease-in-out 2}
@keyframes petTwinkle{50%{opacity:.4}}
.pet-breath{transform-origin:115px 111px;animation:petBreath 1.9s ease-in-out 2}
@keyframes petBreath{50%{transform:scale(1.02,1.1)}}
.pet-jump{animation:petJump 1.55s ease-in-out 2;transform-origin:100px 95px}
@keyframes petJump{
  0%,100%{transform:translateY(0)}
  10%,90%{transform:translateY(-4px)}
  50%{transform:translateY(35px) scale(1.03,.88)}
}
.pet-leftPaw{transform-origin:85px 57px;animation:petPawL 1.55s ease-in-out 2}
.pet-rightPaw{transform-origin:115px 57px;animation:petPawR 1.55s ease-in-out 2}
@keyframes petPawL{50%{transform:rotate(-88deg)}}
@keyframes petPawR{50%{transform:rotate(88deg)}}
.pet-gallop{animation:petBound .6s ease-in-out 6}
@keyframes petBound{50%{transform:translateY(9px)}}
.pet-dust{animation:petDust .6s ease-out 6}
@keyframes petDust{0%,100%{opacity:.95}95%{transform:translateX(-14px);opacity:.2}}
.pet-backLeg,.pet-nearRear,.pet-foreLeg,.pet-nearFront{animation:petStride .6s ease-in-out 6}
.pet-backLeg{transform-origin:63px 90px;--stride:-48deg}
.pet-nearRear{transform-origin:70px 91px;--stride:-34deg}
.pet-foreLeg{transform-origin:118px 92px;--stride:49deg}
.pet-nearFront{transform-origin:115px 93px;--stride:35deg}
@keyframes petStride{50%{transform:rotate(var(--stride))}}
.pet-fin{transform-origin:64px 80px;animation:petFin .68s ease-in-out 5}
@keyframes petFin{50%{transform:rotate(11deg) scaleX(.75)}}
.pet-flipper{transform-origin:120px 90px;animation:petWag .68s ease-in-out 5}
.pet-swim{animation:petSwim 1.85s ease-in-out 2}
@keyframes petSwim{30%{transform:translate(-7px,4px)}75%{transform:translate(10px,-7px)}}
.pet-bubbles{animation:petBubbles 1.85s ease-out 2}
@keyframes petBubbles{85%{transform:translateY(-28px);opacity:0}86%{transform:translateY(10px);opacity:0}}
.pet-weeds{transform-origin:100px 145px;animation:petFronds 1.85s ease-in-out 2}
@keyframes petFronds{50%{transform:skewX(-6deg)}}
`;
