const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const count = letters.length;

const letterRadius = 110;
const symbolRadius = 175;

const lettersGroup = document.getElementById("letters");
const symbolsGroup = document.getElementById("symbols");
const dividersGroup = document.getElementById("dividers");

const step = 360 / count;

/* LETTERS */
letters.forEach((l, i) => {
  const angle = step * i - 90;
  const x = letterRadius * Math.cos(angle * Math.PI / 180);
  const y = letterRadius * Math.sin(angle * Math.PI / 180);

  const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
  t.setAttribute("x", x);
  t.setAttribute("y", y);
  t.textContent = l;
  t.setAttribute("class", "letter");
  lettersGroup.appendChild(t);
});

/* ◉ SYMBOLS */
for (let i = 0; i < count; i++) {
  const angle = step * i - 90;
  const x = symbolRadius * Math.cos(angle * Math.PI / 180);
  const y = symbolRadius * Math.sin(angle * Math.PI / 180);

  const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
  t.setAttribute("x", x);
  t.setAttribute("y", y);
  t.textContent = "◉";
  t.setAttribute("class", "symbol");
  symbolsGroup.appendChild(t);
}

/* DIVIDERS */
for (let i = 0; i < count; i++) {
  const angle = step * i;
  const x = 200 * Math.cos(angle * Math.PI / 180);
  const y = 200 * Math.sin(angle * Math.PI / 180);

  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", 0);
  line.setAttribute("y1", 0);
  line.setAttribute("x2", x);
  line.setAttribute("y2", y);
  line.setAttribute("class", "divider");
  dividersGroup.appendChild(line);
}

/* MOUSE DRAG ROTATION */

let dragging = false;
let startAngle = 0;
let rotation = 0;

const innerWheel = document.getElementById("innerWheel");
const svg = document.getElementById("wheel");

function angleFromEvent(e) {
  const rect = svg.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return Math.atan2(e.clientY - cy, e.clientX - cx);
}

innerWheel.addEventListener("mousedown", e => {
  dragging = true;
  startAngle = angleFromEvent(e);
});

window.addEventListener("mousemove", e => {
  if (!dragging) return;

  const angle = angleFromEvent(e);
  const delta = (angle - startAngle) * 180 / Math.PI;
  rotation += delta;
  startAngle = angle;

  innerWheel.setAttribute("transform", `rotate(${rotation})`);
});

window.addEventListener("mouseup", () => dragging = false);
