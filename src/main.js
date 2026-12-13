import { initLab } from "./playground.js";
import { ribbons } from "./ribbons.js";
import { Vector3 as V, Euler } from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "motion";
const $ = (s) => document.querySelector(s),
  root = document.documentElement,
  reduced = matchMedia("(prefers-reduced-motion: reduce)"),
  tau = 2 * Math.PI,
  { sin, cos, PI } = Math;
const theme = $("#theme"),
  menu = $("#menu"),
  nav = $("nav");
function updateTheme() {
  const dark = root.classList.contains("dark");
  theme.setAttribute("aria-pressed", dark);
  theme.querySelector("svg").innerHTML = dark
    ? '<circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/>'
    : '<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>';
}
updateTheme();
function changeTheme() {
  root.classList.toggle("dark");
  updateTheme();
  try {
    localStorage.theme = root.classList.contains("dark") ? "dark" : "light";
  } catch {}
}
theme.onclick = () => {
  if (!document.startViewTransition || paused || reduced.matches)
    return changeTheme();
  const b = theme.getBoundingClientRect();
  const center =
    " at " + (b.left + b.width / 2) + "px " + (b.top + b.height / 2) + "px)";
  const transition = document.startViewTransition(changeTheme);
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: ["circle(0px" + center, "circle(150vmax" + center] },
        {
          duration: 730,
          easing: "cubic-bezier(.22,.72,.16,1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {});
};
menu.onclick = () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
};
nav.onclick = () => {
  if (nav.classList.contains("open")) menu.click();
};
document.onkeydown = (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) menu.click();
};
function clock() {
  $("time").textContent = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kuala_Lumpur",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
clock();
setInterval(clock, 1000);
$("#copy").onclick = async (e) => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText($(".mail a").textContent);
    btn.textContent = "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($(".mail a"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    btn.textContent = "Email selected";
  }
  setTimeout(() => (btn.textContent = "Copy email"), 2200);
};
const canvas = $("#model"),
  ctx = canvas.getContext("2d"),
  pause = $("#pause"),
  modes = ["Torus", "Knot", "Wave"];
let mode = 0,
  paused = reduced.matches,
  t = 0,
  drag = null,
  rx = 0,
  ry = 0,
  scroll = { angle: 0, burst: 0 },
  mx = 0,
  my = 0;
