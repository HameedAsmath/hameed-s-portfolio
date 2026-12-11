/* ------------------------------------------------------------------
   Project links. Edit here: an entry with an empty href shows as
   plain text until you add the URL (for example the Play Store link).
------------------------------------------------------------------- */
const LINKS = {
  appBuilder: [
    { label: "Code on GitHub", href: "https://github.com/HameedAsmath/AI-App-Builder" },
    { label: "Live demo", href: "https://ai-app-builder-phi-taupe.vercel.app/login" },
  ],
  screenshots: [
    { label: "Code on GitHub", href: "https://github.com/HameedAsmath/screenshort-organizer-flutter" },
    { label: "Google Play, early access", href: "" },
  ],
  interviewer: [
    { label: "Code on GitHub", href: "https://github.com/HameedAsmath/ai-interviewer" },
    { label: "Live demo", href: "https://ai-interviewer-frontend-cyan.vercel.app/" },
  ],
  perp: [
    { label: "Code on GitHub", href: "https://github.com/HameedAsmath/perp-v2-db-version" },
    { label: "Live exchange", href: "https://perp-new-web.vercel.app/" },
  ],
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Links ---------------- */
document.querySelectorAll("[data-links]").forEach((ul) => {
  (LINKS[ul.dataset.links] || []).forEach(({ label, href }) => {
    const li = document.createElement("li");
    if (href) {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      a.target = "_blank";
      a.rel = "noopener";
      li.append(a);
    } else {
      li.className = "muted";
      li.textContent = label;
    }
    ul.append(li);
  });
});

/* ---------------- Tokenizer hero ----------------
   GPT-2 style pre-tokenization: the regex split that runs
   before byte-pair merges. Leading spaces stay on the token. */
const PRETOKEN = /'s|'t|'re|'ve|'m|'ll|'d| ?\p{L}+| ?\p{N}+| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+/gu;
const pretokenize = (text) => text.match(PRETOKEN) || [];

function renderTokens(el, text, animate) {
  el.textContent = "";
  const tokens = pretokenize(text);
  tokens.forEach((t, i) => {
    const span = document.createElement("span");
    span.className = "tok";
    span.textContent = t;
    const id = document.createElement("span");
    id.className = "id";
    id.textContent = i;
    span.append(id);
    el.append(span);
  });
  if (!animate || reduceMotion) {
    el.classList.remove("is-loading");
    return;
  }
  el.classList.add("is-loading");
  const spans = [...el.querySelectorAll(".tok")];
  spans.forEach((s, i) => setTimeout(() => s.classList.add("on"), 260 + i * 85));
  setTimeout(() => {
    el.classList.remove("is-loading");
    spans.forEach((s) => s.classList.remove("on"));
  }, 260 + spans.length * 85 + 500);
}

const heroTokens = document.getElementById("tokens");
const heroSentence = "I take AI systems apart until I understand them, then I build my own.";
renderTokens(heroTokens, heroSentence, true);

const input = document.getElementById("tok-input");
const out = document.createElement("div");
out.className = "tokens small";
out.setAttribute("aria-live", "polite");
out.hidden = true;
input.insertAdjacentElement("afterend", out);
const count = document.createElement("p");
count.className = "tok-note";
count.hidden = true;
out.insertAdjacentElement("afterend", count);
input.addEventListener("input", () => {
  const v = input.value;
  out.hidden = count.hidden = !v.trim();
  if (!v.trim()) return;
  renderTokens(out, v, false);
  const n = pretokenize(v).length;
  count.textContent = `${n} piece${n === 1 ? "" : "s"} before merges.`;
});
out.style.marginTop = "20px";

/* ---------------- Diagrams ---------------- */
const NS = "http://www.w3.org/2000/svg";
const BW = 165, BH = 56;

const DIAGRAMS = {
  appBuilder: {
    h: 286,
    label: "App builder architecture",
    nodes: [
      { x: 20, y: 40, t: "Browser", s: "Next.js app UI" },
      { x: 205, y: 40, t: "FastAPI", s: "creates the run" },
      { x: 390, y: 40, t: "Postgres queue", s: "SKIP LOCKED" },
      { x: 575, y: 40, t: "Worker", s: "Deep Agent + Claude" },
      { x: 390, y: 150, t: "E2B sandbox", s: "build, run, preview", key: true },
      { x: 205, y: 150, t: "Vercel", s: "publish + build fix" },
      { x: 575, y: 150, h: 34, t: "User preferences", key: true },
      { x: 575, y: 192, h: 34, t: "Project notes (git)", key: true },
      { x: 575, y: 234, h: 34, t: "Rolling summary", key: true },
    ],
    edges: [
      { d: "M185 68H203" },
      { d: "M370 68H388" },
      { d: "M555 68H573" },
      { d: "M287 40V22H102V38", dash: true },
      { d: "M610 96V124H472V148", key: true },
      { d: "M390 178H372" },
      { d: "M700 150V98", key: true },
    ],
    labels: [
      { x: 195, y: 15, t: "SSE replay of saved run events", a: "middle" },
      { x: 541, y: 117, t: "isolated", a: "middle", key: true },
      { x: 710, y: 128, t: "memory", key: true },
    ],
  },
  screenshots: {
    h: 226,
    label: "Screenshot search pipeline",
    nodes: [
      { x: 20, y: 40, t: "Photo library", s: "screenshots only" },
      { x: 205, y: 40, t: "Preprocess", s: "resize, 224 px crop" },
      { x: 390, y: 40, t: "Image encoder", s: "CLIP ViT-B/32, ONNX" },
      { x: 575, y: 40, t: "SQLite", s: "512-d vectors, tags" },
      { x: 20, y: 150, t: "Your words", s: "what you remember" },
      { x: 205, y: 150, t: "BPE tokenizer", s: "ported to Dart", key: true },
      { x: 390, y: 150, t: "Text encoder", s: "CLIP, ONNX" },
      { x: 575, y: 150, t: "Cosine similarity", s: "ranked results" },
    ],
    edges: [
      { d: "M185 68H203" },
      { d: "M370 68H388" },
      { d: "M555 68H573" },
      { d: "M185 178H203" },
      { d: "M370 178H388" },
      { d: "M555 178H573" },
      { d: "M657 96V148" },
    ],
    labels: [
      { x: 740, y: 22, t: "everything runs on the phone", a: "end", key: true },
      { x: 647, y: 127, t: "stored vectors", a: "end" },
    ],
  },
  interviewer: {
    h: 244,
    w: 182,
    label: "Voice interviewer architecture",
    nodes: [
      { x: 20, y: 40, t: "Browser", s: "mic + WebRTC" },
      { x: 289, y: 40, t: "Bun + Express", s: "SDP relay, records" },
      { x: 558, y: 40, t: "OpenAI Realtime", s: "voice model" },
      { x: 20, y: 170, t: "Deepgram", s: "live speech-to-text" },
      { x: 289, y: 170, t: "PostgreSQL", s: "transcripts" },
      { x: 558, y: 170, t: "Gemini", s: "scores after the call" },
    ],
    edges: [
      { d: "M111 40V20H649V38", key: true, both: true },
      { d: "M202 62H287" },
      { d: "M471 62H556" },
      { d: "M558 84H473", dash: true },
      { d: "M111 98V168", both: true },
      { d: "M380 96V168" },
      { d: "M471 198H556" },
    ],
    labels: [
      { x: 380, y: 13, t: "WebRTC audio goes direct; the server is not in the path", a: "middle", key: true },
      { x: 244, y: 54, t: "SDP offer", a: "middle" },
      { x: 513, y: 54, t: "relay", a: "middle" },
      { x: 513, y: 104, t: "sideband WS", a: "middle" },
      { x: 121, y: 138, t: "mic audio" },
      { x: 390, y: 138, t: "save" },
      { x: 513, y: 190, t: "transcript", a: "middle" },
    ],
  },
  perp: {
    h: 236,
    label: "Perpetual futures exchange architecture",
    nodes: [
      { x: 20, y: 40, t: "Trading UI", s: "React, live depth" },
      { x: 205, y: 40, t: "API server", s: "validates orders" },
      { x: 390, y: 40, t: "Redis Streams", s: "ack after processing" },
      { x: 575, y: 40, t: "Matching engine", s: "all state in memory", key: true },
      { x: 205, y: 160, t: "Snapshot", s: "restored on restart", key: true },
      { x: 575, y: 160, t: "PostgreSQL", s: "written after match" },
    ],
    edges: [
      { d: "M185 68H203" },
      { d: "M370 68H388" },
      { d: "M555 68H573" },
      { d: "M657 40V22H102V38", dash: true },
      { d: "M610 96V128H287V158", key: true },
      { d: "M700 96V158" },
    ],
    labels: [
      { x: 380, y: 15, t: "order book and fills pushed live over WebSockets", a: "middle" },
      { x: 448, y: 121, t: "periodic state save", a: "middle", key: true },
      { x: 710, y: 132, t: "async" },
    ],
  },
};

function el(name, attrs, parent) {
  const n = document.createElementNS(NS, name);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  if (parent) parent.append(n);
  return n;
}

function buildDiagram(fig) {
  const spec = DIAGRAMS[fig.dataset.diagram];
  const bw = spec.w || BW;
  const svg = el("svg", { viewBox: `0 0 760 ${spec.h}`, role: "img", "aria-label": spec.label });
  const defs = el("defs", {}, svg);
  [["ar", "#18212B"], ["ar-key", "#8A6A0C"]].forEach(([id, color]) => {
    const m = el("marker", { id: `${fig.dataset.diagram}-${id}`, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0 0L10 5L0 10z", fill: color }, m);
  });

  let order = 0;
  spec.nodes.forEach((n) => {
    const h = n.h || BH;
    const g = el("g", { class: "d-node", style: `--delay:${order++ * 70}ms` }, svg);
    el("rect", { x: n.x, y: n.y, width: bw, height: h, rx: 6, class: `d-box${n.key ? " key" : ""}` }, g);
    const title = el("text", { x: n.x + 12, y: n.s ? n.y + 23 : n.y + h / 2 + 5, class: "d-title" }, g);
    title.textContent = n.t;
    if (n.s) {
      const sub = el("text", { x: n.x + 12, y: n.y + 42, class: "d-sub" }, g);
      sub.textContent = n.s;
    }
  });

  spec.edges.forEach((e) => {
    const id = `${fig.dataset.diagram}-${e.key ? "ar-key" : "ar"}`;
    const attrs = { d: e.d, class: `d-edge${e.dash ? " dash" : ""}${e.key ? " key" : ""}`, "marker-end": `url(#${id})`, style: `--delay:${300 + order++ * 70}ms` };
    if (e.both) attrs["marker-start"] = `url(#${id})`;
    el("path", attrs, svg);
  });

  spec.labels.forEach((l) => {
    const t = el("text", { x: l.x, y: l.y, class: `d-label${l.key ? " key" : ""}`, "text-anchor": l.a || "start" }, svg);
    t.textContent = l.t;
  });

  fig.prepend(svg);
  svg.querySelectorAll(".d-edge").forEach((p) => p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1));
  return svg;
}

/* ---------------- "Show how it works underneath" ---------------- */
document.querySelectorAll(".under-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    btn.textContent = open ? "Show how it works underneath" : "Hide the diagram";
    panel.hidden = open;
    if (!open) {
      const fig = panel.querySelector(".diagram");
      if (!fig.querySelector("svg")) {
        const svg = buildDiagram(fig);
        if (!reduceMotion) {
          svg.classList.add("draw");
        }
      }
    }
  });
});
