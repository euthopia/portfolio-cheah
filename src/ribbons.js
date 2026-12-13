// A single projected helix ties the contact section back to the opening sculpture.
export function ribbons(reduced, paused) {
  const canvas = document.querySelector("#ribbons"),
    g = canvas.getContext("2d");
  let time = 0,
    frame,
    prev = 0,
    active = false;
  function paint() {
    const w = canvas.width,
      h = canvas.height;
    g.clearRect(0, 0, w, h);
    g.lineWidth = Math.max(1, w * 0.0017);
    for (let i = 0; i < 112; i++) {
      const u = i / 111,
        t = u * 6.1 + time;
      const x = w * (u * 1.1 - 0.02),
        y = h * (0.53 + 0.15 * Math.sin(t));
      g.beginPath();
      g.ellipse(
        x,
        y,
        w * (0.068 + 0.043 * Math.cos(t)),
        h * (0.26 + 0.052 * Math.sin(t)),
        0.64 + 0.49 * Math.cos(t),
        0,
        Math.PI * 2,
      );
      g.strokeStyle =
        "hsla(" + (12 + 10 * u) + ",100%," + (49 + 12 * Math.cos(t)) + "%,.93)";
      g.stroke();
    }
  }
  function tick(now) {
    if (!active || paused() || reduced.matches) return;
    if (now - prev > 32) {
      time += Math.min(now - prev, 60) * 0.0005;
      prev = now;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function start() {
    cancelAnimationFrame(frame);
    if (active) frame = requestAnimationFrame(tick);
  }
  new ResizeObserver(() => {
    canvas.width = canvas.clientWidth * 1.6;
    canvas.height = canvas.clientHeight * 1.6;
    paint();
  }).observe(canvas);
  new IntersectionObserver(([e]) => {
    active = e.isIntersecting;
    start();
  }).observe(canvas);
  return start;
}
