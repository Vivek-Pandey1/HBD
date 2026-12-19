/* ====== EDIT THIS PART ====== */
const NAME = "Ankita";
// Put photos in the "images" folder, then list them here
const PHOTOS = [
  { src: "images/1.jpg", caption: "Where it all began" },
  { src: "images/2.jpg", caption: "My favourite smile" },
  { src: "images/3.jpg", caption: "Us, being us" },
  { src: "images/4.jpg", caption: "Pure happiness" },
  { src: "images/5.jpg", caption: "Forever to go" },
  { src: "images/6.jpg", caption: "Always you" }
];
const MESSAGE = [
  "Happy Birthday, my love.",
  "You make ordinary days feel like magic, and every moment with you is my favourite one.",
  "Thank you for your laughter, your patience, and for being exactly who you are.",
  "I hope this year gives you everything your beautiful heart wishes for.",
  "I love you, today and always."
];
const SIGN = "Yours, always ♥";
/* ============================ */

document.getElementById("name").textContent = NAME;
document.title = "Happy Birthday " + NAME + "!";

// Gallery
const grid = document.getElementById("grid"), lb = document.getElementById("lb");
PHOTOS.forEach((p, i) => {
  const c = document.createElement("div");
  c.className = "card";
  c.style.setProperty("--r", ((i % 2 ? 1 : -1) * (1 + (i % 3))) + "deg");
  const img = new Image();
  img.src = p.src; img.alt = p.caption;
  img.onerror = () => { const d = document.createElement("div"); d.className = "ph"; img.replaceWith(d); };
  const cap = document.createElement("p"); cap.textContent = p.caption;
  c.append(img, cap);
  c.onclick = () => { lb.querySelector("img").src = p.src; lb.querySelector("p").textContent = p.caption; lb.classList.add("open"); };
  grid.append(c);
});
lb.onclick = () => lb.classList.remove("open");
addEventListener("keydown", e => e.key === "Escape" && lb.classList.remove("open"));

// Letter
const letter = document.getElementById("letter");
MESSAGE.forEach(t => { const p = document.createElement("p"); p.textContent = t; letter.append(p); });
const s = document.createElement("p"); s.className = "sign"; s.textContent = SIGN; letter.append(s);

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { setTimeout(() => e.target.classList.add("show"), (e.target.dataset.d || 0)); io.unobserve(e.target); }
}), { threshold: .2 });
document.querySelectorAll(".card").forEach((el, i) => { el.dataset.d = (i % 3) * 150; io.observe(el); });
document.querySelectorAll(".letter p").forEach((el, i) => { el.dataset.d = 0; io.observe(el); });

// Floating petals, hearts and stars
const cv = document.getElementById("sky"), ctx = cv.getContext("2d");
let W, H; const items = [];
const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
addEventListener("resize", resize); resize();
const glyphs = ["♥", "✦", "✿", "·"], cols = ["#f4b6c8", "#f6d9a8", "#cdb8ff"];
for (let i = 0; i < 55; i++) items.push({
  x: Math.random() * W, y: Math.random() * H, s: 8 + Math.random() * 18,
  v: .25 + Math.random() * .7, w: Math.random() * 6, g: glyphs[i % 4], c: cols[i % 3], a: .25 + Math.random() * .5
});
(function draw() {
  ctx.clearRect(0, 0, W, H);
  items.forEach(o => {
    o.y -= o.v; o.w += .015; o.x += Math.sin(o.w) * .5;
    if (o.y < -30) { o.y = H + 30; o.x = Math.random() * W; }
    ctx.globalAlpha = o.a; ctx.fillStyle = o.c; ctx.font = o.s + "px serif"; ctx.fillText(o.g, o.x, o.y);
  });
  requestAnimationFrame(draw);
})();
