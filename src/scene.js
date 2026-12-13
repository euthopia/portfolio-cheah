// Orthographic, y-up scene. Draw the components in camera depth order so
// the model remains usable on devices without a WebGL context.
import { Vector3, Matrix4 } from "three";
const TAU = 2 * Math.PI,
  { cos, sin } = Math;
const points = [
  [-2, 2],
  [-2, -2],
  [2, -2],
  [2, 2],
];
export function renderBoard(
  g,
  { w, h, angle, pitch, time, build, selected, hover, kinds, progress, mode },
) {
  const unit = Math.min(w / 8.65, h / 6.75);
  const matrix = new Matrix4()
    .makeRotationX(pitch)
    .multiply(new Matrix4().makeRotationY(angle));
  const point = new Vector3();
  const project = (x, z, y = 0) => {
    point.set(x, y, z).applyMatrix4(matrix);
    return [w * 0.5 + unit * point.x, h * 0.56 - unit * point.y, point.z];
  };
  const p = (x, z, y) => project(x, z, y);
  function path(nodes, fill, line, width = 1) {
    g.beginPath();
    for (const [x, y] of nodes) g.lineTo(x, y);
    if (fill) {
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    }
    if (line) {
      g.strokeStyle = line;
      g.lineWidth = width;
      g.stroke();
    }
  }
  function halo(x, y, r, color) {
    const a = g.createRadialGradient(x, y, 0, x, y, r);
    a.addColorStop(0, color);
    a.addColorStop(1, "transparent");
    g.fillStyle = a;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function dot([x, y], r, c) {
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }
  function square(x, z, y, l, d = l) {
    return [
      [x - l, z - d],
      [x + l, z - d],
      [x + l, z + d],
      [x - l, z + d],
    ].map(([a, b]) => p(a, b, y));
  }
  function block(x, z, y, l, d, height, palette) {
    const top = square(x, z, y + height, l, d),
      base = square(x, z, y, l, d);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      if (top[i][0] > top[j][0])
        path(
          [base[i], base[j], top[j], top[i]],
          palette[(i % 2) + 1],
          palette[3],
          0.55,
        );
    }
    path(top, palette[0], palette[3], 0.75);
  }
  const dark = ["#282c31", "#0a0b0c", "#18191c", "#565b61"];
  const silver = ["#e4e5e6", "#767e88", "#b5bcc4", "#fefeff"];
  const graphite = ["#555960", "#222529", "#34383d", "#7c838d"];
  const orange = ["#ff8041", "#ad2802", "#e74308", "#ffb082"];
  const copper = ["#ff591a", "#952400", "#df3502", "#ff7a39"];
  g.clearRect(0, 0, w, h);
  g.save();
  g.lineJoin = "round";
  g.lineCap = "round";
  const [cx, cy] = p(0, 0);
  halo(cx, cy, unit * 3.9, "#60707f44");
  for (let i = -16; i <= 16; i++) {
    path([p(i * 0.48, -8), p(i * 0.48, 8)], null, "#a6bac218", 0.7);
    path([p(-8, i * 0.48), p(8, i * 0.48)], null, "#a6bac218", 0.7);
    for (let j = -12; j <= 12; j += 2)
      if (i % 2 === 0) dot(p(i * 0.48, j * 0.48), 1, "#81868d75");
  }
  // Etched traces, illuminated rails and response packets.
  for (let i = 0; i < 4; i++) {
    const [x, z] = points[i],
      [a, b] = points[(i + 1) % 4];
    const active =
      i === selected || (progress != null && i === Math.floor(progress));
    const pt = (t, offset = 0) =>
      p(
        x + (a - x) * t + (offset * (b - z)) / 4,
        z + (b - z) * t - (offset * (a - x)) / 4,
        0.028,
      );
    for (let side of [-1, 1])
      for (let j = 0; j < 4; j++) {
        let d = side * (0.15 + j * 0.086);
        path(
          [
            pt(0.1, d),
            pt(0.29 + j * 0.025, d),
            pt(0.39 + j * 0.025, d + side * 0.35),
            pt(0.66, d + side * 0.35),
            pt(0.76, d),
            pt(0.96, d),
          ],
          null,
          active ? "#ff713964" : "#68717b88",
          0.95,
        );
        dot(pt(0.66, d + side * 0.35), 1.45, "#aaadb0");
      }
    path(
      [pt(0.12), pt(0.88)],
      null,
      active ? "#ff6226" : "#979ea6",
      active ? 2 : 1,
    );
    if (active) {
      let phase = progress != null ? progress % 1 : (time * 0.42) % 1;
      const head = 0.19 + phase * 0.62;
      path([pt(Math.max(0.18, head - 0.09)), pt(head)], null, "#fff4cf", 2.3);
      let [u, v] = pt(head);
      halo(u, v, unit * 0.35, "#ff5107d9");
      dot([u, v], 3.4, "#fff");
    }
  }
  // Central processor with a perimeter of gold contact pads.
  block(0, 0, 0, 0.61, 0.61, 0.09, dark);
  for (let i = -4; i <= 4; i++)
    for (let s of [-1, 1]) {
      path(
        [p(i * 0.1, 0.64 * s, 0.04), p(i * 0.1, 0.79 * s, 0.04)],
        null,
        "#b68863",
        unit * 0.037,
      );
      path(
        [p(0.64 * s, i * 0.1, 0.04), p(0.79 * s, i * 0.1, 0.04)],
        null,
        "#b68863",
        unit * 0.037,
      );
    }
  block(0, 0, 0.09, 0.49, 0.49, 0.06, graphite);
  for (let i = 0; i < 8; i++) {
    const u = (i * TAU) / 8 + time * 0.18;
    path(
      [
        p(0.13 * cos(u), 0.13 * sin(u), 0.16),
        p(0.31 * cos(u), 0.31 * sin(u), 0.16),
      ],
      null,
      "#ff7637",
      unit * 0.055,
    );
  }
  const anchors = [];
  const order = points
    .map(([x, z], id) => ({ x, z, id, depth: p(x, z)[2] }))
    .sort((a, b) => a.depth - b.depth);
  for (let { x, z, id } of order) {
    const active = selected === id,
      kind = kinds[id],
      hot = active || hover === id;
    const metal = hot ? orange : silver,
      trim = hot ? copper : graphite;
    const lift =
      0.03 +
      build * 0.055 +
      (hot ? 0.11 : 0) +
      0.035 * sin(time * 1.6 + id * 2);
    const [u, v] = p(x, z);
    halo(u, v, unit * 1.25, hot ? "#ff48066b" : "#000b");
    path(square(x, z, 0, 0.86), "#141518", hot ? "#fb5d20" : "#676c74", 1);
    block(x, z, 0.012, 0.77, 0.77, 0.066, dark);
    block(x, z, 0.08, 0.72, 0.72, 0.064, trim);
    block(x, z, 0.15, 0.72, 0.72, 0.065, dark);
    let y = 0.2 + lift,
      roof = y;
    if (kind === "gpu") {
      for (let k = 0; k < 4; k++) {
        block(x, z, y, 0.6, 0.6, 0.095, metal);
        block(x, z, y + 0.098, 0.48, 0.48, 0.05, dark);
        y += 0.15 + 0.065 * build;
      }
      block(x, z, y, 0.57, 0.57, 0.09, trim);
      for (let k = -5; k <= 5; k++)
        block(x + k * 0.093, z, y + 0.09, 0.023, 0.51, 0.08, metal);
      roof = y + 0.18;
    } else if (kind === "storage") {
      for (let k = 0; k < 4; k++) {
        y += 0.05 + 0.05 * build;
        for (let n = 0; n < 2; n++) {
          const [xx, yy] = p(x, z, y + n * 0.13),
            radius = unit * 0.58;
          g.beginPath();
          g.ellipse(xx, yy, radius, radius * sin(pitch), 0, 0, TAU);
          if (!n) {
            g.fillStyle = metal[1];
            g.fill();
            g.fillRect(
              xx - radius,
              yy - unit * 0.13 * cos(pitch),
              2 * radius,
              unit * 0.13 * cos(pitch),
            );
          } else {
            g.fillStyle = metal[0];
            g.fill();
            g.strokeStyle = metal[3];
            g.stroke();
          }
        }
        y += 0.13;
      }
      roof = y;
    } else if (kind === "cluster") {
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) {
          const l =
            0.22 + (0.37 + 0.18 * build) * (1 + sin(i * 2 + j * 1.3 + mode));
          block(
            x + i * 0.42,
            z + j * 0.42,
            y,
            0.164,
            0.164,
            l,
            i === 0 && j === 0 ? orange : metal,
          );
          roof = Math.max(roof, y + l);
        }
    } else {
      const layers = kind === "gateway" ? 2 : 3;
      for (let j = 0; j < layers; j++) {
        block(x, z, y, 0.59, 0.59, 0.152, metal);
        for (let k = -2; k <= 2; k++) {
          dot(
            p(x + k * 0.095 - 0.2, z + 0.596, y + 0.075),
            unit * 0.018,
            k === 2 ? "#ff4f00" : "#292b2c",
          );
          dot(
            p(x + 0.596, z + k * 0.095 - 0.2, y + 0.075),
            unit * 0.018,
            k === 2 ? "#ff4f00" : "#292b2c",
          );
        }
        y += 0.21 + build * 0.045;
      }
      roof = y - 0.055;
      for (let n = 0; n < 3; n++)
        path(
          [
            p(x - 0.27 + n * 0.13, z - 0.19, roof),
            p(x - 0.02 + n * 0.13, z + 0.19, roof),
          ],
          null,
          active ? "#822505" : "#696d73",
          unit * 0.065,
        );
    }
    const [lx, ly] = p(x, z, roof);
    anchors[id] = { x: lx, y: ly, center: v - (v - ly) * 0.52, r: unit * 0.88 };
  }
  g.globalCompositeOperation = "destination-in";
  const fade = g.createRadialGradient(
    w * 0.5,
    h * 0.53,
    unit * 2.8,
    w * 0.5,
    h * 0.53,
    unit * 4.55,
  );
  fade.addColorStop(0, "#fff");
  fade.addColorStop(1, "transparent");
  g.fillStyle = fade;
  g.fillRect(0, 0, w, h);
  g.restore();
  return anchors;
}