function label() {
  pause.innerText = paused ? "▶" : "Ⅱ";
  pause.title = paused ? "Play motion" : "Pause motion";
  pause.setAttribute("aria-label", pause.title);
}
const syncLab = initLab(reduced, () => paused);
const syncFooter = ribbons(reduced, () => paused);
function setPause(next) {
  paused = next;
  root.classList.toggle("still", paused);
  label();
  syncLab();
  syncFooter();
}
setPause(paused);
pause.onclick = () => setPause(!paused);
reduced.onchange = () => {
  setPause(reduced.matches);
};
function swap(n) {
  mode = (mode + n + 3) % 3;
  rx = ry = t = 0;
  $("#shape").textContent = modes[mode];
  if (!reduced.matches && !paused)
    animate(
      canvas,
      { scale: [0.77, 1], opacity: [0.5, 1] },
      { type: "spring", stiffness: 150, damping: 16 },
    );
  draw();
}
$("#prev").onclick = () => swap(-1);
$("#next").onclick = () => swap(1);
canvas.onpointerdown = (e) => {
  drag = [e.clientX, e.clientY];
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = (e) => {
  if (drag) {
    ry += (e.clientX - drag[0]) * 0.009;
    rx -= (e.clientY - drag[1]) * 0.009;
    drag = [e.clientX, e.clientY];
    draw();
  }
};
canvas.onlostpointercapture = () => (drag = null);
canvas.onkeydown = (e) => {
  if (e.key.startsWith("Arrow")) {
    e.preventDefault();
    ry += e.key === "ArrowLeft" ? -0.18 : e.key === "ArrowRight" ? 0.18 : 0;
    rx += e.key === "ArrowUp" ? 0.18 : e.key === "ArrowDown" ? -0.18 : 0;
    draw();
  }
};
window.addEventListener("pointermove", (e) => {
  if (!paused && !drag) {
    mx = (e.clientX / innerWidth - 0.5) * 0.25;
    my = (e.clientY / innerHeight - 0.5) * 0.25;
  }
});
function point(u) {
  if (mode === 1)
    return new V(
      (sin(u) + 2 * sin(2 * u)) * 0.248,
      (cos(u) - 2 * cos(2 * u)) * 0.248,
      -0.32 * sin(3 * u),
    );
  let r = 0.626 + 0.083 * cos(3 * u + t * 0.32);
  if (mode === 2) return new V(0.68 * cos(u), 0.38 * sin(2 * u), 0.42 * sin(u));
  return new V(r * cos(u), r * sin(u), 0.294 * sin(3 * u + t * 0.32));
}
let ax = 0,
  ay = 0;
const axis = new V(0, 1, 0);
function draw() {
  const w = canvas.width,
    s = w * (mode === 0 ? 0.45 : 0.485);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, w);
  let rot = new Euler(
    rx + 0.46 + 0.12 * sin(t * 0.47) + my * 0.1 + ay,
    ry - 0.31 + 0.24 * sin(t * 0.54) + ax + scroll.angle,
    -0.55 + 0.15 * t,
    "YXZ",
  );
  let plates = [],
    count = [176, 224, 150][mode];
  for (let i = 0; i < count; i++) {
    let u = (i * tau) / count,
      p = point(u).applyEuler(rot),
      normal = point(u + 0.001)
        .sub(point(u - 0.001))
        .normalize()
        .applyEuler(rot);
    let radius =
      mode === 0
        ? 0.263 + 0.044 * cos(3 * u + t * 0.32 + 1.1)
        : mode === 1
          ? 0.165
          : 0.225 + 0.06 * cos(u * 4 + t);
    if (scroll.burst > 0) {
      const distance = scroll.burst * (1 + 0.27 * sin(5 * u));
      p.multiplyScalar(1 + distance * 0.38);
      p.y -= distance * (0.1 + 0.19 * cos(u * 3));
      normal.applyAxisAngle(axis, distance * 1.2);
      radius *= 1 - distance * 0.38;
    }
    plates.push({ p, normal, radius });
  }
  plates.sort((a, b) => a.p.z - b.p.z);
  for (let { p, normal: n, radius } of plates) {
    const R = radius * s,
      X = w * 0.5 + p.x * s,
      Y = w * 0.48 + p.y * s,
      k = Math.max(0.012, Math.abs(n.z)),
      a = Math.atan2(n.y, n.x),
      depth = Math.min(1, Math.max(0, 0.58 + p.z * 0.76));
    const light = (-n.x * 0.46 - n.y * 0.82) * Math.sign(n.z);
    ctx.setTransform(1, 0, 0, 1, X, Y);
    let g = ctx.createLinearGradient(-R * 0.55, -R * 0.84, R * 0.55, R * 0.84);
    const col = (r, g, b, f = 1) =>
      "rgb(" + [r, g, b].map((v) => Math.round(v * f)).join(",") + ")";
    let d = 0.69 + depth * 0.52;
    g.addColorStop(0, col(255, 155, 78, d));
    g.addColorStop(0.16, col(255, 125, 41, d));
    g.addColorStop(0.46, col(255, 76, 5, d));
    g.addColorStop(0.74, col(210, 37, 2, d));
    g.addColorStop(1, col(70, 10, 2, d));
    ctx.beginPath();
    ctx.ellipse(0, 0, R * k, R, a, 0, tau);
    ctx.fillStyle = g;
    ctx.fill();
    let dim = (1 - depth) * 0.35 + (0.5 - light * 0.46) * 0.21;
    ctx.fillStyle = "rgba(80,6,0," + dim + ")";
    ctx.fill();
    ctx.strokeStyle = "#651200";
    ctx.lineWidth = R * 0.047;
    ctx.stroke();
    ctx.strokeStyle = g;
    ctx.lineWidth = R * 0.031;
    ctx.stroke();
    ctx.translate(-0.003 * R, -0.005 * R);
    ctx.beginPath();
    ctx.ellipse(0, 0, R * k, R, a, 0, tau);
    ctx.strokeStyle = "rgba(255,194,97," + (0.16 + depth * 0.4) + ")";
    ctx.lineWidth = R * 0.009;
    ctx.stroke();
  }
}
function size() {
  canvas.width = canvas.height = Math.min(
    1450,
    Math.round(canvas.clientWidth * Math.min(devicePixelRatio * 1.5, 2)),
  );
  draw();
}
new ResizeObserver(size).observe(canvas);
let last = 0,
  inview = true;
