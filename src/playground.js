import { renderBoard } from "./scene.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const systems = [
  {
    name: "Serving a language model",
    context:
      "Follow a prompt from an app to the accelerator and back as a stream of tokens.",
    steps: [
      [
        "Gateway",
        "gateway",
        "The gateway checks the caller’s identity and request size before accepting the prompt.",
      ],
      [
        "Queue",
        "stack",
        "A scheduler groups prompts into batches. Larger batches can serve more people but may delay the first token.",
      ],
      [
        "Inference",
        "gpu",
        "A GPU or NPU runs the model. It processes the prompt once, then generates one token at a time.",
      ],
      [
        "Stream",
        "gateway",
        "The service sends tokens to the app as they arrive. Time to first token measures how long the user waits for the response to start.",
      ],
    ],
  },
  {
    name: "Answering from documents",
    context:
      "See how retrieval-augmented generation (RAG) gives a model evidence for its answer.",
    steps: [
      [
        "Question",
        "gateway",
        "The app accepts a question and records which documents this user has permission to read.",
      ],
      [
        "Embedding",
        "gpu",
        "An embedding model converts the question into a vector that can be compared with previously indexed passages.",
      ],
      [
        "Index",
        "storage",
        "A vector search finds related passages within the permitted documents. Each result keeps its source reference.",
      ],
      [
        "Answer",
        "stack",
        "The language model gets the question and the best passages. The app returns the answer with references for the reader to check.",
      ],
    ],
  },
  {
    name: "Routing across clouds",
    context:
      "Explore an example failover when the primary cloud stops passing health checks.",
    steps: [
      [
        "Router",
        "gateway",
        "The traffic manager checks the available regions. Normally the primary region serves this application.",
      ],
      [
        "Primary",
        "cluster",
        "In this example, repeated health checks fail. The router stops sending new requests to the unhealthy region.",
      ],
      [
        "Standby",
        "cluster",
        "The secondary cloud takes traffic after readiness checks confirm the application and its data are available.",
      ],
      [
        "Monitor",
        "stack",
        "The team watches errors and response times before switching back. A recovered server alone doesn’t prove that the whole application works.",
      ],
    ],
  },
];
export function initLab(reduced, paused) {
  const $ = (s) => document.querySelector(s),
    board = $(".board"),
    canvas = $("#system"),
    ctx = canvas.getContext("2d");
  const tabs = [...document.querySelectorAll(".modes button")],
    rail = $(".rail"),
    trace = $("#trace"),
    info = $("#focus");
  const start = Math.PI / 4,
    initial = 0.56;
  const state = {
    angle: start,
    pitch: initial,
    time: 0,
    build: 1,
    selected: 0,
    hover: -1,
    mode: 0,
    kinds: [],
    progress: null,
  };
  let anchors = [],
    visible = false,
    down = null,
    flight = false,
    elapsed = 0,
    prevTime = 0,
    dirty = true,
    raf = 0,
    ended = false;
  const nodes = [],
    steps = [];
  function setTab() {
    const el = tabs[state.mode];
    $(".modes").style.setProperty("--offset", el.offsetLeft + "px");
    $(".modes").style.setProperty("--selected", el.offsetWidth + "px");
  }
  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    state.w = board.clientWidth;
    state.h = board.clientHeight;
    canvas.width = Math.round(state.w * scale);
    canvas.height = Math.round(state.h * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    setTab();
    invalidate();
  }
  function render() {
    const { w, h } = state;
    if (!w || !h) return;
    anchors = renderBoard(ctx, state);
    const placed = [];
    const gap = Math.min(w / 8.65, h / 6.75) * 0.45 + 10;
    anchors
      .map(({ x, y }, i) => ({ x, y, i }))
      .sort((a, b) => a.y - b.y)
      .forEach(({ x, y, i }) => {
        const el = nodes[i],
          width = el._width,
          height = el._height;
        const left = Math.min(w - width - 3, Math.max(3, x - width * 0.5));
        let top = Math.max(2, y - height - gap);
        for (const r of placed)
          if (
            left < r.right + 3 &&
            left + width > r.left - 3 &&
            top < r.bottom + 3
          )
            top = r.bottom + 4;
        placed.push({ left, right: left + width, bottom: top + height });
        el.style.transform =
          "translate3d(" + Math.round(left) + "px," + Math.round(top) + "px,0)";
      });
  }
  function measure() {
    nodes.forEach((el) => {
      el._width = el.offsetWidth;
      el._height = el.offsetHeight;
    });
    invalidate();
  }
  function invalidate() {
    dirty = true;
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick(now) {
    raf = 0;
    const dt = Math.min(0.075, (now - prevTime) / 1000);
    prevTime = now;
    if (!visible) return;
    if (flight) {
      elapsed += dt;
      const progress = Math.min(elapsed / 3.6, 3.999);
      if (!reduced.matches) state.progress = progress;
      if (Math.floor(progress) !== state.selected)
        showStep(Math.floor(progress));
      if (elapsed >= 14.4) stop(true);
      dirty = true;
    }
    if (!paused() && !down) {
      state.time += dt;
      dirty = true;
    }
    if (dirty) {
      render();
      dirty = false;
    }
    if (flight || !paused()) raf = requestAnimationFrame(tick);
  }
  function stop(finished = false) {
    flight = false;
    ended = finished;
    state.progress = null;
    trace.classList.remove("running");
    trace.lastElementChild.textContent = ended
      ? "Replay trace"
      : "Trace a request";
    invalidate();
  }
  function showStep(i) {
    state.selected = i;
    nodes.forEach((el, j) => {
      el.setAttribute("aria-pressed", j === i);
      steps[j].setAttribute("aria-pressed", j === i);
    });
    const [name, , desc] = systems[state.mode].steps[i];
    $("#focus h4").textContent = i + 1 + " / 4   " + name;
    $("#focus p").textContent = desc;
    if (!reduced.matches && !paused())
      gsap.fromTo(
        info,
        { y: 7, opacity: 0.5 },
        { y: 0, opacity: 1, duration: 0.32, overwrite: true },
      );
    invalidate();
  }
  function select(i) {
    stop();
    showStep(i);
  }
  function camera() {
    gsap.killTweensOf(state, "angle,pitch");
    if (reduced.matches || paused()) {
      state.angle = start;
      state.pitch = initial;
      invalidate();
      return;
    }
    gsap.to(state, {
      angle:
        start + Math.round((state.angle - start) / (2 * Math.PI)) * 2 * Math.PI,
      pitch: initial,
      duration: 0.76,
      ease: "power3.out",
      onUpdate: invalidate,
    });
  }
  function activate(m, init = false) {
    stop();
    state.mode = m;
    const scene = systems[m];
    state.kinds = scene.steps.map((s) => s[1]);
    tabs.forEach((el, j) => el.setAttribute("aria-pressed", m === j));
    setTab();
    $("#scenario").textContent = scene.name;
    $("#context").textContent = scene.context;
    scene.steps.forEach(([title], j) => {
      nodes[j].textContent = title;
      steps[j].setAttribute("aria-label", "Inspect " + title);
      steps[j].title = title;
    });
    measure();
    showStep(0);
    if (!init) {
      camera();
      if (!reduced.matches && !paused())
        gsap.fromTo(
          state,
          { build: 0 },
          {
            build: 1,
            duration: 0.85,
            ease: "power3.out",
            overwrite: "auto",
            onUpdate: invalidate,
          },
        );
    }
  }
  for (let i = 0; i < 4; i++) {
    const button = document.createElement("button"),
      step = document.createElement("button");
    button.onclick = step.onclick = () => select(i);
    button.onpointerenter = () => {
      state.hover = i;
      invalidate();
    };
    button.onpointerleave = () => {
      state.hover = -1;
      invalidate();
    };
    $("#nodes").append(button);
    rail.append(step);
    nodes.push(button);
    steps.push(step);
  }
  tabs.forEach((el, i) => (el.onclick = () => activate(i)));
  trace.onclick = () => {
    if (flight) {
      stop();
      return;
    }
    elapsed = 0;
    flight = true;
    showStep(0);
    trace.lastElementChild.textContent = "Stop trace";
    trace.classList.add("running");
  };
  $("#reset").onclick = camera;
  function hit(e) {
    const rect = canvas.getBoundingClientRect();
    return anchors.findIndex(
      (a) =>
        Math.hypot(
          e.clientX - rect.left - a.x,
          e.clientY - rect.top - a.center,
        ) < a.r,
    );
  }
  function move(dx, dy) {
    state.angle += dx;
    state.pitch = Math.min(1.02, Math.max(0.38, state.pitch + dy));
    invalidate();
  }
  canvas.onpointerdown = (e) => {
    gsap.killTweensOf(state, "angle,pitch");
    down = { x: e.clientX, y: e.clientY, travel: 0 };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!down) {
      state.hover = hit(e);
      canvas.style.cursor = state.hover < 0 ? "grab" : "pointer";
      invalidate();
      return;
    }
    const dx = e.clientX - down.x,
      dy = e.clientY - down.y;
    down.travel += Math.hypot(dx, dy);
    down.x = e.clientX;
    down.y = e.clientY;
    move(dx * 0.007, dy * 0.004);
  };
  canvas.onpointerup = (e) => {
    if (down && down.travel < 6) {
      const i = hit(e);
      if (i >= 0) select(i);
    }
    down = null;
  };
  canvas.onlostpointercapture = () => (down = null);
  canvas.onpointerleave = () => {
    state.hover = -1;
    invalidate();
  };
  canvas.onkeydown = (e) => {
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      move(
        e.key === "ArrowLeft" ? -0.14 : e.key === "ArrowRight" ? 0.14 : 0,
        e.key === "ArrowUp" ? 0.08 : e.key === "ArrowDown" ? -0.08 : 0,
      );
    }
  };
  activate(0, true);
  resize();
  new ResizeObserver(resize).observe(board);
  new ResizeObserver(setTab).observe($(".modes"));
  document.fonts.ready.then(() => {
    setTab();
    measure();
  });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) invalidate();
  }).observe(board);
  gsap.registerPlugin(ScrollTrigger);
  const intro = gsap.matchMedia();
  intro.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(
      state,
      { angle: start - 0.55, build: 0 },
      {
        angle: start,
        build: 1,
        duration: 1.4,
        ease: "power3.out",
        onUpdate: invalidate,
        scrollTrigger: { trigger: board, start: "top 94%", once: true },
      },
    );
  });
  return () => {
    if (paused() && flight) stop();
    invalidate();
  };
}
