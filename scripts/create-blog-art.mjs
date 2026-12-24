import { mkdir, writeFile } from "node:fs/promises";

// Original vector editorial artwork. The same central composition is framed
// separately for portrait cards and landscape article banners.
const output = new URL("../public/assets/blog-art/", import.meta.url);
await mkdir(output, { recursive: true });

const palettes = [
  ["#101c2d", "#22364c", "#ff7548", "#88d9d0"],
  ["#17232b", "#30454a", "#f19a64", "#8ed9c3"],
  ["#201c32", "#39304d", "#ff805c", "#b0a7ef"],
  ["#132535", "#284458", "#ff895c", "#81c9ed"],
  ["#162634", "#2e425a", "#ff805c", "#8fd6cf"],
  ["#262039", "#44345b", "#ffa074", "#bcb4f8"],
  ["#122638", "#27465e", "#ff8157", "#87d9ee"],
  ["#172a30", "#304b50", "#ff976a", "#a5e4c8"],
  ["#242238", "#423852", "#ff865e", "#b4b9ee"],
  ["#192933", "#344650", "#ff9867", "#9cdccf"],
];

const rect = (x, y, w, h, fill, rx = 0, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const line = (x, y, X, Y, color, width = 2, extra = "") =>
  `<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;
const circle = (x, y, r, fill, extra = "") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const path = (d, fill, stroke = "none", width = 2) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;

function panel(x, y, w, h, accent = "var(--a)") {
  return `<g filter="url(#shadow)">` +
    rect(x, y, w, h, "#182b3e", 20, 'stroke="#71879b" stroke-opacity=".65"') +
    rect(x + 1, y + 1, w - 2, 42, "#23394e", 19) +
    [0, 1, 2].map(i => circle(x + 20 + i * 14, y + 22, 3.5, i === 0 ? accent : "#71879b")).join("") +
    `</g>`;
}

function cube(x, y, size, accent = "var(--a)") {
  const s = size, d = s * .38;
  return path(`M${x} ${y}l${s} ${-d} ${s} ${d} ${-s} ${d}Z`, accent) +
    path(`M${x} ${y}l${s} ${d}v${s}l${-s} ${-d}Z`, "#28485e", "#60798c", 1) +
    path(`M${x + s} ${y + d}l${s} ${-d}v${s}l${-s} ${d}Z`, "#193247", "#60798c", 1);
}

function chart(x, y, w, h) {
  return [0, 1, 2, 3].map(i => line(x, y + i * h / 3, x + w, y + i * h / 3, "#68849a", 1, 'opacity=".35"')).join("") +
    path(`M${x} ${y + h * .85} L${x + w * .22} ${y + h * .65} ${x + w * .45} ${y + h * .72} ${x + w * .68} ${y + h * .28} ${x + w} ${y + h * .08}`, "none", "var(--a)", 5);
}

const scenes = {
  "start-with-the-problem": () =>
    panel(160, 110, 480, 390) +
    [0, 1, 2].map(i => rect(200, 180 + i * 70, 170, 44, "#304a5f", 9) + circle(222, 202 + i * 70, 7, "var(--b)")).join("") +
    circle(480, 308, 84, "#233e54", 'stroke="var(--a)" stroke-width="5"') +
    circle(480, 308, 50, "none", 'stroke="var(--a)" stroke-width="3"') +
    circle(480, 308, 13, "var(--a)") + line(480, 203, 480, 240, "var(--b)", 4),
  "where-ai-automation-fits": () =>
    [0, 1, 2].map(i => {
      const x = 125 + i * 202;
      return rect(x, 260, 145, 130, "#233c50", 20, 'stroke="#70879a"') +
        circle(x + 72, 307, 24, i === 1 ? "var(--a)" : "var(--b)") +
        rect(x + 35, 349, 75, 7, "#7891a3", 4);
    }).join("") +
    line(270, 325, 325, 325, "var(--a)", 5) + line(472, 325, 527, 325, "var(--a)", 5) +
    path("M398 241 C398 170 597 170 597 242", "none", "var(--b)", 4),
  "make-the-next-step-obvious": () =>
    panel(155, 100, 490, 420) + rect(194, 165, 260, 20, "#8aa3b5", 6) +
    rect(194, 203, 390, 9, "#607b90", 5) + rect(194, 223, 310, 9, "#607b90", 5) +
    rect(194, 272, 205, 150, "#2e4a62", 12) + rect(420, 272, 180, 65, "var(--a)", 14) +
    path("M480 304h55m-15-14 15 14-15 14", "none", "#15283a", 4),
  "design-around-real-workflows": () =>
    panel(125, 105, 550, 410) + chart(175, 210, 290, 210) +
    [0, 1, 2].map(i => rect(505, 178 + i * 85, 120, 62, "#304a5f", 11) +
      rect(518, 192 + i * 85, 45, 6, "var(--b)", 3)).join(""),
  "ai-knowledge-assistants": () =>
    [0, 1, 2].map(i => rect(125 + i * 15, 155 + i * 62, 220, 48, "#29465d", 10,
      'stroke="#6b8497"')).join("") +
    line(355, 255, 430, 310, "var(--b)", 4) +
    circle(487, 327, 83, "#274559", 'stroke="var(--a)" stroke-width="5"') +
    circle(487, 327, 52, "none", 'stroke="var(--b)" stroke-width="3"') +
    circle(487, 327, 15, "var(--a)") + rect(355, 442, 275, 50, "#304a5f", 13),
  "human-review-for-ai": () =>
    panel(140, 118, 325, 370) +
    [0, 1, 2].map(i => rect(175, 185 + 77 * i, 245, 46, "#304a5f", 9) +
      circle(196, 208 + 77 * i, 7, "var(--b)")).join("") +
    circle(535, 360, 92, "#284559", 'stroke="var(--a)" stroke-width="5"') +
    path("M492 360l30 31 57-67", "none", "var(--b)", 10),
  "react-performance-basics": () =>
    panel(130, 110, 540, 390) +
    [0, 1, 2, 3, 4].map(i => rect(185 + i * 85, 420 - [80, 135, 105, 190, 230][i],
      50, [80, 135, 105, 190, 230][i], i === 4 ? "var(--a)" : "var(--b)", 8)).join("") +
    line(175, 420, 620, 420, "#70879a"),
  "designing-useful-apis": () =>
    panel(115, 195, 195, 220) + panel(490, 195, 195, 220) +
    rect(140, 263, 140, 13, "var(--b)", 5) + rect(515, 263, 140, 13, "var(--a)", 5) +
    path("M310 312h180m-22-18 22 18-22 18", "none", "var(--a)", 5) +
    path("M490 353H310m22-18-22 18 22 18", "none", "var(--b)", 4),
  "nexora-modular-erp": () =>
    cube(125, 250, 102, "var(--b)") + cube(330, 180, 102) +
    cube(500, 250, 102, "var(--b)") + cube(330, 365, 102) +
    path("M302 289l65 35m117-18 42-20", "none", "#83a5b8", 3),
  "nordvia-b2b-website": () =>
    panel(125, 105, 550, 415) +
    [0, 1, 2].map(i => rect(162 + i * 161, 178, 140, 205, "#304b60", 12) +
      path(`M${184 + i * 161} 248l25-25 22 12 23-12 26 25-17 24-14-11v72h-55v-72l-15 11Z`,
        i === 1 ? "var(--a)" : "var(--b)")).join("") +
    rect(162, 412, 210, 13, "#7891a3", 5) + rect(475, 409, 155, 39, "var(--a)", 10),
};

let index = 0;
for (const [slug, scene] of Object.entries(scenes)) {
  const [dark, light, a, b] = palettes[index++];
  for (const [kind, width, height, transform] of [
    ["card", 800, 1000, "translate(0 180)"],
    ["banner", 1600, 900, "translate(400 140)"],
  ]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="--a:${a};--b:${b}">
<defs>
<radialGradient id="bg" cx="55%" cy="40%" r="80%"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
<pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#a4bed0" stroke-opacity=".13"/></pattern>
<filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="16" stdDeviation="15" flood-color="#07111c" flood-opacity=".55"/></filter>
</defs>
<path fill="url(#bg)" d="M0 0H${width}V${height}H0Z"/><path fill="url(#grid)" d="M0 0H${width}V${height}H0Z"/>
<g transform="${transform}"><g opacity=".32" fill="none" stroke="${b}"><ellipse cx="400" cy="535" rx="290" ry="32"/><ellipse cx="400" cy="535" rx="240" ry="23"/></g>${scene()}</g>
</svg>`;
    await writeFile(new URL(`${slug}-${kind}.svg`, output), svg);
  }
}