new IntersectionObserver(([e]) => (inview = e.isIntersecting)).observe(canvas);
function loop(now) {
  requestAnimationFrame(loop);
  let dt = now - last;
  if (dt < 32) return;
  last = now;
  if (inview && !paused && !drag) {
    t += Math.min(dt, 50) * 0.00062;
    ax += (mx - ax) * 0.06;
    ay += (my - ay) * 0.06;
    draw();
  }
}
size();
requestAnimationFrame(loop);
function illustration(id) {
  const c = $(id),
    g = c.getContext("2d");
  c.width = 1300;
  c.height = 1000;
  g.translate(650, 500);
  function poly(ps, color, line) {
    g.beginPath();
    ps.forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    g.fillStyle = color;
    g.fill();
    if (line) {
      g.strokeStyle = line;
      g.lineWidth = 2;
      g.stroke();
    }
  }
  if (id === "#network") {
    for (let j = -18; j <= 18; j++)
      for (let e of [-1, 1]) {
        g.strokeStyle = "#36383a";
        g.beginPath();
        g.moveTo(-810, j * 64 - e * 405);
        g.lineTo(810, j * 64 + e * 405);
        g.stroke();
      }
    for (let z of [-2, -1, 0, 1, 2])
      for (let x = -2; x <= 2; x++) {
        let u = (x - z) * 124,
          v = (x + z) * 62,
          h = 25 + 170 * Math.exp(-(x * x + z * z) * 0.62),
          hot = x === 0 && z === 0;
        g.save();
        g.translate(u, v);
        poly(
          [
            [-104, 0],
            [0, 52],
            [0, 52 - h],
            [-104, -h],
          ],
          hot ? "#fe4f0b" : "#72767c",
        );
        poly(
          [
            [104, 0],
            [0, 52],
            [0, 52 - h],
            [104, -h],
          ],
          hot ? "#bf2c05" : "#3c4148",
        );
        poly(
          [
            [104, -h],
            [0, 52 - h],
            [-104, -h],
            [0, -52 - h],
          ],
          hot ? "#ff9961" : "#e6e8ed",
        );
        g.restore();
      }
  } else {
    g.rotate(-0.25);
    for (let i = 5; i >= 0; i--) {
      g.save();
      g.translate(-325 - i * 16, -263 + i * 40);
      g.transform(1, 0, -0.23, 0.85, 0, 0);
      g.shadowColor = "#7c1e0766";
      g.shadowBlur = 35;
      g.fillStyle = i ? "#19191b" : "#faf9f5";
      g.fillRect(0, 0, 740, 440);
      g.shadowBlur = 0;
      g.strokeStyle = "#999";
      g.strokeRect(0, 0, 740, 440);
      if (!i) {
        g.fillStyle = "#19191b";
        g.font = "bold 54px sans-serif";
        g.fillText("Cloud AI", 44, 102);
        g.font = "21px monospace";
        g.fillText("Architecture review", 47, 148);
        g.fillRect(46, 369, 185, 3);
        for (let k = 0; k < 22; k++) {
          g.beginPath();
          g.ellipse(476 + k * 6, 251 - k * 4, 79, 149, -0.44, 0, tau);
          g.strokeStyle = "#ff531e";
          g.lineWidth = 4;
          g.stroke();
        }
      }
      g.restore();
    }
  }
}
illustration("#network");
illustration("#pages");
gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
  entrance
    .from("header", { opacity: 0, y: -8, duration: 0.48 })
    .from(
      ".intro > *",
      { y: 24, opacity: 0, duration: 0.78, stagger: 0.08 },
      0.04,
    )
    .from(".base", { opacity: 0, y: 12, duration: 0.55 }, 0.4);
  gsap.from(".art", {
    scale: 0.8,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });
  const track = {
    trigger: "#home",
    start: "top top",
    end: "bottom top",
    scrub: 0.6,
  };
  gsap.to(scroll, {
    angle: 1.65,
    burst: 1,
    ease: "power1.in",
    scrollTrigger: track,
    onUpdate: () => {
      if (!paused) draw();
    },
  });
  gsap.to(".art", { yPercent: 15, ease: "none", scrollTrigger: track });
  gsap.to(".intro", { yPercent: -9, ease: "none", scrollTrigger: track });
  gsap.fromTo(
    "#playground .lab-head",
    { y: 36 },
    {
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: "#playground",
        start: "top bottom",
        end: "top 25%",
        scrub: 0.45,
      },
    },
  );
  gsap.fromTo(
    ".bio p",
    { backgroundSize: "0% 100%" },
    {
      backgroundSize: "100% 100%",
      ease: "none",
      scrollTrigger: {
        trigger: ".bio",
        start: "top 87%",
        end: "top 35%",
        scrub: 0.45,
      },
    },
  );
  gsap.utils
    .toArray(".visual canvas")
    .forEach((el) =>
      gsap.fromTo(
        el,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentNode,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      ),
    );
  gsap.utils
    .toArray("h2,article,details,.bio")
    .forEach((el) =>
      gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.65,
        scrollTrigger: { trigger: el, start: "top 99%", once: true },
      }),
    );
});
document.querySelectorAll("details").forEach(
  (el) =>
    (el.ontoggle = () => {
      if (el.open && !reduced.matches)
        animate(
          el.querySelector("p"),
          { opacity: [0, 1], y: [-6, 0] },
          { duration: 0.35 },
        );
      ScrollTrigger.refresh();
    }),
);
